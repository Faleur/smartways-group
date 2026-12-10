import { Link } from 'react-router-dom';
import { IMG } from '../data/images';
import { ArrowRight, Globe2, Mail, MapPin, Phone } from 'lucide-react';
import { CONTACT_DETAILS, CONTACT_ROUTES, OFFICES } from '../data/siteContent';
import { ContactForm } from '../components/ContactForm';

/* docx section 3 ("Contact points, locations and enquiry routes"), section 12 contact routing,
   section 9 Southern Africa Desk; office details as supplied by SmartWays. */

export function ContactPage() {
  return (
    <>
      <section className="page-hero">
        <div className="page-hero-bg" style={{ backgroundImage: `url(${IMG.P07.src})` }} aria-hidden="true" />
        <div className="page-hero-overlay" aria-hidden="true" />
        <div className="container page-hero-content">
          <div className="eyebrow" style={{ color: 'var(--brand-red)' }}>
            Contact
          </div>
          <h1>Contact points, locations and enquiry routes.</h1>
          <p>Write to the right team in a few seconds: choose your topic and the form adapts.</p>
          <div className="page-hero-actions">
            <a href="#contact-form" className="btn btn-primary">
              Write to us
            </a>
            <Link to="/request-a-quote" className="btn btn-secondary-dark">
              Request a Quote
            </Link>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container sw-contact-wrap">
          <ContactForm />
        </div>
      </section>

      <section className="section section-surface">
        <div className="container">
          <div className="grid-2" style={{ gap: 36, alignItems: 'start' }}>
            <div>
              <h2 className="section-title">Contact routing</h2>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 14, marginTop: 24 }}>
                {CONTACT_ROUTES.map((route) => (
                  <div key={route.email} className="surface-card" style={{ padding: 20 }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 12, flexWrap: 'wrap' }}>
                      <h3 style={{ fontSize: 18 }}>{route.label}</h3>
                      <a
                        href={`mailto:${route.email}`}
                        style={{ fontSize: 14, fontWeight: 600, color: 'var(--brand-red)', display: 'inline-flex', alignItems: 'center', gap: 6 }}
                      >
                        <Mail size={14} />
                        {route.email}
                      </a>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
              <h2 className="section-title">Our Footprint</h2>
              {OFFICES.map((o) => (
                <div key={o.title} className="surface-card" style={{ borderLeft: '4px solid var(--brand-red)' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                    <MapPin size={20} color="#eb3f3a" />
                    <h3 style={{ fontSize: 20 }}>{o.title}</h3>
                  </div>
                  <address style={{ fontStyle: 'normal', fontSize: 15, lineHeight: 1.6, color: 'var(--text-secondary)' }}>
                    {(o.lines ?? [o.role]).map((l) => (
                      <div key={l}>{l}</div>
                    ))}
                  </address>
                  {o.phones?.map((ph) => (
                    <a
                      key={ph}
                      href={`tel:${ph.replace(/\s/g, '')}`}
                      style={{ fontSize: 15, fontWeight: 600, color: 'var(--brand-red)', display: 'inline-flex', alignItems: 'center', gap: 8 }}
                    >
                      <Phone size={14} />
                      {ph}
                    </a>
                  ))}
                </div>
              ))}

              <div className="surface-card" style={{ borderLeft: '4px solid var(--brand-red)' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                  <Globe2 size={20} color="#eb3f3a" />
                  <h3 style={{ fontSize: 20 }}>Website</h3>
                </div>
                <a
                  href={`https://${CONTACT_DETAILS.website}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{ fontSize: 15, fontWeight: 600, color: 'var(--brand-red)' }}
                >
                  {CONTACT_DETAILS.website}
                </a>
              </div>

              <div className="dark-card" style={{ color: '#ffffff' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 10 }}>
                  <Globe2 size={20} color="#eb3f3a" />
                  <h3 style={{ fontSize: 20 }}>Global Sourcing. Local Execution.</h3>
                </div>
                <p style={{ fontSize: 14.5, color: '#ccc', lineHeight: 1.6, marginBottom: 18 }}>
                  International sourcing is coordinated through qualified routes in South Africa and Dubai, complemented
                  by supplier access in Turkiye, Europe and Asia.
                </p>
                <Link to="/request-a-quote" className="btn btn-primary btn-sm">
                  Send Us Your RFQ
                  <ArrowRight size={14} />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
