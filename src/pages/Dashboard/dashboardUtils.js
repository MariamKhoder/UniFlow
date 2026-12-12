// Pure helper functions: no React here, so they are easy to test and explain.

// "2026-12-11" -> local Date (avoids the timezone shift of new Date("2026-12-11"))
export function parseDate(str) {
  const [y, m, d] = str.split('-').map(Number)
  return new Date(y, m - 1, d)
}

export function isSameDay(a, b) {
  return (
    a.getFullYear() === b.getFullYear() &&
    a.getMonth() === b.getMonth() &&
    a.getDate() === b.getDate()
  )
}

export function startOfToday() {
  const now = new Date()
  return new Date(now.getFullYear(), now.getMonth(), now.getDate())
}

// The 7 days of the current week, Monday first
export function getWeekDays(today) {
  const mondayOffset = (today.getDay() + 6) % 7
  const monday = new Date(today)
  monday.setDate(today.getDate() - mondayOffset)
  return Array.from({ length: 7 }, (_, i) => {
    const day = new Date(monday)
    day.setDate(monday.getDate() + i)
    return day
  })
}

export function normalizeStatus(status) {
  const value = String(status || '').trim().toLowerCase().replaceAll('_', '-').replaceAll(' ', '-')
  if (value === 'to-do') return 'todo'
  return value
}

export function countByStatus(tasks) {
  return {
    todo: tasks.filter((t) => normalizeStatus(t.status) === 'todo').length,
    inProgress: tasks.filter((t) => normalizeStatus(t.status) === 'in-progress').length,
    completed: tasks.filter((t) => normalizeStatus(t.status) === 'completed').length,
  }
}

// Not completed + due from today until 7 days from now
export function getDueThisWeek(tasks, today) {
  const end = new Date(today)
  end.setDate(today.getDate() + 7)
  return tasks.filter((t) => {
    const due = parseDate(t.dueDate)
    return normalizeStatus(t.status) !== 'completed' && due >= today && due <= end
  })
}

export function getUpcoming(tasks, today, limit = 3) {
  return tasks
    .filter((t) => normalizeStatus(t.status) !== 'completed' && parseDate(t.dueDate) >= today)
    .sort((a, b) => parseDate(a.dueDate) - parseDate(b.dueDate))
    .slice(0, limit)
}

export function getRecent(tasks, limit = 3) {
  return [...tasks]
    .sort((a, b) => new Date(b.updatedAt) - new Date(a.updatedAt))
    .slice(0, limit)
}

export function formatDueDate(str) {
  return parseDate(str).toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  })
}

export function timeAgo(iso) {
  const minutes = Math.floor((Date.now() - new Date(iso)) / 60000)
  if (minutes < 1) return 'just now'
  if (minutes < 60) return `${minutes}m ago`
  const hours = Math.floor(minutes / 60)
  if (hours < 24) return `${hours}h ago`
  return `${Math.floor(hours / 24)}d ago`
}

export const statusMessage = {
  completed: 'Marked as completed',
  'in-progress': 'Moved to in progress',
  todo: 'Added to to do',
}
