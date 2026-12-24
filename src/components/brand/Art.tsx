/*
 * Brand illustrations, drawn in the brand palette (see brand-v2.css, section 21).
 *
 * These stand in for photography. The clinic has no approved photographs yet, and the
 * files in public/images are AI-generated people, clinics and before/after pictures,
 * which public/README-ASSETS.txt and the NMC guidelines (6 Oct 2026) bar from use as
 * genuine. When the photo shoot is done, put an <img> inside the .ms-arch frame in place
 * of <BotanicalArt />.
 *
 * Everything here is decoration: aria-hidden, no text.
 */

const GLYPHS = {
  // Find your treatment
  face: 'M24 6c-8 0-13 6-13 15 0 10 6 19 13 19s13-9 13-19c0-9-5-15-13-15zM17 21h5M26 21h5M24 23v6l-2 1M20 33c2.500 1.500 5.500 1.500 8 0M41 4v6M38 7h6',
  skin: 'M6 24c6-4 12-4 18 0s12 4 18 0M6 32c6-4 12-4 18 0s12 4 18 0M6 40c6-4 12-4 18 0s12 4 18 0M24 4c3 4 5 6.500 5 9a5 5 0 0 1-10 0c0-2.500 2-5 5-9z',
  body: 'M24 5a6.500 6.500 0 1 0 0 13 6.500 6.500 0 0 0 0-13zM8 43c0-10 7-18 16-18s16 8 16 18M18 43v-8M30 43v-8',
  hair: 'M12 5c-6 10 6 17 0 38M20 5c-6 10 6 17 0 38M28 5c-6 10 6 17 0 38M36 5c-6 10 6 17 0 38',
  // Signature treatments
  needles: 'M12 8h24M16 8v15M24 8v18M32 8v15M6 34c4-3 8 3 12 0s8 3 12 0 8 3 12 0M6 41h36',
  laser: 'M14 5h14v15H14zM28 10h7M28 15h7M21 20v5M21 29v2M21 35v2M10 43h22',
  peel: 'M24 5c6 8 10 13 10 19a10 10 0 0 1-20 0c0-6 4-11 10-19zM19 25a5 5 0 0 0 5 5M8 43h32M13 38h22',
  tube: 'M17 6h14M20 6v29a4 4 0 0 0 8 0V6M20 22h8M38 12c2 2.700 3 4.200 3 5.700a3 3 0 0 1-6 0c0-1.500 1-3 3-5.700z',
  waves: 'M24 41a2 2 0 1 0 0-4 2 2 0 0 0 0 4zM16 31a11 11 0 0 1 16 0M10 24a20 20 0 0 1 28 0M4 17a29 29 0 0 1 40 0',
  // Treatment plan steps
  calendar: 'M8 12h32v28H8zM8 20h32M16 7v9M32 7v9M15 28h5M26 28h7M15 34h5',
  exam: 'M21 7a13 13 0 1 0 0 26 13 13 0 0 0 0-26zM30.500 29.500 41 40M21 14v12M15 20h12',
  plan: 'M12 5h17l8 8v30H12zM29 5v8h8M18 22h13M18 28h13M18 34h7',
  review: 'M24 6a18 18 0 1 0 0 36 18 18 0 0 0 0-36zM16 24l6 6 11-12',
  // Credentials and visiting
  degree: 'M4 18l20-9 20 9-20 9zM12 22v10c7 5 17 5 24 0V22M44 18v12',
  college: 'M6 42h36M10 42V21M38 42V21M4 21 24 8l20 13zM19 42V29h10v13',
  metro: 'M15 6h18a5 5 0 0 1 5 5v20a5 5 0 0 1-5 5H15a5 5 0 0 1-5-5V11a5 5 0 0 1 5-5zM10 22h28M17 29h.010M31 29h.010M16 36l-4 6M32 36l4 6',
  walk: 'M26 5a3 3 0 1 0 0 6 3 3 0 0 0 0-6zM18 43l5-13-4-5 3-9 7 5 6 2M22 16l-7 3-2 7M27 26l3 6 4 11',
  door: 'M12 43V8h24v35M6 43h36M30 26h.010M18 8v35',
} as const;

export type GlyphName = keyof typeof GLYPHS;

/** Thin-line pictogram on a 48px grid, in the same hand as Icon.tsx. */
export function Glyph({ name, className = '' }: { name: GlyphName; className?: string }) {
  return (
    <svg className={`ms-glyph ${className}`.trim()} viewBox="0 0 48 48" aria-hidden="true" focusable="false">
      <path d={GLYPHS[name]} />
    </svg>
  );
}

const LEAF = 'M0 0C10-14 34-18 52-6 36 8 12 10 0 0Z';

function Leaf({ x, y, r, s, solid }: { x: number; y: number; r: number; s: number; solid?: boolean }) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
      <path className={solid ? 'ms-art__leaf ms-art__leaf--solid' : 'ms-art__leaf'} d={LEAF} />
      <path className="ms-art__vein" d="M2 0 40-4" />
    </g>
  );
}

/**
 * Botanical study for the arch frames: a sun, rolling ground and two stems.
 * Colours come from CSS (.ms-art, .ms-art--indigo), so one drawing serves both tones.
 */
export function BotanicalArt({ tone = 'sand' }: { tone?: 'sand' | 'indigo' }) {
  return (
    <svg
      className={`ms-art ms-art--${tone}`}
      viewBox="0 0 400 500"
      preserveAspectRatio="xMidYMax slice"
      aria-hidden="true"
      focusable="false"
    >
      <rect className="ms-art__bg" width="400" height="500" />
      <circle className="ms-art__sun" cx="262" cy="176" r="92" />
      <circle className="ms-art__line" cx="262" cy="176" r="118" />
      <path className="ms-art__line" d="M40 500V236a160 160 0 0 1 320 0v264" />

      <path className="ms-art__hill ms-art__hill--far" d="M0 404c60-40 120-40 190-8s140 30 210-14v118H0z" />

      <path className="ms-art__stem" d="M300 500C300 430 330 380 318 300" />
      <Leaf x={306} y={441} r={-150} s={0.95} />
      <Leaf x={317} y={385} r={-28} s={0.9} />
      <Leaf x={321} y={334} r={-152} s={0.8} />
      <Leaf x={318} y={300} r={-98} s={0.75} />

      <path className="ms-art__stem" d="M150 500C150 380 100 300 124 150" />
      <Leaf x={143} y={407} r={-32} s={1.55} solid />
      <Leaf x={134} y={364} r={-146} s={1.45} solid />
      <Leaf x={125} y={318} r={-36} s={1.3} solid />
      <Leaf x={119} y={269} r={-142} s={1.15} solid />
      <Leaf x={118} y={213} r={-40} s={1} solid />
      <Leaf x={124} y={150} r={-84} s={0.95} solid />

      <path className="ms-art__hill ms-art__hill--mid" d="M0 444c80-30 150-20 220 4s120 20 180-10v62H0z" />
      <path className="ms-art__hill ms-art__hill--near" d="M0 474c90-22 170-10 240 6s110 10 160-6v26H0z" />
    </svg>
  );
}
