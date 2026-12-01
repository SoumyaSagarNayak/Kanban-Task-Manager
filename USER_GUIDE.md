# FlowPilot — User Guide

Welcome to **FlowPilot**, a minimalist Kanban board designed to keep your workflow calm, fast, and organized across desktop, tablet, and mobile screens.

## Getting Started

1. Start the local server:
   ```bash
   node server.mjs
   ```
   *(Or `npm start`)*
2. Open your browser to **http://localhost:5173**.
3. On your first visit, FlowPilot loads a few sample tasks so you can explore the board immediately. All changes are saved automatically in your browser's `localStorage`.

---

## Core Workflows

### 1. Creating a Task
- Click **New Task** in the top-right corner, press **`N`** on your keyboard, or click **+ Add task** at the bottom (or `+` in the header) of any column.
- Enter a **Title**, optional **Description**, choose a **Priority** (`Low`, `Medium`, `High`), select a **Column**, and optionally set a **Due Date**.
- Click **Create Task** (or press `Enter`).

### 2. Editing a Task
- Click anywhere on a task card (or click the **pencil icon**) to open the edit modal.
- Update any field and click **Save Changes**.

### 3. Moving Tasks Across Columns
- **Desktop**: Drag and drop any card into another column.
- **Mobile / Keyboard / Quick Move**: Use the column dropdown in the bottom-right corner of any card to move it directly to `Backlog`, `To Do`, `In Progress`, `Review`, or `Done`.

### 4. Deleting & Undoing
- Hover over a card (always visible on mobile) and click the **trash icon** to delete it.
- A notification bar appears at the bottom with an **Undo** button if you deleted a task by mistake.

### 5. Searching, Filtering & Sorting
- **Search**: Type in the top search bar (or press **`⌘K`** / **`/`**) to filter tasks by title or description in real time.
- **Priority Filter**: Use the **All / High / Medium / Low** pills in the sub-header to focus on what matters most.
- **Sort**: Switch between **Default**, **Priority** (High → Low), and **Due Date** (earliest first).

### 6. Due Date Indicators
- **Overdue** tasks (past due date and not in `Done`) are highlighted in red and counted in the summary bar.
- Tasks due **Today** or within **2 days** are highlighted in amber.

### 7. Light & Dark Mode
- Click the **Moon / Sun** icon in the top navigation bar to switch between Light and Dark themes. Your preference is saved automatically.

---

## Keyboard Shortcuts

| Shortcut | Action |
| :--- | :--- |
| `N` | Open New Task modal |
| `⌘K` / `Ctrl+K` or `/` | Focus search bar |
| `Esc` | Close active modal |
| `?` | Open Keyboard Shortcuts help |
