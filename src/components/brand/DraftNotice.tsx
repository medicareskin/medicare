/** Shown on unapproved pages, which only exist outside production. */
export function DraftNotice({ reason, items }: { reason: string; items?: string[] }) {
  return (
    <div className="ms-draft" role="note">
      <strong>Draft, not public.</strong> This page stays hidden on the live site until {reason}{items ? ':' : '.'}
      {items && <ul>{items.map((i) => <li key={i}>{i}</li>)}</ul>}
    </div>
  );
}
