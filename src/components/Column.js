import { useState } from 'react';
import { Plus } from 'lucide-react';
import { html } from '../html.js';
import { TaskCard } from './TaskCard.js';

export function Column({
  column,
  tasks,
  isMobileHidden,
  onAddTask,
  onEditTask,
  onDeleteTask,
  onMoveTask,
}) {
  const [isDragOver, setIsDragOver] = useState(false);

  const handleDragOver = (e) => {
    e.preventDefault();
    e.dataTransfer.dropEffect = 'move';
    if (!isDragOver) setIsDragOver(true);
  };

  const handleDragLeave = (e) => {
    if (!e.currentTarget.contains(e.relatedTarget)) {
      setIsDragOver(false);
    }
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setIsDragOver(false);
    const taskId = e.dataTransfer.getData('text/plain');
    if (taskId) {
      onMoveTask(taskId, column.id);
    }
  };

  return html`
    <section
      className=${`column ${isDragOver ? 'drag-over' : ''} ${isMobileHidden ? 'mobile-hidden' : ''}`}
      onDragOver=${handleDragOver}
      onDragLeave=${handleDragLeave}
      onDrop=${handleDrop}
      aria-label=${`${column.title} column`}
    >
      <div className="column-header">
        <div className="column-title-group">
          <span className="status-dot" style=${{ backgroundColor: column.dotColor }} />
          <h2 className="column-title">${column.title}</h2>
          <span className="column-count">${tasks.length}</span>
        </div>

        <button
          type="button"
          className="column-add-icon"
          onClick=${() => onAddTask(column.id)}
          title=${`Add task to ${column.title}`}
          aria-label=${`Add task to ${column.title}`}
        >
          <${Plus} size=${15} />
        </button>
      </div>

      <div className="task-list">
        ${tasks.length === 0
          ? html`<div className="empty-column">No tasks here</div>`
          : tasks.map(
              (task) => html`
                <${TaskCard}
                  key=${task.id}
                  task=${task}
                  onEdit=${onEditTask}
                  onDelete=${onDeleteTask}
                  onMove=${onMoveTask}
                />
              `
            )}
      </div>

      <button
        type="button"
        className="column-footer-btn"
        onClick=${() => onAddTask(column.id)}
      >
        <${Plus} size=${14} />
        <span>Add task</span>
      </button>
    </section>
  `;
}
