/**
 * Optional first-party event integration. No third-party tags, URLs, medical context or patient data.
 * Load only after privacy/legal approval. Do not place on pages with patient data or appointment forms.
 */
export function attachClinicEvents({
  hasConsent,
  endpoint = '/api/anonymous-clinic-events',
}: {
  hasConsent: () => boolean;
  endpoint?: string;
}) {
  if (
    typeof hasConsent !== 'function' ||
    !endpoint.startsWith('/') ||
    endpoint.startsWith('//')
  ) {
    throw new TypeError('Invalid consent or first-party endpoint');
  }
  const handle = (event: MouseEvent) => {
    if (!event.isTrusted || !hasConsent()) return;
    const anchor =
      event.target instanceof Element ? event.target.closest('a.btn, a.button') : null;
    if (!anchor) return;
    const label = anchor.textContent?.trim() ?? '';
    const type =
      label.startsWith('Call')
        ? 'contact_call'
        : label === 'WhatsApp'
        ? 'contact_whatsapp'
        : label === 'Request appointment' || label === 'Appointment'
        ? 'contact_appointment'
        : null;
    if (!type) return;
    fetch(endpoint, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      credentials: 'omit',
      referrerPolicy: 'no-referrer',
      keepalive: true,
      body: JSON.stringify({ event: type }),
    }).catch(() => {});
  };
  document.addEventListener('click', handle);
  return () => document.removeEventListener('click', handle);
}

