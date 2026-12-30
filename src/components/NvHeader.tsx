import { brand } from './Brand';
import { IMG } from '../data/images';
import { useEffect, useRef, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ArrowRight, ChevronDown, ChevronRight, Menu, X } from 'lucide-react';
import { CAPABILITIES, INDUSTRIES, SUPPLY_CATEGORIES } from '../data/siteContent';
import { NvLang } from './NvLang';

/* Content from "SmartWays Group, Website Positioning & Content Pack" (docx):
   section 3 "Primary navigation", section 3 "Brand architecture", section 4 "What We Supply" and "Industries We Serve". */

type NavLink = { label: string; to: string; desc?: string; image?: string };
type MegaMenu = { id: string; label: string; links: NavLink[]; cta?: NavLink; layout: 'grid' | 'cards' | 'list' };

const MEGA_MENUS: MegaMenu[] = [
  {
    id: 'products',
    label: 'Products & Supply',
    layout: 'grid',
    links: SUPPLY_CATEGORIES.map((c) => ({ label: c.title, to: `/products-supply#${c.id}`, desc: c.scope })),
    cta: { label: 'Products & Supply', to: '/products-supply' },
  },
  {
    id: 'industries',
    label: 'Industries',
    layout: 'grid',
    links: INDUSTRIES.map((i) => ({
      label: i.title,
      to: i.id === 'mining' ? '/mining-solutions' : `/industries#${i.id}`,
      desc: i.homeSummary,
    })),
    cta: { label: 'Industries We Serve', to: '/industries' },
  },
  {
    id: 'capabilities',
    label: 'Capabilities',
    layout: 'grid',
    links: [
      ...[
        ['SmartServe', 'Industrial supply, MRO, PPE/HSE and site support'],
        ['SmartLogistics', 'Procurement coordination, freight, consolidation, distribution and last mile'],
        ['SmartConstruct', 'Fit-out, construction, technical works and maintenance'],
        ['SmartEnergy', 'Power, electrical and renewable-energy solutions'],
        ['DigitalWay', 'Digital, field activation, data, reporting and workflow enablement'],
      ].map(([name, desc]) => {
        const c = CAPABILITIES.find((u) => u.name === name)!;
        return { label: name, to: `/capabilities#${c.id}`, desc, image: c.image };
      }),
      {
        label: 'SmartWays Mining Solutions',
        to: '/mining-solutions',
        desc: 'Integrated supply, MRO and site support for mining operations',
        image: IMG.G06.src,
      },
    ],
    cta: { label: 'Capabilities', to: '/capabilities' },
  },
];

const DIRECT_LINKS: NavLink[] = [
  { label: 'Mining Solutions', to: '/mining-solutions' },
  { label: 'Projects & References', to: '/projects-references' },
  { label: 'About', to: '/about' },
  { label: 'Insights', to: '/insights' },
  { label: 'Contact', to: '/contact' },
];

