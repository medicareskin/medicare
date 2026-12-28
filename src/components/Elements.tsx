import Link from 'next/link';
import Image from 'next/image';
import { mapUrl, site, waLink } from '@/lib/site';

export function SectionHeading({
  label,
  title,
  description
}: {
  label: string;
  title: string;
  description?: string;
}) {
  return (
    <div className="section-heading">
      <p className="eyebrow-pill">{label}</p>
      <h2>{title}</h2>
      {description && <p className="section-lede">{description}</p>}
    </div>
  );
}

export function CTA({
  title = 'Book a skin, hair or nail consultation',
  description = 'Consult with Dr. Sujay M (MBBS, DDVL) for an individual clinical assessment and transparent discussion of treatment options.'
}: {
  title?: string;
  description?: string;
}) {
  return (
    <section className="cta-panel" aria-label="Book your consultation">
      <div className="cta-content">
        <span className="eyebrow-pill">YOUR NEXT STEP</span>
        <h2>{title}</h2>
        <p>{description}</p>
        <div className="buttons">
          <Link className="btn primary" href="/book-appointment/">
            Request a Consultation →
          </Link>
          <a className="btn outline" href={`tel:${site.phoneE164}`}>
            Call {site.phoneDisplay}
          </a>
        </div>
      </div>
      <div className="cta-clinic-badge" aria-label="Medicare Skin &amp; Cosmetic Clinic">
        <img
          src="/images/imageye___-_imgi_1_cropped-Medicare-Logo.webp"
          alt="Medicare Skin &amp; Cosmetic Clinic Logo"
          className="cta-brand-logo-img"
          width={150}
          height={54}
        />
        <div className="badge-text-box">
          <strong>Medicare Skin</strong>
          <small>Yelachenahalli Metro</small>
        </div>
      </div>
    </section>
  );
}

export function Breadcrumbs({ items }: { items: { label: string; href: string }[] }) {
  return (
    <nav className="breadcrumbs-nav" aria-label="Breadcrumb">
      {items.map((x, i) => (
        <span key={x.href} className="breadcrumb-item">
          {i > 0 && <span className="breadcrumb-separator" aria-hidden="true"> / </span>}
          <Link href={x.href} className="breadcrumb-link">
            {x.label}
          </Link>
        </span>
      ))}
    </nav>
  );
}

export const CATEGORY_PHOTO: Record<string, string> = {
  Skin: '/images/cat_skin_care.jpg',
  Hair: '/images/cat_hair_care.jpg',
  Laser: '/images/hero_banner_laser.webp',
  Aesthetics: '/images/glass_skin_radiance.jpg',
  'Medical Dermatology': '/images/melasma_consultation_new.jpg',
};

/** Photograph for a treatment page, by category, in the brand's arch frame. Illustrative only. */
export function PhotoSlot({ category, alt }: { category: string; alt: string }) {
  return (
    <figure className="ms ms-doctor__media">
      <div className="ms-arch">
        <Image src={CATEGORY_PHOTO[category] ?? CATEGORY_PHOTO.Skin} alt={alt} fill sizes="(min-width: 900px) 420px, 100vw" />
      </div>
    </figure>
  );
}

export function ContactStrip() {
  return (
    <div className="ms ms-hero__actions">
      <a href={`tel:${site.phoneE164}`} className="ms-link-icon ms-link-quiet">
        Call {site.phoneDisplay}
      </a>
      <a
        target="_blank"
        rel="noopener noreferrer"
        href={waLink('Hello Medicare Skin, I would like to enquire about a consultation.')}
        className="ms-link-icon ms-link-quiet"
      >
        WhatsApp Enquiry ↗
      </a>
      <a target="_blank" rel="noopener noreferrer" href={mapUrl} className="ms-link-icon ms-link-quiet">
        Clinic Directions ↗
      </a>
    </div>
  );
}
