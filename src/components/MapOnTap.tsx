'use client';

import { useState } from 'react';
import { mapEmbedUrl, site } from '@/lib/site';

/** Google Maps loads only after a tap (Fix Kit P2-05): faster pages, no Google request until asked. */
export function MapOnTap({ className = '', height }: { className?: string; height?: number }) {
  const [open, setOpen] = useState(false);

  if (open) {
    return (
      <iframe
        title={`${site.name} on Google Maps`}
        src={mapEmbedUrl}
        className={className}
        style={{ border: 0, display: 'block', width: '100%', height: height ?? undefined }}
        allowFullScreen
        referrerPolicy="no-referrer-when-downgrade"
      />
    );
  }

  return (
    <div className={`map-on-tap ${className}`} style={height ? { height } : undefined}>
      <button type="button" className="map-on-tap-btn" onClick={() => setOpen(true)}>
        Show map
      </button>
      <span className="map-on-tap-note">Loads Google Maps</span>
    </div>
  );
}

/**
 * Brand-edition map panel (Website Kit v2): champagne grid card with a "Show map"
 * button; the Google map (pin of the verified Business Profile) loads only on tap.
 */
export function BrandMapOnTap({ name, embedUrl }: { name: string; embedUrl: string }) {
  const [open, setOpen] = useState(false);
  if (open) {
    return (
      <div className="ms-map">
        <iframe src={embedUrl} title={`Map showing ${name}`} loading="lazy" referrerPolicy="no-referrer-when-downgrade" allowFullScreen />
      </div>
    );
  }
  return (
    <div className="ms-map">
      <div className="ms-map__card">
        <p><strong>{name}</strong><br />Yelachenahalli, Kanakapura Main Road</p>
        <button className="ms-btn ms-btn--secondary" type="button" onClick={() => setOpen(true)}>
          <svg className="ms-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.25} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false"><path d="M9 4 3.5 6v14L9 18l6 2 5.5-2V4L15 6 9 4zM9 4v14M15 6v14" /></svg>
          Show map
        </button>
        <p className="ms-map__note">Opens Google Maps inside this page.</p>
      </div>
    </div>
  );
}
