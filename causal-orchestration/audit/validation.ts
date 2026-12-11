import type { OsbdDraft, PillarId, Referential } from '../shared/types.ts';
import { assessNeeds } from '../maister/needs.ts';

export type Corrections = { pillar?: PillarId; demande?: string };

type Persist = (draft: OsbdDraft) => Promise<void>;

/** File de validation humaine : aucun brouillon n'est enregistrable tant qu'un relecteur nommé ne l'a pas approuvé. */
export class ValidationQueue {
  private readonly drafts = new Map<string, OsbdDraft>();
  private readonly recorded = new Set<string>();

  private readonly referential: Referential;
  private readonly clock: () => Date;

  constructor(referential: Referential, clock: () => Date = () => new Date()) {
    this.referential = referential;
    this.clock = clock;
  }

  submit(draft: OsbdDraft): void {
    if (draft.validation.status !== 'pending_validation') throw new Error('Seul un brouillon en attente de validation peut être soumis.');
    this.drafts.set(draft.id, draft);
  }

  private pending(id: string, reviewer: string): OsbdDraft {
    const draft = this.drafts.get(id);
    if (!draft) throw new Error(`Brouillon inconnu : ${id}.`);
    if (draft.validation.status !== 'pending_validation') throw new Error(`Brouillon déjà traité : ${draft.validation.status}.`);
    if (!reviewer.trim()) throw new Error('Un relecteur identifié est obligatoire.');
    return draft;
  }

  /** Approuve, avec correction humaine optionnelle du pilier (niveau B recalculé) ou de la demande. */
  approve(id: string, reviewer: string, corrections: Corrections = {}): OsbdDraft {
    const draft = this.pending(id, reviewer);
    const pillar = corrections.pillar ?? draft.observation.qualification.pillar;
    const sentiment = { polarity: draft.polarity, tensionFamilies: draft.sentiment.tensionFamilies, satisfactionFamilies: draft.sentiment.satisfactionFamilies, complacencyRisk: draft.complacencyRisk, lightVigilance: draft.lightVigilance, emotionClauses: [], factClauses: [] };
    const approved: OsbdDraft = {
      ...draft,
      observation: { ...draft.observation, qualification: { ...draft.observation.qualification, pillar, ambiguous: corrections.pillar ? false : draft.observation.qualification.ambiguous } },
      besoin: corrections.pillar ? assessNeeds(sentiment, pillar, this.referential) : draft.besoin,
      demande: corrections.demande ?? draft.demande,
      validation: { status: 'approved', reviewer: reviewer.trim(), decidedAt: this.clock().toISOString() },
    };
    this.drafts.set(id, approved);
    return approved;
  }

  reject(id: string, reviewer: string, reason: string): OsbdDraft {
    const draft = this.pending(id, reviewer);
    const rejected: OsbdDraft = { ...draft, validation: { status: 'rejected', reviewer: reviewer.trim(), reason, decidedAt: this.clock().toISOString() } };
    this.drafts.set(id, rejected);
    return rejected;
  }

  all(): OsbdDraft[] {
    return [...this.drafts.values()];
  }

  /** Enregistrement final : refusé si le brouillon n'est pas approuvé ou déjà enregistré. */
  async record(id: string, persist: Persist): Promise<void> {
    const draft = this.drafts.get(id);
    if (draft?.validation.status !== 'approved') throw new Error('Enregistrement refusé : validation humaine requise.');
    if (this.recorded.has(id)) throw new Error('Brouillon déjà enregistré.');
    await persist(draft);
    this.recorded.add(id);
  }
}
