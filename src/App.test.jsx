import { render, screen, fireEvent } from '@testing-library/react'
import App from './App'

test('shows student name and roll number', () => {
  render(<App />)
  expect(screen.getByText('Rehmat Ali - 24sp-044-cs')).toBeInTheDocument()
})

test('button increases the counter', () => {
  render(<App />)
  fireEvent.click(screen.getByRole('button'))
  expect(screen.getByRole('button')).toHaveTextContent('Clicks: 99')
})