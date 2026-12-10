import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

/* Defaults: docx section 12 "Request a Quote & Contact". */
interface ConversionBannerProps {
  eyebrow?: string;
  title?: string;
  description?: string;
  ctaLabel?: string;
  ctaTo?: string;
  contactTo?: string;
}

export function ConversionBanner({
  eyebrow = 'Request a Quote',
  title = 'Tell Us What Your Operation Needs',
  description = 'The more complete the technical and delivery information, the faster we can qualify the requirement and coordinate a compliant response.',
  ctaLabel = 'Request a Quote',
  ctaTo = '/request-a-quote',
  contactTo = '/contact?topic=commercial',
}: ConversionBannerProps) {
  return (
    <section className="section-sm">
      <div className="container">
        <div className="cta-band">
          <div style={{ maxWidth: 680 }}>
            {eyebrow && (
              <div className="eyebrow" style={{ color: 'var(--brand-red)' }}>
                {eyebrow}
              </div>
            )}
            <h2 style={{ fontSize: 'clamp(24px, 3vw, 34px)', fontWeight: 700, marginBottom: 10 }}>{title}</h2>
            <p style={{ fontSize: 15.5, color: '#1a1a1a', lineHeight: 1.6 }}>{description}</p>
          </div>
          <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
            <Link to={ctaTo} className="btn btn-primary">
              {ctaLabel}
              <ArrowRight size={16} />
            </Link>
            <Link to={contactTo} className="btn btn-secondary-dark">
              Talk to Our Team
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
