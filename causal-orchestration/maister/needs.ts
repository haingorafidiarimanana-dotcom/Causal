import type { FamilyEvaluation, NeedAssessment, PersonalValueEvaluation, PillarId, Referential, SatisfactionFamily, SentimentAnalysis, TensionFamily, ValueFamily, ValueStatus } from '../shared/types.ts';
import { clamp } from '../shared/text.ts';

const GAP = -5;
const SATISFIED = 4;
const LIGHT_WEIGHT = 0.25;
const VIGILANCE_CAP = -2;
const ADJUSTMENT_RANGE = { min: -20, max: 10 } as const;

/** Les 64 valeurs personnelles du référentiel v1.1.0, réparties en 4 familles. */
export const valueFamilies: Record<ValueFamily, string[]> = {
  securite_clarte_stabilite: [
    'sécurité psychologique', 'confiance', 'intégrité', 'transparence', 'éthique', 'gouvernance éthique',
    'responsabilité sociale', 'responsabilité sociale des entreprises', 'responsabilité environnementale',
    'responsabilité citoyenne', 'responsabilité fiscale', 'durabilité', 'justice sociale', 'solidarité internationale',
    'clarté', 'justice', 'lucidité', 'calme', 'sérénité', 'objectivité', 'sagesse',
  ],
  respect_dignite_lien: [
    'respect', 'honneur', 'bienveillance', 'empathie', 'compassion', 'altruisme', 'solidarité', 'coopération',
    'collaboration', 'participation démocratique', 'caractère dévoué', 'caractère chaleureux et amical',
    'joie de vivre', 'agréabilité', 'légèreté', 'vivacité',
  ],
  autonomie_discernement_maitrise: [
    'autonomie', 'responsabilité', 'sens de la décision', 'capacité de décision', 'discernement',
    'capacité à faire le tri', 'capacité d\'analyse', 'sens de l\'observation', 'capacité de synthèse',
    'sens de l\'appréciation de la valeur', 'sens de l\'appréciation de l\'importance', 'assimilation', 'finesse',
    'subtilité', 'patience', 'résilience', 'puissance',
  ],
  elan_engagement_transformation: [
    'enthousiasme', 'ambition', 'courage', 'détermination', 'persévérance', 'créativité', 'curiosité', 'innovation',
    'accueil du nouveau', 'ouverture au changement',
  ],
};

const families = Object.keys(valueFamilies) as ValueFamily[];

/** Familles de valeurs en écart selon la famille de tension détectée. */
const tensionGaps: Record<TensionFamily, ValueFamily[]> = {
  ego_defense_frustration: ['respect_dignite_lien', 'autonomie_discernement_maitrise'],
  peur_menace_vigilance: ['securite_clarte_stabilite'],
  illusion_croyance_decalage: ['securite_clarte_stabilite', 'respect_dignite_lien'],
  epuisement_usure: ['elan_engagement_transformation'],
};

/** Familles de valeurs nourries selon la famille de satisfaction détectée. */
const satisfactionFulfilled: Record<SatisfactionFamily, ValueFamily[]> = {
  juste_compensation: ['respect_dignite_lien', 'elan_engagement_transformation'],
  reconnaissance_equitable: ['respect_dignite_lien'],
  apaisement: ['securite_clarte_stabilite', 'elan_engagement_transformation'],
};

const lightFamilies: ValueFamily[] = ['securite_clarte_stabilite'];

/** Valeurs du référentiel absentes des familles. */
export function uncoveredValues(referential: Referential): string[] {
  const known = new Set(Object.values(valueFamilies).flat());
  return referential.personal_values.filter((value) => !known.has(value));
}

export function valuesToAcquire(pillar: PillarId | null, referential: Referential): string[] {
  return referential.maister_pillars.find((item) => item.id === pillar)?.values_to_acquire ?? [];
}

/**
 * Niveau A : chaque valeur personnelle est évaluée via sa famille (écart, vigilance légère, satisfaction ou stable).
 * Niveau B : valeurs à acquérir du pilier détecté.
 */
export function assessNeeds(sentiment: SentimentAnalysis, pillar: PillarId | null, referential: Referential): NeedAssessment {
  const missing = uncoveredValues(referential);
  if (missing.length) throw new Error(`Valeurs personnelles sans famille : ${missing.join(', ')}.`);

  const gaps = new Set(sentiment.tensionFamilies.flatMap((family) => tensionGaps[family]));
  // Une satisfaction sans fait concret ou automatique ne nourrit aucune valeur (illusion de complaisance).
  const fulfilled = new Set(sentiment.complacencyRisk ? [] : sentiment.satisfactionFamilies.flatMap((family) => satisfactionFulfilled[family]));
  const light = new Set(sentiment.lightVigilance ? lightFamilies : []);

  const evaluations: FamilyEvaluation[] = families.map((family) => {
    let status: ValueStatus = 'stable';
    let adjustment = 0;
    if (gaps.has(family)) { status = 'gap'; adjustment = GAP; }
    else if (light.has(family)) { status = 'vigilance'; adjustment = Math.max(GAP * LIGHT_WEIGHT, VIGILANCE_CAP); }
    else if (fulfilled.has(family)) { status = 'satisfied'; adjustment = SATISFIED; }
    return { family, status, adjustment };
  });
  const statusOf = new Map(evaluations.map((item) => [item.family, item.status]));

  const levelA: PersonalValueEvaluation[] = referential.personal_values.map((value) => {
    const family = families.find((item) => valueFamilies[item].includes(value))!;
    return { value, family, status: statusOf.get(family)! };
  });

  return {
    levelA,
    families: evaluations,
    levelAAdjustment: clamp(evaluations.reduce((sum, item) => sum + item.adjustment, 0), ADJUSTMENT_RANGE.min, ADJUSTMENT_RANGE.max),
    levelB: { pillar, values: valuesToAcquire(pillar, referential) },
  };
}
