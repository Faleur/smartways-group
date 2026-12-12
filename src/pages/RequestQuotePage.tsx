import { useCallback, useEffect, useState, type ChangeEvent, type FormEvent } from 'react';
import { useSearchParams } from 'react-router-dom';
import { ArrowRight, FileText, Trash2, UploadCloud } from 'lucide-react';
import { NvModal } from '../components/NvModal';
import { submitToHubSpot, type SendStatus } from '../lib/hubspot';
import { CAPABILITIES, CONTACT_ROUTES, INDUSTRIES, MINING_PLATFORMS, SUPPLY_CATEGORIES } from '../data/siteContent';

/* docx section 12 "Request a Quote & Contact, Conversion Copy": H1, intro, RFQ fields, submit label, contact routing. */
interface RfqFormState {
  companyName: string;
  contactName: string;
  businessEmail: string;
  industry: string;
  deliveryLocation: string;
  category: string;
  itemDescription: string;
  quantity: string;
  requiredDate: string;
  technicalStandard: string;
  comments: string;
}

const EMPTY_FORM: RfqFormState = {
  companyName: '',
  contactName: '',
  businessEmail: '',
  industry: '',
  deliveryLocation: '',
  category: '',
  itemDescription: '',
  quantity: '',
  requiredDate: '',
  technicalStandard: '',
  comments: '',
};

const CATEGORY_OPTIONS = [
  ...SUPPLY_CATEGORIES.map((c) => c.title),
  ...MINING_PLATFORMS.map((p) => p.title),
  ...CAPABILITIES.map((c) => c.name),
].filter((v, i, a) => a.indexOf(v) === i);

const RFQ_MAILBOX = 'procurement@smartwayscongo.com';

/* docx "Contact routing": the RFQ mailbox (procurement) first, then the other routes in docx order. */
const ROUTING = [
  ...CONTACT_ROUTES.filter((r) => r.email === RFQ_MAILBOX),
  ...CONTACT_ROUTES.filter((r) => r.email !== RFQ_MAILBOX),
];

