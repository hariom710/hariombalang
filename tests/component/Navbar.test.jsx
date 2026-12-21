import { describe, expect, it, vi } from 'vitest'
import { render, screen } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import Navbar from '../../src/components/layout/Navbar'

describe('Navbar smoke', () => {
  it('renders branding, navigation links and resume access', () => {
    vi.stubGlobal('scrollTo', vi.fn())
    render(
      <MemoryRouter>
        <Navbar />
      </MemoryRouter>,
    )

    expect(screen.getAllByText(/Hariom/).length).toBeGreaterThan(0)
    expect(screen.getAllByRole('link', { name: 'About' }).length).toBeGreaterThan(0)
    expect(screen.getAllByRole('link', { name: 'Work' }).length).toBeGreaterThan(0)
    expect(screen.getAllByRole('link', { name: 'Contact' }).length).toBeGreaterThan(0)

    const resume = screen.getAllByRole('link', { name: 'Resume' })[0]
    expect(resume).toHaveAttribute('href', expect.stringContaining('drive.google.com'))
    expect(resume).toHaveAttribute('target', '_blank')
    expect(resume).toHaveAttribute('rel', expect.stringContaining('noopener'))
  })
})
