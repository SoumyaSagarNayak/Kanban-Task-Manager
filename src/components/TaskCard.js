import { useState } from 'react';
import { Calendar, Pencil, Trash2 } from 'lucide-react';
import { html } from '../html.js';
import { COLUMNS } from '../constants/board.js';
import { formatDueDate, getDueStatus } from '../utils/date.js';

export function TaskCard({ task, onEdit, onDelete, onMove }) {
  const [isDragging, setIsDragging] = useState(false);

  const priority = task.priority || 'medium';
  const dueStatus = task.status === 'done' ? 'none' : getDueStatus(task.dueDate);
  const dateLabel = formatDueDate(task.dueDate, task.createdAt);

  const handleDragStart = (e) => {
    e.dataTransfer.setData('text/plain', task.id);
    e.dataTransfer.effectAllowed = 'move';
    setIsDragging(true);
  };

  const handleDragEnd = () => {
    setIsDragging(false);
  };

  return html`
    <article
      className=${`task-card ${isDragging ? 'dragging' : ''}`}
      draggable="true"
      onDragStart=${handleDragStart}
      onDragEnd=${handleDragEnd}
      onClick=${() => onEdit(task)}
      tabIndex=${0}
      onKeyDown=${(e) => {
        if (e.key === 'Enter') onEdit(task);
      }}
    >
      <div className="task-card-top">
        <span className=${`priority-tag ${priority}`}>
          <span className="priority-dot" />
          ${priority}
        </span>

        <div className="card-actions" onClick=${(e) => e.stopPropagation()}>
          <button
            type="button"
            className="card-action-btn"
            onClick=${() => onEdit(task)}
            title="Edit task"
            aria-label="Edit task"
          >
            <${Pencil} size=${13} />
          </button>
          <button
            type="button"
            className="card-action-btn delete"
            onClick=${() => onDelete(task.id)}
            title="Delete task"
            aria-label="Delete task"
          >
            <${Trash2} size=${13} />
          </button>
        </div>
      </div>

      <h3 className="task-title">${task.title}</h3>

      ${task.desc && html`<p className="task-desc">${task.desc}</p>`}

      <div className="task-footer" onClick=${(e) => e.stopPropagation()}>
        <span className=${`due-badge ${dueStatus}`}>
          <${Calendar} size=${11} />
          ${dueStatus === 'overdue'
            ? `Overdue · ${dateLabel}`
            : dueStatus === 'today'
              ? 'Today'
              : dateLabel}
        </span>

        <select
          className="move-select"
          value=${task.status}
          onChange=${(e) => onMove(task.id, e.target.value)}
          aria-label="Move task to column"
        >
          ${COLUMNS.map(
            (col) => html`<option key=${col.id} value=${col.id}>${col.title}</option>`
          )}
        </select>
      </div>
    </article>
  `;
}
