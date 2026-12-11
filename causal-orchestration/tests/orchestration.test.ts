import { test } from 'node:test';
import assert from 'node:assert/strict';
import { ValidationQueue, assessNeeds, analyzeSentiment, consistencyMultiplier, loadReferential, projectThermostat, qualifyObservation, reformulate, temperatureFor, updateThermostat } from '../index.ts';
import type { OsbdDraft } from '../index.ts';

const referential = loadReferential();
const dave = { text: 'Je constate que des conteneurs s\'ajoutaient dans mes dossiers, je ne les ai pas demandé, je dois me méfier tout le temps', recipient: 'Dave' };
const fixedNow = new Date('2025-01-01T00:00:00Z');

const draftOf = (text: string, id: string) => reformulate({ text }, referential, { id, now: fixedNow });
const approve = (draft: OsbdDraft): OsbdDraft => ({ ...draft, validation: { status: 'approved', reviewer: 'Tiana' } });

test('référentiel : 9 piliers, valeurs de base, plage 0.65–1.25', () => {
  assert.equal(referential.maister_pillars.length, 9);
  assert.ok(['sécurité psychologique', 'respect', 'honneur', 'ambition', 'autonomie', 'enthousiasme'].every((v) => referential.personal_values.includes(v)));
  assert.deepEqual(referential.figure_7_thermostat.consistency_multiplier_range, { min: 0.65, baseline: 1, max: 1.25 });
});

test('sentiment : tension, faits extraits, satisfaction réelle, négation et complaisance', () => {
  const tension = analyzeSentiment(dave.text, referential);
  assert.equal(tension.polarity, 'tension');
  assert.ok(tension.tensionFamilies.includes('ego_defense_frustration'));
  assert.equal(tension.factClauses.length, 2);

  const real = analyzeSentiment('Ma prime a été versée selon le barème, je me sens justement rémunéré', referential);
  assert.equal(real.polarity, 'satisfaction');
  assert.equal(real.complacencyRisk, false);

  assert.equal(analyzeSentiment('Je ne suis pas reconnu pour ce travail', referential).polarity, 'tension');
  assert.equal(analyzeSentiment('Je suis satisfait', referential).complacencyRisk, true);
});

test('observation : conteneur non demandé rattaché à un pilier', () => {
  const q = qualifyObservation(['des conteneurs s\'ajoutaient dans mes dossiers sans que je les aie demandés'], referential);
  assert.ok(q.pillar !== null);
  assert.ok(q.ranking.length > 0);
});

test('besoin : niveau A borné, niveau B = valeurs du pilier, complaisance sans bonus', () => {
  const needs = assessNeeds(analyzeSentiment(dave.text, referential), 3, referential);
  assert.equal(needs.levelA.length, referential.personal_values.length);
  assert.ok(needs.levelAAdjustment >= -20 && needs.levelAAdjustment < 0);
  assert.deepEqual(needs.levelB.values, referential.maister_pillars[2].values_to_acquire);

  const complacent = assessNeeds(analyzeSentiment('Je suis satisfait', referential), null, referential);
  assert.equal(complacent.levelAAdjustment, 0);
});

test('Dave : reformulation OSBD complète, en attente de validation', () => {
  const draft = reformulate(dave, referential, { id: 'dave', now: fixedNow });
  assert.equal(draft.validation.status, 'pending_validation');
  assert.equal(draft.observation.text, 'Dave, j\'ai remarqué que des conteneurs s\'ajoutaient dans mes dossiers sans que je les aie demandés.');
  assert.match(draft.sentiment.text ?? '', /^Je ressens/);
  assert.ok(draft.besoin.levelB.values.length > 0);
  assert.match(draft.demande ?? '', /Dave, est-ce que tu peux convenir avec moi d'une règle/);
});

test('Figure 7 : bornes 0.65 / 1.0 / 1.25 et absence de données', () => {
  assert.equal(consistencyMultiplier(1, {}, referential), 1);
  assert.equal(consistencyMultiplier(1, { 2: 0, 3: 0, 8: 0 }, referential), 0.65);
  assert.equal(consistencyMultiplier(1, { 2: 50, 3: 50, 8: 50 }, referential), 1);
  assert.equal(consistencyMultiplier(1, { 2: 100, 3: 100, 8: 100 }, referential), 1.25);
  assert.equal(consistencyMultiplier(1, { 3: 100 }, referential), 1.25);
});

test('thermostat : bandes de température', () => {
  assert.equal(temperatureFor(100, referential), 'Froid / Aligné');
  assert.equal(temperatureFor(70, referential), 'Tiède / Vigilance');
  assert.equal(temperatureFor(50, referential), 'Chaud / Friction');
  assert.equal(temperatureFor(0, referential), 'Surchauffe / Rupture');
});

test('thermostat : seuls les brouillons approuvés comptent, projection provisoire', () => {
  const pending = reformulate(dave, referential, { id: 'p', now: fixedNow });
  const empty = updateThermostat([pending], referential);
  assert.equal(empty.overall, null);
  assert.equal(empty.pendingCount, 1);

  const projected = projectThermostat([], pending, referential);
  assert.equal(projected.provisional, true);
  assert.ok(projected.overall && projected.overall.score >= 0 && projected.overall.score <= 100);

  const reading = updateThermostat([approve(pending)], referential);
  assert.equal(reading.provisional, false);
  assert.ok(reading.pillars.every((p) => p.multiplier >= 0.65 && p.multiplier <= 1.25));
});

test('une satisfaction réelle score au moins aussi haut que la tension', () => {
  const good = updateThermostat([approve(draftOf('Le barème de justice interne a été appliqué à ma prime, je me sens reconnu'))], referential);
  const bad = updateThermostat([approve(draftOf(dave.text, 'b'))], referential);
  assert.ok((good.overall?.score ?? -1) >= (bad.overall?.score ?? 101));
});

test('validation humaine : enregistrement refusé sans approbation', async () => {
  const queue = new ValidationQueue(referential, () => fixedNow);
  queue.submit(reformulate(dave, referential, { id: 'v1', now: fixedNow }));
  const saved: string[] = [];
  const persist = async (d: OsbdDraft) => { saved.push(d.id); };

  await assert.rejects(queue.record('v1', persist), /validation humaine requise/);
  assert.throws(() => queue.approve('v1', '  '), /relecteur/);

  const approved = queue.approve('v1', 'Tiana', { pillar: 4 });
  assert.equal(approved.validation.status, 'approved');
  assert.equal(approved.observation.qualification.pillar, 4);
  assert.deepEqual(approved.besoin.levelB.values, referential.maister_pillars[3].values_to_acquire);

  await queue.record('v1', persist);
  assert.deepEqual(saved, ['v1']);
  await assert.rejects(queue.record('v1', persist), /déjà enregistré/);
  assert.throws(() => queue.reject('v1', 'Tiana', 'x'), /déjà traité/);
});
