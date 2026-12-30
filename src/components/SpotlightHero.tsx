import { brand } from './Brand';
import { IMG, altOf } from '../data/images';
import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';

type Slide = {
  tab: string;
  tabTitle: string;
  eyebrow?: string;
  title: string;
  tagline?: string;
  text: string;
  cta: { label: string; to: string };
  cta2?: { label: string; to: string };
  layout: 'center' | 'split';
  images: string[];
};

const SLIDES: Slide[] = [
  {
    tab: 'SmartWays Group',
    tabTitle: 'Industrial Procurement & Integrated Operations Partner in the DRC',
    title: 'Industrial Procurement & Integrated Operations Partner in the DRC',
    tagline: 'Global sourcing. Local execution. Reliable delivery.',
    text:
      'SmartWays Group helps mining, energy, industrial, FMCG, telecom and infrastructure operators source, deliver and deploy the equipment, materials and operational solutions they need across the Democratic Republic of Congo.',
    cta: { label: 'Request a Quote', to: '/request-a-quote' },
    cta2: { label: 'Explore Our Solutions', to: '/products-supply' },
    layout: 'center',
    images: [IMG.A01.src],
  },
  {
    tab: 'Mining Solutions',
    tabTitle: 'Integrated Supply, MRO & Site Support for Mining Operations',
    eyebrow: 'SmartWays Mining Solutions',
    title: 'Integrated Supply, MRO & Site Support for Mining Operations',
    tagline: 'DRC execution. Southern Africa sourcing. International supplier network.',
    text:
      'SmartWays combines DRC execution, Southern Africa sourcing and an international supplier network to protect operational continuity across water, process plant, mobile equipment, power, HSE, laboratory and site support.',
    cta: { label: 'Explore Mining Solutions', to: '/mining-solutions' },
    cta2: { label: 'Send a Mining RFQ', to: '/request-a-quote?industry=Mining' },
    layout: 'split',
    images: [IMG.A02.src],
  },
  {
    tab: 'Johannesburg Desk',
    tabTitle: 'Global Sourcing. Local Execution.',
    eyebrow: 'Southern Africa Desk, Johannesburg',
    title: 'Global Sourcing. Local Execution.',
    text:
      'International access only creates value when it can be converted into reliable local delivery. SmartWays connects clients in the DRC to qualified manufacturers, distributors, workshops and specialist partners while maintaining one local commercial and execution interface.',
    cta: { label: 'Send Us Your RFQ', to: '/request-a-quote' },
    layout: 'split',
    images: [IMG.A03.src],
  },
  {
    tab: 'Execution Model',
    tabTitle: 'One Accountable Execution Model',
    eyebrow: 'Source. Supply. Deliver. Execute. Support.',
    title: 'One Accountable Execution Model',
    text: 'One accountable interface from requirement to compliant delivery and post-delivery support.',
    cta: { label: 'Request a Quote', to: '/request-a-quote' },
    layout: 'split',
    images: [IMG.A04.src],
  },
  {
    tab: 'Capabilities',
    tabTitle: 'Beyond Supply, We Execute',
    eyebrow: 'One Group. Coordinated Delivery.',
    title: 'Beyond Supply, We Execute',
    text:
      'SmartWays combines procurement with the capabilities needed to move, deploy, install and support solutions on the ground.',
    cta: { label: 'Capabilities', to: '/capabilities' },
    layout: 'split',
    images: [IMG.A05.src],
  },
  {
    tab: 'Request a Quote',
    tabTitle: 'Tell Us What Your Operation Needs',
    eyebrow: 'Request a Quote',
    title: 'Tell Us What Your Operation Needs',
    text:
      'The more complete the technical and delivery information, the faster we can qualify the requirement and coordinate a compliant response.',
    cta: { label: 'Send RFQ', to: '/request-a-quote' },
    layout: 'split',
    images: [IMG.A06.src],
  },
  {
    tab: 'Insights',
    tabTitle: 'Local Content in the DRC: Beyond Quotas',
    eyebrow: 'SmartWays Insights · New article',
    title: 'Local Content in the DRC: Building Industrial Capacity Beyond Quotas',
    tagline: 'By Glody Bisongo, Managing Director of SmartWays Group',
    text:
      'The law can help a Congolese company win its first industrial contract. What will make the customer come back for a second one? Read our first issue, in English and French.',
    cta: { label: 'Read the Article', to: '/insights/local-content-drc' },
    cta2: { label: 'Lire en français', to: '/insights/contenu-local-rdc' },
    layout: 'split',
    images: ['/images/insights/local-content-drc.webp'],
  },
];

