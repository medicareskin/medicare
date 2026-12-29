import { brandClinic, hoursSentence } from '@/lib/brand-clinic';
import { MapPanel } from './ClinicWidgets';

/** Address, hours and map for the directions pages. */
export function AddressAndHours() {
  const a = brandClinic.address;
  return (
    <section aria-labelledby="address-hours">
      <h2 id="address-hours">Address and hours</h2>
      <address className="ms-address">
        <strong>{brandClinic.name}</strong><br />
        {a.line1}<br />
        {a.line2}<br />
        {a.city} {a.pin}<br />
        {a.landmark}
      </address>
      <p>{hoursSentence}</p>
      <p>
        <a href={brandClinic.phoneLink}>{brandClinic.phoneDisplay}</a>{' · '}
        <a href={brandClinic.map.directionsUrl} target="_blank" rel="noopener noreferrer">Open directions in Google Maps</a>
      </p>
      <MapPanel />
    </section>
  );
}
