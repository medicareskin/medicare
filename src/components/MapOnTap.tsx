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

/** Brand-edition map panel: shows the Google map straight away; the browser loads it as it nears the screen. */
export function BrandMap({ name, embedUrl }: { name: string; embedUrl: string }) {
  return (
    <div className="ms-map">
      <iframe src={embedUrl} title={`Map showing ${name}`} loading="lazy" referrerPolicy="no-referrer-when-downgrade" allowFullScreen />
    </div>
  );
}