export function RequestQuotePage() {
  const [searchParams] = useSearchParams();
  const [files, setFiles] = useState<File[]>([]);
  const [review, setReview] = useState(false);
  const [status, setStatus] = useState<SendStatus>('idle');
  const [form, setForm] = useState<RfqFormState>({
    ...EMPTY_FORM,
    industry: searchParams.get('industry') || '',
    category: searchParams.get('category') || '',
  });

  useEffect(() => {
    const industry = searchParams.get('industry');
    const category = searchParams.get('category');
    if (industry || category) {
      setForm((prev) => ({ ...prev, industry: industry || prev.industry, category: category || prev.category }));
    }
  }, [searchParams]);

  const set = (field: keyof RfqFormState, value: string) => setForm((prev) => ({ ...prev, [field]: value }));

  const onFiles = (e: ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) setFiles((prev) => [...prev, ...Array.from(e.target.files!)]);
  };

  const summary: [string, string][] = [
    ['Company name', form.companyName],
    ['Contact name', form.contactName],
    ['Business email', form.businessEmail],
    ['Industry / project', form.industry],
    ['Site or delivery location', form.deliveryLocation],
    ['Product or solution category', form.category],
    ['Item description / manufacturer / model / part number', form.itemDescription],
    ['Quantity', form.quantity],
    ['Required delivery date', form.requiredDate],
    ['Technical standard or certification requirement', form.technicalStandard],
    ['File upload', files.map((f) => f.name).join(', ')],
    ['Additional comments', form.comments],
  ];

  const mailto = `mailto:${RFQ_MAILBOX}?subject=${encodeURIComponent(
    `RFQ | ${form.companyName} | ${form.category}`
  )}&body=${encodeURIComponent(summary.map(([k, v]) => `${k}: ${v}`).join('\n'))}`;

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    setStatus('idle');
    setReview(true);
  };

  /* Identity goes to HubSpot's own contact properties, the request itself to "message", one labelled line per field. */
  const send = async () => {
    setStatus('sending');
    const [firstname, ...rest] = form.contactName.trim().split(/\s+/);
    try {
      await submitToHubSpot('rfq', {
        email: form.businessEmail,
        firstname,
        lastname: rest.join(' '),
        company: form.companyName,
        industry: form.industry,
        message: ['REQUEST A QUOTE', ...summary.slice(3).filter(([, v]) => v).map(([k, v]) => `${k}: ${v}`)].join('\n'),
      });
      setStatus('sent');
    } catch (err) {
      console.error(err);
      setStatus('error');
    }
  };

  const closeReview = useCallback(() => {
    setReview(false);
    if (status === 'sent') {
      setForm(EMPTY_FORM);
      setFiles([]);
      setStatus('idle');
    }
  }, [status]);

  return (
    <>
      <section className="page-hero">
        <div className="page-hero-bg" style={{ backgroundImage: 'url(/images/hero-industrial.jpg)' }} aria-hidden="true" />
        <div className="page-hero-overlay" aria-hidden="true" />
        <div className="container page-hero-content">
          <div className="eyebrow" style={{ color: '#ff8a85' }}>
            Request a Quote
          </div>
          <h1>Tell Us What Your Operation Needs</h1>
          <p>
            The more complete the technical and delivery information, the faster we can qualify the requirement and
            coordinate a compliant response.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="rfq-layout">
            <form className="surface-card rfq-form" onSubmit={onSubmit}>
              <div className="form-grid">
                <div className="form-field">
                  <label className="form-label" htmlFor="companyName">
                    Company name <span>*</span>
                  </label>
                  <input id="companyName" className="form-input" required value={form.companyName} onChange={(e) => set('companyName', e.target.value)} />
                </div>

                <div className="form-field">
                  <label className="form-label" htmlFor="contactName">
                    Contact name <span>*</span>
                  </label>
                  <input id="contactName" className="form-input" required value={form.contactName} onChange={(e) => set('contactName', e.target.value)} />
                </div>

                <div className="form-field">
                  <label className="form-label" htmlFor="businessEmail">
                    Business email <span>*</span>
                  </label>
                  <input id="businessEmail" type="email" className="form-input" required value={form.businessEmail} onChange={(e) => set('businessEmail', e.target.value)} />
                </div>

                <div className="form-field">
                  <label className="form-label" htmlFor="industry">
                    Industry / project <span>*</span>
                  </label>
                  <select id="industry" className="form-select" required value={form.industry} onChange={(e) => set('industry', e.target.value)}>
                    <option value="" />
                    {INDUSTRIES.map((ind) => (
                      <option key={ind.id} value={ind.title}>
                        {ind.title}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="form-field">
                  <label className="form-label" htmlFor="deliveryLocation">
                    Site or delivery location <span>*</span>
                  </label>
                  <input id="deliveryLocation" className="form-input" required value={form.deliveryLocation} onChange={(e) => set('deliveryLocation', e.target.value)} />
                </div>

                <div className="form-field">
                  <label className="form-label" htmlFor="category">
                    Product or solution category <span>*</span>
                  </label>
                  <select id="category" className="form-select" required value={form.category} onChange={(e) => set('category', e.target.value)}>
                    <option value="" />
                    {CATEGORY_OPTIONS.map((opt) => (
                      <option key={opt} value={opt}>
                        {opt}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="form-field full">
                  <label className="form-label" htmlFor="itemDescription">
                    Item description / manufacturer / model / part number <span>*</span>
                  </label>
                  <textarea id="itemDescription" rows={3} className="form-textarea" required value={form.itemDescription} onChange={(e) => set('itemDescription', e.target.value)} />
                </div>

                <div className="form-field">
                  <label className="form-label" htmlFor="quantity">
                    Quantity <span>*</span>
                  </label>
                  <input id="quantity" className="form-input" required value={form.quantity} onChange={(e) => set('quantity', e.target.value)} />
                </div>

                <div className="form-field">
                  <label className="form-label" htmlFor="requiredDate">
                    Required delivery date
                  </label>
                  <input id="requiredDate" type="date" className="form-input" value={form.requiredDate} onChange={(e) => set('requiredDate', e.target.value)} />
                </div>

                <div className="form-field full">
                  <label className="form-label" htmlFor="technicalStandard">
                    Technical standard or certification requirement
                  </label>
                  <input id="technicalStandard" className="form-input" value={form.technicalStandard} onChange={(e) => set('technicalStandard', e.target.value)} />
                </div>

                <div className="form-field full">
                  <label className="form-label" htmlFor="rfqFiles">
                    File upload: RFQ, datasheet, BOM, drawing, photographs or asset register
                  </label>
                  <label htmlFor="rfqFiles" className="upload-dropzone" aria-label="File upload">
                    <UploadCloud size={26} color="#eb3f3a" style={{ margin: '0 auto' }} />
                    <input id="rfqFiles" type="file" multiple style={{ display: 'none' }} onChange={onFiles} />
                  </label>
                  {files.length > 0 && (
                    <div style={{ display: 'flex', flexDirection: 'column', gap: 8, marginTop: 8 }}>
                      {files.map((file, idx) => (
                        <div
                          key={`${file.name}-${idx}`}
                          style={{
                            display: 'flex',
                            justifyContent: 'space-between',
                            alignItems: 'center',
                            padding: '8px 12px',
                            background: 'var(--bg-surface)',
                            border: '1px solid var(--border-light)',
                            borderRadius: 4,
                            fontSize: 13,
                          }}
                        >
                          <span style={{ display: 'inline-flex', alignItems: 'center', gap: 8 }}>
                            <FileText size={15} color="#eb3f3a" />
                            {file.name}
                          </span>
                          <button
                            type="button"
                            onClick={() => setFiles((prev) => prev.filter((_, i) => i !== idx))}
                            aria-label={`Remove ${file.name}`}
                            style={{ border: 'none', background: 'transparent', cursor: 'pointer', color: 'var(--text-muted)' }}
                          >
                            <Trash2 size={15} />
                          </button>
                        </div>
                      ))}
                    </div>
                  )}
                </div>

                <div className="form-field full">
                  <label className="form-label" htmlFor="comments">
                    Additional comments
                  </label>
                  <textarea id="comments" rows={3} className="form-textarea" value={form.comments} onChange={(e) => set('comments', e.target.value)} />
                </div>
              </div>

              <div style={{ marginTop: 22 }}>
                <button type="submit" className="btn btn-primary">
                  Send RFQ
                  <ArrowRight size={16} />
                </button>
              </div>
            </form>

            <aside className="rfq-routing" aria-labelledby="rfq-routing-title">
              <h2 className="rfq-routing-title" id="rfq-routing-title">
                Contact routing
              </h2>
              <dl className="rfq-routing-list">
                {ROUTING.map((r) => (
                  <div key={r.email} className={`rfq-route ${r.email === RFQ_MAILBOX ? 'is-primary' : ''}`}>
                    <dt>{r.label}</dt>
                    <dd>
                      <a href={`mailto:${r.email}`}>{r.email}</a>
                    </dd>
                  </div>
                ))}
              </dl>
            </aside>
          </div>
        </div>
      </section>
      <NvModal
        open={review}
        title="Send RFQ"
        onClose={closeReview}
        actions={
          status === 'sent' ? (
            <button type="button" className="nv-btn" onClick={closeReview}>
              Close
            </button>
          ) : (
            <>
              <button type="button" className="nv-btn" onClick={send} disabled={status === 'sending'}>
                Send RFQ
              </button>
              <button type="button" className="nv-btn nv-btn--ghost" onClick={closeReview}>
                Request a Quote
              </button>
            </>
          )
        }
      >
        {status === 'sent' && (
          <p className="nv-modal-status" role="status">
            Your RFQ has been sent.
          </p>
        )}
        {status === 'sent' && files.length > 0 && (
          <p>
            Files are not included. Please send them to <a href={mailto}>{RFQ_MAILBOX}</a>
          </p>
        )}
        {status === 'error' && (
          <p className="nv-modal-status is-error" role="alert">
            Your RFQ has not been sent. Please email <a href={mailto}>{RFQ_MAILBOX}</a>
          </p>
        )}
        <dl className="nv-modal-summary">
          <dt>Procurement enquiries</dt>
          <dd>{RFQ_MAILBOX}</dd>
          {summary.map(([k, v]) => (
            <div key={k} style={{ display: 'contents' }}>
              <dt>{k}</dt>
              <dd>{v}</dd>
            </div>
          ))}
        </dl>
      </NvModal>
    </>
  );
}
