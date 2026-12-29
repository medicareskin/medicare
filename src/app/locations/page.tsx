import Link from 'next/link';
import { notFound } from 'next/navigation';
import { AddressAndHours } from '@/components/brand/AddressAndHours';
import { DraftNotice } from '@/components/brand/DraftNotice';
import { Icon } from '@/components/brand/Icon';
import { BookingBand, Crumbs } from '@/components/brand/Sections';
import { areas, publicAreas } from '@/lib/areas';
import { brandClinic } from '@/lib/brand-clinic';
import { locationsHub, publicRoutes, routes } from '@/lib/content/routes';
import { breadcrumbs, clinicEntity, jsonLd, meta } from '@/lib/metadata';
import { indexingEnabled } from '@/lib/site';

export const metadata = meta(
  'Areas and Directions | Medicare Skin Clinic',
  'Medicare Skin & Cosmetic Clinic has one clinic, near Yelachenahalli Metro on Kanakapura Road. Directions from nearby areas and from the rest of Bengaluru.',
  locationsHub.path,
  locationsHub.live,
);

export default function LocationsPage() {
  if (!locationsHub.live && indexingEnabled()) notFound();
  const showDrafts = !indexingEnabled();
  const areaList = showDrafts ? areas : publicAreas;
  const routeList = showDrafts ? routes : publicRoutes;
  const draft = (confirm?: string[]) => (confirm?.length ? ' (draft)' : '');
  return (
    <div className="ms">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(clinicEntity) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(breadcrumbs([{ name: 'Home', path: '/' }, { name: locationsHub.label, path: locationsHub.path }])) }} />
      <div className="ms-container">
        {!locationsHub.live && <DraftNotice reason="the clinic is happy with the pages it lists" />}
        <Crumbs current={locationsHub.label} />
        <header className="ms-page-hero">
          <p className="ms-eyebrow">Directions</p>
          <h1>Where the clinic is, and how to reach it</h1>
          <p className="ms-lead">
            {brandClinic.name} has one clinic, in Jyothi Layout, Yelachenahalli, about 2 minutes&rsquo; walk from
            Yelachenahalli Metro on the Green Line. There are no branches.
          </p>
        </header>
        <div className="ms-two-col">
          <div className="ms-prose">
            <h2>Directions from nearby areas</h2>
            <ul className="ms-related">
              <li><Link href="/locations/yelachenahalli/">Yelachenahalli (clinic)<Icon name="arrow" /></Link></li>
              {areaList.map((a) => <li key={a.slug}><Link href={`/locations/${a.slug}/`}>{a.name}{draft(a.confirm)}<Icon name="arrow" /></Link></li>)}
            </ul>
            {routeList.length > 0 && (
              <>
                <h2>From the rest of Bengaluru</h2>
                <ul className="ms-related">
                  {routeList.map((r) => <li key={r.path}><Link href={r.path}>{r.label}{draft(r.confirm)}<Icon name="arrow" /></Link></li>)}
                </ul>
              </>
            )}
          </div>
          <aside><AddressAndHours /></aside>
        </div>
      </div>
      <BookingBand />
    </div>
  );
}
