import { Link, useLocation } from 'react-router-dom';
import { IMG, altOf } from '../data/images';
import { ArrowRight, CheckCircle2, ShieldAlert } from 'lucide-react';
import { SUPPLY_CATEGORIES, SUPPLY_MODELS } from '../data/siteContent';
import { ConversionBanner } from '../components/ConversionBanner';

/* docx section 5 "Products & Supply, Master Copy" and section 4 "What We Supply". */
const WHAT_WE_SOLVE = [
  'Critical or recurring items affected by long lead times or fragmented suppliers.',
  'Multi-brand MRO baskets that are inefficient to source through numerous small purchase orders.',
  'Hard-to-source items requiring supplier verification or technical clarification.',
  'Requirements where certificates, documentation, warranty and traceability are essential.',
  'Recurring demand that can evolve from spot buys into framework, call-off, kitting or managed-supply arrangements.',
];

export function ProductsSupplyPage() {
  const { hash } = useLocation();
  const target = decodeURIComponent(hash.slice(1));

  return (
    <>
      <section className="page-hero">
        <div className="page-hero-bg" style={{ backgroundImage: `url(${IMG.P01.src})` }} aria-hidden="true" />
        <div className="page-hero-overlay" aria-hidden="true" />
        <div className="container page-hero-content">
          <div className="eyebrow" style={{ color: 'var(--brand-red)' }}>
            Products &amp; Supply
          </div>
          <h1>Industrial Procurement &amp; Supply</h1>
          <p>
            One commercial interface for industrial requirements, from specification and sourcing to delivery and
            replenishment.
          </p>
          <p>
            SmartWays coordinates multi-brand industrial procurement for clients operating in the DRC. We combine local
            client coordination, qualified regional and international sourcing, document control, logistics and delivery
            visibility to make procurement easier to govern.
          </p>
          <div className="page-hero-actions">
            <Link to="/request-a-quote" className="btn btn-primary">
              Request a Quote
              <ArrowRight size={16} />
            </Link>
            <a href="#supply-models" className="btn btn-secondary-dark">
              Supply Models
            </a>
          </div>
        </div>
      </section>

      <section className="section-sm section-surface">
        <div className="container">
          <h2 className="section-title" style={{ fontSize: 32 }}>
            What We Solve
          </h2>
          <div className="surface-card" style={{ marginTop: 20 }}>
            <ul className="check-list">
              {WHAT_WE_SOLVE.map((item) => (
                <li key={item}>
                  <CheckCircle2 size={18} color="#eb3f3a" style={{ flexShrink: 0, marginTop: 2 }} />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="section" id="categories">
        <div className="container">
          <div className="section-header">
            <div className="section-header-copy">
              <div className="eyebrow">What We Supply</div>
              <h2 className="section-title">The products that keep operations moving.</h2>
              <p className="section-lead">
                From recurring MRO and HSE requirements to critical equipment and technically controlled supply,
                SmartWays coordinates qualified sourcing, documentation, logistics and delivery through one accountable
                interface.
              </p>
            </div>
          </div>

          <div className="grid-3">
            {SUPPLY_CATEGORIES.map((cat) => (
              <article
                key={cat.id}
                id={cat.id}
                className={`category-card ${target === cat.id ? 'is-target' : ''}`}
                style={{ scrollMarginTop: 90 }}
              >
                <div className="category-card-media">
                  <img src={cat.image} alt={altOf(cat.image) || cat.title} loading="lazy" />
                </div>
                <div className="category-card-body">
                  <h3>{cat.title}</h3>
                  <p>{cat.scope}</p>
                  <Link
                    to={`/request-a-quote?category=${encodeURIComponent(cat.title)}`}
                    className="card-action-link"
                  >
                    Request a Quote
                    <ArrowRight size={14} />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="supply-models" className="section section-surface">
        <div className="container">
          <h2 className="section-title">Supply Models</h2>
          <div className="data-table-wrap" style={{ marginTop: 24 }}>
            <table className="data-table">
              <thead>
                <tr>
                  <th>Model</th>
                  <th>Best used when</th>
                  <th>SmartWays contribution</th>
                </tr>
              </thead>
              <tbody>
                {SUPPLY_MODELS.map((model) => (
                  <tr key={model.title}>
                    <td>{model.title}</td>
                    <td data-label="Best used when">{model.bestUsedWhen}</td>
                    <td data-label="SmartWays contribution">{model.contribution}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div
            className="surface-card"
            style={{ marginTop: 28, borderLeft: '4px solid var(--brand-red)', flexDirection: 'row', alignItems: 'flex-start', gap: 16 }}
          >
            <ShieldAlert size={24} color="#eb3f3a" style={{ flexShrink: 0, marginTop: 2 }} />
            <div>
              <h3 style={{ fontSize: 19, marginBottom: 6 }}>Procurement Assurance</h3>
              <p>
                Each material requirement should be reviewed for technical fit, supplier status, documentation, HSE
                conditions, export readiness, commercial exposure and delivery feasibility before commitment.
                Safety-critical or highly technical scopes are coordinated through appropriately qualified partners and
                client-approved technical conditions.
              </p>
            </div>
          </div>
        </div>
      </section>

      <ConversionBanner />
    </>
  );
}
