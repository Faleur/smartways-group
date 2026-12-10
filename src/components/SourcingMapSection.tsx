import { Link } from 'react-router-dom';
import { ArrowRight, MapPin } from 'lucide-react';
import { SOURCING_HUBS } from '../data/siteContent';

/* docx section 9 "Global Sourcing & Local Execution". */
export function SourcingMapSection() {
  return (
    <section className="section section-dark">
      <div className="container">
        <div className="section-header">
          <div className="section-header-copy">
            <h2 className="section-title">Global Sourcing. Local Execution.</h2>
            <p className="section-lead">
              International access only creates value when it can be converted into reliable local delivery.
            </p>
            <p className="section-lead">
              SmartWays connects clients in the DRC to qualified manufacturers, distributors, workshops and specialist
              partners while maintaining one local commercial and execution interface.
            </p>
          </div>
          <Link to="/request-a-quote" className="btn btn-primary">
            Send Us Your RFQ
            <ArrowRight size={16} />
          </Link>
        </div>

        <div className="grid-3">
          {SOURCING_HUBS.map((hub) => (
            <article key={hub.id} className="dark-card">
              <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 8 }}>
                <MapPin size={18} color="#eb3f3a" />
                <h3 style={{ fontSize: 18, color: '#fff' }}>{hub.name}</h3>
              </div>
              <p style={{ fontSize: 14.5, color: '#cbd5e1', lineHeight: 1.6 }}>{hub.role}</p>
            </article>
          ))}
        </div>

        <div className="step-detail-bar" style={{ marginTop: 28 }}>
          <div>
            <div className="eyebrow" style={{ color: 'var(--brand-red)' }}>
              Execution principle
            </div>
            <p style={{ fontSize: 15, color: '#f1f5f9' }}>
              SmartWays remains accountable for the commercial and local execution interface. Product selection,
              engineering, repair, inspection, calibration or other specialist scopes remain tied to the verified
              capability of the selected manufacturer or technical partner.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
