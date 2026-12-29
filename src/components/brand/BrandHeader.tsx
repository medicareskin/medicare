'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useRef, useState } from 'react';
import { brandClinic, waHref } from '@/lib/brand-clinic';
import { Icon, WhatsAppIcon } from './Icon';

/**
 * Website Kit v2 header. Sticky on ivory: logo left, menu centre, Book right.
 * The header is position:sticky with a negative top (brand-v2.css), so it slides
 * up to a slim bar by itself; here we only swap the full logo for the lotus mark
 * once the logo has half scrolled away. Nothing changes size: no layout shift.
 */
const NAV = [
  { href: '/treatments/', label: 'Treatments', menu: 'Treatments' },
  { href: '/doctors/dr-sujay-m/', label: 'Dr. Sujay M', menu: 'Dr. Sujay M' },
  { href: '/fees/', label: 'Fees', menu: 'Fees and sessions' },
  { href: '/blog/', label: 'Guides', menu: 'Patient guides' },
  { href: '/contact/', label: 'Visit', menu: 'Directions and hours' },
  { href: '/faqs/', label: 'Questions', menu: 'Questions' },
];

export function BrandHeader() {
  const pathname = usePathname() || '/';
  const headerRef = useRef<HTMLElement>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const [condensed, setCondensed] = useState(false);
  const [open, setOpen] = useState(false);
  const bookHref = pathname === '/' ? '#book' : '/book-appointment/';

  useEffect(() => {
    const header = headerRef.current;
    if (!header) return;
    let ticking = false;
    const bar = () => {
      const v = parseFloat(getComputedStyle(header).getPropertyValue('--bar'));
      return Number.isNaN(v) ? 64 : v;
    };
    const update = () => {
      ticking = false;
      const collapsible = header.offsetHeight - bar();
      const moved = -header.getBoundingClientRect().top;
      setCondensed(moved > collapsible / 2);
    };
    const onScroll = () => { if (!ticking) { ticking = true; requestAnimationFrame(update); } };
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', update);
    update();
    return () => { window.removeEventListener('scroll', onScroll); window.removeEventListener('resize', update); };
  }, []);

  // Menu: hides the WhatsApp button underneath, Escape closes, focus moves into the panel.
  useEffect(() => {
    document.documentElement.toggleAttribute('data-menu-open', open);
    if (open) panelRef.current?.querySelector('a')?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && open) { setOpen(false); toggleRef.current?.focus(); }
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [open]);

  useEffect(() => { setOpen(false); }, [pathname]);

  const isCurrent = (href: string) => (pathname.startsWith(href) ? 'page' : undefined);

  return (
    <header ref={headerRef} className="ms ms-site-header" data-header data-condensed={condensed ? 'true' : 'false'}>
      <div className="ms-container ms-site-header__inner">
        <Link className="ms-brand" href="/" aria-label={`${brandClinic.name}, home`}>
          <img className="ms-brand__logo" src="/brand/logo-medicare-skin-colour.png" width={560} height={389} alt="" />
          <img className="ms-brand__mark" src="/brand/lotus-mark-colour.png" width={335} height={240} alt="" />
        </Link>
        <nav className="ms-site-nav" aria-label="Main">
          <ul className="ms-site-nav__list">
            {NAV.map((n) => (
              <li key={n.href}>
                <Link className="ms-site-nav__link" href={n.href} aria-current={isCurrent(n.href)}>{n.label}</Link>
              </li>
            ))}
          </ul>
        </nav>
        <div className="ms-site-header__actions">
          <a className="ms-header-call" href={brandClinic.phoneLink}>{brandClinic.phoneDisplay}</a>
          <a className="ms-btn ms-btn--primary ms-header-book" href={bookHref}>Book</a>
          <button
            ref={toggleRef}
            className="ms-icon-btn ms-menu-toggle"
            type="button"
            aria-expanded={open}
            aria-controls="menu-panel"
            aria-label={open ? 'Close menu' : 'Open menu'}
            onClick={() => setOpen((v) => !v)}
          >
            <Icon name={open ? 'close' : 'menu'} />
          </button>
        </div>
      </div>
      <div
        ref={panelRef}
        className="ms-menu-panel"
        id="menu-panel"
        hidden={!open}
        onClick={(e) => { if ((e.target as Element).closest('a')) setOpen(false); }}
      >
        <div className="ms-container">
          <nav aria-label="Menu">
            <ul className="ms-menu-list">
              {NAV.map((n) => (
                <li key={n.href}>
                  <Link href={n.href} aria-current={isCurrent(n.href)}>{n.menu} <Icon name="chevron" /></Link>
                </li>
              ))}
            </ul>
          </nav>
          <a className="ms-btn ms-btn--primary ms-btn--block" href={bookHref}>Book a consultation</a>
          <div className="ms-menu-contact">
            <a className="ms-link-icon ms-link-quiet" href={brandClinic.phoneLink}><Icon name="phone" /> Call&nbsp;{brandClinic.phoneDisplay}</a>
            <a className="ms-link-icon ms-link-quiet" href={waHref()} rel="noopener"><WhatsAppIcon /> WhatsApp the clinic</a>
          </div>
        </div>
      </div>
    </header>
  );
}
