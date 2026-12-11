import { useState } from 'react'
import './App.css'
import { APP_VERSION } from './version.js'
import { addTask, toggleTask, removeTask, countRemaining } from './utils/tasks.js'

const STARTER_TASKS = [
  { id: 1, title: 'Write the Dockerfile', done: true },
  { id: 2, title: 'Push the image to Docker Hub', done: false },
  { id: 3, title: 'Automate with Jenkins', done: false },
]

function App() {
  const [tasks, setTasks] = useState(STARTER_TASKS)
  const [title, setTitle] = useState('')

  function handleSubmit(e) {
    e.preventDefault()
    setTasks(addTask(tasks, title))
    setTitle('')
  }

  const remaining = countRemaining(tasks)

  return (
    <main className="app">
      <header>
        <h1>CI/CD Task Tracker</h1>
        <p className="subtitle">Cloud Computing Course Project – Eman (24sp-033-cs)</p>
      </header>

      <form onSubmit={handleSubmit} className="add-form">
        <label htmlFor="new-task" className="sr-only">New task</label>
        <input
          id="new-task"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="Add a task…"
        />
        <button type="submit">Add</button>
      </form>

      <p className="counter" data-testid="remaining">
        {remaining} {remaining === 1 ? 'task' : 'tasks'} remaining
      </p>

      <ul className="task-list">
        {tasks.map((task) => (
          <li key={task.id} className={task.done ? 'done' : ''}>
            <label>
              <input
                type="checkbox"
                checked={task.done}
                onChange={() => setTasks(toggleTask(tasks, task.id))}
              />
              <span>{task.title}</span>
            </label>
            <button
              className="delete"
              aria-label={`Delete ${task.title}`}
              onClick={() => setTasks(removeTask(tasks, task.id))}
            >
              ✕
            </button>
          </li>
        ))}
      </ul>

      <footer>Version {APP_VERSION} · served by Nginx in Docker</footer>
    </main>
  )
}

export default App
