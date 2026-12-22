import type { APIRoute } from 'astro';
import { services } from '../data/services';
import { articles } from '../data/articles';
import { cases } from '../data/cases';
import { site } from '../data/site';

export const GET: APIRoute = () => {
  const today = new Date().toISOString().slice(0, 10);
  const staticPages = [
    { url: '/', priority: '1.0' },
    { url: '/uslugi/', priority: '0.8' },
    { url: '/keysy/', priority: '0.7' },
    { url: '/blog/', priority: '0.7' },
    { url: '/kontakty/', priority: '0.6' },
    { url: '/o-proekte/', priority: '0.4' },
    { url: '/privacy/', priority: '0.2' },
  ];
  const urls = [
    ...staticPages.map((page) => ({ loc: `${site.url}${page.url}`, priority: page.priority, lastmod: today })),
    ...services.map((service) => ({ loc: `${site.url}/${service.slug}/`, priority: '0.9', lastmod: today })),
    ...articles.map((article) => ({ loc: `${site.url}/blog/${article.slug}/`, priority: '0.6', lastmod: article.date })),
    ...cases.map((item) => ({ loc: `${site.url}/keysy/${item.slug}/`, priority: '0.5', lastmod: item.date })),
  ];

  const body = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.map((item) => `  <url><loc>${item.loc}</loc><lastmod>${item.lastmod}</lastmod><priority>${item.priority}</priority></url>`).join('\n')}
</urlset>`;

  return new Response(body, {
    headers: { 'Content-Type': 'application/xml; charset=utf-8' },
  });
};
