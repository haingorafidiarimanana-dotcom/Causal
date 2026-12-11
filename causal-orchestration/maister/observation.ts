import type { ObservationQualification, PillarId, PillarRanking, Referential } from '../shared/types.ts';
import { hasTerm, normalize } from '../shared/text.ts';

/** Reformulations factuelles équivalentes à un mot-clé du référentiel (ex. « sans que je l'aie demandé » = « non demandé »). */
const factAliases: ReadonlyArray<readonly [RegExp, string]> = [
  [/sans que je (les |le |la |l')?\w+ demand|pas demand/, 'non demandé'],
];

/** Rattache les faits observables aux piliers de Maister ; un mot-clé composé pèse autant que son nombre de mots. */
export function qualifyObservation(facts: readonly string[], referential: Referential): ObservationQualification {
  const normalized = normalize(facts.join(' '));
  const text = factAliases.reduce((acc, [pattern, alias]) => (pattern.test(acc) ? `${acc} ${normalize(alias)}` : acc), normalized);

  const ranking: PillarRanking[] = referential.maister_pillars
    .map((pillar) => {
      const matched = pillar.observation_keywords.filter((keyword) => hasTerm(text, keyword));
      return { pillar: pillar.id as PillarId, matched, score: matched.reduce((sum, keyword) => sum + keyword.trim().split(/\s+/).length, 0) };
    })
    .filter((item) => item.score > 0)
    .sort((a, b) => b.score - a.score || a.pillar - b.pillar);

  return {
    pillar: ranking[0]?.pillar ?? null,
    ranking,
    ambiguous: ranking.length > 1 && ranking[0].score === ranking[1].score,
  };
}
