/** Shown on unapproved pages, which only exist outside production. */
export function DraftNotice({ reason }: { reason: string }) {
  return (
    <p className="ms-draft" role="note">
      <strong>Draft, not public.</strong> This page stays hidden on the live site until {reason}.
    </p>
  );
}
