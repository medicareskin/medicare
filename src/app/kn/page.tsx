import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { DraftNotice } from '@/components/brand/DraftNotice';
import { Icon, WhatsAppIcon } from '@/components/brand/Icon';
import { MapPanel } from '@/components/brand/ClinicWidgets';
import { brandClinic, waHref } from '@/lib/brand-clinic';
import { kn } from '@/lib/content/kn';
import { clinicEntity, jsonLd, meta } from '@/lib/metadata';
import { approvedFeeLabel } from '@/lib/pricing';
import { indexingEnabled } from '@/lib/site';

export const metadata: Metadata = meta(`${kn.title} | Medicare Skin Clinic`, kn.description, '/kn/', kn.live);

export default function KannadaPage() {
  if (!kn.live && indexingEnabled()) notFound();
  const fee = approvedFeeLabel('consultation');
  return (
    <div className="ms" lang="kn">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(clinicEntity) }} />
      <div className="ms-container">
        {!kn.live && <div lang="en"><DraftNotice reason="a Kannada speaker at the clinic has checked every line" /></div>}
        <header className="ms-page-hero">
          <h1>{kn.h1}</h1>
          <p className="ms-lead">{kn.lead}</p>
          <div className="ms-hero__actions" data-hide-fab>
            <a className="ms-btn ms-btn--primary" href={brandClinic.phoneLink}>{kn.callLabel} {brandClinic.phoneDisplay}</a>
            <a className="ms-btn ms-btn--whatsapp" href={waHref()} rel="noopener"><WhatsAppIcon /> {kn.whatsappLabel}</a>
            <Link className="ms-link-quiet" href="/" lang="en">{kn.englishLink}</Link>
          </div>
        </header>
        <div className="ms-two-col">
          <div className="ms-prose">
            <h2>{kn.addressHeading}</h2>
            <p>{kn.address}</p>
            <p>{kn.landmark}</p>
            <p><a href={brandClinic.map.directionsUrl} target="_blank" rel="noopener noreferrer">{kn.directionsLabel}</a></p>
            <MapPanel />
            <h2>{kn.hoursHeading}</h2>
            <p>{kn.hours}</p>
            {fee && <><h2>{kn.feeHeading}</h2><p>{kn.fee.replace('₹{fee}', fee)}</p></>}
            <h2>{kn.bookingHeading}</h2>
            <p>{kn.booking}</p>
            <h2>{kn.languagesHeading}</h2>
            <p>{kn.languages}</p>
          </div>
          <aside>
            <h2>{kn.treatmentsHeading}</h2>
            <p className="ms-glance__note">{kn.treatmentsNote}</p>
            <ul className="ms-related">
              {kn.treatments.map((t) => <li key={t.path}><Link href={t.path}>{t.label}<Icon name="arrow" /></Link></li>)}
            </ul>
          </aside>
        </div>
      </div>
    </div>
  );
}
