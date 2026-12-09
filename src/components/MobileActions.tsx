import Link from "next/link";
import { site } from "@/lib/site";
import { WhatsAppIcon } from "./WhatsAppIcon";

export default function MobileActions() {
  return (
    <nav className="mobile-actions-bar" aria-label="Quick contact options">
      <a href={`tel:${site.phoneE164}`} className="mobile-action-link action-call">
        <span aria-hidden="true">☎</span>
        <span>Call</span>
      </a>
      <a
        href={site.whatsappDirectUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="mobile-action-link action-whatsapp"
      >
        <WhatsAppIcon size={18} color="currentColor" />
        <span>WhatsApp</span>
      </a>
      <a
        href={site.mapsDirectUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="mobile-action-link action-directions"
      >
        <span aria-hidden="true">⌖</span>
        <span>Directions</span>
      </a>
      <Link href="/book-appointment/" className="mobile-action-link action-book">
        <span aria-hidden="true">▣</span>
        <span>Appointment</span>
      </Link>
    </nav>
  );
}
