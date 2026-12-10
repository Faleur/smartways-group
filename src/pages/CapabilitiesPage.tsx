import { brand } from '../components/Brand';
import { IMG, altOf } from '../data/images';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { CAPABILITIES } from '../data/siteContent';
import { ConversionBanner } from '../components/ConversionBanner';

/* docx section 7 "Capabilities, Business Unit Copy". */
export function CapabilitiesPage() {
  return (
    <>
      <section className="page-hero">
        <div className="page-hero-bg" style={{ backgroundImage: `url(${IMG.P03.src})` }} aria-hidden="true" />
        <div className="page-hero-overlay" aria-hidden="true" />
        <div className="container page-hero-content">
          <div className="eyebrow" style={{ color: 'var(--brand-red)' }}>
            Capabilities
          </div>
          <h1>One Group. Coordinated Delivery.</h1>
          <p>
            Our business units are not separate stories. They are complementary execution capabilities that allow
            SmartWays to take a requirement further, from sourcing and logistics to installation, maintenance, field
            execution and reporting.
          </p>
          <div className="page-hero-actions">
            <Link to="/request-a-quote" className="btn btn-primary">
              Request a Quote
              <ArrowRight size={16} />
            </Link>
            <Link to="/products-supply" className="btn btn-secondary-dark">
              Products &amp; Supply
            </Link>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div style={{ display: 'flex', flexDirection: 'column', gap: 28 }}>
            {CAPABILITIES.map((unit) => (
              <article
                id={unit.id}
                key={unit.id}
                className="surface-card capability-row"
                style={{ scrollMarginTop: 110 }}
              >
                <img className="capability-row-media" src={unit.image} alt={altOf(unit.image)} loading="lazy" />
                <div className="capability-row-body">
                <span className="tag-pill" style={{ alignSelf: 'flex-start' }}>
                  {unit.role}
                </span>
                <h2 className="notranslate" translate="no" style={{ fontSize: 32, fontWeight: 700, marginBottom: 6 }}>{unit.name}</h2>
                <p style={{ fontSize: 16, fontWeight: 600, color: 'var(--brand-red)', marginBottom: 14 }}>{unit.tagline}</p>
                <p style={{ fontSize: 15.5, color: 'var(--text-secondary)', lineHeight: 1.65, maxWidth: 900 }}>
                  {brand(unit.fullDescription)}
                </p>
                <div style={{ marginTop: 18 }}>
                  <Link
                    to={`/request-a-quote?category=${encodeURIComponent(unit.name)}`}
                    className="btn btn-primary btn-sm"
                  >
                    Request a Quote
                    <ArrowRight size={14} />
                  </Link>
                </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <ConversionBanner />
    </>
  );
}
