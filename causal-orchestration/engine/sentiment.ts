import type { Referential, SatisfactionFamily, SentimentAnalysis, TensionFamily } from '../shared/types.ts';
import { complacencyMarkers, satisfactionLexicon } from '../shared/satisfaction-lexicon.ts';
import { hasTerm, normalize, splitClauses } from '../shared/text.ts';

const genericEmotionMarkers = ['je me sens', 'j\'ai l\'impression', 'tout le temps', 'je dois me', 'ca m\'agace'];
const negation = /\b(pas|jamais|plus|manque|sans|mal)\b|\bn'/;
/** Mots sensibles : signal de vigilance légère, jamais une tension à eux seuls (ils sont exclus des lexiques de tension). */
const lightVigilanceTerms = ['tension', 'pression', 'stress'];

/**
 * Détecte la polarité du Sentiment et sépare les clauses émotionnelles des faits bruts.
 * Un terme de satisfaction nié (« pas reconnu ») est traité comme une tension ego/défense.
 */
export function analyzeSentiment(text: string, referential: Referential): SentimentAnalysis {
  const tension = new Set<TensionFamily>();
  const satisfaction = new Set<SatisfactionFamily>();
  const emotionClauses: string[] = [];
  const factClauses: string[] = [];
  let tensionHits = 0;
  let satisfactionHits = 0;
  let complacencyHit = false;
  let lightHit = false;

  for (const clause of splitClauses(text)) {
    const normalized = normalize(clause);
    let emotional = genericEmotionMarkers.some((marker) => normalized.includes(marker));
    if (lightVigilanceTerms.some((term) => hasTerm(normalized, term))) lightHit = true;

    for (const [family, terms] of Object.entries(referential.sentiment_lexicons) as [TensionFamily, string[]][]) {
      const hits = terms.filter((term) => !lightVigilanceTerms.includes(normalize(term)) && hasTerm(normalized, term)).length;
      if (hits) { tension.add(family); tensionHits += hits; emotional = true; }
    }
    for (const [family, terms] of Object.entries(satisfactionLexicon) as [SatisfactionFamily, string[]][]) {
      const hits = terms.filter((term) => hasTerm(normalized, term)).length;
      if (!hits) continue;
      emotional = true;
      if (negation.test(normalized)) { tension.add('ego_defense_frustration'); tensionHits += hits; }
      else { satisfaction.add(family); satisfactionHits += hits; }
    }
    if (complacencyMarkers.some((marker) => hasTerm(normalized, marker))) { complacencyHit = true; emotional = true; }

    (emotional ? emotionClauses : factClauses).push(clause);
  }

  const polarity = tensionHits === 0 && satisfactionHits === 0 ? 'neutral' : tensionHits >= satisfactionHits ? 'tension' : 'satisfaction';
  return {
    polarity,
    tensionFamilies: polarity === 'tension' ? [...tension] : [],
    satisfactionFamilies: polarity === 'satisfaction' ? [...satisfaction] : [],
    complacencyRisk: polarity === 'satisfaction' && (complacencyHit || factClauses.length === 0),
    lightVigilance: lightHit && tensionHits === 0,
    emotionClauses,
    factClauses,
  };
}
