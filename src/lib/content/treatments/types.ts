import type { Faq } from '../guides/types';

export type Crumb = { name: string; path: string };

export interface TreatmentSection {
  heading: string;
  paragraphs?: string[];
  bullets?: string[];
}

export interface TreatmentContent {
  path: string;
  /** For <title>, without the brand suffix. */
  title: string;
  h1: string;
  /** Meta description, 70 to 160 characters. */
  description: string;
  kind: 'procedure' | 'condition';
  crumbs: Crumb[];
  /** 40 to 60 words. The answer a patient or an answer engine can lift whole. */
  directAnswer: string;
  sections: TreatmentSection[];
  faqs: Faq[];
  references: { label: string; url: string }[];
  /** ISO date of the doctor's last review. */
  lastReviewed: string;
  /** false until the doctor approves the text; see isPublished(). */
  live: boolean;
  /** True while any part of the text was drafted with an AI tool (NMC clause 7.2). */
  aiAssisted: boolean;
  /**
   * Open questions for the clinic. The page must stay `live: false` in
   * lib/content/registry.ts until this array is empty and the doctor has
   * approved the text.
   */
  confirm: string[];
}
