import { TreatmentContentPage, treatmentMeta } from '@/components/brand/TreatmentContentPage';
import { wartSkinTag } from '@/lib/content/treatments/wart-skin-tag-removal';

export const metadata = treatmentMeta(wartSkinTag);

export default function Page() {
  return <TreatmentContentPage t={wartSkinTag} photo="/images/melasma_consultation_new.jpg" />;
}
