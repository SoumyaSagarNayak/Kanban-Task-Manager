# FlowPilot — Architecture

FlowPilot is a minimalist, responsive Kanban Task Manager built on **React 19** using native browser ES Modules (`importmap`), **`htm`** for JSX-like templating without a bundler step, **Lucide** icons, and a zero-dependency **Node.js** static server.

## Design Goals

- **Zero-install local execution**: Runs directly via `node server.mjs` with no `node_modules` or build pipeline required.
- **Backward-compatible persistence**: Preserves the original `localStorage` keys (`kanban-tasks` and `kanban-theme`) so existing task boards migrate seamlessly.
- **Modular React architecture**: Clean separation of state hooks, utility functions, design tokens, and presentational components.
- **Responsive by default**: Desktop 5-column grid, tablet horizontal scroll, and mobile single-column tab switcher with inline status selectors.

## Directory Structure

```text
task manager/
├── index.html                   # HTML5 shell, Google Fonts, and ESM importmap
├── server.mjs                   # Zero-dependency Node.js HTTP static server
├── package.json                 # Project metadata and npm start/dev scripts
├── ARCHITECTURE.md              # System architecture and data flow
├── USER_GUIDE.md                # End-user guide and keyboard shortcuts
├── README.md                    # Project overview and quick start
└── src/
    ├── main.js                  # React 19 createRoot entry point
    ├── App.js                   # Root state, filtering, sorting, shortcuts, and layout
    ├── html.js                  # Bound htm helper (htm.bind(React.createElement))
    ├── constants/
    │   └── board.js             # Columns, priority weights, storage keys, sample tasks
    ├── hooks/
    │   ├── useLocalStorage.js   # Generic JSON-serialized localStorage state hook
    │   └── useTheme.js          # Light/dark theme state and data-theme attribute sync
    ├── utils/
    │   └── date.js              # Due-date formatting and overdue/today/soon status
    ├── styles/
    │   ├── tokens.css           # CSS custom properties for light & dark themes
    │   └── app.css              # Layout, components, animations, and media queries
    └── components/
        ├── Navbar.js            # Sticky glassmorphic header with search and actions
        ├── Toolbar.js           # Completion progress strip, priority pills, and sort
        ├── Column.js            # Kanban column with drag-and-drop dropzone
        ├── TaskCard.js          # Draggable task card with quick move and actions
        ├── TaskModal.js         # Create/edit modal with priority pill selector
        ├── ShortcutsModal.js    # Keyboard shortcuts reference dialog
        └── Toast.js             # Non-blocking notification bar with Undo support
```

## State & Data Flow

1. **Source of Truth (`App.js`)**:
   - `tasks` is managed by `useLocalStorage('kanban-tasks', SAMPLE_TASKS)`.
   - `theme` is managed by `useTheme()`, syncing `data-theme="light|dark"` on `<html>`.
   - Ephemeral UI state (`searchQuery`, `priorityFilter`, `sortBy`, `mobileColumn`, modals, and `toast`) lives in `App.js`.
2. **Derived Views (`useMemo`)**:
   - `filteredAndSortedTasks` applies text search (title + description), priority filtering, and sorting (`default`, `priority`, or `dueDate`).
   - `tasksByColumn` groups filtered tasks into the 5 workflow columns (`backlog`, `todo`, `in-progress`, `review`, `done`).
   - `stats` computes total tasks, completed count, and active overdue count.
3. **Mutations**:
   - **Create / Edit**: Handled via `TaskModal` -> `handleSaveTask`.
   - **Move**: Triggered either by HTML5 Drag & Drop on `Column` or the inline `<select>` on `TaskCard` -> `handleMoveTask`.
   - **Delete + Undo**: `handleDeleteTask` stores the removed task in `lastDeletedRef` and opens a `Toast` with an **Undo** action (`handleUndoDelete`).

## Responsive Strategy

- **Desktop (`>= 1181px`)**: 5-column CSS Grid (`repeat(5, minmax(265px, 1fr))`).
- **Tablet (`768px – 1180px`)**: Horizontal scrollable 5-column grid (`285px` per column).
- **Mobile (`< 768px`)**: Displays a horizontal `.mobile-tabs` pill bar to focus on one column at a time while hiding inactive columns (`.column.mobile-hidden`), plus always-visible card actions and inline column move selectors.
