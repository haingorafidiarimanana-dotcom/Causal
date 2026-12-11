import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import type { Referential } from './types.ts';

export const DEFAULT_REFERENTIAL_PATH = fileURLToPath(
  new URL('../../.agent/skills/tc-arch-001-causal-system-architecture/references/osbd_maister_thermostat.json', import.meta.url),
);

export function validateReferential(data: Referential): Referential {
  if (data.maister_pillars?.length !== 9) throw new Error('Référentiel invalide : 9 piliers Maister attendus.');
  data.maister_pillars.forEach((pillar, index) => {
    if (pillar.id !== index + 1) throw new Error(`Référentiel invalide : pilier ${index + 1} attendu, reçu ${pillar.id}.`);
    if (!pillar.reinforcing_pillars.every((id) => id >= 1 && id <= 9 && id !== pillar.id)) throw new Error(`Référentiel invalide : reinforcing_pillars du pilier ${pillar.id}.`);
  });
  const coreValues = ['sécurité psychologique', 'respect', 'honneur', 'ambition', 'autonomie', 'enthousiasme'];
  if (!coreValues.every((value) => data.personal_values?.includes(value))) throw new Error('Référentiel invalide : les 6 valeurs personnelles de base sont requises.');
  const range = data.figure_7_thermostat?.consistency_multiplier_range;
  if (!range || !(range.min < range.baseline && range.baseline < range.max)) throw new Error('Référentiel invalide : plage du multiplicateur Figure 7.');
  if (!data.figure_7_thermostat.temperature_bands?.length) throw new Error('Référentiel invalide : bandes de température manquantes.');
  return data;
}

export function loadReferential(path: string = DEFAULT_REFERENTIAL_PATH): Referential {
  return validateReferential(JSON.parse(readFileSync(path, 'utf8')) as Referential);
}
