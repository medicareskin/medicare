import { TreatmentContentPage, treatmentMeta } from '@/components/brand/TreatmentContentPage';
import { hifuRf } from '@/lib/content/treatments/hifu-rf-skin-tightening';

export const metadata = treatmentMeta(hifuRf);

export default function Page() {
  return <TreatmentContentPage t={hifuRf} photo="/images/glass_skin_radiance.jpg" />;
}
