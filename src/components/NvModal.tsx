import { useEffect, useRef, type ReactNode } from 'react';
import { X } from 'lucide-react';

/* Dialog modelled on nvidia.com overlays: page dimmed to 60% black, white sheet,
   close cross top right, 24/30 bold title, 16/24 body, nvidia-style buttons in the footer. */
type Props = {
  open: boolean;
  title: string;
  onClose: () => void;
  children: ReactNode;
  actions?: ReactNode;
};

export function NvModal({ open, title, onClose, children, actions }: Props) {
  const panel = useRef<HTMLDivElement>(null);
  const opener = useRef<Element | null>(null);

  useEffect(() => {
    if (!open) return;
    opener.current = document.activeElement;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    panel.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'Tab' && panel.current) {
        const f = panel.current.querySelectorAll<HTMLElement>('a[href], button, input, select, textarea');
        if (!f.length) return;
        const first = f[0];
        const last = f[f.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };
    document.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prev;
      document.removeEventListener('keydown', onKey);
      (opener.current as HTMLElement | null)?.focus?.();
    };
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div className="nv-modal" onMouseDown={(e) => e.target === e.currentTarget && onClose()}>
      <div
        className="nv-modal-panel"
        role="dialog"
        aria-modal="true"
        aria-labelledby="nv-modal-title"
        tabIndex={-1}
        ref={panel}
      >
        <button type="button" className="nv-modal-close" onClick={onClose} aria-label="Close">
          <X size={22} strokeWidth={2} />
        </button>
        <h2 className="nv-modal-title" id="nv-modal-title">
          {title}
        </h2>
        <div className="nv-modal-body">{children}</div>
        {actions && <div className="nv-modal-actions">{actions}</div>}
      </div>
    </div>
  );
}
