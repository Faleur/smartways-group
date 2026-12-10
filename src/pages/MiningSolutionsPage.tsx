import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { MINING_ENTRY_SOLUTIONS, MINING_PLATFORMS } from '../data/siteContent';
import { ExecutionModelSection } from '../components/ExecutionModelSection';
import { ConversionBanner } from '../components/ConversionBanner';

/* docx section 8 "Mining Solutions, Revised Landing Page". */
export function MiningSolutionsPage() {
  return (
    <>
      <section className="page-hero">
        <div className="page-hero-bg" style={{ backgroundImage: 'url(/images/mining-hero.jpg)' }} aria-hidden="true" />
        <div className="page-hero-overlay" aria-hidden="true" />
        <div className="container page-hero-content">
          <div className="eyebrow" style={{ color: '#ff8a85' }}>
            SmartWays Mining Solutions
          </div>
          <h1>Integrated Supply, MRO &amp; Site Support for Mining Operations</h1>
          <p style={{ color: '#f8fafc', fontWeight: 600, marginBottom: 10 }}>
            DRC execution. Southern Africa sourcing. International supplier network.
          </p>
          <p>
            SmartWays helps mining operations reduce supply-chain friction around the products, spares and site-support
            requirements that keep production running. We coordinate technical qualification, sourcing, logistics and
            local delivery through one accountable commercial interface.
          </p>
          <div className="page-hero-actions">
            <Link to="/request-a-quote?industry=Mining" className="btn btn-primary">
              Submit an RFQ
              <ArrowRight size={16} />
            </Link>
            <Link to="/contact" className="btn btn-secondary-dark">
              Talk to Our Mining Team
            </Link>
          </div>
        </div>
      </section>

      <section className="section-sm section-surface">
        <div className="container">
          <h2 className="section-title" style={{ fontSize: 34 }}>
            Built Around Operational Continuity
          </h2>
          <p className="section-lead" style={{ maxWidth: 860 }}>
            Mining procurement is not only about price. A wrong specification, incomplete documentation, late delivery or
            unsupported substitution can stop an otherwise available asset, create safety exposure and increase
            working-capital pressure. SmartWays structures the route from operational need to compliant delivery and
            replenishment.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <h2 className="section-title">Six Solution Platforms</h2>
          <div className="grid-3" style={{ marginTop: 28 }}>
            {MINING_PLATFORMS.map((platform) => (
              <article key={platform.number} className="surface-card">
                <span style={{ fontSize: 13, fontWeight: 700, color: 'var(--brand-red)' }}>{platform.number}</span>
                <h3>{platform.title}</h3>
                <p style={{ flex: 1 }}>{platform.summary}</p>
                <Link
                  to={`/request-a-quote?industry=Mining&category=${encodeURIComponent(platform.title)}`}
                  className="card-action-link"
                  style={{ marginTop: 10 }}
                >
                  Send a Mining RFQ
                  <ArrowRight size={14} />
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section section-surface">
        <div className="container">
          <h2 className="section-title">Three Recommended Entry Solutions</h2>
          <div className="data-table-wrap" style={{ marginTop: 24 }}>
            <table className="data-table">
              <thead>
                <tr>
                  <th>Entry solution</th>
                  <th>First engagement</th>
                  <th>Path to scale</th>
                </tr>
              </thead>
              <tbody>
                {MINING_ENTRY_SOLUTIONS.map((entry) => (
                  <tr key={entry.title}>
                    <td>{entry.title}</td>
                    <td data-label="First engagement">{entry.firstEngagement}</td>
                    <td data-label="Path to scale">{entry.pathToScale}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <ExecutionModelSection />

      <ConversionBanner
        eyebrow=""
        title="Start with one operational problem."
        description="Share one site requirement, asset family, recurring stock-out or planned maintenance need. SmartWays will structure the data request, supplier or partner gate, sourcing route and controlled first-supply model before proposing scale."
        ctaLabel="Send a Mining RFQ"
        ctaTo="/request-a-quote?industry=Mining"
      />
    </>
  );
}
