import { useEffect, useState, type FormEvent } from 'react';
import { useSearchParams } from 'react-router-dom';
import { CONTACT_TOPICS, findContactTopic } from '../data/forms';
import { apiEnabled, filesByEmail, mailtoLink, meta, submitContact } from '../lib/api';
import { DynamicField, FileDrop, Honeypot, SentPanel } from './FormParts';

/* Contact form: the topic (?topic=...) sets the heading, the questions and the mailbox. */
export function ContactForm() {
  const [params, setParams] = useSearchParams();
  const [topicKey, setTopicKey] = useState(findContactTopic(params.get('topic')).key);
  const [base, setBase] = useState({ name: '', company: '', email: '', phone: '', message: '' });
  const [extra, setExtra] = useState<Record<string, string>>({});
  const [files, setFiles] = useState<File[]>([]);
  const [hp, setHp] = useState('');
  const [state, setState] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle');
  const [reference, setReference] = useState<string>();
  const [error, setError] = useState<string>();

  useEffect(() => {
    const t = params.get('topic');
    if (t) setTopicKey(findContactTopic(t).key);
  }, [params]);

  const topic = findContactTopic(topicKey);
  const choose = (key: string) => {
    setTopicKey(key);
    const next = new URLSearchParams(params);
    next.set('topic', key);
    setParams(next, { replace: true });
  };
  const set = (k: keyof typeof base, v: string) => setBase((p) => ({ ...p, [k]: v }));

  const lines: [string, string][] = [
    ['Topic', topic.label],
    ['Name', base.name],
    ['Company', base.company],
    ['Email', base.email],
    ['Phone', base.phone],
    ...topic.fields.map((f): [string, string] => [f.label, extra[f.id] || '']),
    ['Files', files.map((f) => f.name).join(', ')],
    ['Message', base.message],
  ];
  const mailto = mailtoLink(topic.email, `${topic.label} | ${base.company || base.name}`, lines);

  const onSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (hp) return setState('sent');
    if (!apiEnabled('contact')) {
      window.location.href = mailto;
      return;
    }
    setState('sending');
    const r = await submitContact(
      {
        meta: meta('contact'),
        routing: { topic: topic.key, mailbox: topic.email },
        contact: { name: base.name, company: base.company || undefined, email: base.email, phone: base.phone || undefined },
        message: base.message,
        details: Object.fromEntries(topic.fields.filter((f) => extra[f.id]).map((f) => [f.id, { label: f.label, value: extra[f.id] }])),
        attachments: files.map((f) => f.name),
      },
      topic.allowUpload ? files : []
    );
    if (r.ok) {
      setReference(r.reference);
      setState('sent');
    } else {
      setError(r.error);
      setState('error');
    }
  };

  if (state === 'sent')
    return (
      <div className="surface-card sw-contact-form">
        <SentPanel title="Thank you, your message has been sent" text={`Our team (${topic.label}) will reply to ${base.email || 'you'} shortly.`} reference={reference} filesTo={topic.allowUpload && files.length && filesByEmail('contact') ? topic.email : undefined} />
      </div>
    );

  return (
    <form className="surface-card sw-contact-form" onSubmit={onSubmit} id="contact-form">
      <Honeypot value={hp} onChange={setHp} />
      <fieldset className="sw-topics">
        <legend className="form-label">What is your message about?</legend>
        <div className="sw-topic-list">
          {CONTACT_TOPICS.map((t) => (
            <label key={t.key} className={`sw-topic ${t.key === topic.key ? 'is-active' : ''}`}>
              <input type="radio" name="topic" value={t.key} checked={t.key === topic.key} onChange={() => choose(t.key)} />
              {t.label}
            </label>
          ))}
        </div>
      </fieldset>

      <h2 className="sw-contact-heading">{topic.heading}</h2>
      <p className="sw-contact-intro">
        {topic.intro} <span className="sw-contact-mail">Sent to {topic.email}</span>
      </p>

      <div className="form-grid">
        <div className="form-field">
          <label className="form-label" htmlFor="c-name">
            Full name <span>*</span>
          </label>
          <input id="c-name" className="form-input" required autoComplete="name" value={base.name} onChange={(e) => set('name', e.target.value)} />
        </div>
        <div className="form-field">
          <label className="form-label" htmlFor="c-company">
            Company{topic.key === 'career' ? ' (current, optional)' : ''}
          </label>
          <input id="c-company" className="form-input" autoComplete="organization" value={base.company} onChange={(e) => set('company', e.target.value)} />
        </div>
        <div className="form-field">
          <label className="form-label" htmlFor="c-email">
            Email <span>*</span>
          </label>
          <input id="c-email" type="email" className="form-input" required autoComplete="email" value={base.email} onChange={(e) => set('email', e.target.value)} />
        </div>
        <div className="form-field">
          <label className="form-label" htmlFor="c-phone">
            Phone / WhatsApp
          </label>
          <input id="c-phone" type="tel" className="form-input" autoComplete="tel" value={base.phone} onChange={(e) => set('phone', e.target.value)} />
        </div>
        {topic.fields.map((f) => (
          <DynamicField key={`${topic.key}-${f.id}`} field={f} value={extra[f.id] || ''} onChange={(v) => setExtra((p) => ({ ...p, [f.id]: v }))} idPrefix="c" />
        ))}
        <div className="form-field full">
          <label className="form-label" htmlFor="c-message">
            Message <span>*</span>
          </label>
          <textarea id="c-message" rows={5} className="form-textarea" required placeholder={topic.messagePlaceholder} value={base.message} onChange={(e) => set('message', e.target.value)} />
        </div>
        {topic.allowUpload && <FileDrop id="c-files" label={topic.allowUpload} files={files} setFiles={setFiles} />}
      </div>

      {state === 'error' && (
        <p className="sw-form-error" role="alert">
          Your message could not be sent ({error}). Please try again, or <a href={mailto}>send it by email</a>.
        </p>
      )}
      {filesByEmail('contact') && topic.allowUpload && files.length > 0 && (
        <p className="sw-form-note">Files are not sent with this form: please email them to {topic.email}.</p>
      )}
      <div style={{ marginTop: 22 }}>
        <button type="submit" className="btn btn-primary" disabled={state === 'sending'}>
          {state === 'sending' ? 'Sending…' : 'Send message'}
        </button>
      </div>
    </form>
  );
}
