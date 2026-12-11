import { describe, it, expect } from 'vitest'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import App from './App.jsx'

describe('App component', () => {
  it('renders the title and starter tasks', () => {
    render(<App />)
    expect(screen.getByRole('heading', { name: /ci\/cd task tracker/i })).toBeInTheDocument()
    expect(screen.getAllByRole('listitem')).toHaveLength(3)
    expect(screen.getByTestId('remaining')).toHaveTextContent('2 tasks remaining')
  })

  it('adds a new task from the form', async () => {
    const user = userEvent.setup()
    render(<App />)
    await user.type(screen.getByLabelText(/new task/i), 'Write unit tests')
    await user.click(screen.getByRole('button', { name: /add/i }))
    expect(screen.getByText('Write unit tests')).toBeInTheDocument()
    expect(screen.getByTestId('remaining')).toHaveTextContent('3 tasks remaining')
  })

  it('marks a task as done when its checkbox is clicked', async () => {
    const user = userEvent.setup()
    render(<App />)
    await user.click(screen.getAllByRole('checkbox')[1])
    expect(screen.getByTestId('remaining')).toHaveTextContent('1 task remaining')
  })

  it('deletes a task', async () => {
    const user = userEvent.setup()
    render(<App />)
    await user.click(screen.getByRole('button', { name: /delete automate with jenkins/i }))
    expect(screen.queryByText('Automate with Jenkins')).not.toBeInTheDocument()
  })
})
