import { Link } from 'react-router-dom';
import { MapPin } from 'lucide-react';

/* Africa presence, shown at the bottom of every page above the footer columns. */
const PLACES = [
  { city: 'Kinshasa', country: 'DR Congo', role: 'Head office and client interface' },
  { city: 'Lubumbashi', country: 'DR Congo', role: 'Regional operating office, Katanga' },
  { city: 'Lualaba', country: 'DR Congo', role: 'Regional operating office, Copperbelt mining region' },
  { city: 'Johannesburg', country: 'South Africa', role: 'Southern Africa Desk: sourcing, verification, expediting' },
];

export function AfricaBand() {
  return (
    <section className="sw-africa" aria-labelledby="sw-africa-title">
      <div className="sw-africa-inner">
        <div className="sw-africa-copy">
          <p className="sw-africa-eyebrow">SmartWays in Africa</p>
          <h2 className="sw-africa-title" id="sw-africa-title">
            An African partner for African operations
          </h2>
          <p className="sw-africa-text">
            SmartWays was built in the Democratic Republic of Congo to serve the mines, plants, networks and projects
            that drive Central and Southern Africa. We combine local presence in the DRC (Kinshasa, Lubumbashi and Lualaba) with a regional desk in
            Johannesburg, so international sourcing turns into reliable delivery on African sites.
          </p>
          <Link to="/contact?topic=general" className="sw-africa-link">
            Talk to our team in Africa
          </Link>
        </div>
        <ul className="sw-africa-places">
          {PLACES.map((p) => (
            <li key={p.city} className="sw-africa-place">
              <MapPin size={22} aria-hidden="true" />
              <span>
                <strong>
                  {p.city}, {p.country}
                </strong>
                <span>{p.role}</span>
              </span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
