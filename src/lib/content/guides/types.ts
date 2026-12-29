export type Faq = { question: string; answer: string };

export type Topic =
  | 'acne'
  | 'scars'
  | 'pigmentation'
  | 'peels'
  | 'q-switched'
  | 'laser-hair'
  | 'hair'
  | 'scalp'
  | 'hydrafacial'
  | 'rejuvenation'
  | 'tightening'
  | 'bridal'
  | 'dry-skin'
  | 'eczema'
  | 'psoriasis'
  | 'dark-circles'
  | 'rosacea'
  | 'vitiligo'
  | 'allergy'
  | 'fungal'
  | 'moles';

export interface GuideTable {
  caption: string;
  columns: string[];
  /** One array per row. The first cell is rendered as the row header. */
  rows: string[][];
  note?: string;
}

export interface GuideSection {
  heading: string;
  paragraphs?: string[];
  bullets?: string[];
  table?: GuideTable;
}

export interface GuidePost {
  /** URL slug under /blog/ */
  slug: string;
  /** For <title>, without the brand suffix. */
  title: string;
  h1: string;
  /** Meta description, 70 to 160 characters. */
  description: string;
  /** Short link text for footers and related links. */
  label: string;
  topics: Topic[];
  /**
   * The searches and AI-chat questions this guide is written to answer.
   * Not rendered. Kept so nobody later writes a second page for the same
   * question.
   */
  answers: string[];

  /** 40 to 60 words. The whole answer, liftable on its own. */
  quickAnswer: string;
  /** Two-column facts shown under the answer. */
  keyFacts?: Array<[label: string, value: string]>;
  sections: GuideSection[];
  faqs: Faq[];
  references: { label: string; url: string }[];

  /** Site paths of the treatment pages this guide should link to. */
  treatmentPaths: string[];
  /** A row in lib/content/fees.ts whose fee line is shown under "At this clinic". */
  feePath?: string;

  /**
   * Two or three sentences in the doctor's own words: what she sees in
   * clinic, what patients most often get wrong. Only the doctor can write
   * this. It is the part of the page no other site has.
   */
  doctorNote: string | null;

  /**
   * 'reviewed': drafted by someone else, checked and approved by the doctor.
   * 'written':  the doctor rewrote it substantially and it is her text.
   * Decides the byline and who is named as author in the markup.
   */
  byline: 'reviewed' | 'written';
  /** True while any AI-drafted wording remains (NMC guideline, clause 7.2). */
  aiAssisted: boolean;

  /** ISO dates. Set both on the day the doctor approves the page. */
  datePublished: string | null;
  lastReviewed: string | null;

  /** false until the doctor has approved the text. The route returns 404 while false. */
  live: boolean;
  /** Questions only the clinic can answer. Empty this before going live. */
  confirm: string[];
}
