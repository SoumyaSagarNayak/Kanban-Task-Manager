import { useState, useEffect, useRef } from 'react';
import { X } from 'lucide-react';
import { html } from '../html.js';
import { COLUMNS } from '../constants/board.js';

export function TaskModal({ isOpen, initialStatus, editingTask, onClose, onSave }) {
  const [title, setTitle] = useState('');
  const [desc, setDesc] = useState('');
  const [priority, setPriority] = useState('medium');
  const [status, setStatus] = useState(initialStatus || 'todo');
  const [dueDate, setDueDate] = useState('');
  const titleInputRef = useRef(null);

  useEffect(() => {
    if (!isOpen) return;

    if (editingTask) {
      setTitle(editingTask.title || '');
      setDesc(editingTask.desc || '');
      setPriority(editingTask.priority || 'medium');
      setStatus(editingTask.status || 'todo');
      setDueDate(editingTask.dueDate || '');
    } else {
      setTitle('');
      setDesc('');
      setPriority('medium');
      setStatus(initialStatus || 'todo');
      setDueDate('');
    }

    const timer = setTimeout(() => {
      titleInputRef.current?.focus();
    }, 30);

    return () => clearTimeout(timer);
  }, [isOpen, editingTask, initialStatus]);

  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    const trimmedTitle = title.trim();
    if (!trimmedTitle) return;

    onSave({
      id: editingTask?.id,
      title: trimmedTitle,
      desc: desc.trim(),
      priority,
      status,
      dueDate,
    });
    onClose();
  };

  return html`
    <div className="modal-backdrop" onClick=${onClose} role="dialog" aria-modal="true">
      <div className="modal-panel" onClick=${(e) => e.stopPropagation()}>
        <div className="modal-header">
          <h2 className="modal-title">${editingTask ? 'Edit Task' : 'New Task'}</h2>
          <button type="button" className="btn-icon" onClick=${onClose} aria-label="Close modal">
            <${X} size=${16} />
          </button>
        </div>

        <form onSubmit=${handleSubmit}>
          <div className="form-field">
            <label className="form-label" htmlFor="task-title">Title</label>
            <input
              ref=${titleInputRef}
              id="task-title"
              type="text"
              className="form-input"
              value=${title}
              onChange=${(e) => setTitle(e.target.value)}
              placeholder="What needs to get done?"
              required
            />
          </div>

          <div className="form-field">
            <label className="form-label" htmlFor="task-desc">Description</label>
            <textarea
              id="task-desc"
              className="form-textarea"
              value=${desc}
              onChange=${(e) => setDesc(e.target.value)}
              placeholder="Add context, links, or notes..."
            />
          </div>

          <div className="form-field">
            <span className="form-label">Priority</span>
            <div className="priority-selector">
              ${['low', 'medium', 'high'].map(
                (level) => html`
                  <button
                    key=${level}
                    type="button"
                    className=${`priority-option ${level} ${priority === level ? 'selected' : ''}`}
                    onClick=${() => setPriority(level)}
                  >
                    ${level.charAt(0).toUpperCase() + level.slice(1)}
                  </button>
                `
              )}
            </div>
          </div>

          <div className="form-grid-2">
            <div className="form-field">
              <label className="form-label" htmlFor="task-status">Column</label>
              <select
                id="task-status"
                className="form-select"
                value=${status}
                onChange=${(e) => setStatus(e.target.value)}
              >
                ${COLUMNS.map(
                  (col) => html`<option key=${col.id} value=${col.id}>${col.title}</option>`
                )}
              </select>
            </div>

            <div className="form-field">
              <label className="form-label" htmlFor="task-due">Due Date</label>
              <input
                id="task-due"
                type="date"
                className="form-input"
                value=${dueDate}
                onChange=${(e) => setDueDate(e.target.value)}
              />
            </div>
          </div>

          <div className="modal-footer">
            <button type="button" className="btn-secondary" onClick=${onClose}>
              Cancel
            </button>
            <button type="submit" className="btn-primary">
              ${editingTask ? 'Save Changes' : 'Create Task'}
            </button>
          </div>
        </form>
      </div>
    </div>
  `;
}
