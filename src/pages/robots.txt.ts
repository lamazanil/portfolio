import type { APIRoute } from 'astro';

const robotsTxt = `
User-agent: *
Disallow: /dist/
`.trim();

export const GET: APIRoute = ({ site }) => {
  const sitemapURL = new URL('sitemap-index.xml', site).href;
  
  return new Response(
    `${robotsTxt}\nSitemap: ${sitemapURL}`,
    {
      headers: { 'Content-Type': 'text/plain' },
    }
  );
};