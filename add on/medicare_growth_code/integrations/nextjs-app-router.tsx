/** Next.js App Router integration example: use existing CMS data and reviewed content, not client-side-only rendering.
 * Place in app/treatments/skin/acne-scar-treatment/page.tsx after confirming the project's actual route structure.
 * Copy generated approved index.html article markup into the existing server component, or use the generated files as a static deployment.
 * This component accepts already approved server-side content and does not invent clinic facts.
 */
import type { Metadata } from 'next';
import type { ReactNode } from 'react';
export type ReviewedPage = {
  canonical: string; title: string; description: string; image: string; imageAlt: string;
  h1: string; doctor: string; credentials: string; reviewedOn: string;
  bookingUrl: string; phone: string; whatsapp: string; whatsappUrl: string; mapsUrl: string; schema: Record<string, unknown>;
  article: ReactNode;
};
export function pageMetadata(p: ReviewedPage): Metadata {
  return { title: p.title, description: p.description, alternates: { canonical: p.canonical },
    robots: { index: true, follow: true },
    openGraph: { type: 'website', locale: 'en_IN', siteName: 'Medicare Skin and Cosmetic Clinic', url: p.canonical,
      title: p.title, description: p.description, images: [{ url: p.image, alt: p.imageAlt }] },
    twitter: { card: 'summary_large_image', title: p.title, description: p.description, images: [p.image] } };
}
export function ReviewedTreatmentPage({ page: p }: {page: ReviewedPage}) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(p.reviewedOn) || !/^\+91\d{10}$/.test(p.phone) || !/^91\d{10}$/.test(p.whatsapp)) throw new Error('Clinical sign-off and verified clinic contacts required');
  const wa = p.whatsappUrl;
  if (wa !== 'https://wa.me/' + p.whatsapp || !/^https:\/\/maps\.app\.goo\.gl\//.test(p.mapsUrl)) throw new Error('Verify the official contact links');
  return <><a className="skip" href="#main">Skip to main content</a><header className="site-header"><nav className="container" aria-label="Primary"><a href="/">Medicare Skin</a><a href="/treatments">Treatments</a></nav></header><main className="container" id="main"><article><header className="hero"><h1>{p.h1}</h1><p>{p.description}</p></header><section className="review" aria-label="Clinical review"><strong>Medically reviewed by {p.doctor}</strong><p>{p.credentials} · <time dateTime={p.reviewedOn}>{p.reviewedOn}</time></p><a href="/doctors/dr-sujay-m">Doctor profile</a></section>{p.article}</article><aside className="panel"><h2>Request a consultation</h2><p>Clinic staff confirm appointments. Do not send sensitive medical information in initial messages.</p><a className="button" href={p.bookingUrl || "/book-appointment"}>Request appointment</a><div className="contact-actions"><a className="button secondary" href={wa}>WhatsApp</a><a className="button secondary" href={p.mapsUrl}>Directions</a></div></aside></main><footer className="site-footer"><a href="/editorial-policy">Editorial policy</a></footer><div className="sticky-cta"><a className="button secondary" href={'tel:'+p.phone}>Call</a><a className="button secondary" href={wa}>WhatsApp</a><a className="button secondary" href={p.mapsUrl}>Directions</a><a className="button" href={p.bookingUrl || "/book-appointment"}>Appointment</a></div><script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(p.schema).replace(/</g,'\\u003c')}} /></>;
}
