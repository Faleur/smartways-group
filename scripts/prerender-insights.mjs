// After `vite build`: write dist/insights/index.html and dist/insights/<slug>/index.html, copies of the app shell
// with each page's own title, description and link-preview tags, so LinkedIn and search engines (which do not run
// JavaScript) show the article title and image. The React app then renders the page as usual.
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';

const SITE_URL = (process.env.VITE_SITE_URL || 'https://smartways-group-test.netlify.app').replace(/\/+$/, '');
const src = readFileSync('src/data/insights.ts', 'utf8').replace(/\r\n/g, '\n');
const json = src.split('export const ARTICLES: Article[] = ')[1].split(';\n\nexport const')[0];
const articles = JSON.parse(json);
const shell = readFileSync('dist/index.html', 'utf8');
const esc = (s) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');

function page({ path, title, description, image, lang, type = 'website', extra = '' }) {
  const tags = [
    `<link rel="canonical" href="${SITE_URL}${path}" />`,
    `<meta property="og:type" content="${type}" />`,
    `<meta property="og:site_name" content="SmartWays Group" />`,
    `<meta property="og:title" content="${esc(title)}" />`,
    `<meta property="og:description" content="${esc(description)}" />`,
    `<meta property="og:url" content="${SITE_URL}${path}" />`,
    `<meta property="og:image" content="${SITE_URL}${image}" />`,
    `<meta property="og:image:width" content="1200" />`,
    `<meta property="og:image:height" content="627" />`,
    `<meta name="twitter:card" content="summary_large_image" />`,
    extra,
  ].filter(Boolean).join('\n    ');
  let html = shell
    .replace(/<html lang="[^"]*">/, `<html lang="${lang}">`)
    .replace(/<title>[\s\S]*?<\/title>/, `<title>${esc(title)}</title>`)
    .replace(/<meta\s+name="description"[\s\S]*?\/>/, `<meta name="description" content="${esc(description)}" />`)
    .replace('</head>', `    ${tags}\n  </head>`);
  const dir = `dist${path}`;
  mkdirSync(dir, { recursive: true });
  writeFileSync(`${dir}/index.html`, html);
  console.log('prerendered', path);
}

page({
  path: '/insights',
  title: 'Insights | SmartWays Group',
  description: 'SmartWays Insights: reflections on industrial challenges and development prospects in the Democratic Republic of Congo, in English and French.',
  image: articles[0].ogImage,
  lang: 'en',
});
for (const a of articles) {
  const other = articles.find((b) => b.slug === a.translation);
  page({
    path: `/insights/${a.slug}`,
    title: `${a.title} | SmartWays Group`,
    description: a.excerpt,
    image: a.ogImage,
    lang: a.lang,
    type: 'article',
    extra: [
      `<meta property="article:author" content="${esc(a.author)}" />`,
      `<meta property="article:published_time" content="${a.date}" />`,
      `<meta property="og:locale" content="${a.lang === 'fr' ? 'fr_FR' : 'en_GB'}" />`,
      `<link rel="alternate" hreflang="${a.lang}" href="${SITE_URL}/insights/${a.slug}" />`,
      other ? `<link rel="alternate" hreflang="${other.lang}" href="${SITE_URL}/insights/${other.slug}" />` : '',
    ].filter(Boolean).join('\n    '),
  });
}
