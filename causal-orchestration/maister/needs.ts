import type { NeedAssessment, PersonalValueEvaluation, PillarId, Referential, SatisfactionFamily, SentimentAnalysis, TensionFamily } from '../shared/types.ts';
import { clamp } from '../shared/text.ts';

const GAP = -5;
const SATISFIED = 4;
const ADJUSTMENT_RANGE = { min: -20, max: 10 } as const;

/** Valeurs personnelles en écart selon la famille de tension détectée. */
const tensionGaps: Record<TensionFamily, string[]> = {
  ego_defense_frustration: ['respect', 'honneur', 'autonomie'],
  peur_menace_vigilance: ['sécurité psychologique', 'autonomie'],
  illusion_croyance_decalage: ['respect', 'honneur'],
  epuisement_usure: ['enthousiasme', 'ambition'],
};

/** Valeurs personnelles nourries selon la famille de satisfaction détectée. */
const satisfactionFulfilled: Record<SatisfactionFamily, string[]> = {
  juste_compensation: ['respect', 'ambition'],
  reconnaissance_equitable: ['honneur', 'respect'],
  apaisement: ['sécurité psychologique', 'enthousiasme'],
};

export function valuesToAcquire(pillar: PillarId | null, referential: Referential): string[] {
  return referential.maister_pillars.find((item) => item.id === pillar)?.values_to_acquire ?? [];
}

/** Niveau A : écart ou satisfaction sur les 6 valeurs personnelles. Niveau B : valeurs à acquérir du pilier détecté. */
export function assessNeeds(sentiment: SentimentAnalysis, pillar: PillarId | null, referential: Referential): NeedAssessment {
  const gaps = new Set(sentiment.tensionFamilies.flatMap((family) => tensionGaps[family]));
  // Une satisfaction sans fait concret ou automatique ne nourrit aucune valeur (illusion de complaisance).
  const fulfilled = new Set(sentiment.complacencyRisk ? [] : sentiment.satisfactionFamilies.flatMap((family) => satisfactionFulfilled[family]));

  const levelA: PersonalValueEvaluation[] = referential.personal_values.map((value) => {
    if (gaps.has(value)) return { value, status: 'gap', adjustment: GAP };
    if (fulfilled.has(value)) return { value, status: 'satisfied', adjustment: SATISFIED };
    return { value, status: 'unknown', adjustment: 0 };
  });

  return {
    levelA,
    levelAAdjustment: clamp(levelA.reduce((sum, item) => sum + item.adjustment, 0), ADJUSTMENT_RANGE.min, ADJUSTMENT_RANGE.max),
    levelB: { pillar, values: valuesToAcquire(pillar, referential) },
  };
}
