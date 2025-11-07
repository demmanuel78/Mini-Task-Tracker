import { render, screen, fireEvent } from '@testing-library/react'
import App from '../App'
import { beforeEach, afterEach, describe, it, expect } from 'vitest'

describe('Mini Task Tracker', () => {
  beforeEach(() => {
    localStorage.clear()
  })

  it('adds a task and updates list', () => {
    render(<App />)
    const input = screen.getByLabelText('task-input')
    const addButton = screen.getByLabelText('add-button')

    fireEvent.change(input, { target: { value: 'Test Task' } })
    fireEvent.click(addButton)

    expect(screen.getByText('Test Task')).toBeTruthy()
  })
})
