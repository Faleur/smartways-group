import { brand } from './Brand';
import { Link } from 'react-router-dom';

/* What sets SmartWays apart, drawn from the positioning already used across the site. */
const POINTS = [
  {
    n: '01',
    title: 'One accountable interface',
    text: 'A single partner from requirement to proof of delivery: technical clarification, sourcing, logistics, local execution and after-sales follow-up.',
  },
  {
    n: '02',
    title: 'Rooted in the DRC',
    text: 'Head office in Kinshasa, an office in Lubumbashi and execution capacity in key DRC operating corridors, close to the sites we serve.',
  },
  {
    n: '03',
    title: 'Southern Africa Desk in Johannesburg',
    text: 'On-the-ground supplier engagement, verification, site visits and expediting, backed by qualified sourcing routes through South Africa and Dubai.',
  },
  {
    n: '04',
    title: 'Supply and execution under one group',
    text: 'SmartServe, SmartLogistics, SmartConstruct, SmartEnergy and DigitalWay work together, so we can move, install and maintain what we supply.',
  },
  {
    n: '05',
    title: 'Compliance built in',
    text: 'Qualified sources, controlled deviations, HSE gates, complete documentation and verified proof of delivery on every order.',
  },
  {
    n: '06',
    title: 'Relationships that scale',
    text: 'A first spot order can grow into recurring baskets, frameworks, call-off, kitting or fully managed supply.',
  },
];

export function WhySmartWays() {
  return (
    <section className="sw-why" aria-labelledby="sw-why-title">
      <div className="sw-why-head">
        <p className="sw-why-eyebrow">Why SmartWays</p>
        <h2 className="sw-why-title" id="sw-why-title">
          What Makes SmartWays Different
        </h2>
        <p className="sw-why-lead">
          SmartWays does not just sell products. We take responsibility for getting the right item to the right site,
          compliant and on time, and we stay accountable after delivery.
        </p>
      </div>
      <ol className="sw-why-grid">
        {POINTS.map((p) => (
          <li key={p.n} className="sw-why-item">
            <span className="sw-why-n">{p.n}</span>
            <h3 className="sw-why-item-title">{brand(p.title)}</h3>
            <p className="sw-why-item-text">{brand(p.text)}</p>
          </li>
        ))}
      </ol>
      <div className="sw-why-actions">
        <Link to="/about" className="nv-btn nv-btn--ghost">
          About SmartWays
        </Link>
      </div>
    </section>
  );
}
