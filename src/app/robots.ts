import type { MetadataRoute } from 'next';

export default function robots(): MetadataRoute.Robots {
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://mohammad-bilal-portfolio.vercel.app';

  return {
    rules: [
      {
        userAgent: '*',
        allow: ['/', '/projects/', '/llms.txt'],
        disallow: ['/admin', '/api/'],
      },
      {
        userAgent: ['Googlebot', 'GPTBot', 'OAI-SearchBot', 'ChatGPT-User', 'Google-Extended', 'ClaudeBot', 'PerplexityBot', 'anthropic-ai'],
        allow: ['/', '/projects/', '/llms.txt'],
        disallow: ['/admin', '/api/'],
      },
    ],
    sitemap: `${siteUrl}/sitemap.xml`,
    host: siteUrl,
  };
}

