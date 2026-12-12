import { Link } from 'react-router-dom';

/* Africa presence, shown at the bottom of every page above the footer columns. */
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
      </div>
    </section>
  );
}
