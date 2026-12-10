import { EXECUTION_MODEL } from '../data/siteContent';

/* docx section 4 "One Accountable Execution Model". */
export function ExecutionModelSection() {
  return (
    <section className="section section-dark">
      <div className="container">
        <div className="section-header">
          <div className="section-header-copy">
            <h2 className="section-title">One Accountable Execution Model</h2>
            <p className="section-lead">
              One accountable interface from requirement to compliant delivery and post-delivery support.
            </p>
          </div>
        </div>
        <div className="steps-grid">
          {EXECUTION_MODEL.map((step) => (
            <div key={step.number} className="step-card">
              <div className="step-title">{step.title}</div>
              <p className="step-summary">{step.summary}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
