export const STORAGE_KEYS = {
  TASKS: 'kanban-tasks',
  THEME: 'kanban-theme',
};

export const COLUMNS = [
  { id: 'backlog', title: 'Backlog', dotColor: '#94a3b8' },
  { id: 'todo', title: 'To Do', dotColor: '#3b82f6' },
  { id: 'in-progress', title: 'In Progress', dotColor: '#f59e0b' },
  { id: 'review', title: 'Review', dotColor: '#8b5cf6' },
  { id: 'done', title: 'Done', dotColor: '#10b981' },
];

export const PRIORITIES = {
  high: { label: 'High', weight: 3 },
  medium: { label: 'Medium', weight: 2 },
  low: { label: 'Low', weight: 1 },
};

export const SAMPLE_TASKS = [
  {
    id: 'sample-1',
    title: 'Design minimalist card hierarchy',
    desc: 'Refine typography, spacing, and subtle border contrast for better scannability.',
    priority: 'high',
    status: 'in-progress',
    dueDate: new Date(Date.now() + 86400000).toISOString().split('T')[0],
    createdAt: new Date().toLocaleDateString(),
  },
  {
    id: 'sample-2',
    title: 'Set up keyboard shortcuts',
    desc: 'Support N for new task, / or Cmd+K for quick search, and Esc to dismiss modals.',
    priority: 'medium',
    status: 'todo',
    dueDate: new Date(Date.now() + 3 * 86400000).toISOString().split('T')[0],
    createdAt: new Date().toLocaleDateString(),
  },
  {
    id: 'sample-3',
    title: 'Audit mobile column switching',
    desc: 'Ensure touch devices can switch columns via tabs and move tasks without drag-and-drop.',
    priority: 'medium',
    status: 'review',
    dueDate: '',
    createdAt: new Date().toLocaleDateString(),
  },
  {
    id: 'sample-4',
    title: 'Write architecture & user guide',
    desc: 'Document component hierarchy, state persistence, and everyday keyboard workflows.',
    priority: 'low',
    status: 'backlog',
    dueDate: '',
    createdAt: new Date().toLocaleDateString(),
  },
  {
    id: 'sample-5',
    title: 'Migrate core state to React hooks',
    desc: 'Keep localStorage keys compatible while upgrading to modular React components.',
    priority: 'high',
    status: 'done',
    dueDate: '',
    createdAt: new Date().toLocaleDateString(),
  },
];
