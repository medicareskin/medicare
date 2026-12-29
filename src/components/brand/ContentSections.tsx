import type { GuideSection, GuideTable } from '@/lib/content/guides/types';

export const anchor = (heading: string) =>
  heading.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

function DataTable({ table }: { table: GuideTable }) {
  return (
    <>
      {/* Scrolls sideways on a phone; focusable so keyboard users can scroll it too. */}
      <div className="ms-table-wrap" role="region" aria-label={table.caption} tabIndex={0}>
        <table className="ms-table">
          <caption>{table.caption}</caption>
          <thead><tr>{table.columns.map((c) => <th key={c} scope="col">{c}</th>)}</tr></thead>
          <tbody>
            {table.rows.map((row) => (
              <tr key={row[0]}>{row.map((cell, i) => (i === 0 ? <th key={i} scope="row">{cell}</th> : <td key={i}>{cell}</td>))}</tr>
            ))}
          </tbody>
        </table>
      </div>
      {table.note && <p className="ms-glance__note">{table.note}</p>}
    </>
  );
}

/** Headed sections of a guide or treatment page: paragraphs, bullets, then a table. */
export function ContentSections({ sections }: { sections: GuideSection[] }) {
  return sections.map((s) => (
    <section key={s.heading} aria-labelledby={anchor(s.heading)}>
      <h2 id={anchor(s.heading)}>{s.heading}</h2>
      {s.paragraphs?.map((p) => <p key={p}>{p}</p>)}
      {s.bullets && <ul>{s.bullets.map((b) => <li key={b}>{b}</li>)}</ul>}
      {s.table && <DataTable table={s.table} />}
    </section>
  ));
}
