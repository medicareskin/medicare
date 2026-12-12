'use client';

import Link from 'next/link';

export function MedicareAdvantage() {
  return (
    <div className="medicare-advantage-wrapper" id="why-us">
      {/* 1. SEAMLESS CARE PATHWAY: 3-Step Journey */}
      <section className="section seamless-pathway-section">
        <div className="container">
          <div className="section-head center">
            <span className="eyebrow-pill">SEAMLESS CARE PATHWAY</span>
            <h2 className="section-title">
              Your first visit, in three steps
            </h2>
            <p className="hero-lede center-block">
              What happens from booking to follow-up.
            </p>
          </div>

          <div className="pathway-steps-grid">
            {/* Step 1 */}
            <div className="pathway-step-card">
              <div className="pathway-step-number">01</div>
              <h3 className="pathway-step-title">Book Your Consultation</h3>
              <p className="pathway-step-desc">
                Choose your preferred time slot online or send us a WhatsApp message with your primary skin or hair concerns. We call you back to confirm a time.
              </p>
            </div>

            {/* Step 2 */}
            <div className="pathway-step-card highlight">
              <div className="pathway-step-number">02</div>
              <h3 className="pathway-step-title">Doctor-Led Diagnosis</h3>
              <p className="pathway-step-desc">
                Dr. Sujay M personally examines your condition to find the cause and explains the treatment options, risks and fees.
              </p>
            </div>

            {/* Step 3 */}
            <div className="pathway-step-card">
              <div className="pathway-step-number">03</div>
              <h3 className="pathway-step-title">Treatment and follow-up</h3>
              <p className="pathway-step-desc">
                If you choose treatment, you get written aftercare advice and a review date. Number of sessions and downtime depend on the procedure.
              </p>
            </div>
          </div>

          <div className="center space-top">
            <Link href="/book-appointment/" className="btn primary">
              Schedule Your Consultation Today →
            </Link>
          </div>
        </div>
      </section>

      {/* 2. THE MEDICARE ADVANTAGE: 6 Pillars */}
      <section className="section soft medicare-advantage-section">
        <div className="container">
          <div className="section-head center">
            <span className="eyebrow-pill">THE MEDICARE ADVANTAGE</span>
            <h2 className="section-title">
              How the clinic works
            </h2>
            <p className="hero-lede center-block">
              Medical dermatology and cosmetic procedures by one dermatologist, with risks and fees explained before you decide.
            </p>
          </div>

          <div className="advantage-pillars-grid">
            {/* Pillar 1 */}
            <div className="advantage-pillar-card">
              <div className="pillar-icon-box">👩‍⚕️</div>
              <h3 className="pillar-title">One dermatologist</h3>
              <p className="pillar-desc">
                Every consultation is with Dr. Sujay M (MBBS, DDVL), Karnataka Medical Council Reg. No. 63284.
              </p>
            </div>

            {/* Pillar 2 */}
            <div className="advantage-pillar-card">
              <div className="pillar-icon-box">🛡️</div>
              <h3 className="pillar-title">Risks and fees first</h3>
              <p className="pillar-desc">
                Every procedure has some risk. You are told the likely downtime, side effects, number of sessions and cost for your skin before you decide.
              </p>
            </div>

            {/* Pillar 3 */}
            <div className="advantage-pillar-card">
              <div className="pillar-icon-box">🎯</div>
              <h3 className="pillar-title">Custom Tailored Protocols</h3>
              <p className="pillar-desc">
                We reject one-size-fits-all treatments. Each peel strength, laser fluence, and therapy frequency is customized for your individual skin phototype.
              </p>
            </div>

            {/* Pillar 4 */}
            <div className="advantage-pillar-card">
              <div className="pillar-icon-box">✨</div>
              <h3 className="pillar-title">Hygiene</h3>
              <p className="pillar-desc">
                Single-use needles and consumables for every patient.
              </p>
            </div>

            {/* Pillar 5 */}
            <div className="advantage-pillar-card">
              <div className="pillar-icon-box">🌿</div>
              <h3 className="pillar-title">Natural Aesthetic Harmony</h3>
              <p className="pillar-desc">
                Cosmetic treatment is planned conservatively around your own features. Results vary from person to person.
              </p>
            </div>

            {/* Pillar 6 */}
            <div className="advantage-pillar-card">
              <div className="pillar-icon-box">📍</div>
              <h3 className="pillar-title">Prime Metro-Connected Location</h3>
              <p className="pillar-desc">
                Conveniently situated just 2 minutes walk from Yelachenahalli Metro Station on Kanakapura Main Road, with dedicated hassle-free patient parking.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

export default MedicareAdvantage;

