import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { meta } from '@/lib/metadata';
import { indexingEnabled, site } from '@/lib/site';
import { guidesForTreatment } from '@/lib/content/guides/related';
import { isPublished } from '@/lib/content/treatments';
import type { TreatmentContent } from '@/lib/content/treatments/types';
import { ContentPage } from './ContentPage';

export const treatmentMeta = (t: TreatmentContent): Metadata =>
  meta(`${t.title} | Medicare Skin Clinic`, t.description, t.path, isPublished(t));

export function TreatmentContentPage({ t, photo }: { t: TreatmentContent; photo: string }) {
  if (!isPublished(t) && indexingEnabled()) notFound();
  return (
    <ContentPage
      path={t.path} h1={t.h1} label={t.crumbs.at(-1)!.name} eyebrow="Treatment" description={t.description}
      parent={{ name: 'Treatments', path: '/treatments/' }} answer={t.directAnswer} sections={t.sections} faqs={t.faqs}
      references={t.references} photo={photo} aiAssisted={t.aiAssisted} reviewed={isPublished(t) ? t.lastReviewed : null}
      links={{ heading: 'Patient guides', items: guidesForTreatment(t.path) }}
      schema={{ '@type': 'MedicalProcedure', name: t.h1, description: t.directAnswer, url: `${site.url}${t.path}` }}
    />
  );
}
