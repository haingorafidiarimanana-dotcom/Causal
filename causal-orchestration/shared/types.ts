export type Polarity = 'tension' | 'satisfaction' | 'neutral';

export type TensionFamily = 'ego_defense_frustration' | 'peur_menace_vigilance' | 'illusion_croyance_decalage' | 'epuisement_usure';
export type SatisfactionFamily = 'juste_compensation' | 'reconnaissance_equitable' | 'apaisement';

export type PillarId = 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9;

/** Contrat d'entrée fourni par causal-conductive (texte déjà nettoyé et anonymisé). */
export type ConductiveInput = {
  text: string;
  recipient?: string;
  participantRef?: string;
};

export type MaisterPillar = {
  id: PillarId;
  name: string;
  observation_keywords: string[];
  values_to_acquire: string[];
  reinforcing_pillars: PillarId[];
};

export type TemperatureBand = { label: string; min_score: number; max_score: number };

export type Referential = {
  version: string;
  model: string;
  sentiment_lexicons: Record<TensionFamily, string[]>;
  personal_values: string[];
  maister_pillars: MaisterPillar[];
  figure_7_thermostat: {
    description: string;
    consistency_multiplier_range: { min: number; baseline: number; max: number };
    temperature_bands: TemperatureBand[];
  };
};

export type SentimentAnalysis = {
  polarity: Polarity;
  tensionFamilies: TensionFamily[];
  satisfactionFamilies: SatisfactionFamily[];
  /** Satisfaction sans fait concret ou formulée de façon automatique : risque d'illusion de complaisance. */
  complacencyRisk: boolean;
  /** « tension », « pression » ou « stress » sans autre indice de tension : vigilance légère, pondérée à 0,25. */
  lightVigilance: boolean;
  emotionClauses: string[];
  factClauses: string[];
};

export type PillarRanking = { pillar: PillarId; score: number; matched: string[] };

export type ObservationQualification = {
  pillar: PillarId | null;
  ranking: PillarRanking[];
  /** Égalité entre les deux meilleurs piliers : arbitrage humain attendu. */
  ambiguous: boolean;
};

export type ValueFamily = 'securite_clarte_stabilite' | 'respect_dignite_lien' | 'autonomie_discernement_maitrise' | 'elan_engagement_transformation';

/** `stable` : la famille de la valeur est couverte mais aucun signal ne l'affecte. */
export type ValueStatus = 'gap' | 'vigilance' | 'satisfied' | 'stable';

export type PersonalValueEvaluation = { value: string; family: ValueFamily; status: ValueStatus };

export type FamilyEvaluation = { family: ValueFamily; status: ValueStatus; adjustment: number };

export type NeedAssessment = {
  /** Niveau A : les valeurs personnelles du référentiel, évaluées par famille. */
  levelA: PersonalValueEvaluation[];
  families: FamilyEvaluation[];
  /** Somme bornée des ajustements des familles, appliquée au score de base du pilier. */
  levelAAdjustment: number;
  levelB: { pillar: PillarId | null; values: string[] };
};

export type ValidationStatus = 'pending_validation' | 'approved' | 'rejected';

export type OsbdDraft = {
  id: string;
  input: ConductiveInput;
  polarity: Polarity;
  complacencyRisk: boolean;
  lightVigilance: boolean;
  observation: { text: string | null; qualification: ObservationQualification };
  sentiment: { text: string | null; tensionFamilies: TensionFamily[]; satisfactionFamilies: SatisfactionFamily[] };
  besoin: NeedAssessment;
  demande: string | null;
  validation: { status: ValidationStatus; reviewer?: string; reason?: string; decidedAt?: string };
  createdAt: string;
};

export type ThermostatPillar = {
  pillar: PillarId;
  name: string;
  signals: number;
  baseScore: number;
  multiplier: number;
  score: number;
  temperature: string;
  complacencyFlags: number;
};

export type ThermostatReading = {
  pillars: ThermostatPillar[];
  overall: { score: number; temperature: string } | null;
  /** Vrai si la lecture inclut un brouillon non validé (projection, non enregistrable). */
  provisional: boolean;
  pendingCount: number;
};
