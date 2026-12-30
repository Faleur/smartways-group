/* Page title, description and link-preview tags for single-page navigation.
   The static copies written by scripts/prerender-insights.mjs carry the same tags for crawlers (LinkedIn, Google). */

/* Public address of the site, used in canonical and share links. Override with VITE_SITE_URL at build time. */
export const SITE_URL = (import.meta.env.VITE_SITE_URL || 'https://smartways-group-test.netlify.app').replace(/\/+$/, '');

/* Link to the SmartWays Group LinkedIn newsletter, once created on LinkedIn. Leave empty to hide the buttons. */
export const LINKEDIN_NEWSLETTER_URL = import.meta.env.VITE_LINKEDIN_NEWSLETTER_URL || '';

const DEFAULT_TITLE = 'SmartWays Group | Industrial Procurement & Integrated Operations Partner in the DRC';

function setMeta(attr: 'name' | 'property', key: string, content: string) {
  let el = document.head.querySelector<HTMLMetaElement>(`meta[${attr}="${key}"]`);
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.content = content;
}

export function setPageMeta({ title, description, path, image }: { title: string; description: string; path: string; image?: string }) {
  document.title = title;
  setMeta('name', 'description', description);
  setMeta('property', 'og:title', title);
  setMeta('property', 'og:description', description);
  setMeta('property', 'og:url', SITE_URL + path);
  if (image) setMeta('property', 'og:image', SITE_URL + image);
  let canonical = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
  if (!canonical) {
    canonical = document.createElement('link');
    canonical.rel = 'canonical';
    document.head.appendChild(canonical);
  }
  canonical.href = SITE_URL + path;
  return () => {
    document.title = DEFAULT_TITLE;
  };
}
