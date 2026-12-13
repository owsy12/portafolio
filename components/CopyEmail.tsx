'use client';

import { useState } from 'react';
import { Glass } from './Glass';

/** Copia el correo al portapapeles con confirmación visible y anunciada a lectores de pantalla. */
const ES = { copy: 'Copiar correo', done: 'Correo copiado', live: 'Correo copiado al portapapeles' };

export function CopyEmail({ email, className = 'btn btn-ghost', labels = ES, glass = false }: { email: string; className?: string; labels?: typeof ES; glass?: boolean }) {
  const [copied, setCopied] = useState(false);
  async function copy() {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      window.location.href = `mailto:${email}`;
    }
  }
  return (
    <button type="button" onClick={copy} className={className} {...(glass ? { 'data-glass-host': '' } : {})}>
      {glass && <Glass material="clear" tint={0.2} />}
      <span aria-hidden="true" className="relative inline-block h-4 w-4">
        <svg viewBox="0 0 16 16" className={`absolute inset-0 transition-all duration-300 ${copied ? 'scale-50 opacity-0' : 'opacity-100'}`} fill="none" stroke="currentColor" strokeWidth="1.5">
          <rect x="5" y="5" width="8.5" height="8.5" rx="2" />
          <path d="M10.5 5V3.5A1.5 1.5 0 0 0 9 2H3.5A1.5 1.5 0 0 0 2 3.5V9a1.5 1.5 0 0 0 1.5 1.5H5" />
        </svg>
        <svg viewBox="0 0 16 16" className={`absolute inset-0 text-emerald transition-all duration-300 ${copied ? 'scale-100 opacity-100' : 'scale-50 opacity-0'}`} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="m3 8.5 3.2 3L13 4.5" />
        </svg>
      </span>
      <span>{copied ? labels.done : labels.copy}</span>
      <span className="sr-only" role="status" aria-live="polite">{copied ? labels.live : ''}</span>
    </button>
  );
}
