import { brandClinic } from '@/lib/brand-clinic';

/**
 * Google map of the clinic, shown straight away. The only file allowed to hold the
 * Google iframe; the browser fetches it when the visitor scrolls near it.
 */
export function ClinicMap({ className, height }: { className?: string; height?: number }) {
  return (
    <iframe
      title={`Map showing ${brandClinic.name}`}
      src={brandClinic.map.embedUrl}
      className={className}
      style={{ border: 0, display: 'block', width: '100%', height }}
      loading="lazy"
      allowFullScreen
      referrerPolicy="no-referrer-when-downgrade"
    />
  );
}
