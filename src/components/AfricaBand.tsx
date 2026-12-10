import { Link } from 'react-router-dom';
import { Globe2, Mail, MapPin, Phone } from 'lucide-react';
import { CONTACT_DETAILS, OFFICES } from '../data/siteContent';

const tel = (p: string) => `tel:${p.replace(/\s/g, '')}`;

/* Red contact band at the top of every footer: contact details (left) and footprint (right),
   as on the SmartWays contact card. */
export function AfricaBand() {
  const { emails, phonesDrc, phonesZa, website } = CONTACT_DETAILS;
  return (
    <section className="sw-africa" aria-labelledby="sw-africa-title">
      <div className="sw-africa-inner">
        <div className="sw-africa-copy">
          <h2 className="sw-africa-title" id="sw-africa-title">
            Let&rsquo;s start with one operational requirement.
          </h2>
          <p className="sw-africa-text">
            Share your RFQ, technical requirement, project scope or recurring supply challenge.{' '}
            <span className="notranslate" translate="no">SmartWays</span> will structure the qualification, sourcing
            and delivery pathway.
          </p>
          <Link to="/request-a-quote" className="sw-africa-link">
            Send an RFQ
          </Link>
          <ul className="sw-africa-contacts">
            <li>
              <Mail size={20} aria-hidden="true" />
              <span className="sw-africa-values">
                {emails.map((e) => (
                  <a key={e} href={`mailto:${e}`}>
                    {e}
                  </a>
                ))}
              </span>
            </li>
            <li>
              <Phone size={20} aria-hidden="true" />
              <span className="sw-africa-values">
                {[...phonesDrc, ...phonesZa].map((p) => (
                  <a key={p} href={tel(p)}>
                    {p}
                  </a>
                ))}
              </span>
            </li>
            <li>
              <Globe2 size={20} aria-hidden="true" />
              <span className="sw-africa-values">
                <a href={`https://${website}`} target="_blank" rel="noopener noreferrer">
                  {website}
                </a>
              </span>
            </li>
          </ul>
        </div>

        <div className="sw-africa-foot">
          <p className="sw-africa-badge">Our footprint</p>
          <ul className="sw-africa-places">
            {OFFICES.map((o) => (
              <li key={o.title} className="sw-africa-place">
                <MapPin size={24} aria-hidden="true" />
                <span>
                  <strong>{o.title}</strong>
                  {o.lines ? <span>{o.lines[0]}</span> : <span>{o.role}</span>}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
