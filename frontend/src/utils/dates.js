// Today as YYYY-MM-DD in UTC, the same calendar the API uses for overdue counts and due-date checks
export function todayValue() {
  return new Date().toISOString().slice(0, 10)
}

// "2026-12-20T00:00:00" -> "2026-12-20" (the format <input type="date"> uses)
export function toDateValue(isoDate) {
  return isoDate ? isoDate.slice(0, 10) : ''
}

// "2026-12-20T00:00:00" -> "20 Dec 2026"
export function formatDate(isoDate) {
  if (!isoDate) {
    return '—'
  }

  const [year, month, day] = toDateValue(isoDate).split('-').map(Number)
  return new Date(year, month - 1, day).toLocaleDateString(undefined, {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  })
}

export function isOverdue(task) {
  return Boolean(task.dueDate) && task.status !== 'Completed' && toDateValue(task.dueDate) < todayValue()
}