import { Link } from 'react-router-dom';

/* Shown for addresses that do not exist (the server answers 404, so search engines drop them). */
export function NotFoundPage() {
  return (
    <section className="section">
      <div className="container">
        <h1 className="section-title">Page not found</h1>
        <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap', marginTop: 24 }}>
          <Link to="/" className="btn btn-primary">
            Home
          </Link>
          <Link to="/contact" className="btn btn-secondary-light">
            Contact
          </Link>
        </div>
      </div>
    </section>
  );
}
