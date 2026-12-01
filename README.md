# FlowPilot | Kanban Task Manager

A classy, minimalist, and responsive Kanban Task Manager built with **React 19** (native ES Modules + `htm`), **Lucide Icons**, and a zero-dependency **Node.js** local server.

## Features

- **5-Stage Workflow**: `Backlog`, `To Do`, `In Progress`, `Review`, and `Done` columns with live task counts and completion progress bar.
- **Classy Minimalist UI**: Refined light & dark themes, glassmorphic sticky header, subtle borders, and clean typography (`Inter` + `JetBrains Mono`).
- **Responsive Across All Screens**: 5-column grid on desktop, smooth horizontal scroll on tablet, and a dedicated column tab switcher + inline move selector on mobile.
- **Drag & Drop + Quick Move**: Drag cards across columns on desktop, or use the card's inline column selector on any device.
- **Smart Due Dates**: Automatic visual indicators for **Overdue**, **Today**, and **Upcoming** tasks.
- **Instant Search, Filter & Sort**: Real-time search, priority filter pills (`All`, `High`, `Medium`, `Low`), and sorting by Priority or Due Date.
- **Undo Delete**: Non-blocking toast notification with one-click Undo.
- **Keyboard Shortcuts**: `N` (new task), `⌘K` / `/` (search), `Esc` (close modal), `?` (shortcuts help).
- **Local Persistence**: Automatically saves tasks (`kanban-tasks`) and theme (`kanban-theme`) in `localStorage`.

## Tech Stack

- **React 19** (ESM via `esm.sh` + `htm`)
- **Lucide React** (crisp minimalist icons)
- **CSS3 Design System** (custom properties, CSS Grid/Flexbox, responsive media queries)
- **Node.js** (`server.mjs` zero-dependency static server)

## Quick Start

```bash
node server.mjs
```

Then open **http://localhost:5173** in your browser.

## Documentation

- [Architecture Guide](ARCHITECTURE.md) — Component structure, state flow, and responsive strategy.
- [User Guide](USER_GUIDE.md) — Walkthrough of features and keyboard shortcuts.
