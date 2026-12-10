import { brand } from './Brand';
import { altOf } from '../data/images';
import { useEffect, useRef, useState, type ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { ChevronLeft, ChevronRight } from 'lucide-react';

/* Topic section modelled on the nvidia.com homepage: title + arrows,
   intro paragraph with a "Quick links" expander, horizontal card carousel and a progress bar. */

export type TopicCard = {
  key: string;
  image: string;
  kicker?: string;
  title: string;
  text: string;
  to: string;
  linkLabel?: string;
};

type Props = {
  id: string;
  title: string;
  intro: ReactNode;
  links?: { label: string; to: string }[];
  cards: TopicCard[];
  tone?: 'light' | 'grey';
};

export function NvTopic({ id, title, intro, links, cards, tone = 'light' }: Props) {
  const track = useRef<HTMLDivElement>(null);
  const [progress, setProgress] = useState({ start: 0, size: 1 });

  const measure = () => {
    const el = track.current;
    if (!el) return;
    const max = el.scrollWidth;
    setProgress({ start: el.scrollLeft / max, size: Math.min(1, el.clientWidth / max) });
  };

  useEffect(() => {
    measure();
    window.addEventListener('resize', measure);
    return () => window.removeEventListener('resize', measure);
  }, []);

  const page = (dir: 1 | -1) => {
    const el = track.current;
    if (!el) return;
    const card = el.querySelector<HTMLElement>('.nv-card');
    const step = card ? card.offsetWidth + parseFloat(getComputedStyle(el).columnGap || '0') : el.clientWidth;
    el.scrollBy({ left: dir * step, behavior: 'smooth' });
  };

  const atStart = progress.start <= 0.001;
  const atEnd = progress.start + progress.size >= 0.999;

  return (
    <section className={`nv-topic nv-topic--${tone}`} id={id} aria-labelledby={`${id}-title`}>
      <div className="nv-topic-head">
        <h2 className="nv-topic-title" id={`${id}-title`}>
          {brand(title)}
        </h2>
        <div className="nv-topic-arrows">
          <button type="button" className="nv-arrow" onClick={() => page(-1)} disabled={atStart} aria-label="Previous">
            <ChevronLeft size={16} strokeWidth={2.5} />
          </button>
          <button type="button" className="nv-arrow" onClick={() => page(1)} disabled={atEnd} aria-label="Next">
            <ChevronRight size={16} strokeWidth={2.5} />
          </button>
        </div>
      </div>

      <div className="nv-topic-body">
        <div className="nv-topic-intro">
          <div className="nv-topic-text">{typeof intro === 'string' ? brand(intro) : intro}</div>
          {links && links.length > 0 && (
            <ul className="nv-quick-list">
              {links.map((l) => (
                <li key={l.label}>
                  <Link to={l.to}>{l.label}</Link>
                </li>
              ))}
            </ul>
          )}
        </div>

        <div className="nv-topic-track" ref={track} onScroll={measure}>
          {cards.map((c) => (
            <Link key={c.key} to={c.to} className="nv-card">
              <span className="nv-card-media">
                <img src={c.image} alt={altOf(c.image)} loading="lazy" />
              </span>
              <span className="nv-card-body">
                {c.kicker && <span className="nv-card-kicker">{brand(c.kicker)}</span>}
                <span className="nv-card-title">{brand(c.title)}</span>
                <span className="nv-card-text">{brand(c.text)}</span>
                {c.linkLabel && <span className="nv-card-link">{c.linkLabel}</span>}
              </span>
            </Link>
          ))}
        </div>
      </div>

      <div className="nv-topic-progress" aria-hidden="true">
        <span style={{ left: `${progress.start * 100}%`, width: `${progress.size * 100}%` }} />
      </div>
    </section>
  );
}
