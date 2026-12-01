const fs = require('fs');
const path = require('path');

const POSTS_DIRECTORY = path.join(process.cwd(), 'src/posts');

function getAllPostSlugs() {
  const filenames = fs.readdirSync(POSTS_DIRECTORY);
  return filenames
    .filter((filename) => filename.endsWith('.md'))
    .map((filename) => filename.replace(/\.md$/, ''));
}

function matter(fileContents) {
  const match = fileContents.match(/^---\n([\s\S]*?)\n---/);
  if (!match) return { data: {}, content: fileContents };
  const frontmatter = {};
  match[1].split('\n').forEach((line) => {
    const [key, ...valueParts] = line.split(':');
    if (key && valueParts.length) {
      let value = valueParts.join(':').trim();
      if ((value.startsWith('"') && value.endsWith('"')) || (value.startsWith("'") && value.endsWith("'"))) {
        value = value.slice(1, -1);
      }
      if (value.startsWith('[') && value.endsWith(']')) {
        try {
          value = JSON.parse(value);
        } catch {
          value = value.slice(1, -1).split(',').map(v => v.trim().replace(/['"]/g, ''));
        }
      }
      frontmatter[key.trim()] = value;
    }
  });
  return { data: frontmatter, content: fileContents.slice(match[0].length).trim() };
}

function getAllPostSummaries() {
  const slugs = getAllPostSlugs();
  const summaries = slugs
    .map((slug) => {
      const filePath = path.join(POSTS_DIRECTORY, `${slug}.md`);
      const fileContents = fs.readFileSync(filePath, 'utf8');
      const { data } = matter(fileContents);
      if (data.draft) return null;
      return {
        ...data,
        slug,
      };
    })
    .filter((summary) => summary !== null)
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
  return summaries;
}

function generateSitemap() {
  const SITE_URL = 'https://blog-uci.example.com';
  const OUTPUT_PATH = path.join(process.cwd(), 'public', 'sitemap.xml');

  const posts = getAllPostSummaries();
  const slugs = getAllPostSlugs();
  const categories = ['glosario', 'registro', 'farmacologia', 'procedimientos', 'seguridad'];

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