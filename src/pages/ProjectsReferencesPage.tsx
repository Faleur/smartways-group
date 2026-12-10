import { Link } from 'react-router-dom';
import { IMG } from '../data/images';
import { ArrowRight } from 'lucide-react';
import { ConversionBanner } from '../components/ConversionBanner';

/* docx section 3 (navigation: "Projects & References") and section 11 (suggested proof strip).
   Case studies are published only once client approval and evidence are validated (docx section 13). */
export function ProjectsReferencesPage() {
  return (
    <>
      <section className="page-hero">
        <div className="page-hero-bg" style={{ backgroundImage: `url(${IMG.P05.src})` }} aria-hidden="true" />
        <div className="page-hero-overlay" aria-hidden="true" />
        <div className="container page-hero-content">
          <div className="eyebrow" style={{ color: 'var(--brand-red)' }}>
            Projects &amp; References
          </div>
          <h1>TRUSTED ACROSS MINING, INDUSTRY, FMCG, ENERGY, TELECOM AND SERVICES</h1>
          <p>Verified assignments, delivery stories, photos and selected client references.</p>
          <div className="page-hero-actions">
            <Link to="/request-a-quote" className="btn btn-primary">
              Request a Quote
              <ArrowRight size={16} />
            </Link>
            <Link to="/contact?topic=commercial" className="btn btn-secondary-dark">
              Talk to Our Team
            </Link>
          </div>
        </div>
      </section>

      <ConversionBanner />
    </>
  );
}
