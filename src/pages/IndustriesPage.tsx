import { Link } from 'react-router-dom';
import { IMG } from '../data/images';
import { ArrowRight } from 'lucide-react';
import { INDUSTRIES } from '../data/siteContent';
import { ConversionBanner } from '../components/ConversionBanner';

/* docx section 6 "Industries, Page & Landing Card Copy" and section 4 "Industries We Serve". */
export function IndustriesPage() {
  return (
    <>
      <section className="page-hero">
        <div className="page-hero-bg" style={{ backgroundImage: `url(${IMG.P02.src})` }} aria-hidden="true" />
        <div className="page-hero-overlay" aria-hidden="true" />
        <div className="container page-hero-content">
          <div className="eyebrow" style={{ color: 'var(--brand-red)' }}>
            Industries We Serve
          </div>
          <h1>Built Around the Way Your Operation Works</h1>
          <p>
            Our industry pages organize SmartWays capabilities around operational systems and client pain points, not
            around our internal structure.
          </p>
          <div className="page-hero-actions">
            <Link to="/request-a-quote" className="btn btn-primary">
              Request a Quote
              <ArrowRight size={16} />
            </Link>
            <Link to="/mining-solutions" className="btn btn-secondary-dark">
              Explore Mining Solutions
            </Link>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="grid-2">
            {INDUSTRIES.map((sector) => (
              <article key={sector.id} id={sector.id} className="surface-card" style={{ padding: 30, scrollMarginTop: 90 }}>
                <h2 style={{ fontSize: 28, fontWeight: 700 }}>{sector.title}</h2>
                <p style={{ fontSize: 15.5, color: 'var(--text-primary)', fontWeight: 500 }}>{sector.valueProposition}</p>
                <p style={{ fontSize: 14.5, flex: 1 }}>{sector.homeSummary}</p>
                <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap', marginTop: 4 }}>
                  <Link to={sector.ctaPath} className="btn btn-primary btn-sm">
                    {sector.ctaLabel}
                    <ArrowRight size={14} />
                  </Link>
                  <Link to="/products-supply" className="btn btn-secondary-light btn-sm">
                    Products &amp; Supply
                  </Link>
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
