import Link from 'next/link';
import { publicAreas } from '@/lib/areas';
import { brandClinic } from '@/lib/brand-clinic';

/** One location block for treatment and guide pages, instead of a page per treatment per locality. */
export function NearbyAreas() {
  return (
    <section className="internal-cluster-box" aria-labelledby="where-we-are">
      <h2 id="where-we-are">Where we are</h2>
      <p>
        One clinic, in Jyothi Layout, Yelachenahalli, about 2 minutes&rsquo; walk from Yelachenahalli Metro.{' '}
        <a href={brandClinic.map.directionsUrl} target="_blank" rel="noopener noreferrer">Get directions</a>
      </p>
      <ul className="ms-areas">
        <li><Link className="cluster-pill" href="/locations/yelachenahalli/">Yelachenahalli (clinic)</Link></li>
        {publicAreas.map((a) => <li key={a.slug}><Link className="cluster-pill" href={`/locations/${a.slug}/`}>From {a.name}</Link></li>)}
      </ul>
    </section>
  );
}
