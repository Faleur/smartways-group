import { useCallback, useEffect, useState, type FormEvent } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { NvModal } from '../components/NvModal';
import { DynamicField, FileDrop, Honeypot, SentPanel } from '../components/FormParts';
import { brand } from '../components/Brand';
import { CONTACT_ROUTES, INDUSTRIES } from '../data/siteContent';
import { findRfqProfile, INDUSTRY_FIELDS, RFQ_PROFILES, type FormField } from '../data/forms';
import { apiEnabled, filesByEmail, mailtoLink, meta, submitRfq, type RfqPayload } from '../lib/api';

/* Request a Quote: the form adapts to the item chosen on the site (?category=...) and to the industry (?industry=...). */
const RFQ_MAILBOX = 'procurement@smartwayscongo.com';
const ROUTING = [...CONTACT_ROUTES.filter((r) => r.email === RFQ_MAILBOX), ...CONTACT_ROUTES.filter((r) => r.email !== RFQ_MAILBOX)];
const GROUPS = ['Products & Supply', 'Mining Solutions', 'Capabilities'] as const;

interface Base {
  companyName: string;
  contactName: string;
  businessEmail: string;
  phone: string;
  industry: string;
  deliveryLocation: string;
  category: string;
  itemDescription: string;
  quantity: string;
  requiredDate: string;
  technicalStandard: string;
  comments: string;
}

