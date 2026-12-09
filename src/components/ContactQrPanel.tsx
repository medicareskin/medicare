import { site } from '@/lib/site';

export function ContactQrPanel({
  compact = false,
}: {
  compact?: boolean;
}) {
  return (
    <section
      className="contact-qr-panel card"
      aria-labelledby="medicare-contact-links-heading"
    >
      <div className="contact-qr-header">
        <span className="eyebrow-pill">DIRECT CLINIC ACCESS · QR &amp; LINKS</span>
        <h2 id="medicare-contact-links-heading">
          Contact Medicare Skin and Cosmetic Clinic
        </h2>
        <p className="muted">
          Dr. (Mrs.) Sujay M · MBBS, DDVL · Dermatologist &amp; Cosmetologist · Yelachenahalli, Bengaluru
        </p>
      </div>

      <div className="contact-actions">
        <a className="btn primary" href={`tel:${site.phoneE164}`}>
          Call {site.phoneDisplay}
        </a>
        <a
          className="btn outline"
          href={site.whatsappDirectUrl}
          target="_blank"
          rel="noopener noreferrer"
        >
          WhatsApp
        </a>
        <a
          className="btn outline"
          href={site.mapsDirectUrl}
          target="_blank"
          rel="noopener noreferrer"
        >
          Directions
        </a>
      </div>

      <div
        className={`contact-qr-grid${compact ? ' compact' : ''}`}
        aria-label="Scan clinic contact QR codes"
      >
        <figure className="contact-qr">
          <a
            href={site.whatsappDirectUrl}
            target="_blank"
            rel="noopener noreferrer"
          >
            <img
              src="/assets/qr/whatsapp.png"
              width={180}
              height={180}
              alt="Scan to open clinic WhatsApp"
              loading="lazy"
              decoding="async"
            />
          </a>
          <figcaption>
            <a
              href={site.whatsappDirectUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              WhatsApp enquiries
            </a>
            <br />
            <span>Scan with your phone camera or tap the link.</span>
          </figcaption>
        </figure>

        <figure className="contact-qr">
          <a
            href={site.mapsDirectUrl}
            target="_blank"
            rel="noopener noreferrer"
          >
            <img
              src="/assets/qr/google-maps.png"
              width={180}
              height={180}
              alt="Scan to open clinic directions"
              loading="lazy"
              decoding="async"
            />
          </a>
          <figcaption>
            <a
              href={site.mapsDirectUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              Google Maps directions
            </a>
            <br />
            <span>Scan with your phone camera or tap the link.</span>
          </figcaption>
        </figure>
      </div>

      <p className="micro muted" style={{ marginTop: '12px', marginBottom: 0 }}>
        WhatsApp is for appointment enquiries. Avoid sharing sensitive medical information in initial messages. The clinic confirms appointment availability.
      </p>
    </section>
  );
}

