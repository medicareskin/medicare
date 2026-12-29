import { hifuRf } from './hifu-rf-skin-tightening';
import { wartSkinTag } from './wart-skin-tag-removal';
import type { TreatmentContent } from './types';

/** Pages written for the clinic that wait for the doctor's approval. */
export const draftTreatments: TreatmentContent[] = [hifuRf, wartSkinTag];

/** Public only when switched on and every clinic question is answered. */
export const isPublished = (t: TreatmentContent) => t.live && t.confirm.length === 0;
