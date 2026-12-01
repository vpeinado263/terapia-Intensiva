import fs from 'fs';
import path from 'path';
import { getAllPostSummaries, getAllPostSlugs } from '../src/lib/posts';

const SITE_URL = 'https://blog-uci.example.com';
const OUTPUT_PATH = path.join(process.cwd(), 'public', 'sitemap.xml');

function generateSitemap(): void {
  const posts = getAllPostSummaries();
  const slugs = getAllPostSlugs();
  const categories = ['glosario', 'registro', 'farmacologia', 'procedimientos', 'seguridad'];

  const urls: string[] = [
    `${SITE_URL}/`,
  ];

  for (const category of categories) {
    urls.push(`${SITE_URL}/categoria/${category}`);
  }

  for (const slug of slugs) {
    const post = posts.find((p) => p.slug === slug);
    const lastmod = post?.reviewedOn ?? post?.date ?? new Date().toISOString().split('T')[0];
    urls.push(`  <url>
    <loc>${SITE_URL}/${slug}</loc>
    <lastmod>${lastmod}</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.8</priority>
  </url>`);
  }

  const staticUrls = [
    `${SITE_URL}/`,
    `${SITE_URL}/categoria/glosario`,
    `${SITE_URL}/categoria/registro`,
    `${SITE_URL}/categoria/farmacologia`,
    `${SITE_URL}/categoria/procedimientos`,
    `${SITE_URL}/categoria/seguridad`,
  ];

  const sitemapEntries = staticUrls.map((url) => {
    const isHome = url === `${SITE_URL}/`;
    return `  <url>
    <loc>${url}</loc>
    <lastmod>${new Date().toISOString().split('T')[0]}</lastmod>
    <changefreq>${isHome ? 'daily' : 'weekly'}</changefreq>
    <priority>${isHome ? '1.0' : '0.7'}</priority>
  </url>`;
  });

  const postEntries = slugs.map((slug) => {
    const post = posts.find((p) => p.slug === slug);
    const lastmod = post?.reviewedOn ?? post?.date ?? new Date().toISOString().split('T')[0];
    return `  <url>
    <loc>${SITE_URL}/${slug}</loc>
    <lastmod>${lastmod}</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.8</priority>
  </url>`;
  });

  const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
        xmlns:xhtml="http://www.w3.org/1999/xhtml">
${sitemapEntries.join('\n')}
${postEntries.join('\n')}
</urlset>`;

  fs.writeFileSync(OUTPUT_PATH, sitemap);
  console.log(`Sitemap generated at ${OUTPUT_PATH}`);
  console.log(`Total URLs: ${staticUrls.length + postEntries.length}`);
}

generateSitemap();