import React, { act } from 'react'
import { createRoot } from 'react-dom/client'
import App from './App'
import { MemoryRouter } from 'react-router-dom'
import { expect, it, vi } from 'vitest'

vi.mock('./BooksAPI', () => ({ getAll: async () => [] }))

it('renders the bookshelf', async () => {
  const div = document.createElement('div')
  const root = createRoot(div)
  globalThis.IS_REACT_ACT_ENVIRONMENT = true
  try {
    await act(async () => root.render(<MemoryRouter><App /></MemoryRouter>))
    expect(div.querySelector(".list-books")).not.toBeNull()
  } finally {
    await act(async () => root.unmount())
    delete globalThis.IS_REACT_ACT_ENVIRONMENT
  }
})
