import { useState, useMemo, useRef, useEffect, useCallback } from 'react';
import { html } from './html.js';
import { COLUMNS, PRIORITIES, SAMPLE_TASKS, STORAGE_KEYS } from './constants/board.js';
import { useLocalStorage } from './hooks/useLocalStorage.js';
import { useTheme } from './hooks/useTheme.js';
import { getDueStatus } from './utils/date.js';
import { Navbar } from './components/Navbar.js';
import { Toolbar } from './components/Toolbar.js';
import { Column } from './components/Column.js';
import { TaskModal } from './components/TaskModal.js';
import { ShortcutsModal } from './components/ShortcutsModal.js';
import { Toast } from './components/Toast.js';

export function App() {
  const [tasks, setTasks] = useLocalStorage(STORAGE_KEYS.TASKS, SAMPLE_TASKS);
  const { theme, toggleTheme } = useTheme();

  const [searchQuery, setSearchQuery] = useState('');
  const [priorityFilter, setPriorityFilter] = useState('all');
  const [sortBy, setSortBy] = useState('default');
  const [mobileColumn, setMobileColumn] = useState('todo');

  const [modalOpen, setModalOpen] = useState(false);
  const [modalStatus, setModalStatus] = useState('todo');
  const [editingTask, setEditingTask] = useState(null);
  const [shortcutsOpen, setShortcutsOpen] = useState(false);

  const [toast, setToast] = useState(null);
  const lastDeletedRef = useRef(null);
  const toastTimerRef = useRef(null);
  const searchInputRef = useRef(null);

  const showToast = useCallback((message, canUndo = false) => {
    if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
    setToast({ message, canUndo });
    toastTimerRef.current = setTimeout(() => {
      setToast(null);
    }, 4500);
  }, []);

  const openNewTaskModal = useCallback((status = 'todo') => {
    setEditingTask(null);
    setModalStatus(status);
    setModalOpen(true);
  }, []);

  const openEditTaskModal = useCallback((task) => {
    setEditingTask(task);
    setModalStatus(task.status);
    setModalOpen(true);
  }, []);

  const handleSaveTask = useCallback(
    (data) => {
      if (data.id) {
        setTasks((prev) =>
          prev.map((t) =>
            t.id === data.id
              ? {
                  ...t,
                  title: data.title,
                  desc: data.desc,
                  priority: data.priority,
                  status: data.status,
                  dueDate: data.dueDate,
                }
              : t
          )
        );
        showToast('Task updated');
      } else {
        const newTask = {
          id: Date.now().toString(),
          title: data.title,
          desc: data.desc,
          priority: data.priority,
          status: data.status || 'todo',
          dueDate: data.dueDate,
          createdAt: new Date().toLocaleDateString(),
        };
        setTasks((prev) => [newTask, ...prev]);
        setMobileColumn(newTask.status);
        showToast('Task created');
      }
    },
    [setTasks, showToast]
  );

  const handleDeleteTask = useCallback(
    (taskId) => {
      setTasks((prev) => {
        const target = prev.find((t) => t.id === taskId);
        if (!target) return prev;
        lastDeletedRef.current = target;
        return prev.filter((t) => t.id !== taskId);
      });
      showToast('Task deleted', true);
    },
    [setTasks, showToast]
  );

  const handleUndoDelete = useCallback(() => {
    const restored = lastDeletedRef.current;
    if (!restored) return;
    setTasks((prev) => [restored, ...prev]);
    lastDeletedRef.current = null;
    setToast(null);
  }, [setTasks]);

  const handleMoveTask = useCallback(
    (taskId, targetStatus) => {
      setTasks((prev) => {
        const target = prev.find((t) => t.id === taskId);
        if (!target || target.status === targetStatus) return prev;
        return prev.map((t) => (t.id === taskId ? { ...t, status: targetStatus } : t));
      });
      if (targetStatus === 'done') {
        showToast('Moved to Done');
      }
    },
    [setTasks, showToast]
  );

  // Global keyboard shortcuts
  useEffect(() => {
    const handleKeyDown = (e) => {
      const tag = document.activeElement?.tagName;
      const isTyping = tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT';

      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        searchInputRef.current?.focus();
        return;
      }

      if (isTyping || modalOpen || shortcutsOpen) return;

      if (e.key === '/') {
        e.preventDefault();
        searchInputRef.current?.focus();
      } else if (e.key.toLowerCase() === 'n') {
        e.preventDefault();
        openNewTaskModal(mobileColumn);
      } else if (e.key === '?') {
        e.preventDefault();
        setShortcutsOpen(true);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [modalOpen, shortcutsOpen, mobileColumn, openNewTaskModal]);

  const filteredAndSortedTasks = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const filtered = tasks.filter((task) => {
      const matchesSearch =
        !q ||
        task.title.toLowerCase().includes(q) ||
        (task.desc && task.desc.toLowerCase().includes(q));
      const matchesPriority = priorityFilter === 'all' || task.priority === priorityFilter;
      return matchesSearch && matchesPriority;
    });

    if (sortBy === 'priority') {
      return [...filtered].sort(
        (a, b) => (PRIORITIES[b.priority]?.weight || 0) - (PRIORITIES[a.priority]?.weight || 0)
      );
    }

    if (sortBy === 'dueDate') {
      return [...filtered].sort((a, b) => {
        if (!a.dueDate && !b.dueDate) return 0;
        if (!a.dueDate) return 1;
        if (!b.dueDate) return -1;
        return a.dueDate.localeCompare(b.dueDate);
      });
    }

    return filtered;
  }, [tasks, searchQuery, priorityFilter, sortBy]);

  const tasksByColumn = useMemo(() => {
    const grouped = Object.fromEntries(COLUMNS.map((col) => [col.id, []]));
    filteredAndSortedTasks.forEach((task) => {
      if (grouped[task.status]) {
        grouped[task.status].push(task);
      } else {
        grouped.todo.push(task);
      }
    });
    return grouped;
  }, [filteredAndSortedTasks]);

  const stats = useMemo(() => {
    const total = tasks.length;
    const done = tasks.filter((t) => t.status === 'done').length;
    const overdue = tasks.filter(
      (t) => t.status !== 'done' && getDueStatus(t.dueDate) === 'overdue'
    ).length;
    return { total, done, overdue };
  }, [tasks]);

  return html`
    <div className="app-shell">
      <${Navbar}
        searchQuery=${searchQuery}
        onSearchChange=${setSearchQuery}
        searchInputRef=${searchInputRef}
        theme=${theme}
        onToggleTheme=${toggleTheme}
        onOpenNewTask=${openNewTaskModal}
        onOpenShortcuts=${() => setShortcutsOpen(true)}
      />

      <${Toolbar}
        totalCount=${stats.total}
        doneCount=${stats.done}
        overdueCount=${stats.overdue}
        priorityFilter=${priorityFilter}
        onPriorityFilterChange=${setPriorityFilter}
        sortBy=${sortBy}
        onSortChange=${setSortBy}
      />

      <nav className="mobile-tabs" aria-label="Board columns">
        ${COLUMNS.map((col) => {
          const count = tasksByColumn[col.id]?.length || 0;
          return html`
            <button
              key=${col.id}
              type="button"
              className=${`mobile-tab ${mobileColumn === col.id ? 'active' : ''}`}
              onClick=${() => setMobileColumn(col.id)}
            >
              <span className="status-dot" style=${{ backgroundColor: col.dotColor }} />
              <span>${col.title}</span>
              <span className="mobile-tab-count">${count}</span>
            </button>
          `;
        })}
      </nav>

      <main className="board-viewport">
        <div className="board-grid">
          ${COLUMNS.map(
            (col) => html`
              <${Column}
                key=${col.id}
                column=${col}
                tasks=${tasksByColumn[col.id] || []}
                isMobileHidden=${mobileColumn !== col.id}
                onAddTask=${openNewTaskModal}
                onEditTask=${openEditTaskModal}
                onDeleteTask=${handleDeleteTask}
                onMoveTask=${handleMoveTask}
              />
            `
          )}
        </div>
      </main>

      <${TaskModal}
        isOpen=${modalOpen}
        initialStatus=${modalStatus}
        editingTask=${editingTask}
        onClose=${() => setModalOpen(false)}
        onSave=${handleSaveTask}
      />

      <${ShortcutsModal}
        isOpen=${shortcutsOpen}
        onClose=${() => setShortcutsOpen(false)}
      />

      <${Toast}
        toast=${toast}
        onUndo=${handleUndoDelete}
        onDismiss=${() => setToast(null)}
      />
    </div>
  `;
}
