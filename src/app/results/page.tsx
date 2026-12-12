import Link from 'next/link';
import { meta } from '@/lib/metadata';
import { site, mapUrl } from '@/lib/site';

export const metadata = meta(
  'Dermatology Care at Medicare Skin & Cosmetic Clinic',
  'Medical, cosmetic and laser dermatology by Dr. Sujay M (MBBS, DDVL) near Yelachenahalli Metro, Kanakapura Road, Bengaluru.',
  '/results/'
);

export default function ResultsPage() {
  return (
    <div className="results-evidence-page">
      {/* ── 1. HERO SECTION (Image 1 Reference) ── */}
      <section className="results-hero-section">
        <div className="container results-hero-grid">
          <div className="results-hero-content">
            <span className="results-eyebrow-pill">EVIDENCE-BASED DERMATOLOGY</span>
            <h1 className="results-main-title">
              Advanced <span className="highlight-text">Dermatology Care</span> with a Personal Touch
            </h1>
            <p className="results-lead-desc">
              Specialized clinical consultations, surgical revision, and evidence-based laser care led by Dr. (Mrs.) Sujay M (MBBS, DDVL), Consultant Dermatologist &amp; Dermatosurgeon.
            </p>
            <div className="results-hero-actions">
              <Link href="/book-appointment/" className="btn primary results-primary-btn">
                <span>Book Consultation With Dr. Sujay →</span>
              </Link>
            </div>

            {/* Stats row */}
            <div className="results-stats-row">
              <div className="results-stat-box">
                <div className="stat-avatar-group">
                  <div className="stat-circle">KMC</div>
                </div>
                <div>
                  <strong>Registered Specialist</strong>
                  <small>Karnataka Medical Council</small>
                </div>
              </div>

              <div className="results-stat-box">
                <div className="stat-avatar-group">
                  <div className="stat-circle gold">18+</div>
                </div>
                <div>
                  <strong>18+ Years</strong>
                  <small>Dedicated Clinical Practice</small>
                </div>
              </div>
            </div>
          </div>

          <div className="results-hero-portrait-slot">
            <img
              src="/images/hero_skin_clinic_woman.jpg"
              alt="Dermatology care at Medicare Skin Clinic"
              className="results-hero-img"
            />
          </div>
        </div>

        {/* ── 7 Credential Badges Row (Image 1 Reference) ── */}
        <div className="container results-badges-container">
          <div className="results-doctor-badges-row">
            <div className="doc-badge-circle-item">
              <div className="badge-ring">
                <span className="badge-abbr">MBBS</span>
                <span className="badge-sub">DDVL</span>
              </div>
              <span className="badge-title">Qualified Dermatologist</span>
            </div>

            <div className="doc-badge-circle-item">
              <div className="badge-ring">
                <span className="badge-abbr">KMC</span>
                <span className="badge-sub">Regd.</span>
              </div>
              <span className="badge-title">Medical Council Registered</span>
            </div>

            <div className="doc-badge-circle-item">
              <div className="badge-ring">
                <span className="badge-abbr">BMCRI</span>
                <span className="badge-sub">2005</span>
              </div>
              <span className="badge-title">Bangalore Medical College</span>
            </div>

            <div className="doc-badge-circle-item">
              <div className="badge-ring gold">
                <span className="badge-abbr">KMC</span>
                <span className="badge-sub">63284</span>
              </div>
              <span className="badge-title">Medical Registration</span>
            </div>

            <div className="doc-badge-circle-item">
              <div className="badge-ring">
                <span className="badge-abbr">Dr.</span>
                <span className="badge-sub">Led</span>
              </div>
              <span className="badge-title">Direct Doctor Diagnosis</span>
            </div>

            <div className="doc-badge-circle-item">
              <div className="badge-ring gold">
                <span className="badge-abbr">18+</span>
                <span className="badge-sub">Years</span>
              </div>
              <span className="badge-title">South Bengaluru Practice</span>
            </div>
          </div>
        </div>
      </section>

      {/* ── 2. COMPREHENSIVE SKIN CARE SOLUTIONS (Image 1 3-Card Grid) ── */}
      <section className="comprehensive-solutions-section">
        <div className="container">
          <div className="section-head center">
            <span className="eyebrow-pill">CLINICAL DEPARTMENTS</span>
            <h2 className="section-title">Comprehensive Skin Care Solutions</h2>
            <p className="hero-lede center-block">
              Clinical dermatology, laser and procedural treatment by Dr. Sujay M, with settings adjusted for Indian skin types.
            </p>
          </div>

          <div className="comprehensive-cards-grid">
            {/* Card 1: Cosmetic Dermatology */}
            <Link href="/treatments/?category=Aesthetics" className="solution-visual-card">
              <img
                src="/images/hydrafacial_procedure.jpg"
                alt="Cosmetic Dermatology and HydraFacial at Medicare Skin"
                className="solution-card-bg"
              />
              <div className="solution-card-overlay">
                <div className="solution-card-top">
                  <span className="solution-card-tag">AESTHETICS &bull; HYDRAFACIAL</span>
                  <span className="solution-arrow-circle">↗</span>
                </div>
                <div className="solution-card-bottom">
                  <h3 className="solution-card-name">Cosmetic Dermatology</h3>
                  <p className="solution-card-desc">
                    Medical-grade HydraFacials, sequential chemical peels, and glow protocols to restore hydration.
                  </p>
                </div>
              </div>
            </Link>

            {/* Card 2: Medical Dermatology */}
            <Link href="/treatments/?category=Medical%20Dermatology" className="solution-visual-card">
              <img
                src="/images/hero_skin_clinic_woman.jpg"
                alt="Medical Dermatology and Doctor Care at Medicare Skin"
                className="solution-card-bg"
              />
              <div className="solution-card-overlay">
                <div className="solution-card-top">
                  <span className="solution-card-tag">DOCTOR-LED CARE &bull; KMC REGD</span>
                  <span className="solution-arrow-circle">↗</span>
                </div>
                <div className="solution-card-bottom">
                  <h3 className="solution-card-name">Medical Dermatology</h3>
                  <p className="solution-card-desc">
                    Root-cause clinical diagnosis for eczema, psoriasis, fungal allergies, vitiligo, and hair loss.
                  </p>
                </div>
              </div>
            </Link>

            {/* Card 3: Surgical Procedures */}
            <Link href="/treatments/?category=Laser" className="solution-visual-card">
              <img
                src="/images/q_switched_procedure.jpg"
                alt="Laser Surgery and Scar Procedures at Medicare Skin"
                className="solution-card-bg"
              />
              <div className="solution-card-overlay">
                <div className="solution-card-top">
                  <span className="solution-card-tag">LASERS &bull; DERMATOSURGERY</span>
                  <span className="solution-arrow-circle">↗</span>
                </div>
                <div className="solution-card-bottom">
                  <h3 className="solution-card-name">Laser &amp; Scar Surgery</h3>
                  <p className="solution-card-desc">
                    Subcision scar remodeling, microneedling RF, Q-switched laser toning, and diode hair reduction.
                  </p>
                </div>
              </div>
            </Link>
          </div>
        </div>
      </section>

      {/* ── 4. MEET DR. (MRS.) SUJAY M SPOTLIGHT (Image 1 Reference) ── */}
      <section className="doctor-spotlight-section">
        <div className="container">
          <div className="doctor-spotlight-card">
            <div className="doc-spotlight-photo-col">
              <img
                src="/images/dr_sujaya.jpeg"
                alt="Dr. (Mrs.) Sujay M MBBS DDVL Consultant Dermatologist"
                className="doc-spotlight-photo"
              />
              <div className="doc-spotlight-photo-badge">
                <strong>Dr. (Mrs.) Sujay M</strong>
                <span>MBBS, DDVL &bull; 18+ Yrs Exp</span>
              </div>
            </div>

            <div className="doc-spotlight-content-col">
              <div className="doc-spotlight-quote-box">
                <p className="doc-quote-text">
                  &ldquo;For over 18 years, our clinical focus across South Bengaluru has remained strictly medical: zero commission hand-offs, no unnecessary packages, and direct dermatologist supervision.&rdquo;
                </p>
              </div>

              <div className="doc-trust-pills-row">
                <span className="trust-check-chip">&bull; Direct Doctor Consultation</span>
                <span className="trust-check-chip">&bull; Risks Explained First</span>
                <span className="trust-check-chip">&bull; Ethical Prescriptions</span>
              </div>

              <div className="doc-spotlight-metrics-row">
                <div className="spotlight-metric">
                  <strong>18+</strong>
                  <span>Years Experience</span>
                </div>
                <div className="spotlight-metric-divider" />
                <div className="spotlight-metric">
                  <strong>One doctor</strong>
                  <span>For every consultation</span>
                </div>
                <div className="spotlight-metric-divider" />
                <div className="spotlight-metric">
                  <strong>BMCRI 2005</strong>
                  <span>PG Alumnus</span>
                </div>
              </div>

              <div className="doc-spotlight-actions">
                <Link href="/book-appointment/" className="btn primary">
                  Book In-Person Consultation With Dr. Sujay →
                </Link>
                <Link href="/doctors/dr-sujay-m/" className="btn outline">
                  Read Credentials &amp; Bio →
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── 5. THREE CONVENIENT TRANSIT ROUTES (Image 1 Reference) ── */}
      <section className="three-routes-section">
        <div className="container">
          <div className="section-head center">
            <span className="eyebrow-pill">CLINIC REACHABILITY</span>
            <h2 className="section-title">Three Convenient Ways to Reach Us</h2>
            <p className="hero-lede center-block">
              Conveniently located in South Bengaluru with direct transit and parking.
            </p>
          </div>

          <div className="routes-cards-grid">
            {/* Route 1 */}
            <div className="route-card">
              <div className="route-card-header">
                <span className="route-num">01</span>
                <h3>Yelachenahalli Metro</h3>
              </div>
              <p className="route-desc">
                Located directly opposite Yelachenahalli Metro Station Gate 2 (Green Line, Pillar 100). Under 2 minutes walk from train exit.
              </p>
              <div className="route-tag">
                <span>Green Line Metro Corridor</span>
              </div>
              <a href={mapUrl} target="_blank" rel="noopener noreferrer" className="route-link">
                Get Metro Directions ↗
              </a>
            </div>

            {/* Route 2 */}
            <div className="route-card">
              <div className="route-card-header">
                <span className="route-num">02</span>
                <h3>JP Nagar &amp; Jayanagar</h3>
              </div>
              <p className="route-desc">
                Quick 5 to 10-minute drive from JP Nagar 1st–8th Phases and Jayanagar 4th/9th Blocks via 100 Feet Ring Road.
              </p>
              <div className="route-tag">
                <span>Smooth Ring Road Connectivity</span>
              </div>
              <a href={mapUrl} target="_blank" rel="noopener noreferrer" className="route-link">
                Get Driving Directions ↗
              </a>
            </div>

            {/* Route 3 */}
            <div className="route-card">
              <div className="route-card-header">
                <span className="route-num">03</span>
                <h3>Kanakapura Main Road</h3>
              </div>
              <p className="route-desc">
                Situated in Jyothi Layout near Jyothi Kendriya Vidyalaya back gate with dedicated on-site parking for four-wheelers and two-wheelers.
              </p>
              <div className="route-tag">
                <span>Dedicated Parking Available</span>
              </div>
              <a href={mapUrl} target="_blank" rel="noopener noreferrer" className="route-link">
                Open in Google Maps ↗
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="container section">
        <div className="cta-panel">
          <div className="cta-content">
            <span className="eyebrow-pill">DIRECT DERMATOLOGIST CONSULTATION</span>
            <h2>Book a consultation</h2>
            <p>
              Schedule an in-person assessment with Dr. (Mrs.) Sujay M (MBBS, DDVL) near Yelachenahalli Metro Station.
            </p>
            <div className="buttons">
              <Link href="/book-appointment/" className="btn primary">
                Request Appointment Online →
              </Link>
              <a href={`tel:${site.phoneE164}`} className="btn outline">
                Call {site.phoneDisplay}
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
