import { useEffect, useRef, useState } from 'react';
import { Check, ChevronDown, Globe } from 'lucide-react';

/* Site translator (Google Translate), each language shown in its own name, styled like the nvidia.com header menus.
   The site itself stays in English (docx); the chosen language is kept in the "googtrans" cookie. */

export const LANGUAGES: { code: string; label: string }[] = [
  { code: 'en', label: 'English' },
  { code: 'fr', label: 'Français' },
  { code: 'pt', label: 'Português' },
  { code: 'es', label: 'Español' },
  { code: 'sw', label: 'Kiswahili' },
  { code: 'ln', label: 'Lingála' },
  { code: 'zh-CN', label: '中文' },
  { code: 'ar', label: 'العربية' },
];

declare global {
  interface Window {
    swGtInit?: () => void;
    google?: { translate?: { TranslateElement: new (opts: object, id: string) => unknown } };
  }
}

const readLang = () => {
  if (typeof document === 'undefined') return 'en'; // static build
  const m = document.cookie.match(/(?:^|;\s*)googtrans=\/[^/]+\/([^;]+)/);
  return m ? decodeURIComponent(m[1]) : 'en';
};

const writeLang = (code: string) => {
  const host = location.hostname;
  const domains = ['', host, `.${host.split('.').slice(-2).join('.')}`];
  for (const d of domains) {
    const dom = d ? `;domain=${d}` : '';
    document.cookie = `googtrans=;expires=Thu, 01 Jan 1970 00:00:00 GMT;path=/${dom}`;
    if (code !== 'en') document.cookie = `googtrans=/en/${code};path=/${dom}`;
  }
};

/* Load the Google element only when a translation is active. */
export function loadTranslator() {
  if (readLang() === 'en' || document.getElementById('sw-gt-script')) return;
  const holder = document.createElement('div');
  holder.id = 'sw-gt';
  holder.className = 'sw-gt-holder';
  document.body.appendChild(holder);
  window.swGtInit = () => {
    if (!window.google?.translate) return;
    new window.google.translate.TranslateElement(
      { pageLanguage: 'en', includedLanguages: LANGUAGES.map((l) => l.code).join(','), autoDisplay: false },
      'sw-gt'
    );
  };
  const s = document.createElement('script');
  s.id = 'sw-gt-script';
  s.src = 'https://translate.google.com/translate_a/element.js?cb=swGtInit&hl=fr';
  s.async = true;
  document.body.appendChild(s);
}

export function NvLang() {
  const [open, setOpen] = useState(false);
  const [lang] = useState(readLang);
  const box = useRef<HTMLDivElement>(null);
  const current = LANGUAGES.find((l) => l.code === lang) ?? LANGUAGES[0];

  useEffect(() => {
    if (!open) return;
    const onDown = (e: MouseEvent) => {
      if (box.current && !box.current.contains(e.target as Node)) setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false);
    document.addEventListener('mousedown', onDown);
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('mousedown', onDown);
      document.removeEventListener('keydown', onKey);
    };
  }, [open]);

  const choose = (code: string) => {
    setOpen(false);
    if (code === lang) return;
    writeLang(code);
    location.reload();
  };

  return (
    <div className="nv-lang notranslate" translate="no" ref={box}>
      <button
        type="button"
        className="nv-lang-btn"
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-label={`Language: ${current.label}`}
        onClick={() => setOpen((v) => !v)}
      >
        <Globe size={18} strokeWidth={2} aria-hidden="true" />
        <span className="nv-lang-current">{current.code === 'zh-CN' ? 'ZH' : current.code.toUpperCase()}</span>
        <ChevronDown size={14} strokeWidth={2.5} className="nv-chev" aria-hidden="true" />
      </button>
      {open && (
        <div className="nv-lang-panel">
          <p className="nv-lang-title">Language / Langue</p>
          <ul role="listbox" aria-label="Language">
            {LANGUAGES.map((l) => (
              <li key={l.code}>
                <button
                  type="button"
                  role="option"
                  aria-selected={l.code === lang}
                  className={`nv-lang-item ${l.code === lang ? 'is-active' : ''}`}
                  onClick={() => choose(l.code)}
                  lang={l.code}
                >
                  <span>{l.label}</span>
                  {l.code === lang && <Check size={16} strokeWidth={2.5} aria-hidden="true" />}
                </button>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}
