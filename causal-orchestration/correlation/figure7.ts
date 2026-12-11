import type { PillarId, Referential } from '../shared/types.ts';
import { clamp } from '../shared/text.ts';

export type PillarScores = Partial<Record<PillarId, number>>;

/**
 * Multiplicateur de consistance croisée (Figure 7) : moyenne des scores des `reinforcing_pillars` disposant de données.
 * 50 donne la base (1.0) ; 0 donne le minimum (0.65) ; 100 donne le maximum (1.25). Sans pilier lié renseigné : base.
 */
export function consistencyMultiplier(pillar: PillarId, scores: PillarScores, referential: Referential): number {
  const { min, baseline, max } = referential.figure_7_thermostat.consistency_multiplier_range;
  const related = referential.maister_pillars.find((item) => item.id === pillar)?.reinforcing_pillars ?? [];
  const known = related.map((id) => scores[id]).filter((value): value is number => typeof value === 'number');
  if (!known.length) return baseline;

  const average = clamp(known.reduce((sum, value) => sum + value, 0) / known.length, 0, 100);
  return average <= 50 ? min + (average / 50) * (baseline - min) : baseline + ((average - 50) / 50) * (max - baseline);
}
