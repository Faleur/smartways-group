import { brand } from './Brand';
import { altOf } from '../data/images';
import { useEffect, useRef, useState, type ReactNode } from 'react';
import type React from 'react';
import { Link } from 'react-router-dom';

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

  /* No arrows: the track scrolls by touch, trackpad, mouse drag, or a click on the progress bar. */
  const drag = useRef<{ x: number; left: number; moved: boolean } | null>(null);
  const onPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== 'mouse' || !track.current) return;
    drag.current = { x: e.clientX, left: track.current.scrollLeft, moved: false };
  };
  const onPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const d = drag.current;
    const el = track.current;
    if (!d || !el) return;
    const dx = e.clientX - d.x;
    if (Math.abs(dx) > 5) d.moved = true;
    if (d.moved) {
      el.scrollLeft = d.left - dx;
      el.classList.add('is-dragging');
    }
  };
  const endDrag = () => {
    track.current?.classList.remove('is-dragging');
    window.setTimeout(() => (drag.current = null), 0);
  };
  const onClickCapture = (e: React.MouseEvent) => {
    if (drag.current?.moved) {
      e.preventDefault();
      e.stopPropagation();
    }
  };
  const seek = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = track.current;
    if (!el) return;
    const r = e.currentTarget.getBoundingClientRect();
    const ratio = (e.clientX - r.left) / r.width;
    el.scrollTo({ left: ratio * el.scrollWidth - el.clientWidth / 2, behavior: 'smooth' });
  };


  return (
    <section className={`nv-topic nv-topic--${tone}`} id={id} aria-labelledby={`${id}-title`}>
      <div className="nv-topic-head">
        <h2 className="nv-topic-title" id={`${id}-title`}>
          {brand(title)}
        </h2>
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

        <div
          className="nv-topic-track"
          ref={track}
          onScroll={measure}
          onPointerDown={onPointerDown}
          onPointerMove={onPointerMove}
          onPointerUp={endDrag}
          onPointerLeave={endDrag}
          onClickCapture={onClickCapture}
          onDragStart={(e) => e.preventDefault()}
        >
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

      <div className="nv-topic-progress" aria-hidden="true" onClick={seek}>
        <span style={{ left: `${progress.start * 100}%`, width: `${progress.size * 100}%` }} />
      </div>
    </section>
  );
}
