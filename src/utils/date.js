export function getDueStatus(dueDate) {
  if (!dueDate) return 'none';

  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const [year, month, day] = dueDate.split('-').map(Number);
  if (!year || !month || !day) return 'none';

  const target = new Date(year, month - 1, day);
  const diffDays = Math.round((target - today) / 86400000);

  if (diffDays < 0) return 'overdue';
  if (diffDays === 0) return 'today';
  if (diffDays <= 2) return 'soon';
  return 'normal';
}

export function formatDueDate(dueDate, fallbackCreated) {
  if (!dueDate) return fallbackCreated || '';

  const [year, month, day] = dueDate.split('-').map(Number);
  if (!year || !month || !day) return dueDate;

  const date = new Date(year, month - 1, day);
  return date.toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
  });
}
