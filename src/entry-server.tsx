/* Used only at build time by scripts/prerender.mjs: turns each page into plain HTML. */
import { renderToString } from 'react-dom/server';
import { StaticRouter } from 'react-router-dom';
import { AppContent } from './App';

export { PAGES, NOT_FOUND } from './data/pageMeta';
export { ARTICLES } from './data/insights';
export { CONTACT_DETAILS, OFFICES } from './data/siteContent';
export { SITE_URL } from './lib/seo';

export const render = (path: string) =>
  renderToString(
    <StaticRouter location={path}>
      <AppContent />
    </StaticRouter>
  );
