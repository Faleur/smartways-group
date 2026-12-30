import { Link } from 'react-router-dom';
import { articlesIn } from '../data/insights';
import { InsightCard } from './InsightCard';

/* Home page space for SmartWays Insights: the latest article, with links to both languages and to the listing. */
export function InsightsBand() {
  const latest = articlesIn('en')[0];
  if (!latest) return null;
  return (
    <section className="sw-insights-band" aria-labelledby="insights-band-title">
      <div className="sw-insights-band-head">
        <p className="nv-closing-eyebrow">
          <span className="notranslate" translate="no">SmartWays</span> Insights
        </p>
        <h2 className="sw-insights-band-title" id="insights-band-title">
          Reflections on Industry and Development in the DRC
        </h2>
        <p className="sw-insights-band-lead">
          Our perspectives on the industrial challenges and development prospects of the Democratic Republic of Congo,
          published in English and French.
        </p>
      </div>
      <InsightCard article={latest} />
      <div className="sw-insights-band-more">
        <Link to="/insights" className="nv-btn nv-btn--ghost">
          All insights
        </Link>
      </div>
    </section>
  );
}
