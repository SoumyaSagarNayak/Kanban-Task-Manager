import { html } from '../html.js';

const PRIORITY_FILTERS = [
  { id: 'all', label: 'All' },
  { id: 'high', label: 'High' },
  { id: 'medium', label: 'Medium' },
  { id: 'low', label: 'Low' },
];

export function Toolbar({
  totalCount,
  doneCount,
  overdueCount,
  priorityFilter,
  onPriorityFilterChange,
  sortBy,
  onSortChange,
}) {
  const completionPct = totalCount > 0 ? Math.round((doneCount / totalCount) * 100) : 0;

  return html`
    <section className="toolbar" aria-label="Board summary and filters">
      <div className="toolbar-inner">
        <div className="stats-strip">
          <span>
            <span className="stat-mono">${doneCount}/${totalCount}</span> completed
          </span>
          <div className="progress-track" aria-hidden="true">
            <div className="progress-fill" style=${{ width: `${completionPct}%` }} />
          </div>
          <span className="stat-mono">${completionPct}%</span>
          ${overdueCount > 0 &&
          html`<span className="stat-overdue">· ${overdueCount} overdue</span>`}
        </div>

        <div className="toolbar-controls">
          <div className="filter-pills" role="group" aria-label="Filter by priority">
            ${PRIORITY_FILTERS.map(
              (item) => html`
                <button
                  key=${item.id}
                  type="button"
                  className=${`filter-pill ${priorityFilter === item.id ? 'active' : ''}`}
                  onClick=${() => onPriorityFilterChange(item.id)}
                >
                  ${item.label}
                </button>
              `
            )}
          </div>

          <select
            className="sort-select"
            value=${sortBy}
            onChange=${(e) => onSortChange(e.target.value)}
            aria-label="Sort tasks"
          >
            <option value="default">Sort: Default</option>
            <option value="priority">Sort: Priority</option>
            <option value="dueDate">Sort: Due Date</option>
          </select>
        </div>
      </div>
    </section>
  `;
}
