import { describe, it, expect } from 'vitest'
import { addTask, toggleTask, removeTask, countRemaining } from './tasks.js'

const sample = [
  { id: 1, title: 'A', done: false },
  { id: 2, title: 'B', done: true },
]

describe('task helpers', () => {
  it('adds a trimmed task with the next id', () => {
    const result = addTask(sample, '  New task  ')
    expect(result).toHaveLength(3)
    expect(result[2]).toEqual({ id: 3, title: 'New task', done: false })
  })

  it('ignores empty or blank titles', () => {
    expect(addTask(sample, '   ')).toBe(sample)
  })

  it('starts ids at 1 for an empty list', () => {
    expect(addTask([], 'First')[0].id).toBe(1)
  })

  it('toggles only the matching task', () => {
    const result = toggleTask(sample, 1)
    expect(result[0].done).toBe(true)
    expect(result[1].done).toBe(true)
  })

  it('removes a task by id', () => {
    expect(removeTask(sample, 2)).toEqual([sample[0]])
  })

  it('counts tasks that are not done', () => {
    expect(countRemaining(sample)).toBe(1)
  })
})
