/* Title and description of every page for search engines and link previews.
   Descriptions reuse the approved page copy (docx). One entry per address: scripts/prerender.mjs builds
   the static pages and sitemap.xml from this list. */
import { ARTICLES } from './insights';

export type PageMeta = {
  path: string;
  title: string;
  description: string;
  image: string; // 1200x627 JPEG for link previews
  lang: 'en' | 'fr';
  name: string; // short name, used in breadcrumbs
  articleSlug?: string;
  noindex?: boolean;
};

const IMAGE = '/images/og-smartways-group.jpg';
const page = (path: string, name: string, title: string, description: string, image = IMAGE): PageMeta => ({
  path,
  name,
  title,
  description,
  image,
  lang: 'en',
});

export const PAGES: PageMeta[] = [
  page(
    '/',
    'Home',
    'SmartWays Group | Industrial Procurement & Integrated Operations Partner in the DRC',
    'SmartWays Group helps mining, energy, industrial, FMCG, telecom and infrastructure operators source, deliver and deploy the equipment, materials and operational solutions they need across the Democratic Republic of Congo.'
  ),
  page(
    '/products-supply',
    'Products & Supply',
    'Industrial Procurement & Supply in the DRC | SmartWays Group',
    'One commercial interface for industrial requirements, from specification and sourcing to delivery and replenishment. SmartWays coordinates multi-brand industrial procurement for clients operating in the DRC.'
  ),
  page(
    '/mining-solutions',
    'Mining Solutions',
    'Mining Supply, MRO & Site Support in the DRC | SmartWays Group',
    'SmartWays helps mining operations reduce supply-chain friction around the products, spares and site-support requirements that keep production running. DRC execution. Southern Africa sourcing.'
  ),
  page(
    '/industries',
    'Industries',
    'Industries We Serve in the DRC: Mining, Energy, FMCG, Telecom | SmartWays Group',
    'SmartWays Group is a DRC-based industrial procurement and integrated operations company supporting organizations across mining, energy, manufacturing, FMCG, telecommunications and infrastructure.'
  ),
  page(
    '/capabilities',
    'Capabilities',
    'Capabilities: Supply, Logistics, Construction, Energy, Digital | SmartWays Group',
    'Complementary execution capabilities that allow SmartWays to take a requirement further, from sourcing and logistics to installation, maintenance, field execution and reporting.'
  ),
  page(
    '/projects-references',
    'Projects & References',
    'Projects & References in the DRC | SmartWays Group',
    'Trusted across mining, industry, FMCG, energy, telecom and services. Verified assignments, delivery stories, photos and selected client references.'
  ),
  page(
    '/about',
    'About',
    'About SmartWays Group | Industrial Procurement Company in the DRC',
    'A Congolese platform for industrial procurement and execution: a single point of contact from sourcing and logistics to delivery, installation, maintenance and operational support.'
  ),
  page(
    '/contact',
    'Contact',
    'Contact SmartWays Group | Kinshasa, Lubumbashi, Lualaba, Johannesburg',
    'Contact points, locations and enquiry routes. Head office: Concession COTEX, 63 Avenue Colonel Mondjiba, Kinshasa, DR Congo.'
  ),
  page(
    '/request-a-quote',
    'Request a Quote',
    'Request a Quote for Industrial Supply in the DRC | SmartWays Group',
    'Send your RFQ to SmartWays Group: industrial equipment, materials and operational solutions sourced, delivered and deployed across the Democratic Republic of Congo.'
  ),
  page(
    '/insights',
    'Insights',
    'Insights: Industry in the DRC | SmartWays Group',
    'SmartWays Insights: reflections on industrial challenges and development prospects in the Democratic Republic of Congo, in English and French.',
    ARTICLES[0].ogImage
  ),
  ...ARTICLES.map((a) => ({
    path: `/insights/${a.slug}`,
    name: a.title,
    title: `${a.title} | SmartWays Group`,
    description: a.excerpt,
    image: a.ogImage,
    lang: a.lang,
    articleSlug: a.slug,
  })),
];

export const NOT_FOUND: PageMeta = { ...page('/404', 'Page not found', 'Page not found | SmartWays Group', ''), noindex: true };

export const metaFor = (pathname: string): PageMeta => {
  const path = pathname.replace(/\/+$/, '') || '/';
  return PAGES.find((p) => p.path === path) ?? NOT_FOUND;
};

