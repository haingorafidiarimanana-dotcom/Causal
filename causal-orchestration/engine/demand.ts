import type { NeedAssessment, Polarity, SatisfactionFamily, TensionFamily } from '../shared/types.ts';
import { lowerFirst } from '../shared/text.ts';

const tensionLabels: Record<TensionFamily, string> = {
  ego_defense_frustration: 'de la tension et le besoin de me protéger',
  peur_menace_vigilance: 'de l\'inquiétude et une vigilance constante',
  illusion_croyance_decalage: 'un décalage entre ce qui est attendu et ce qui se vit',
  epuisement_usure: 'de l\'usure et un manque de ressources',
};

const satisfactionLabels: Record<SatisfactionFamily, string> = {
  juste_compensation: 'le sentiment d\'une juste compensation',
  reconnaissance_equitable: 'de la reconnaissance',
  apaisement: 'de l\'apaisement',
};

const join = (items: string[]) => (items.length < 2 ? items.join('') : `${items.slice(0, -1).join(', ')} et ${items[items.length - 1]}`);

export function describeSentiment(polarity: Polarity, tension: readonly TensionFamily[], satisfaction: readonly SatisfactionFamily[]): string | null {
  if (polarity === 'tension' && tension.length) return `Je ressens ${join(tension.map((family) => tensionLabels[family]))}.`;
  if (polarity === 'satisfaction' && satisfaction.length) return `Je ressens ${join(satisfaction.map((family) => satisfactionLabels[family]))}.`;
  return null;
}

type DemandContext = {
  recipient?: string;
  facts: string | null;
  polarity: Polarity;
  tension: readonly TensionFamily[];
  satisfaction: readonly SatisfactionFamily[];
  needs: NeedAssessment;
};

/** Synthèse OSB : une demande concrète, positive et négociable qui reprend Observation, Sentiment clarifié et Besoin. */
export function buildDemand({ recipient, facts, polarity, tension, satisfaction, needs }: DemandContext): string | null {
  if (!facts && polarity === 'neutral') return null;
  const name = recipient?.trim();
  const opener = name ? `${name}, est-ce que tu peux` : 'Est-ce que tu peux';
  const values = join(needs.levelB.values.slice(0, 3).map(lowerFirst));
  const sentiment = describeSentiment(polarity, tension, satisfaction);
  const context = [facts && `Ce constat : ${facts}.`, sentiment].filter(Boolean).join(' ');

  if (polarity === 'satisfaction') {
    return `${context} ${opener} continuer ainsi et convenir avec moi de ce qui permet de préserver ${values || 'cette dynamique'} ?`.trim();
  }
  return `${context} ${opener} convenir avec moi d'une règle simple qui rétablisse ${values || 'un cadre clair pour nous deux'}, que nous réévaluerons ensemble ?`.trim();
}
