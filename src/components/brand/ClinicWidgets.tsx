'use client';

import { useEffect, useState } from 'react';
import { usePathname } from 'next/navigation';
import { brandClinic, clinicNow, DAY_LONG, formatSlots, hoursSentence, statusText, waHref } from '@/lib/brand-clinic';
import { Icon } from './Icon';
import { BrandMapOnTap } from '@/components/MapOnTap';

/** "Open now, closes at 6 pm" / "Closed now. Opens tomorrow at 10 am" (clinic time). */
export function ClinicStatus() {
  const [s, setS] = useState<{ open: boolean; text: string } | null>(null);
  useEffect(() => {
    const tick = () => setS(statusText());
    tick();
    const id = setInterval(tick, 60_000);
    return () => clearInterval(id);
  }, []);
  return (
    <p className="ms-status" data-open={s?.open ? 'true' : 'false'}>
      <span className="ms-status__dot" aria-hidden="true" />
      <span className="ms-status__text">{s ? s.text : hoursSentence}</span>
    </p>
  );
}

/** Opening hours, Monday first; today's row is marked once the page knows the date. */
export function HoursTable() {
  const [today, setToday] = useState<number | null>(null);
  // Holiday closures still to come, e.g. "Friday 25 December" (dates are compared as ISO strings).
  const [closures, setClosures] = useState<string[]>([]);
  useEffect(() => {
    const now = clinicNow();
    setToday(now.day);
    setClosures(brandClinic.closedDates.filter((iso) => iso >= now.iso).map((iso) =>
      new Intl.DateTimeFormat('en-GB', { weekday: 'long', day: 'numeric', month: 'long', timeZone: 'UTC' }).format(new Date(`${iso}T00:00:00Z`))));
  }, []);
  return (
    <table className="ms-hours">
      <caption className="ms-sr-only">Opening hours</caption>
      <tbody>
        {[1, 2, 3, 4, 5, 6, 0].map((day) => (
          <tr key={day} aria-current={day === today ? 'date' : undefined}>
            <th scope="row">{DAY_LONG[day]}</th>
            <td>{formatSlots(brandClinic.hours[day] || [])}</td>
          </tr>
        ))}
      </tbody>
      {closures.length ? (
        <tfoot>
          <tr><td colSpan={2}>Closed on {closures.join(' and ')}.</td></tr>
        </tfoot>
      ) : null}
    </table>
  );
}

/** Map on tap lives in MapOnTap.tsx (the only file allowed to hold the Google iframe). */
export function MapOnDemand() {
  return <BrandMapOnTap name={brandClinic.name} embedUrl={brandClinic.map.embedUrl} />;
}

/**
 * WhatsApp button, bottom right. Words plus a plain chat icon (no third-party logo).
 * Hidden while the page's own call/WhatsApp links ([data-hide-fab]) or the booking
 * band (#book) are on screen, while a field has focus (keyboard open) and while the
 * menu is open (CSS: html[data-menu-open]).
 */
export function WhatsAppFab() {
  const [hidden, setHidden] = useState(false);
  const pathname = usePathname();
  useEffect(() => {
    let formVisible = false, typing = false;
    const linksOnScreen = new Set<Element>();
    const update = () => setHidden(formVisible || typing || linksOnScreen.size > 0);
    const observers: IntersectionObserver[] = [];
    if ('IntersectionObserver' in window) {
      const links = new IntersectionObserver((entries) => {
        entries.forEach((en) => (en.isIntersecting ? linksOnScreen.add(en.target) : linksOnScreen.delete(en.target)));
        update();
      });
      document.querySelectorAll('[data-hide-fab]').forEach((el) => links.observe(el));
      observers.push(links);
      const book = document.getElementById('book');
      if (book) {
        const bo = new IntersectionObserver((entries) => { formVisible = entries[0].isIntersecting; update(); }, { threshold: 0.12 });
        bo.observe(book);
        observers.push(bo);
      }
    }
    const onIn = (e: FocusEvent) => {
      if ((e.target as Element)?.matches?.('input, select, textarea')) { typing = true; update(); }
    };
    const onOut = () => { typing = false; setTimeout(update, 50); };
    document.addEventListener('focusin', onIn);
    document.addEventListener('focusout', onOut);
    update();
    return () => {
      observers.forEach((o) => o.disconnect());
      document.removeEventListener('focusin', onIn);
      document.removeEventListener('focusout', onOut);
    };
  }, [pathname]);
  return (
    <aside className="ms" aria-label="Quick contact">
      <a className="ms-wa-fab" href={waHref()} rel="noopener" data-hidden={hidden ? 'true' : 'false'} tabIndex={hidden ? -1 : undefined}>
        <Icon name="chat" />
        <span>WhatsApp<span className="ms-sr-only"> the clinic</span></span>
      </a>
    </aside>
  );
}
