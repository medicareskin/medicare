import { NextRequest, NextResponse } from 'next/server';
import { isApprovedProductionHost } from './lib/publication';

/** Search and AI crawlers, logged by page. Filter the Vercel log on "ai_crawler". */
const CRAWLERS =
  /(Googlebot|GoogleOther|Bingbot|OAI-SearchBot|ChatGPT-User|GPTBot|PerplexityBot|Perplexity-User|ClaudeBot|Claude-User|Claude-SearchBot|anthropic-ai|Applebot|Amazonbot|DuckAssistBot|meta-externalagent|CCBot|Bytespider)/i;

export function proxy(request: NextRequest) {
  const bot = request.headers.get('user-agent')?.match(CRAWLERS)?.[1];
  if (bot) console.log(JSON.stringify({ evt: 'ai_crawler', bot, path: request.nextUrl.pathname }));
  const response = NextResponse.next();
  // The public hostname: behind `next start` nextUrl.host is the listening address.
  const host = request.headers.get('x-forwarded-host') ?? request.headers.get('host') ?? request.nextUrl.host;
  if (!isApprovedProductionHost(host)) {
    response.headers.set('X-Robots-Tag', 'noindex, nofollow');
  }
  return response;
}

export const config = {
  matcher: ['/((?!_next/static|_next/image|favicon.ico).*)'],
};