export function RequestQuotePage() {
  const [params, setParams] = useSearchParams();
  const [files, setFiles] = useState<File[]>([]);
  const [hp, setHp] = useState('');
  const [review, setReview] = useState(false);
  const [state, setState] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle');
  const [reference, setReference] = useState<string>();
  const [error, setError] = useState<string>();
  const [extra, setExtra] = useState<Record<string, string>>({});
  const [form, setForm] = useState<Base>({
    companyName: '',
    contactName: '',
    businessEmail: '',
    phone: '',
    industry: params.get('industry') || '',
    deliveryLocation: '',
    category: findRfqProfile(params.get('category')).key,
    itemDescription: '',
    quantity: '',
    requiredDate: '',
    technicalStandard: '',
    comments: '',
  });

  /* Follow links clicked while already on the page */
  useEffect(() => {
    const industry = params.get('industry');
    const category = params.get('category');
    setForm((p) => ({
      ...p,
      industry: industry ?? p.industry,
      category: category !== null ? findRfqProfile(category).key : p.category,
    }));
  }, [params]);

  const profile = findRfqProfile(form.category);
  const industryFields = (INDUSTRY_FIELDS[form.industry] || []).filter((f) => !profile.fields.some((pf) => pf.id === f.id));
  const specific: FormField[] = [...profile.fields, ...industryFields];

  const set = (k: keyof Base, v: string) => setForm((p) => ({ ...p, [k]: v }));
  const changeCategory = (v: string) => {
    set('category', v);
    const next = new URLSearchParams(params);
    if (v) next.set('category', v);
    else next.delete('category');
    setParams(next, { replace: true });
  };

  const details = Object.fromEntries(
    specific.filter((f) => extra[f.id]).map((f) => [f.id, { label: f.label, value: extra[f.id] }])
  );

  const summary: [string, string][] = [
    ['Company name', form.companyName],
    ['Contact name', form.contactName],
    ['Business email', form.businessEmail],
    ['Phone', form.phone],
    ['Industry / project', form.industry],
    ['Site or delivery location', form.deliveryLocation],
    ['Product or solution', profile.key ? `${profile.title} (${profile.group})` : ''],
    ...specific.map((f): [string, string] => [f.label, extra[f.id] || '']),
    [profile.descriptionLabel, form.itemDescription],
    ['Quantity', form.quantity],
    ['Required delivery date', form.requiredDate],
    ['Technical standard or certification requirement', form.technicalStandard],
    ['Files', files.map((f) => f.name).join(', ')],
    ['Additional comments', form.comments],
  ];
  const subject = `RFQ | ${form.companyName} | ${profile.title}${form.industry ? ` | ${form.industry}` : ''}`;
  const mailto = mailtoLink(RFQ_MAILBOX, subject, summary);

  const payload = (): RfqPayload => ({
    meta: meta('rfq'),
    routing: { mailbox: RFQ_MAILBOX },
    contact: { companyName: form.companyName, contactName: form.contactName, businessEmail: form.businessEmail, phone: form.phone || undefined },
    request: {
      group: profile.group,
      category: profile.key || 'General',
      industry: form.industry,
      deliveryLocation: form.deliveryLocation,
      description: form.itemDescription,
      quantity: form.quantity,
      requiredDate: form.requiredDate,
      technicalStandard: form.technicalStandard,
      comments: form.comments,
      details,
    },
    attachments: files.map((f) => f.name),
  });

  const onSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (hp) {
      setState('sent');
      return;
    }
    if (!apiEnabled('rfq')) {
      setReview(true);
      return;
    }
    setState('sending');
    const r = await submitRfq(payload(), files);
    if (r.ok) {
      setReference(r.reference);
      setState('sent');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else {
      setError(r.error);
      setState('error');
    }
  };
  const closeReview = useCallback(() => setReview(false), []);

  return (
    <>
      <section className="page-hero">
        <div className="page-hero-bg" style={{ backgroundImage: `url(${profile.image})` }} aria-hidden="true" />
        <div className="page-hero-overlay" aria-hidden="true" />
        <div className="container page-hero-content">
          <div className="eyebrow">{profile.key ? `Request a Quote · ${profile.group}` : 'Request a Quote'}</div>
          <h1>{profile.key ? brand(profile.title) : profile.title}</h1>
          <p>{brand(profile.intro)}</p>
          {form.industry && <p className="sw-chip">Industry: {form.industry}</p>}
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="rfq-layout">
            {state === 'sent' ? (
              <div className="surface-card rfq-form">
                <SentPanel
                  title="Thank you, your request has been sent"
                  text={`Our procurement team has received your ${profile.key ? profile.title + ' ' : ''}request and will come back to you at ${form.businessEmail || 'your email address'}.`}
                  reference={reference}
                  filesTo={files.length && filesByEmail('rfq') ? RFQ_MAILBOX : undefined}
                />
                <Link to="/" className="nv-btn" style={{ marginTop: 24 }}>
                  Back to home
                </Link>
              </div>
            ) : (
              <form className="surface-card rfq-form" onSubmit={onSubmit}>
                <Honeypot value={hp} onChange={setHp} />
                <h2 className="sw-form-step">1. Your request</h2>
                <div className="form-grid">
                  <div className="form-field full">
                    <label className="form-label" htmlFor="category">
                      Product or solution <span>*</span>
                    </label>
                    <select id="category" className="form-select" required value={form.category} onChange={(e) => changeCategory(e.target.value)}>
                      <option value="">Choose a product, mining platform or capability</option>
                      {GROUPS.map((g) => (
                        <optgroup key={g} label={g}>
                          {RFQ_PROFILES.filter((p) => p.group === g).map((p) => (
                            <option key={p.key} value={p.key}>
                              {p.title}
                            </option>
                          ))}
                        </optgroup>
                      ))}
                    </select>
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
                    <input id="deliveryLocation" className="form-input" required placeholder="City, site or province" value={form.deliveryLocation} onChange={(e) => set('deliveryLocation', e.target.value)} />
                  </div>

                  {specific.map((f) => (
                    <DynamicField key={`${profile.key}-${f.id}`} field={f} value={extra[f.id] || ''} onChange={(v) => setExtra((p) => ({ ...p, [f.id]: v }))} idPrefix="rfq" />
                  ))}

                  <div className="form-field full">
                    <label className="form-label" htmlFor="itemDescription">
                      {profile.descriptionLabel} <span>*</span>
                    </label>
                    <textarea id="itemDescription" rows={4} className="form-textarea" required placeholder={profile.descriptionPlaceholder} value={form.itemDescription} onChange={(e) => set('itemDescription', e.target.value)} />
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
                  <FileDrop id="rfqFiles" label={`Files: ${profile.uploadHint}`} files={files} setFiles={setFiles} />
                </div>

                <h2 className="sw-form-step">2. Your details</h2>
                <div className="form-grid">
                  <div className="form-field">
                    <label className="form-label" htmlFor="companyName">
                      Company name <span>*</span>
                    </label>
                    <input id="companyName" className="form-input" required autoComplete="organization" value={form.companyName} onChange={(e) => set('companyName', e.target.value)} />
                  </div>
                  <div className="form-field">
                    <label className="form-label" htmlFor="contactName">
                      Contact name <span>*</span>
                    </label>
                    <input id="contactName" className="form-input" required autoComplete="name" value={form.contactName} onChange={(e) => set('contactName', e.target.value)} />
                  </div>
                  <div className="form-field">
                    <label className="form-label" htmlFor="businessEmail">
                      Business email <span>*</span>
                    </label>
                    <input id="businessEmail" type="email" className="form-input" required autoComplete="email" value={form.businessEmail} onChange={(e) => set('businessEmail', e.target.value)} />
                  </div>
                  <div className="form-field">
                    <label className="form-label" htmlFor="phone">
                      Phone / WhatsApp
                    </label>
                    <input id="phone" type="tel" className="form-input" autoComplete="tel" value={form.phone} onChange={(e) => set('phone', e.target.value)} />
                  </div>
                  <div className="form-field full">
                    <label className="form-label" htmlFor="comments">
                      Additional comments
                    </label>
                    <textarea id="comments" rows={3} className="form-textarea" value={form.comments} onChange={(e) => set('comments', e.target.value)} />
                  </div>
                </div>

                {state === 'error' && (
                  <p className="sw-form-error" role="alert">
                    Your request could not be sent ({error}). Please try again, or <a href={mailto}>send it by email</a>.
                  </p>
                )}
                {filesByEmail('rfq') && files.length > 0 && (
                  <p className="sw-form-note">Files are not sent with this form: please email them to {RFQ_MAILBOX}.</p>
                )}
                <div style={{ marginTop: 22 }}>
                  <button type="submit" className="btn btn-primary" disabled={state === 'sending'}>
                    {state === 'sending' ? 'Sending…' : profile.key ? `Send ${profile.title} RFQ` : 'Send RFQ'}
                  </button>
                </div>
              </form>
            )}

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
        title={profile.key ? `Send ${profile.title} RFQ` : 'Send RFQ'}
        onClose={closeReview}
        actions={
          <>
            <a className="nv-btn" href={mailto} onClick={closeReview}>
              Open my email app
            </a>
            <button type="button" className="nv-btn nv-btn--ghost" onClick={closeReview}>
              Edit my request
            </button>
          </>
        }
      >
        <p>Your email app will open with this request ready to send to {RFQ_MAILBOX}. Attach your files to the email.</p>
        <dl className="nv-modal-summary">
          {summary
            .filter(([, v]) => v)
            .map(([k, v]) => (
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
