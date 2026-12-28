/**
 * Reviews for the «Відгуки» wall (variant A from the canvas, Ітерація 4).
 * Fill in `text`, `client`, `project` and `year` with REAL reviews only.
 * `highlight` is an exact phrase from `text` that gets the lime marker.
 * While `text` is empty the card shows a grey placeholder `lines` long (1 = one sentence, 5 = a long review).
 * `freelance: true` marks reviews from before BornUp (tag «До BornUp»).
 */
export type Review = {
  text?: string;
  highlight?: string;
  client?: string;
  project?: string;
  year?: string;
  freelance?: boolean;
  lines: 1 | 2 | 3 | 4 | 5;
};

const LENGTHS: Review["lines"][] = [3, 1, 5, 2, 1, 4, 2, 5, 1, 3, 1, 2, 4, 1, 3, 5, 2, 1, 4, 2, 1, 3, 5, 1];

export const REVIEWS: Review[] = LENGTHS.map((lines) => ({ lines, freelance: true }));
