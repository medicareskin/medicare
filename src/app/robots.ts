import type { MetadataRoute } from 'next';
import { indexingEnabled, site } from '@/lib/site';

const DISALLOWED_PATHS = [
  '/admin/',
  '/wp-admin/',
  '/staging/',
  '/preview/',
  '/private/',
  '/patient/',
  '/patients/',
  '/portal/',
  '/api/',
  '/search',
];

export default function robots(): MetadataRoute.Robots {
  if (!indexingEnabled()) {
    return {
      rules: {
        userAgent: '*',
        disallow:'/',
      },
    };
  }

  return {
    rules: [
      {
        userAgent: '*',
        allow: '/',
        disallow: DISALLOWED_PATHS,
      },
      {
        userAgent: ['Googlebot', 'Bingbot'],
        allow: '/',
        disallow: DISALLOWED_PATHS,
      },
      {
        // Explicit AI search and discovery crawlers
        userAgent: [
          'OAI-SearchBot',
          'ChatGPT-User',
          'PerplexityBot',
          'Perplexity-User',
          'Claude-SearchBot',
          'Claude-User',
          'Claude-Web',
          'GPTBot',
          'ClaudeBot',
          'Google-Extended',
        ],
        allow: '/',
        disallow: DISALLOWED_PATHS,
      },
    ],
    sitemap: `${site.url}/sitemap.xml`,
  };
}
