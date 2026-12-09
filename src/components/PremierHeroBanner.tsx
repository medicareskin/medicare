'use client';

import Link from 'next/link';

interface PremierHeroBannerProps {
  isH1?: boolean;
}

export function PremierHeroBanner({ isH1 = false }: PremierHeroBannerProps) {
  return (
    <section className="premier-hero-banner" id="premier-clinic">
      <div className="container">
        {/* Top Badges Row */}
        <div className="premier-hero-badge-row">
          <span className="premier-eyebrow-pill">
            DERMATOLOGY CLINIC • IN PRACTICE SINCE 2005
          </span>
          <span className="premier-response-pill">
            We reply on WhatsApp during clinic hours
          </span>
        </div>

        {/* Headline & Subtitle */}
        {isH1 ? (
          <h1 className="premier-hero-title">
            Dermatologist in Yelachenahalli, Kanakapura Road
            <span className="premier-hero-subtitle">Skin, hair and nail care by Dr. Sujay M</span>
          </h1>
        ) : (
          <h2 className="premier-hero-title">
            Dermatologist in Yelachenahalli, Kanakapura Road
            <span className="premier-hero-subtitle">Skin, hair and nail care by Dr. Sujay M</span>
          </h2>
        )}

        {/* Descriptive Lede */}
        <p className="premier-hero-desc">
          Skin, hair and nail care by <strong>Dr. Sujay M (MBBS, DDVL)</strong>, practising since 2005. Two minutes&apos; walk from Yelachenahalli Metro, Kanakapura Road, Bengaluru.
        </p>

        {/* Quick Nav Anchors */}
        <div className="premier-hero-nav-links" aria-label="Quick section navigation">
          <a href="#specialized-care" className="hero-nav-chip">
            <span>Skin Care</span>
          </a>
          <a href="#specialized-care" className="hero-nav-chip">
            <span>Hair Care</span>
          </a>
          <a href="#doctor" className="hero-nav-chip">
            <span>Meet Dr. Sujay M</span>
          </a>
          <a href="#reviews" className="hero-nav-chip">
            <span>Google Reviews</span>
          </a>
          <Link href="/book-appointment/" className="hero-nav-chip accent-chip">
            <span>Book Consultation →</span>
          </Link>
        </div>

        {/* 4 factual items (NMC guidelines, 6 Oct 2026: no patient counts, success rates or ratings) */}
        <div className="premier-metrics-grid">
          <div className="premier-metric-card">
            <strong className="metric-number">Since 2005</strong>
            <span className="metric-label">In clinical practice</span>
          </div>
          <div className="premier-metric-card">
            <strong className="metric-number">MBBS, DDVL</strong>
            <span className="metric-label">Bangalore Medical College</span>
          </div>
          <div className="premier-metric-card">
            <strong className="metric-number">KMC 63284</strong>
            <span className="metric-label">Medical registration</span>
          </div>
          <div className="premier-metric-card">
            <strong className="metric-number">2 min</strong>
            <span className="metric-label">From Yelachenahalli Metro</span>
          </div>
        </div>
      </div>
    </section>
  );
}

export default PremierHeroBanner;

