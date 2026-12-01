import { Layers, Search, X, Sun, Moon, Plus, HelpCircle } from 'lucide-react';
import { html } from '../html.js';

export function Navbar({
  searchQuery,
  onSearchChange,
  searchInputRef,
  theme,
  onToggleTheme,
  onOpenNewTask,
  onOpenShortcuts,
}) {
  return html`
    <header className="navbar">
      <div className="navbar-inner">
        <div className="brand">
          <div className="brand-mark" aria-hidden="true">
            <${Layers} size=${17} strokeWidth=${2.2} />
          </div>
          <div className="brand-text">
            <span className="brand-name">FlowPilot</span>
            <span className="brand-tag">Kanban</span>
          </div>
        </div>

        <div className="search-wrap">
          <${Search} size=${15} className="search-icon" aria-hidden="true" />
          <input
            ref=${searchInputRef}
            type="text"
            className="search-input"
            value=${searchQuery}
            onChange=${(e) => onSearchChange(e.target.value)}
            placeholder="Search tasks..."
            aria-label="Search tasks"
          />
          ${searchQuery
            ? html`
                <button
                  type="button"
                  className="search-clear"
                  onClick=${() => onSearchChange('')}
                  aria-label="Clear search"
                >
                  <${X} size=${14} />
                </button>
              `
            : html`<kbd className="search-kbd">⌘K</kbd>`}
        </div>

        <div className="nav-actions">
          <button
            type="button"
            className="btn-icon"
            onClick=${onOpenShortcuts}
            title="Keyboard shortcuts (?)"
            aria-label="Keyboard shortcuts"
          >
            <${HelpCircle} size=${17} />
          </button>

          <button
            type="button"
            className="btn-icon"
            onClick=${onToggleTheme}
            title=${theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
            aria-label="Toggle theme"
          >
            ${theme === 'dark' ? html`<${Sun} size=${17} />` : html`<${Moon} size=${17} />`}
          </button>

          <button type="button" className="btn-primary" onClick=${() => onOpenNewTask('todo')}>
            <${Plus} size=${16} strokeWidth=${2.2} />
            <span>New Task</span>
          </button>
        </div>
      </div>
    </header>
  `;
}
