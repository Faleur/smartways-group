import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Pause, Play } from 'lucide-react';

type Slide = {
  tab: string;
  tabTitle: string;
  eyebrow: string;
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
    eyebrow: 'SmartWays Group',
    title: 'Industrial Procurement & Integrated Operations Partner in the DRC',
    tagline: 'Global sourcing. Local execution. Reliable delivery.',
    text:
      'SmartWays Group helps mining, energy, industrial, FMCG, telecom and infrastructure operators source, deliver and deploy the equipment, materials and operational solutions they need across the Democratic Republic of Congo.',
    cta: { label: 'Request a Quote', to: '/request-a-quote' },
    cta2: { label: 'Explore Our Solutions', to: '/products-supply' },
    layout: 'center',
    images: ['/images/hero-industrial.jpg'],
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
    images: ['/images/mining-hero.jpg', '/images/cat-pumps-valves.jpg', '/images/cat-ppe-lifting.jpg', '/images/hero-industrial.jpg'],
  },
  {
    tab: 'Southern Africa Desk, Johannesburg',
    tabTitle: 'Global Sourcing. Local Execution.',
    eyebrow: 'Southern Africa Desk, Johannesburg',
    title: 'Global Sourcing. Local Execution.',
    text:
      'International access only creates value when it can be converted into reliable local delivery. SmartWays connects clients in the DRC to qualified manufacturers, distributors, workshops and specialist partners while maintaining one local commercial and execution interface.',
    cta: { label: 'Send Us Your RFQ', to: '/request-a-quote' },
    layout: 'split',
    images: ['/images/logistics-execution.jpg', '/images/hero-industrial.jpg', '/images/cat-electrical-energy.jpg', '/images/cat-pumps-valves.jpg'],
  },
  {
    tab: 'Source. Supply. Deliver. Execute. Support.',
    tabTitle: 'One Accountable Execution Model',
    eyebrow: 'Source. Supply. Deliver. Execute. Support.',
    title: 'One Accountable Execution Model',
    text: 'One accountable interface from requirement to compliant delivery and post-delivery support.',
    cta: { label: 'Request a Quote', to: '/request-a-quote' },
    layout: 'split',
    images: ['/images/cat-pumps-valves.jpg', '/images/logistics-execution.jpg', '/images/cat-ppe-lifting.jpg', '/images/mining-hero.jpg'],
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
    images: ['/images/hero-industrial.jpg', '/images/cat-electrical-energy.jpg', '/images/logistics-execution.jpg', '/images/cat-ppe-lifting.jpg'],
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
    images: ['/images/cat-electrical-energy.jpg', '/images/cat-ppe-lifting.jpg', '/images/cat-pumps-valves.jpg', '/images/logistics-execution.jpg'],
  },
];

const DURATION = 8000;

export function SpotlightHero() {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return;
    const t = window.setTimeout(() => setIndex((i) => (i + 1) % SLIDES.length), DURATION);
    return () => window.clearTimeout(t);
  }, [index, paused]);

  const slide = SLIDES[index];

  return (
    <section
      className={`nv-hero nv-hero--${slide.layout}`}
      aria-roledescription="carousel"
      aria-label="Featured"
      id="main-content"
    >
      {slide.layout === 'center' && (
        <div className="nv-hero-bg" aria-hidden="true">
          <svg className="nv-hero-hex" viewBox="0 0 1440 640" preserveAspectRatio="none">
            <polygon points="250,0 1190,0 1300,320 1190,640 250,640 140,320" />
          </svg>
        </div>
      )}

      <div className="nv-hero-stage" key={index}>
        <div className="nv-hero-copy">
          <p className="nv-hero-eyebrow">{slide.eyebrow}</p>
          <h1 className="nv-hero-title">{slide.title}</h1>
          {slide.tagline && <p className="nv-hero-tagline">{slide.tagline}</p>}
          <p className="nv-hero-text">{slide.text}</p>
          <div className="nv-hero-actions">
            <Link to={slide.cta.to} className="nv-btn">
              {slide.cta.label}
            </Link>
            {slide.cta2 && (
              <Link to={slide.cta2.to} className="nv-btn nv-btn--ghost">
                {slide.cta2.label}
              </Link>
            )}
          </div>
        </div>
        {slide.layout === 'center' ? (
          <div className="nv-hero-banner">
            <img src={slide.images[0]} alt="" />
          </div>
        ) : (
          <div className="nv-hero-mosaic" aria-hidden="true">
            {slide.images.slice(0, 4).map((src) => (
              <img key={src} src={src} alt="" />
            ))}
          </div>
        )}
      </div>

      <div className="nv-tabs" role="tablist" aria-label="Slides">
        {SLIDES.map((s, i) => (
          <button
            key={s.tab}
            type="button"
            role="tab"
            aria-selected={i === index}
            className={`nv-tab ${i === index ? 'is-active' : ''}`}
            onClick={() => setIndex(i)}
          >
            <span className="nv-tab-bar">
              <span
                className="nv-tab-fill"
                style={
                  i === index
                    ? { animationDuration: `${DURATION}ms`, animationPlayState: paused ? 'paused' : 'running' }
                    : undefined
                }
              />
            </span>
            <span className="nv-tab-label">{s.tab}</span>
            <span className="nv-tab-title">{s.tabTitle}</span>
          </button>
        ))}
      </div>
      <button
        type="button"
        className="nv-pause"
        onClick={() => setPaused((p) => !p)}
        aria-label={paused ? 'Resume slideshow' : 'Pause slideshow'}
      >
        {paused ? <Play size={12} aria-hidden="true" /> : <Pause size={12} aria-hidden="true" />}
      </button>
    </section>
  );
}