export function NvHeader() {
  const [openMenu, setOpenMenu] = useState<string | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileSection, setMobileSection] = useState<string | null>(null);
  const { pathname, search, hash } = useLocation();
  const headerRef = useRef<HTMLElement>(null);

  useEffect(() => {
    setOpenMenu(null);
    setMobileOpen(false);
  }, [pathname, search, hash]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpenMenu(null);
    };
    const onClick = (e: MouseEvent) => {
      if (headerRef.current && !headerRef.current.contains(e.target as Node)) setOpenMenu(null);
    };
    document.addEventListener('keydown', onKey);
    document.addEventListener('mousedown', onClick);
    return () => {
      document.removeEventListener('keydown', onKey);
      document.removeEventListener('mousedown', onClick);
    };
  }, []);

  // Lock page scroll behind the open mobile menu
  useEffect(() => {
    if (!mobileOpen) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prev;
    };
  }, [mobileOpen]);

  const active = MEGA_MENUS.find((m) => m.id === openMenu);
  const isCurrent = (to: string) => pathname === to.split(/[?#]/)[0];

  return (
    <header className="nv-header" ref={headerRef}>
      <a className="nv-skip" href="#main-content">
        Skip to main content
      </a>

      <div className="nv-bar">
        <Link to="/" className="nv-logo notranslate" aria-label="SmartWays Group, home">
          <img src="/images/logo-smartways.png" alt="SmartWays Group" width={210} height={38} />
        </Link>

        <nav className="nv-primary" aria-label="Primary navigation">
          {MEGA_MENUS.map((m) => (
            <button
              key={m.id}
              type="button"
              className={`nv-primary-link ${openMenu === m.id ? 'is-open' : ''}`}
              aria-expanded={openMenu === m.id}
              aria-controls="nv-mega"
              onClick={() => setOpenMenu((cur) => (cur === m.id ? null : m.id))}
            >
              {m.label}
              <ChevronDown size={16} strokeWidth={2} className="nv-chev" aria-hidden="true" />
            </button>
          ))}
          <span className="nv-primary-sep" aria-hidden="true" />
          {DIRECT_LINKS.map((l) => (
            <Link
              key={l.to}
              to={l.to}
              className={`nv-primary-link nv-direct ${isCurrent(l.to) ? 'is-current' : ''}`}
              aria-current={isCurrent(l.to) ? 'page' : undefined}
            >
              {l.label}
            </Link>
          ))}
        </nav>

        <div className="nv-right">
          <NvLang />
          <Link to="/request-a-quote" className="nv-cta">
            <span className="nv-cta-long">Request a Quote</span>
            <span className="nv-cta-short">RFQ</span>
            <ArrowRight size={16} strokeWidth={2.25} aria-hidden="true" />
          </Link>
          <button
            type="button"
            className="nv-burger"
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((v) => !v)}
          >
            {mobileOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {active && (
        <>
          <div className="nv-mega" id="nv-mega" role="region" aria-label={active.label}>
            <div className="nv-mega-inner">
              <div className="nv-mega-side" role="tablist" aria-orientation="vertical">
                {MEGA_MENUS.map((m) => (
                  <button
                    key={m.id}
                    type="button"
                    role="tab"
                    aria-selected={m.id === active.id}
                    className={`nv-mega-side-item ${m.id === active.id ? 'is-active' : ''}`}
                    onClick={() => setOpenMenu(m.id)}
                  >
                    {m.label}
                  </button>
                ))}
              </div>
              <div className="nv-mega-main">
                <div className="nv-mega-head">
                  <span className="nv-mega-title">{active.label}</span>
                  {active.cta && (
                    <Link to={active.cta.to} className="nv-mega-cta" onClick={() => setOpenMenu(null)}>
                      {active.cta.label}
                      <ChevronRight size={14} strokeWidth={3} aria-hidden="true" />
                    </Link>
                  )}
                </div>
                <ul className="nv-mega-links">
                  {active.links.map((l) => (
                    <li key={l.label}>
                      <Link to={l.to} onClick={() => setOpenMenu(null)} className={l.image ? 'has-media' : undefined}>
                        {l.image && <img className="nv-mega-media" src={l.image} alt="" loading="lazy" />}
                        <span className="nv-mega-label">
                          {brand(l.label)}
                          <ChevronRight size={14} strokeWidth={3} aria-hidden="true" />
                        </span>
                        {l.desc && <span className="nv-mega-desc">{brand(l.desc)}</span>}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
          <div className="nv-mega-scrim" aria-hidden="true" onClick={() => setOpenMenu(null)} />
        </>
      )}

      {mobileOpen && (
        <div className="nv-drawer">
          <Link to="/" className="nv-drawer-link nv-drawer-direct">
            Home
          </Link>
          {MEGA_MENUS.map((m) => (
            <div key={m.id} className="nv-drawer-group">
              <button
                type="button"
                className="nv-drawer-head"
                aria-expanded={mobileSection === m.id}
                onClick={() => setMobileSection((cur) => (cur === m.id ? null : m.id))}
              >
                {m.label}
                <ChevronDown size={18} className={mobileSection === m.id ? 'rot' : ''} />
              </button>
              {mobileSection === m.id && (
                <ul>
                  {m.cta && (
                    <li>
                      <Link to={m.cta.to}>{m.cta.label}</Link>
                    </li>
                  )}
                  {m.links.map((l) => (
                    <li key={l.label}>
                      <Link to={l.to}>{brand(l.label)}</Link>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          ))}
          {DIRECT_LINKS.map((l) => (
            <Link key={l.to} to={l.to} className="nv-drawer-link nv-drawer-direct">
              {l.label}
            </Link>
          ))}
          <Link to="/request-a-quote" className="nv-cta nv-cta--block">
            Request a Quote
            <ArrowRight size={16} strokeWidth={2.25} aria-hidden="true" />
          </Link>
        </div>
      )}
    </header>
  );
}
