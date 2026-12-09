import { NextResponse } from 'next/server';

const ALLOWED_EVENTS = new Set([
  'contact_call',
  'contact_whatsapp',
  'contact_appointment',
]);

/**
 * First-party privacy-safe clinic interaction endpoint.
 * Accepts only aggregate interaction types; never stores IP addresses,
 * user agents, or patient/medical context.
 */
export async function POST(request: Request) {
  try {
    const body = (await request.json()) as { event?: unknown };
    if (typeof body?.event !== 'string' || !ALLOWED_EVENTS.has(body.event)) {
      return NextResponse.json(
        { ok: false, error: 'Unrecognized event type' },
        { status: 400 }
      );
    }
    return NextResponse.json({ ok: true, event: body.event }, { status: 202 });
  } catch {
    return NextResponse.json(
      { ok: false, error: 'Invalid request payload' },
      { status: 400 }
    );
  }
}

