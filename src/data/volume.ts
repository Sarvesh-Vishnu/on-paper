// Volume I as data — the essay index and its status live here, not in markup,
// so adding an essay or flipping a status is a one-line change.
//
// Status → affordance mapping (rendered in index.astro):
//   live         → the whole row is a link, with a "Read →" affordance
//   in-progress  → clay "In draft" pill (not a link)
//   coming       → outline "Researching" pill (not a link)
// Dec 2026: upcoming rows are shown (not clickable) with a one-line idea
// from each draft's thesis, with no figures from unpublished drafts.
// Only `live` rows link out.

export type Status = 'live' | 'in-progress' | 'coming';
export type Accent = 'water' | 'clay' | 'ink' | 'haze';

interface EssayBase {
  /** Two-digit index, e.g. "01". */
  n: string;
  /** Resource name; the title renders as `{name} on Paper`. */
  name: string;
  /** One-line dek shown under the title. */
  dek: string;
  /** Drives the index-number colour and the italic " on " separator colour. */
  accent: Accent;
}

/**
 * Discriminated on `status`: a `live` essay links out and therefore MUST carry
 * an `href`; a `coming` / `in-progress` essay must NOT. The compiler enforces
 * this, so the render guard can narrow on `status` alone.
 */
export type Essay =
  | (EssayBase & { status: 'live'; href: string })
  | (EssayBase & { status: 'in-progress' | 'coming'; href?: never });

/** Per-accent colours for the index number and the " on " separator. */
export const accentColors: Record<Accent, { index: string; sep: string }> = {
  water: { index: 'var(--water-deep)', sep: 'var(--water-deep)' },
  clay: { index: 'var(--clay-deep)', sep: 'var(--clay)' },
  ink: { index: 'var(--ink-faint)', sep: 'var(--ink-faint)' },
  // Air's ochre (its page re-points --water-deep to this value).
  haze: { index: 'oklch(0.43 0.085 62)', sep: 'oklch(0.43 0.085 62)' },
};

export const volumeOne: Essay[] = [
  {
    n: '01',
    name: 'Water',
    status: 'live',
    accent: 'water',
    href: 'water/',
    dek: 'The paper counts the tap. Nobody counts the water.',
  },
  {
    n: '02',
    name: 'Air',
    status: 'live',
    accent: 'haze',
    href: 'air/',
    dek: 'The paper counts the fires the satellite sees. The air keeps the rest.',
  },
  {
    n: '03',
    name: 'Oil',
    status: 'in-progress',
    accent: 'clay',
    dek: "The paper counts the connection and the price at the pump, then loses count of what a family keeps buying.",
  },
  {
    n: '04',
    name: 'Grain',
    status: 'in-progress',
    accent: 'ink',
    dek: "The paper counts the grain handed out, and has stopped counting what it does in a child’s body.",
  },
  {
    n: '05',
    name: 'Blood',
    status: 'in-progress',
    accent: 'ink',
    dek: "The paper counts cards and admissions, not whether a doctor, a medicine or a safe unit of blood is within reach.",
  },
  {
    n: '06',
    name: 'Ink',
    status: 'coming',
    accent: 'ink',
    dek: "The paper counts the child enrolled, not the child who can read.",
  },
];