const DURATION = 7000;

export function SpotlightHero() {
  const [index, setIndex] = useState(0);
  const [hover, setHover] = useState(false);
  const [touchX, setTouchX] = useState<number | null>(null);
  const total = SLIDES.length;
  const go = (i: number) => setIndex(((i % total) + total) % total);

  useEffect(() => {
    if (hover) return;
    const t = window.setTimeout(() => setIndex((i) => (i + 1) % total), DURATION);
    return () => window.clearTimeout(t);
  }, [index, hover, total]);

  const running = !hover;
  const pad = (n: number) => String(n).padStart(2, '0');

  return (
    <section
      className="sw-hero"
      aria-roledescription="carousel"
      aria-label="Featured"
      id="main-content"
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      onTouchStart={(e) => setTouchX(e.touches[0].clientX)}
      onTouchEnd={(e) => {
        if (touchX === null) return;
        const dx = e.changedTouches[0].clientX - touchX;
        if (Math.abs(dx) > 50) go(index + (dx < 0 ? 1 : -1));
        setTouchX(null);
      }}
    >
      <div className="sw-hero-inner">
        <div className="sw-hero-copies" aria-live="polite">
          {SLIDES.map((sl, i) => (
            <div
              key={sl.tab}
              className={`sw-hero-copy ${i === index ? 'is-active' : ''}`}
              aria-hidden={i !== index}
              inert={i !== index ? true : undefined}
            >
              {i === index ? (
                <h1 className="sw-hero-title">{brand(sl.title)}</h1>
              ) : (
                <p className="sw-hero-title">{brand(sl.title)}</p>
              )}
              {sl.tagline && <p className="sw-hero-tagline">{sl.tagline}</p>}
              <p className="sw-hero-text">{brand(sl.text)}</p>
              <div className="sw-hero-actions">
                <Link to={sl.cta.to} className="nv-btn">
                  {sl.cta.label}
                </Link>
                {sl.cta2 && (
                  <Link to={sl.cta2.to} className="nv-btn nv-btn--ghost">
                    {sl.cta2.label}
                  </Link>
                )}
              </div>
            </div>
          ))}
        </div>

        <div className="sw-hero-visual" aria-hidden="true">
          {SLIDES.map((s, i) => (
            <img
              key={s.tab}
              src={s.images[0]}
              alt={i === index ? altOf(s.images[0]) : ''}
              className={i === index ? 'is-active' : ''}
              loading={i === 0 ? 'eager' : 'lazy'}
              fetchPriority={i === 0 ? 'high' : 'low'}
            />
          ))}
        </div>
      </div>

      <div className="sw-hero-nav">
        <div className="sw-hero-steps" role="tablist" aria-label="Slides">
          {SLIDES.map((s, i) => (
            <button
              key={s.tab}
              type="button"
              role="tab"
              aria-selected={i === index}
              aria-label={s.tab}
              className={`sw-hero-step ${i === index ? 'is-active' : ''} ${i < index ? 'is-done' : ''}`}
              onClick={() => go(i)}
            >
              <span className="sw-hero-step-num">{pad(i + 1)}</span>
              <span className="sw-hero-step-label">{brand(s.tab)}</span>
              <span className="sw-hero-step-desc">{brand(s.tabTitle)}</span>
              <span className="sw-hero-step-bar">
                <span
                  className="sw-hero-step-fill"
                  style={
                    i === index
                      ? { animationDuration: `${DURATION}ms`, animationPlayState: running ? 'running' : 'paused' }
                      : undefined
                  }
                />
              </span>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
