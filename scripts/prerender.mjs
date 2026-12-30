// After `vite build`: write every page as plain HTML (dist/<page>/index.html) with its own title, description,
// link-preview tags and structured data, plus sitemap.xml, robots.txt and 404.html. Search engines and LinkedIn
// read these files directly; in the browser the React app then takes over as usual.
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { pathToFileURL } from 'node:url';
import { resolve } from 'node:path';

const { render, PAGES, NOT_FOUND, ARTICLES, CONTACT_DETAILS, OFFICES, SITE_URL } = await import(
  pathToFileURL(resolve('node_modules/.ssr/entry-server.js')).href
);
const shell = readFileSync('dist/index.html', 'utf8');
const esc = (s) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');
const abs = (p) => SITE_URL + p;

const office = OFFICES[0];
const ORGANIZATION = {
  '@type': 'Organization',
  '@id': abs('/#organization'),
  name: 'SmartWays Group',
  url: abs('/'),
  logo: abs('/favicon-512.png'),
  image: abs('/images/og-smartways-group.jpg'),
  description: PAGES[0].description,
  email: CONTACT_DETAILS.emails[0],
  telephone: CONTACT_DETAILS.phonesDrc[0],
  address: {
    '@type': 'PostalAddress',
    streetAddress: office.lines[0],
    addressLocality: 'Kinshasa',
    addressCountry: 'CD',
  },
  areaServed: { '@type': 'Country', name: 'Democratic Republic of the Congo' },
  contactPoint: [
    ...CONTACT_DETAILS.phonesDrc.map((telephone) => ({ '@type': 'ContactPoint', contactType: 'sales', telephone, areaServed: 'CD' })),
    ...CONTACT_DETAILS.phonesZa.map((telephone) => ({ '@type': 'ContactPoint', contactType: 'sales', telephone, areaServed: 'ZA' })),
  ],
};
const WEBSITE = {
  '@type': 'WebSite',
  '@id': abs('/#website'),
  url: abs('/'),
  name: 'SmartWays Group',
  inLanguage: 'en',
  publisher: { '@id': ORGANIZATION['@id'] },
};

function structuredData(page, article) {
  const graph = [ORGANIZATION, WEBSITE];
  if (page.path !== '/') {
    const trail = [PAGES[0], ...(article ? [PAGES.find((p) => p.path === '/insights')] : []), page];
    graph.push({
      '@type': 'BreadcrumbList',
      itemListElement: trail.map((p, i) => ({ '@type': 'ListItem', position: i + 1, name: p.name, item: abs(p.path) })),
    });
  }
  if (article)
    graph.push({
      '@type': 'Article',
      headline: article.title,
      description: article.excerpt,
      image: abs(article.ogImage),
      datePublished: article.date,
      inLanguage: article.lang,
      mainEntityOfPage: abs(page.path),
      author: { '@type': 'Person', name: article.author, jobTitle: article.role },
      publisher: { '@id': ORGANIZATION['@id'] },
    });
  return JSON.stringify({ '@context': 'https://schema.org', '@graph': graph }).replace(/</g, '\\u003c');
}

/* The two language versions of an article point to each other. */
const alternates = (article) => {
  const other = article && ARTICLES.find((b) => b.slug === article.translation);
  return other ? [article, other].map((a) => ({ lang: a.lang, href: abs(`/insights/${a.slug}`) })) : [];
};

function write(page, file) {
  const article = ARTICLES.find((a) => a.slug === page.articleSlug);
  const url = abs(page.path);
  const tags = [
    `<meta name="robots" content="${page.noindex ? 'noindex' : 'index, follow, max-image-preview:large'}" />`,
    ...(page.noindex
      ? []
      : [
          `<link rel="canonical" href="${url}" />`,
          ...alternates(article).map((a) => `<link rel="alternate" hreflang="${a.lang}" href="${a.href}" />`),
          `<meta property="og:type" content="${article ? 'article' : 'website'}" />`,
          `<meta property="og:site_name" content="SmartWays Group" />`,
          `<meta property="og:locale" content="${page.lang === 'fr' ? 'fr_FR' : 'en_GB'}" />`,
          `<meta property="og:title" content="${esc(page.title)}" />`,
          `<meta property="og:description" content="${esc(page.description)}" />`,
          `<meta property="og:url" content="${url}" />`,
          `<meta property="og:image" content="${abs(page.image)}" />`,
          `<meta property="og:image:width" content="1200" />`,
          `<meta property="og:image:height" content="627" />`,
          `<meta name="twitter:card" content="summary_large_image" />`,
          ...(article
            ? [
                `<meta property="article:author" content="${esc(article.author)}" />`,
                `<meta property="article:published_time" content="${article.date}" />`,
              ]
            : []),
          `<script type="application/ld+json">${structuredData(page, article)}</script>`,
        ]),
  ].join('\n    ');
  const body = render(page.path);
  if (!/<h1[\s>]/.test(body)) throw new Error(`${page.path}: no <h1> in the rendered page`);
  // Function replacements: page text may contain "$".
  const html = shell
    .replace(/<html lang="[^"]*">/, () => `<html lang="${page.lang}">`)
    .replace(/<title>[\s\S]*?<\/title>/, () => `<title>${esc(page.title)}</title>`)
    .replace(/<meta\s+name="description"[\s\S]*?\/>/, () => `<meta name="description" content="${esc(page.description)}" />`)
    .replace('</head>', () => `    ${tags}\n  </head>`)
    .replace('<div id="root"></div>', () => `<div id="root">${body}</div>`);
  if (!html.includes(body)) throw new Error(`${page.path}: page content not inserted`);
  writeFileSync(file, html);
  console.log('prerendered', page.path);
}

for (const page of PAGES) {
  const dir = page.path === '/' ? 'dist' : `dist${page.path}`;
  mkdirSync(dir, { recursive: true });
  write(page, `${dir}/index.html`);
}
write(NOT_FOUND, 'dist/404.html');

const urls = PAGES.map((page) => {
  const article = ARTICLES.find((a) => a.slug === page.articleSlug);
  return [
    '  <url>',
    `    <loc>${abs(page.path)}</loc>`,
    article ? `    <lastmod>${article.date}</lastmod>` : '',
    ...alternates(article).map((a) => `    <xhtml:link rel="alternate" hreflang="${a.lang}" href="${a.href}" />`),
    '  </url>',
  ]
    .filter(Boolean)
    .join('\n');
});
writeFileSync(
  'dist/sitemap.xml',
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n${urls.join('\n')}\n</urlset>\n`
);
writeFileSync('dist/robots.txt', `User-agent: *\nAllow: /\n\nSitemap: ${abs('/sitemap.xml')}\n`);
console.log(`sitemap.xml: ${PAGES.length} pages`);
