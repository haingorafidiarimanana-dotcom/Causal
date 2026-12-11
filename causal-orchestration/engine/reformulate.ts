import { randomUUID } from 'node:crypto';
import type { ConductiveInput, OsbdDraft, Referential } from '../shared/types.ts';
import { rewriteFacts, sentence } from '../shared/text.ts';
import { qualifyObservation } from '../maister/observation.ts';
import { assessNeeds } from '../maister/needs.ts';
import { analyzeSentiment } from './sentiment.ts';
import { buildDemand, describeSentiment } from './demand.ts';

type Options = { id?: string; now?: Date };

/**
 * Pipeline OSBD en 4 étapes : Sentiment (polarité) → Observation (9 piliers) → Besoin (niveaux A et B) → Demande (synthèse OSB).
 * Le brouillon produit est toujours `pending_validation` : rien n'est enregistré sans validation humaine.
 */
export function reformulate(input: ConductiveInput, referential: Referential, options: Options = {}): OsbdDraft {
  const sentiment = analyzeSentiment(input.text, referential);
  const facts = rewriteFacts(sentiment.factClauses);
  const qualification = qualifyObservation(facts, referential);
  const needs = assessNeeds(sentiment, qualification.pillar, referential);
  const factsText = facts.join(' ; ') || null;
  const recipient = input.recipient?.trim();

  return {
    id: options.id ?? randomUUID(),
    input,
    polarity: sentiment.polarity,
    complacencyRisk: sentiment.complacencyRisk,
    lightVigilance: sentiment.lightVigilance,
    observation: {
      text: factsText && sentence(recipient ? `${recipient}, j'ai remarqué que ${factsText}` : `J'ai remarqué que ${factsText}`),
      qualification,
    },
    sentiment: {
      text: describeSentiment(sentiment.polarity, sentiment.tensionFamilies, sentiment.satisfactionFamilies)
        ?? (sentiment.lightVigilance ? 'Je ressens une légère vigilance.' : null),
      tensionFamilies: sentiment.tensionFamilies,
      satisfactionFamilies: sentiment.satisfactionFamilies,
    },
    besoin: needs,
    demande: buildDemand({
      recipient,
      facts: factsText,
      polarity: sentiment.polarity,
      tension: sentiment.tensionFamilies,
      satisfaction: sentiment.satisfactionFamilies,
      needs,
    }),
    validation: { status: 'pending_validation' },
    createdAt: (options.now ?? new Date()).toISOString(),
  };
}
