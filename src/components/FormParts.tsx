import { type ChangeEvent } from 'react';
import { CheckCircle2, FileText, Trash2, UploadCloud } from 'lucide-react';
import type { FormField } from '../data/forms';

export function DynamicField({
  field,
  value,
  onChange,
  idPrefix = 'f',
}: {
  field: FormField;
  value: string;
  onChange: (v: string) => void;
  idPrefix?: string;
}) {
  const id = `${idPrefix}-${field.id}`;
  const common = {
    id,
    name: field.id,
    required: field.required,
    value,
    placeholder: field.placeholder,
  };
  return (
    <div className={`form-field ${field.full || field.type === 'textarea' ? 'full' : ''}`}>
      <label className="form-label" htmlFor={id}>
        {field.label} {field.required && <span>*</span>}
      </label>
      {field.type === 'select' ? (
        <select {...common} className="form-select" onChange={(e) => onChange(e.target.value)}>
          <option value="" />
          {field.options?.map((o) => (
            <option key={o} value={o}>
              {o}
            </option>
          ))}
        </select>
      ) : field.type === 'textarea' ? (
        <textarea {...common} rows={3} className="form-textarea" onChange={(e) => onChange(e.target.value)} />
      ) : (
        <input
          {...common}
          type={field.type || 'text'}
          min={field.type === 'number' ? 0 : undefined}
          className="form-input"
          onChange={(e) => onChange(e.target.value)}
        />
      )}
    </div>
  );
}

const MAX_MB = 15;

export function FileDrop({
  id,
  label,
  files,
  setFiles,
}: {
  id: string;
  label: string;
  files: File[];
  setFiles: (f: File[]) => void;
}) {
  const onFiles = (e: ChangeEvent<HTMLInputElement>) => {
    const picked = Array.from(e.target.files || []).filter((f) => f.size <= MAX_MB * 1024 * 1024);
    setFiles([...files, ...picked]);
    e.target.value = '';
  };
  return (
    <div className="form-field full">
      <span className="form-label">{label}</span>
      <label htmlFor={id} className="upload-dropzone sw-drop">
        <UploadCloud size={26} color="#eb3f3a" aria-hidden="true" />
        <span>
          <strong>Choose files</strong> (max {MAX_MB} MB each)
        </span>
        <input id={id} type="file" multiple className="sw-visually-hidden" onChange={onFiles} />
      </label>
      {files.length > 0 && (
        <ul className="sw-file-list">
          {files.map((file, idx) => (
            <li key={`${file.name}-${idx}`}>
              <span>
                <FileText size={15} color="#eb3f3a" aria-hidden="true" />
                {file.name}
              </span>
              <button type="button" onClick={() => setFiles(files.filter((_, i) => i !== idx))} aria-label={`Remove ${file.name}`}>
                <Trash2 size={15} />
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

/* Hidden field that only bots fill in */
export function Honeypot({ value, onChange }: { value: string; onChange: (v: string) => void }) {
  return (
    <div className="sw-hp" aria-hidden="true">
      <label htmlFor="sw-website">Website</label>
      <input id="sw-website" tabIndex={-1} autoComplete="off" value={value} onChange={(e) => onChange(e.target.value)} />
    </div>
  );
}

export function SentPanel({
  title,
  text,
  reference,
  filesTo,
}: {
  title: string;
  text: string;
  reference?: string;
  filesTo?: string; // set when files were chosen but still have to be emailed
}) {
  return (
    <div className="sw-sent" role="status">
      <CheckCircle2 size={40} color="#eb3f3a" aria-hidden="true" />
      <h2>{title}</h2>
      <p>{text}</p>
      {filesTo && (
        <p>
          <strong>Your files were not included.</strong> Please email them to <a href={`mailto:${filesTo}`}>{filesTo}</a>.
        </p>
      )}
      {reference && (
        <p className="sw-sent-ref">
          Reference: <strong>{reference}</strong>
        </p>
      )}
    </div>
  );
}
