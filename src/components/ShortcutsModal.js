import { useEffect } from 'react';
import { X } from 'lucide-react';
import { html } from '../html.js';

const SHORTCUTS = [
  { label: 'Create a new task', keys: 'N' },
  { label: 'Focus search bar', keys: '⌘K / /' },
  { label: 'Close open modal', keys: 'Esc' },
  { label: 'Toggle shortcuts help', keys: '?' },
];

export function ShortcutsModal({ isOpen, onClose }) {
  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return html`
    <div className="modal-backdrop" onClick=${onClose} role="dialog" aria-modal="true">
      <div className="modal-panel" onClick=${(e) => e.stopPropagation()}>
        <div className="modal-header">
          <h2 className="modal-title">Keyboard Shortcuts</h2>
          <button type="button" className="btn-icon" onClick=${onClose} aria-label="Close">
            <${X} size=${16} />
          </button>
        </div>

        <div className="shortcut-list">
          ${SHORTCUTS.map(
            (item) => html`
              <div key=${item.label} className="shortcut-row">
                <span>${item.label}</span>
                <kbd className="kbd-pill">${item.keys}</kbd>
              </div>
            `
          )}
        </div>

        <div className="modal-footer">
          <button type="button" className="btn-secondary" onClick=${onClose}>
            Done
          </button>
        </div>
      </div>
    </div>
  `;
}
