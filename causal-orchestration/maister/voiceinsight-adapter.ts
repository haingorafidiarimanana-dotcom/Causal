import type { PillarId } from '../shared/types.ts';
import { hasTerm, normalize } from '../shared/text.ts';

/**
 * Correspondance entre les piliers du référentiel (1–9) et ceux de voiceinsight
 * (voiceinsight/apps/ui-1-eveil/src/lib/maister-pillars.ts). Les deux modèles ne sont pas bijectifs :
 * chaque lien porte un niveau de confiance et les liens approximatifs exigent un arbitrage humain.
 */
export type VoiceinsightPillarId =
  | 'shared_vision' | 'high_standards' | 'alignment' | 'systems_tools' | 'coaching'
  | 'empowerment' | 'fair_compensation' | 'trust' | 'employee_satisfaction';

export type Confidence = 'exact' | 'proche' | 'approximatif';

export type PillarLink = {
  id: VoiceinsightPillarId;
  label: string;
  confidence: Confidence;
  /** Vrai pour toute correspondance approximative. */
  requiresHumanArbitration: boolean;
  /** Lien secondaire retenu seulement si le texte évoque ces thèmes (ex. outils, processus). */
  onlyIfTopic?: readonly string[];
};

export type PillarMapping = { pillar: PillarId; primary: PillarLink; secondary: PillarLink[] };

export type ReverseLink = { pillar: PillarId; role: 'primary' | 'secondary'; confidence: Confidence; requiresHumanArbitration: boolean };

const labels: Record<VoiceinsightPillarId, string> = {
  shared_vision: 'Vision partagée et sens collectif',
  high_standards: 'Standards d’excellence',
  alignment: 'Alignement managérial',
  systems_tools: 'Systèmes & outils',
  coaching: 'Coaching et développement des compétences',
  empowerment: 'Autonomie et responsabilisation',
  fair_compensation: 'Rémunération équitable et reconnaissance',
  trust: 'Confiance mutuelle et sécurité psychologique',
  employee_satisfaction: 'Satisfaction & engagement employé',
};

const toolTopics = ['outil', 'processus', 'process', 'systeme', 'plateforme', 'logiciel', 'procedure'] as const;

const link = (id: VoiceinsightPillarId, confidence: Confidence, onlyIfTopic?: readonly string[]): PillarLink => ({
  id,
  label: labels[id],
  confidence,
  requiresHumanArbitration: confidence === 'approximatif',
  ...(onlyIfTopic ? { onlyIfTopic } : {}),
});

export const pillarMappings: readonly PillarMapping[] = [
  { pillar: 1, primary: link('high_standards', 'exact'), secondary: [] },
  { pillar: 2, primary: link('employee_satisfaction', 'proche'), secondary: [] },
  { pillar: 3, primary: link('trust', 'proche'), secondary: [link('fair_compensation', 'approximatif')] },
  { pillar: 4, primary: link('empowerment', 'exact'), secondary: [] },
  { pillar: 5, primary: link('coaching', 'proche'), secondary: [] },
  { pillar: 6, primary: link('alignment', 'proche'), secondary: [] },
  { pillar: 7, primary: link('shared_vision', 'proche'), secondary: [link('high_standards', 'approximatif'), link('employee_satisfaction', 'approximatif')] },
  { pillar: 8, primary: link('alignment', 'proche'), secondary: [link('trust', 'proche')] },
  { pillar: 9, primary: link('trust', 'proche'), secondary: [link('shared_vision', 'proche'), link('systems_tools', 'approximatif', toolTopics)] },
];

/** Piliers voiceinsight correspondant à un pilier du référentiel ; les liens conditionnels exigent un texte qui évoque le thème. */
export function toVoiceinsight(pillar: PillarId, context?: string): PillarMapping {
  const mapping = pillarMappings.find((item) => item.pillar === pillar);
  if (!mapping) throw new Error(`Pilier inconnu : ${pillar}.`);
  const text = context ? normalize(context) : '';
  return {
    ...mapping,
    secondary: mapping.secondary.filter((item) => !item.onlyIfTopic || item.onlyIfTopic.some((topic) => hasTerm(text, topic))),
  };
}

/** Sens inverse : tous les piliers du référentiel qui pointent vers un pilier voiceinsight (principal d'abord). */
export function fromVoiceinsight(id: VoiceinsightPillarId): ReverseLink[] {
  const links: ReverseLink[] = pillarMappings.flatMap((mapping) => [
    ...(mapping.primary.id === id ? [{ pillar: mapping.pillar, role: 'primary' as const, ...pick(mapping.primary) }] : []),
    ...mapping.secondary.filter((item) => item.id === id).map((item) => ({ pillar: mapping.pillar, role: 'secondary' as const, ...pick(item) })),
  ]);
  return links.sort((a, b) => Number(b.role === 'primary') - Number(a.role === 'primary') || a.pillar - b.pillar);
}

const pick = (item: PillarLink) => ({ confidence: item.confidence, requiresHumanArbitration: item.requiresHumanArbitration });

export const voiceinsightPillarIds = Object.keys(labels) as VoiceinsightPillarId[];
