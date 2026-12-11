import type { OsbdDraft, PillarId, Referential, ThermostatPillar, ThermostatReading } from '../shared/types.ts';
import { clamp } from '../shared/text.ts';
import { consistencyMultiplier, type PillarScores } from '../correlation/figure7.ts';

export function temperatureFor(score: number, referential: Referential): string {
  const rounded = Math.round(clamp(score, 0, 100));
  const band = referential.figure_7_thermostat.temperature_bands.find((item) => rounded >= item.min_score && rounded <= item.max_score);
  if (!band) throw new Error(`Aucune bande de température pour le score ${rounded}.`);
  return band.label;
}

/** Score de base : 100 moins la pression de tension (part des signaux de tension), ajustée par les valeurs personnelles du niveau A. */
function baseScore(drafts: readonly OsbdDraft[]): number {
  const tensionShare = drafts.filter((draft) => draft.polarity === 'tension').length / drafts.length;
  const adjustment = drafts.reduce((sum, draft) => sum + draft.besoin.levelAAdjustment, 0) / drafts.length;
  return clamp(100 - tensionShare * 100 + adjustment, 0, 100);
}

function compute(drafts: readonly OsbdDraft[], referential: Referential): Omit<ThermostatReading, 'provisional' | 'pendingCount'> {
  const byPillar = new Map<PillarId, OsbdDraft[]>();
  for (const draft of drafts) {
    const pillar = draft.observation.qualification.pillar;
    if (pillar) byPillar.set(pillar, [...(byPillar.get(pillar) ?? []), draft]);
  }

  const base: PillarScores = {};
  for (const [pillar, items] of byPillar) base[pillar] = baseScore(items);

  const pillars: ThermostatPillar[] = referential.maister_pillars.flatMap((definition) => {
    const items = byPillar.get(definition.id);
    if (!items) return [];
    const multiplier = consistencyMultiplier(definition.id, base, referential);
    const score = clamp(base[definition.id]! * multiplier, 0, 100);
    return [{
      pillar: definition.id,
      name: definition.name,
      signals: items.length,
      baseScore: base[definition.id]!,
      multiplier,
      score,
      temperature: temperatureFor(score, referential),
      complacencyFlags: items.filter((draft) => draft.complacencyRisk).length,
    }];
  });

  const overallScore = pillars.length ? pillars.reduce((sum, item) => sum + item.score, 0) / pillars.length : null;
  return { pillars, overall: overallScore === null ? null : { score: overallScore, temperature: temperatureFor(overallScore, referential) } };
}

/** Thermostat d'audit : seuls les brouillons validés par un humain comptent. */
export function updateThermostat(drafts: readonly OsbdDraft[], referential: Referential): ThermostatReading {
  const approved = drafts.filter((draft) => draft.validation.status === 'approved');
  return {
    ...compute(approved, referential),
    provisional: false,
    pendingCount: drafts.filter((draft) => draft.validation.status === 'pending_validation').length,
  };
}

/** Projection temps réel : montre l'effet d'un brouillon en attente sans l'enregistrer (lecture `provisional`). */
export function projectThermostat(approved: readonly OsbdDraft[], pending: OsbdDraft, referential: Referential): ThermostatReading {
  return {
    ...compute([...approved.filter((draft) => draft.validation.status === 'approved'), pending], referential),
    provisional: true,
    pendingCount: 1,
  };
}
