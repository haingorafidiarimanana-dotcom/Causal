export const normalize = (value: string) =>
  value.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[’‘]/g, '\'');

export const splitClauses = (value: string) => value.split(/[,;.!?…]\s*|\n+/).map((part) => part.trim()).filter(Boolean);

const escapeRegExp = (value: string) => value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

/** Correspondance sur mot entier ou expression normalisée (accents et casse ignorés), avec flexions courantes : pluriel (s, x) et féminin (e, es). */
export function hasTerm(normalizedText: string, term: string): boolean {
  return new RegExp(`(^|[^a-z0-9])${escapeRegExp(normalize(term).trim())}(s|x|e|es)?(?![a-z0-9])`).test(normalizedText);
}

export const lowerFirst = (value: string) => value.charAt(0).toLowerCase() + value.slice(1);
export const sentence = (value: string) => (/[.!?]$/.test(value) ? value : `${value}.`);
export const clamp = (value: number, min: number, max: number) => Math.min(max, Math.max(min, value));

const factPrefix = /^(je constate|je remarque|j'ai constate|j'ai remarque|j'observe)(,| que| qu')?\s*/i;
const negatedAction = /^je ne (les|le|la|l')\s?ai pas/;

/** Rend les clauses factuelles objectives : retire « je constate que » et fusionne « je ne les ai pas demandé ». */
export function rewriteFacts(clauses: readonly string[]): string[] {
  const facts: string[] = [];
  for (const clause of clauses) {
    const negation = negatedAction.exec(normalize(clause));
    if (negation && facts.length) {
      const participle = clause.trim().split(/\s+/).pop()!;
      facts[facts.length - 1] += negation[1] === 'les'
        ? ` sans que je les aie ${participle.endsWith('s') ? participle : `${participle}s`}`
        : ` sans que je l'aie ${participle}`;
    } else {
      facts.push(lowerFirst(clause.replace(factPrefix, '')));
    }
  }
  return facts;
}
