import type { APIRoute } from 'astro';
import { visibleProjects } from '../data/research';

const SITE = 'https://rois1995.github.io';

export const GET: APIRoute = () => {
  const staticPaths = ['/', '/research/', '/software/', '/publications/', '/about/'];
  const projectPaths = visibleProjects.map((p) => `/research/${p.slug}/`);
  const urls = [...staticPaths, ...projectPaths];
  const lastmod = new Date().toISOString().slice(0, 10);

  const xml = [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
    ...urls.map(
      (u) =>
        `  <url><loc>${SITE}${u}</loc><lastmod>${lastmod}</lastmod><changefreq>monthly</changefreq></url>`
    ),
    '</urlset>',
  ].join('\n');

  return new Response(xml, {
    headers: { 'Content-Type': 'application/xml; charset=utf-8' },
  });
};
