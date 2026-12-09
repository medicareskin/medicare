import { mapUrl } from '@/lib/site';

/**
 * Patient reviews: link to the clinic's public Google profile instead of
 * showing testimonials on the site. The NMC Guidelines on Ethical Advertising
 * (6 Oct 2026) bar promoting patient testimonials, success stories, ratings
 * and patient counts. Do not copy, edit or write reviews here.
 * See docs/fix-kit/D-Content-and-compliance/claims-rewrite.md.
 */
export function PatientExperiences() {
  return (
    <section className="patient-experiences-section" id="reviews" aria-labelledby="reviews-heading">
      <div className="container">
        <div className="experiences-header-row">
          <div className="experiences-title-block">
            <span className="eyebrow-pill">PATIENT REVIEWS</span>
            <h2 className="experiences-headline" id="reviews-heading">Read patient reviews on Google</h2>
            <p className="experiences-subheadline">
              Reviews are written by patients on the clinic&apos;s public Google profile. We do not copy,
              edit or select them for this website, so please read them there.
            </p>
          </div>

          <div className="experiences-controls-block">
            <div className="google-verified-badge">
              <span className="google-g-icon" aria-hidden="true">
                G
              </span>
              <div>
                <strong className="google-badge-title">Medicare Skin &amp; Cosmetic Clinic on Google</strong>
                <div>
                  <a href={mapUrl} target="_blank" rel="noopener noreferrer" className="google-reviews-link">
                    Open reviews on Google Maps ↗
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="experiences-trust-strip">
          <div className="trust-strip-item">
            <strong>In practice</strong>
            <span>Since 2005</span>
          </div>
          <div className="trust-strip-divider" aria-hidden="true" />
          <div className="trust-strip-item">
            <strong>Personalised</strong>
            <span>Assessment</span>
          </div>
          <div className="trust-strip-divider" aria-hidden="true" />
          <div className="trust-strip-item">
            <strong>Near Yelachenahalli</strong>
            <span>Metro Station</span>
          </div>
          <div className="trust-strip-divider" aria-hidden="true" />
          <div className="trust-strip-item">
            <strong>Fees and risks</strong>
            <span>Explained before treatment</span>
          </div>
        </div>
      </div>
    </section>
  );
}

export default PatientExperiences;
