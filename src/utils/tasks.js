// Pure helper functions for the task list. Kept separate from the UI so they
// can be unit tested on their own.

export function addTask(tasks, title) {
  const clean = title.trim()
  if (clean === '') return tasks
  const nextId = tasks.length === 0 ? 1 : Math.max(...tasks.map((t) => t.id)) + 1
  return [...tasks, { id: nextId, title: clean, done: false }]
}

export function toggleTask(tasks, id) {
  return tasks.map((t) => (t.id === id ? { ...t, done: !t.done } : t))
}

export function removeTask(tasks, id) {
  return tasks.filter((t) => t.id !== id)
}

export function countRemaining(tasks) {
  return tasks.filter((t) => !t.done).length
}
