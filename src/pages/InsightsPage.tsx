import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ARTICLES, articlesIn } from '../data/insights';
import { InsightCard } from '../components/InsightCard';
import { LINKEDIN_NEWSLETTER_URL, setPageMeta } from '../lib/seo';

/* SmartWays Insights: our reflections on industrial challenges and development prospects in the DRC. */
export function InsightsPage() {
  useEffect(
    () =>
      setPageMeta({
        title: 'Insights | SmartWays Group',
        description:
          'SmartWays Insights: reflections on industrial challenges and development prospects in the Democratic Republic of Congo, in English and French.',
        path: '/insights',
      }),
    []
  );
  const featured = articlesIn('en');

  return (
    <>
      <section className="page-hero">
        <div className="page-hero-bg" style={{ backgroundImage: `url(${ARTICLES[0].image})` }} aria-hidden="true" />
        <div className="page-hero-overlay" aria-hidden="true" />
        <div className="container page-hero-content">
          <div className="eyebrow" style={{ color: 'var(--brand-red)' }}>
            <span className="notranslate" translate="no">SmartWays</span> Insights
          </div>
          <h1>Industrial Perspectives on the DRC</h1>
          <p>
            Our reflections on the industrial challenges and development prospects of the Democratic Republic of Congo:
            local content, supply chains, skills and partnerships. Every article is published in English and French.
          </p>
          <div className="page-hero-actions">
            <Link to={`/insights/${featured[0].slug}`} className="btn btn-primary">
              Latest article
            </Link>
            {LINKEDIN_NEWSLETTER_URL ? (
              <a href={LINKEDIN_NEWSLETTER_URL} target="_blank" rel="noopener noreferrer" className="btn btn-secondary-dark">
                Subscribe on LinkedIn
              </a>
            ) : (
              <a href="#newsletter" className="btn btn-secondary-dark">
                Subscribe to the newsletter
              </a>
            )}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <h2 className="section-title">Latest articles</h2>
          <div className="sw-insight-list">
            {featured.map((a) => (
              <InsightCard key={a.slug} article={a} />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
