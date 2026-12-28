import { site } from '@/lib/site';

export function ContactQrPanel({
  compact = false,
}: {
  compact?: boolean;
}) {
  return (
    <section aria-labelledby="medicare-contact-links-heading">
      <h2 id="medicare-contact-links-heading">Scan with your phone</h2>
      <p className="ms-muted">Open the clinic&rsquo;s WhatsApp or directions on another phone.</p>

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
          </figcaption>
        </figure>
      </div>

      <p className="ms-side-note">
        WhatsApp is for appointment enquiries. Avoid sharing sensitive medical information in initial messages. The clinic confirms appointment availability.
      </p>
    </section>
  );
}

