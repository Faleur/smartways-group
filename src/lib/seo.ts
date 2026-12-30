/* Page title, description and link tags for single-page navigation.
   The static copies written by scripts/prerender.mjs carry the same tags for crawlers (Google, Bing, LinkedIn). */
import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { metaFor } from '../data/pageMeta';

/* Public address of the site, used in canonical and share links. Override with VITE_SITE_URL at build time. */
export const SITE_URL = (import.meta.env.VITE_SITE_URL || 'https://smartwayscongo.com').replace(/\/+$/, '');

/* Link to the SmartWays Group LinkedIn newsletter, once created on LinkedIn. Leave empty to hide the buttons. */
export const LINKEDIN_NEWSLETTER_URL = import.meta.env.VITE_LINKEDIN_NEWSLETTER_URL || '';

function setMeta(attr: 'name' | 'property', key: string, content: string) {
  let el = document.head.querySelector<HTMLMetaElement>(`meta[${attr}="${key}"]`);
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.content = content;
}

/* Keeps the head in step with the address while the visitor moves around the site. */
export function PageHead() {
  const { pathname } = useLocation();
  useEffect(() => {
    const m = metaFor(pathname);
    const url = SITE_URL + m.path;
    document.title = m.title;
    setMeta('name', 'description', m.description);
    setMeta('name', 'robots', m.noindex ? 'noindex' : 'index, follow, max-image-preview:large');
    setMeta('property', 'og:title', m.title);
    setMeta('property', 'og:description', m.description);
    setMeta('property', 'og:url', url);
    setMeta('property', 'og:image', SITE_URL + m.image);
    document.head.querySelectorAll('link[rel="canonical"], link[rel="alternate"][hreflang]').forEach((l) => l.remove());
    if (!m.noindex) {
      const canonical = document.createElement('link');
      canonical.rel = 'canonical';
      canonical.href = url;
      document.head.appendChild(canonical);
    }
  }, [pathname]);
  return null;
}
