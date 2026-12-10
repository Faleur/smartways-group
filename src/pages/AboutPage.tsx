import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import { BRAND_ARCHITECTURE, CLIENT_GAINS } from '../data/siteContent';
import { SourcingMapSection } from '../components/SourcingMapSection';
import { ConversionBanner } from '../components/ConversionBanner';

/* docx section 10 "About SmartWays, Master Copy", section 3 "Brand architecture", section 9 sourcing. */
export function AboutPage() {
  return (
    <>
      <section className="page-hero">
        <div className="page-hero-bg" style={{ backgroundImage: 'url(/images/hero-industrial.jpg)' }} aria-hidden="true" />
        <div className="page-hero-overlay" aria-hidden="true" />
        <div className="container page-hero-content">
          <div className="eyebrow" style={{ color: '#ff8a85' }}>
            About SmartWays
          </div>
          <h1>A Congolese Platform for Industrial Procurement &amp; Execution</h1>
          <p>
            SmartWays Group is a DRC-based industrial procurement and integrated operations company supporting local and
            international organizations across mining, energy, manufacturing, FMCG, telecommunications and
            infrastructure.
          </p>
          <div className="page-hero-actions">
            <Link to="/request-a-quote" className="btn btn-primary">
              Request a Quote
              <ArrowRight size={16} />
            </Link>
            <Link to="/capabilities" className="btn btn-secondary-dark">
              Capabilities
            </Link>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="grid-2" style={{ alignItems: 'center', marginBottom: 56 }}>
            <div>
              <p className="section-lead">
                We help clients source critical equipment and materials, coordinate supply chains and execute
                operational requirements on the ground. Through our procurement capabilities and specialized business
                units, we provide a single point of contact from sourcing and logistics to delivery, installation,
                maintenance and operational support.
              </p>
            </div>
            <div className="dark-card" style={{ color: '#ffffff', borderLeft: '4px solid var(--brand-red)', padding: 32 }}>
              <div className="eyebrow" style={{ color: '#ff8a85' }}>
                Brand promise
              </div>
              <h3 style={{ fontSize: 26, fontWeight: 700, marginBottom: 12, lineHeight: 1.2 }}>
                THE RIGHT SOLUTION. THE RIGHT SOURCE. DELIVERED WHERE YOUR OPERATIONS NEED IT.
              </h3>
              <p style={{ fontSize: 15, color: '#cbd5e1', lineHeight: 1.6 }}>
                SmartWays combines global sourcing discipline with local execution capability in the DRC.
              </p>
            </div>
          </div>

          <h2 className="section-title" style={{ marginBottom: 28 }}>
            What Clients Gain
          </h2>
          <div className="grid-3">
            {CLIENT_GAINS.map((gain) => (
              <article key={gain.title} className="surface-card">
                <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                  <CheckCircle2 size={20} color="#eb3f3a" />
                  <h3 style={{ fontSize: 20 }}>{gain.title}</h3>
                </div>
                <p>{gain.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section section-surface">
        <div className="container">
          <h2 className="section-title">Brand architecture</h2>
          <div className="data-table-wrap" style={{ marginTop: 24 }}>
            <table className="data-table">
              <thead>
                <tr>
                  <th>Name</th>
                  <th>Role</th>
                  <th>Public positioning</th>
                </tr>
              </thead>
              <tbody>
                {BRAND_ARCHITECTURE.map((row) => (
                  <tr key={row.name}>
                    <td>{row.name}</td>
                    <td data-label="Role">{row.role}</td>
                    <td data-label="Public positioning">{row.positioning}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <SourcingMapSection />

      <ConversionBanner />
    </>
  );
}
