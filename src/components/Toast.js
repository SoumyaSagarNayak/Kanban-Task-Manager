import { html } from '../html.js';

export function Toast({ toast, onUndo, onDismiss }) {
  if (!toast) return null;

  return html`
    <div className="toast" role="status" aria-live="polite">
      <span>${toast.message}</span>
      <div style=${{ display: 'flex', gap: '0.4rem', alignItems: 'center' }}>
        ${toast.canUndo &&
        html`
          <button type="button" className="toast-undo" onClick=${onUndo}>
            Undo
          </button>
        `}
        <button type="button" className="toast-undo" onClick=${onDismiss} aria-label="Dismiss">
          ×
        </button>
      </div>
    </div>
  `;
}
