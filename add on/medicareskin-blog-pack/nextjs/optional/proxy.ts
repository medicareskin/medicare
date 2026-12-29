/**
 * OPTIONAL. Counts visits from search and AI crawlers, by page.
 *
 * It answers one question the audit could not: do GPTBot, OAI-SearchBot,
 * PerplexityBot and ClaudeBot actually fetch the site, and which pages?
 * Each hit is written as one JSON line to the server log, which Vercel shows
 * under Logs. Filter there on "ai_crawler".
 *
 * Use it only if the Vercel dashboard does not already give you this. It
 * runs on every page request, which counts toward function usage.
 *
 * To install:
 *  - Next.js 16 or later: copy to the project root (or src/) as proxy.ts.
 *  - Next.js 15 or earlier: name the file middleware.ts and rename the
 *    exported function from `proxy` to `middleware`.
 *  - A project can have only one proxy/middleware file. If one exists, copy
 *    the three lines inside the function into it instead.
 *
 * It changes no response: every request continues untouched.
 */

import { NextResponse, type NextRequest } from 'next/server';

const CRAWLERS =
  /(Googlebot|GoogleOther|Bingbot|OAI-SearchBot|ChatGPT-User|GPTBot|PerplexityBot|Perplexity-User|ClaudeBot|Claude-User|Claude-SearchBot|anthropic-ai|Applebot|Amazonbot|DuckAssistBot|meta-externalagent|CCBot|Bytespider)/i;

export function proxy(request: NextRequest) {
  const match = (request.headers.get('user-agent') ?? '').match(CRAWLERS);
  if (match) {
    console.log(
      JSON.stringify({
        evt: 'ai_crawler',
        bot: match[1],
        path: request.nextUrl.pathname,
        ts: new Date().toISOString(),
      }),
    );
  }
  return NextResponse.next();
}

export const config = {
  // Pages only: skip Next.js internals, the API and static files.
  matcher: ['/((?!_next/|api/|.*\\.[a-zA-Z0-9]+$).*)'],
};
