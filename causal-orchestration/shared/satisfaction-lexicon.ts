import type { SatisfactionFamily } from './types.ts';

/** Polarité « satisfaction » : absente du référentiel JSON, complétée ici sans le modifier. */
export const satisfactionLexicon: Record<SatisfactionFamily, string[]> = {
  juste_compensation: [
    'juste compensation', 'rémunération équitable', 'équitable', 'à sa juste valeur', 'bien rémunéré', 'justement rémunéré', 'juste rémunération',
    'rétribué', 'contrepartie juste', 'proportionné', 'prime méritée', 'augmentation obtenue',
  ],
  reconnaissance_equitable: [
    'reconnu', 'reconnaissance', 'valorisé', 'remercié', 'félicité', 'apprécié', 'considéré', 'mérité', 'respecté',
  ],
  apaisement: ['apaisé', 'satisfait', 'serein', 'soulagé', 'rassuré', 'tranquille', 'confiant', 'détendu', 'en paix', 'à l\'aise'],
};

/** Formules automatiques qui signalent une illusion de complaisance plutôt qu'une satisfaction réelle (vigilance Figure 7). */
export const complacencyMarkers: string[] = [
  'tout va bien', 'rien à signaler', 'comme d\'habitude', 'pas de problème', 'évidemment', 'naturellement',
  'de toute façon', 'on verra', 'ça ira', 'ça passe',
];
