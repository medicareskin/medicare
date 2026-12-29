/** Thin-line icons from Website Kit v2 (1.25px stroke, rounded caps). Decorative: aria-hidden. */
const PATHS = {
  menu: 'M4 9h16M4 15h16',
  close: 'M6 6l12 12M18 6 6 18',
  chevron: 'M9.5 5.5 16 12l-6.5 6.5',
  phone: 'M6.5 3.5h3l1.5 4-2 1.5a11 11 0 0 0 6 6l1.5-2 4 1.5v3a2 2 0 0 1-2 2A16.5 16.5 0 0 1 4.5 5.5a2 2 0 0 1 2-2z',
  pin: 'M12 21s-7-6.2-7-11.5A7 7 0 0 1 19 9.5C19 14.8 12 21 12 21zM12 12a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5z',
  directions: 'M12 3 21 12l-9 9-9-9 9-9zM9 13v-2.5h5.5M12.5 8l2 2.5-2 2.5',
  map: 'M9 4 3.5 6v14L9 18l6 2 5.5-2V4L15 6 9 4zM9 4v14M15 6v14',
  arrow: 'M4 12h15M13.5 6.5 19 12l-5.5 5.5',
} as const;

export type IconName = keyof typeof PATHS;

export function Icon({ name, className = '' }: { name: IconName; className?: string }) {
  return (
    <svg
      className={`ms-icon ${className}`.trim()}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.25}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
    >
      <path d={PATHS[name]} />
    </svg>
  );
}

/** Official WhatsApp logo. Decorative: the link or button text names the action. */
export function WhatsAppIcon() {
  // eslint-disable-next-line @next/next/no-img-element -- small static SVG, nothing to optimise
  return <img className="ms-icon ms-wa-icon" src="/images/WhatsApp.svg" alt="" width={24} height={24} />;
}
