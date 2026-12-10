import { useCallback, useEffect, useState, type FormEvent } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { NvHeader } from './NvHeader';
import { NvModal } from './NvModal';
import { AfricaBand } from './AfricaBand';
import { Globe2, Mail, MapPin, Phone } from 'lucide-react';
import { CONTACT_DETAILS, OFFICES } from '../data/siteContent';
import { apiEnabled, meta, subscribeNewsletter } from '../lib/api';

export function ScrollToTop() {
  const { pathname, search, hash } = useLocation();
  useEffect(() => {
    if (hash) {
      const t = window.setTimeout(() => {
        const el = document.getElementById(decodeURIComponent(hash.slice(1)));
        if (el) {
          const offset = (document.querySelector('.nv-header') as HTMLElement | null)?.offsetHeight ?? 0;
          window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY - offset - 16, behavior: 'smooth' });
        } else window.scrollTo(0, 0);
      }, 60);
      return () => window.clearTimeout(t);
    }
    window.scrollTo(0, 0);
  }, [pathname, search, hash]);
  return null;
}

export function Header() {
  return <NvHeader />;
}

/* Footer in English: description = docx positioning statement, "Capabilities" = docx business units,
   office details as supplied by SmartWays, newsletter lines translated from the SmartWays footer. */
const BRANCHES: { label: string; to: string }[] = [
  { label: 'SmartServe', to: '/capabilities#smartserve' },
  { label: 'SmartLogistics', to: '/capabilities#smartlogistics' },
  { label: 'SmartConstruct', to: '/capabilities#smartconstruct' },
  { label: 'SmartEnergy', to: '/capabilities#smartenergy' },
  { label: 'DigitalWay', to: '/capabilities#digitalway' },
];

const NEWSLETTER_MAILBOX = 'contact@smartwayscongo.com';

function NewsletterForm() {
  const [email, setEmail] = useState('');
  const [consent, setConsent] = useState(false);
  const [open, setOpen] = useState(false);
  const [status, setStatus] = useState<'idle' | 'sending' | 'done' | 'error'>('idle');
  const close = useCallback(() => setOpen(false), []);
  const mailto = `mailto:${NEWSLETTER_MAILBOX}?subject=${encodeURIComponent('Newsletter')}&body=${encodeURIComponent(email)}`;

  return (
    <>
      <form
        className="sw-news"
        onSubmit={async (e: FormEvent) => {
          e.preventDefault();
          if (!apiEnabled('newsletter')) return setOpen(true);
          setStatus('sending');
          const r = await subscribeNewsletter({ meta: meta('newsletter'), email, consent });
          setStatus(r.ok ? 'done' : 'error');
        }}
      >
        <label className="sw-visually-hidden" htmlFor="sw-news-email">
          Business email
        </label>
        <input
          id="sw-news-email"
          type="email"
          required
          autoComplete="email"
          placeholder="Business email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
        <label className="sw-news-consent">
          <input type="checkbox" required checked={consent} onChange={(e) => setConsent(e.target.checked)} />
          <span>
            I agree to receive emails and to have this activity tracked to improve my experience.
          </span>
        </label>
        <button type="submit" className="nv-btn sw-news-submit" disabled={status === 'sending' || status === 'done'}>
          {status === 'done' ? 'Subscribed, thank you' : status === 'sending' ? 'Sending…' : 'Subscribe'}
        </button>
        {status === 'error' && <p className="sw-form-error" role="alert">Subscription failed, please try again.</p>}
      </form>
      <NvModal
        open={open}
        title="Newsletter"
        onClose={close}
        actions={
          <>
            <a className="nv-btn" href={mailto} onClick={close}>
              Subscribe
            </a>
          </>
        }
      >
        <p>Subscribe to our newsletter to receive our latest news.</p>
        <dl className="nv-modal-summary">
          <dt>Business email</dt>
          <dd>{email}</dd>
          <dt>Newsletter</dt>
          <dd>{NEWSLETTER_MAILBOX}</dd>
        </dl>
      </NvModal>
    </>
  );
}

export function Footer() {
  return (
    <footer className="sw-footer">
      <AfricaBand />
      <div className="sw-footer-grid">
        <div className="sw-footer-col sw-footer-brand">
          <Link to="/" className="sw-footer-logo" aria-label="SmartWays Group, home">
            <img src="/images/logo-smartways.png" alt="SmartWays Group" width={210} height={38} />
          </Link>
          <h2 className="sw-footer-head">SmartWays Group</h2>
          <p className="sw-footer-text">
            We source, supply, deliver and support the equipment, materials and operational solutions that keep
            industrial activities moving across the Democratic Republic of Congo.
          </p>
        </div>

        <div className="sw-footer-col">
          <h2 className="sw-footer-head">Capabilities</h2>
          <ul className="sw-footer-list">
            {BRANCHES.map((b) => (
              <li key={b.label}>
                <Link to={b.to} className="notranslate" translate="no">{b.label}</Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="sw-footer-col sw-footer-contact">
          <h2 className="sw-footer-head">Contact</h2>
          <p className="sw-fc-lead">Let&rsquo;s start with one operational requirement.</p>
          <p className="sw-footer-text">
            Share your RFQ, technical requirement, project scope or recurring supply challenge.{' '}
            <span className="notranslate" translate="no">SmartWays</span> will structure the qualification, sourcing
            and delivery pathway.
          </p>
          <Link to="/request-a-quote" className="sw-fc-btn">
            Send an RFQ
          </Link>
          <ul className="sw-fc-list">
            <li>
              <Mail size={18} aria-hidden="true" />
              <span className="sw-fc-values">
                {CONTACT_DETAILS.emails.map((e) => (
                  <a key={e} href={`mailto:${e}`}>{e}</a>
                ))}
              </span>
            </li>
            <li>
              <Phone size={18} aria-hidden="true" />
              <span className="sw-fc-values">
                {[...CONTACT_DETAILS.phonesDrc, ...CONTACT_DETAILS.phonesZa].map((p) => (
                  <a key={p} href={`tel:${p.replace(/\s/g, '')}`}>{p}</a>
                ))}
              </span>
            </li>
            <li>
              <Globe2 size={18} aria-hidden="true" />
              <span className="sw-fc-values">
                <a href={`https://${CONTACT_DETAILS.website}`} target="_blank" rel="noopener noreferrer">
                  {CONTACT_DETAILS.website}
                </a>
              </span>
            </li>
          </ul>
          <p className="sw-fc-badge">Our footprint</p>
          <ul className="sw-fc-places">
            {OFFICES.map((o) => (
              <li key={o.title}>
                <MapPin size={18} aria-hidden="true" />
                <span>
                  <strong>{o.title}</strong>
                  <span>{o.lines ? o.lines[0] : o.role}</span>
                </span>
              </li>
            ))}
          </ul>
        </div>

        <div className="sw-footer-col">
          <h2 className="sw-footer-head">Newsletter</h2>
          <p className="sw-footer-text">Subscribe to our newsletter to receive our latest news.</p>
          <NewsletterForm />
        </div>
      </div>

      <div className="sw-footer-legal">
        <span>&copy; {new Date().getFullYear()} SmartWays Group</span>
        <span>Global sourcing. Local execution. Reliable delivery.</span>
      </div>
    </footer>
  );
}
