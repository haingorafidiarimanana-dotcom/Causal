import { test } from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import {
  analyzeSentiment, assessNeeds, fromVoiceinsight, loadReferential, pillarMappings, reformulate,
  toVoiceinsight, uncoveredValues, updateThermostat, valueFamilies, voiceinsightPillarIds,
} from '../index.ts';
import type { OsbdDraft } from '../index.ts';

const referential = loadReferential();
const approve = (draft: OsbdDraft): OsbdDraft => ({ ...draft, validation: { status: 'approved', reviewer: 'Tiana' } });
const reading = (text: string) => updateThermostat([approve(reformulate({ text }, referential, { id: 'x' }))], referential);

test('niveau A : les 64 valeurs sont couvertes, aucune « inconnue »', () => {
  assert.equal(referential.personal_values.length, 64);
  assert.deepEqual(uncoveredValues(referential), []);
  assert.deepEqual(Object.values(valueFamilies).map((values) => values.length), [21, 16, 17, 10]);
  assert.equal(new Set(Object.values(valueFamilies).flat()).size, 64);

  for (const text of ['Je me sens respecté et reconnu', 'Je suis épuisé', 'Je constate un retard']) {
    const needs = assessNeeds(analyzeSentiment(text, referential), null, referential);
    assert.equal(needs.levelA.length, 64);
    assert.ok(needs.levelA.every((item) => ['gap', 'vigilance', 'satisfied', 'stable'].includes(item.status)));
  }
  const dave = assessNeeds(analyzeSentiment('Je me sens trahi, je dois me méfier tout le temps', referential), 3, referential);
  assert.equal(dave.levelA.find((item) => item.value === 'autonomie')?.status, 'gap');
  assert.equal(dave.levelA.find((item) => item.value === 'patience')?.status, 'gap');
  assert.equal(dave.levelA.find((item) => item.value === 'courage')?.status, 'stable');
  assert.deepEqual(dave.levelB.values, referential.maister_pillars[2].values_to_acquire);
});

test('mots sensibles : « pression », « tension », « stress » en contexte neutre = vigilance légère', () => {
  for (const text of ['La qualité du livrable est sous pression', 'Il y a de la tension dans le planning qualité', 'Le stress du lancement concerne la qualité']) {
    const sentiment = analyzeSentiment(text, referential);
    assert.equal(sentiment.polarity, 'neutral', text);
    assert.equal(sentiment.lightVigilance, true, text);
    assert.deepEqual(sentiment.tensionFamilies, []);

    const needs = assessNeeds(sentiment, 1, referential);
    assert.ok(needs.levelAAdjustment >= -2 && needs.levelAAdjustment < 0, text);

    const result = reading(text);
    assert.equal(result.overall?.temperature, 'Froid / Aligné', text);
  }
});

test('mots sensibles : une vraie tension reste détectée, la vigilance seule ne la remplace pas', () => {
  const real = analyzeSentiment('Je me sens trahi et sous pression', referential);
  assert.equal(real.polarity, 'tension');
  assert.equal(real.lightVigilance, false);
});

test('correspondance sur mots entiers, avec pluriel et féminin', () => {
  assert.equal(analyzeSentiment('Je fais attention à l\'impression des documents', referential).lightVigilance, false);
  assert.equal(analyzeSentiment('Des règles imposées', referential).polarity, 'tension');
  assert.equal(analyzeSentiment('Je me sens reconnue', referential).polarity, 'satisfaction');
  assert.equal(analyzeSentiment('Je me sens épuisée', referential).polarity, 'tension');
  assert.equal(analyzeSentiment('Une méfiance totale', referential).polarity, 'tension');
  assert.equal(analyzeSentiment('Il est méfiant', referential).polarity, 'neutral');
});

test('satisfaction sans fait concret : pas de bonus (complaisance conservée)', () => {
  const needs = assessNeeds(analyzeSentiment('Je suis satisfait', referential), null, referential);
  assert.equal(needs.levelAAdjustment, 0);
  assert.ok(needs.levelA.every((item) => item.status === 'stable'));
});

test('adaptateur voiceinsight : table validée, confiance, secondaires et arbitrage', () => {
  assert.equal(pillarMappings.length, 9);
  const primary = (id: 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9) => toVoiceinsight(id).primary;
  assert.deepEqual([1, 2, 3, 4, 5, 6, 7, 8, 9].map((id) => primary(id as 1).id),
    ['high_standards', 'employee_satisfaction', 'trust', 'empowerment', 'coaching', 'alignment', 'shared_vision', 'alignment', 'trust']);
  assert.equal(primary(1).confidence, 'exact');
  assert.equal(primary(4).confidence, 'exact');
  assert.ok(pillarMappings.every((item) => voiceinsightPillarIds.includes(item.primary.id)));
  assert.ok(pillarMappings.every((item) => !item.primary.requiresHumanArbitration));

  assert.deepEqual(toVoiceinsight(7).secondary.map((item) => item.id), ['high_standards', 'employee_satisfaction']);
  assert.ok(toVoiceinsight(7).secondary.every((item) => item.requiresHumanArbitration));
  assert.deepEqual(toVoiceinsight(8).secondary.map((item) => [item.id, item.confidence]), [['trust', 'proche']]);

  assert.deepEqual(toVoiceinsight(9).secondary.map((item) => item.id), ['shared_vision']);
  const tools = toVoiceinsight(9, 'Les outils et processus partagés posent problème').secondary;
  assert.deepEqual(tools.map((item) => item.id), ['shared_vision', 'systems_tools']);
  assert.equal(tools[1].requiresHumanArbitration, true);
});

test('adaptateur voiceinsight : sens inverse', () => {
  assert.deepEqual(fromVoiceinsight('alignment').map((item) => [item.pillar, item.role]), [[6, 'primary'], [8, 'primary']]);
  assert.deepEqual(fromVoiceinsight('trust').map((item) => [item.pillar, item.role]), [[3, 'primary'], [9, 'primary'], [8, 'secondary']]);
  const fair = fromVoiceinsight('fair_compensation');
  assert.deepEqual(fair.map((item) => item.pillar), [3]);
  assert.equal(fair[0].requiresHumanArbitration, true);
  assert.ok(voiceinsightPillarIds.every((id) => fromVoiceinsight(id).length > 0));
});

test('adaptateur voiceinsight : ids alignés avec maister-pillars.ts quand le dépôt est présent', (t) => {
  const path = new URL('../../../voiceinsight/apps/ui-1-eveil/src/lib/maister-pillars.ts', import.meta.url);
  if (!existsSync(path)) return t.skip('voiceinsight absent');
  const ids = [...readFileSync(path, 'utf8').matchAll(/id: '([a-z_]+)'/g)].map((match) => match[1]).sort();
  assert.deepEqual(ids, [...voiceinsightPillarIds].sort());
});
