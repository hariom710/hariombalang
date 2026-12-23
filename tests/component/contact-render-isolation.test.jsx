import { describe, it, expect, vi, beforeEach } from 'vitest'
import { render, screen, fireEvent } from '@testing-library/react'

const counts = vi.hoisted(() => ({ earth: 0, comet: 0 }))

vi.mock('../../src/components/canvas', () => ({
  EarthCanvas: () => {
    counts.earth += 1
    return <div data-testid="earth-canvas" />
  },
}))

vi.mock('../../src/components/canvas/Comet', () => ({
  default: () => {
    counts.comet += 1
    return <div data-testid="comet" />
  },
}))

vi.mock('../../src/hoc', () => ({
  SectionWrapper: (Component) => Component,
}))

import Contact from '../../src/components/sections/Contact'

describe('Contact render isolation (Phase 13B)', () => {
  beforeEach(() => {
    counts.earth = 0
    counts.comet = 0
  })

  it('typing in the form does not re-render the Earth or Comet subtree', () => {
    render(<Contact />)
    expect(screen.getByTestId('earth-canvas')).toBeTruthy()
    expect(screen.getByTestId('comet')).toBeTruthy()
    const afterMountEarth = counts.earth
    const afterMountComet = counts.comet

    const name = screen.getByPlaceholderText('What is your name?')
    fireEvent.change(name, { target: { value: 'Ada' } })
    expect(name.value).toBe('Ada')

    expect(counts.earth).toBe(afterMountEarth)
    expect(counts.comet).toBe(afterMountComet)
  })

  it('preserves the form fields and Send button', () => {
    render(<Contact />)
    expect(screen.getByPlaceholderText('What is your name?')).toBeTruthy()
    expect(screen.getByPlaceholderText('What is your email')).toBeTruthy()
    expect(screen.getByPlaceholderText('write a message')).toBeTruthy()
    expect(screen.getByRole('button', { name: 'Send' })).toBeTruthy()
  })
})
