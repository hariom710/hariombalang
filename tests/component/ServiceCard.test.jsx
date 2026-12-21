import { describe, it, expect, beforeEach, afterEach, vi } from 'vitest'
import { render, fireEvent, screen, act } from '@testing-library/react'
import ServiceCard from '../../src/components/cards/ServiceCard'

// Controllable matchMedia mock so reduced-motion preference can be toggled live.
let currentReduce
let listeners

function installMatchMedia(initial) {
  currentReduce = initial
  listeners = new Set()
  window.matchMedia = (query) => ({
    get matches() { return currentReduce },
    media: query,
    onchange: null,
    addListener: (fn) => listeners.add(fn),
    removeListener: (fn) => listeners.delete(fn),
    addEventListener: (_, fn) => listeners.add(fn),
    removeEventListener: (_, fn) => listeners.delete(fn),
    dispatchEvent: () => false,
  })
}

function setReducedMotion(value) {
  currentReduce = value
  for (const fn of listeners) fn({ matches: value })
}

const icon = 'data:image/gif;base64,R0lGODlhAQABAAAAACw='

describe('ServiceCard Tilt motion behavior (FE-I-43)', () => {
  let errorSpy
  let rectSpy
  beforeEach(() => {
    installMatchMedia(false)
    errorSpy = vi.spyOn(console, 'error').mockImplementation(() => {})
    // jsdom has zero-sized rects; give the Tilt wrapper a real size so its
    // pointer math produces a valid transform string.
    rectSpy = vi.spyOn(Element.prototype, 'getBoundingClientRect').mockReturnValue({
      left: 0, top: 0, right: 200, bottom: 200, width: 200, height: 200, x: 0, y: 0, toJSON: () => {},
    })
  })
  afterEach(() => {
    errorSpy.mockRestore()
    rectSpy.mockRestore()
    vi.restoreAllMocks()
  })

  it('renders the service card with title, icon and no uncaught errors', () => {
    render(<ServiceCard index={0} title="Python Developer" icon={icon} />)
    expect(screen.getByText('Python Developer')).toBeInTheDocument()
    expect(screen.getByAltText('Python Developer')).toBeInTheDocument()
    expect(errorSpy).not.toHaveBeenCalled()
  })

  it('does not contain malformed options text in the rendered className', () => {
    const { container } = render(<ServiceCard index={0} title="Python Developer" icon={icon} />)
    const tilt = container.firstChild
    expect(tilt.className).not.toContain('options=')
    expect(tilt.className).not.toContain('reduceMotion')
    expect(tilt.className).toBe('xs:w-[260px] w-full')
  })

  it('applies pointer tilt under normal motion preference', () => {
    const { container } = render(<ServiceCard index={0} title="Python Developer" icon={icon} />)
    const tilt = container.firstChild
    fireEvent.mouseMove(tilt, { clientX: 100, clientY: 100 })
    expect(tilt.style.transform).toContain('perspective')
    expect(tilt.style.transform).toContain('rotateX')
  })

  it('does not apply pointer tilt under explicit reduced-motion preference', () => {
    installMatchMedia(true)
    const { container } = render(<ServiceCard index={0} title="Python Developer" icon={icon} />)
    const tilt = container.firstChild
    fireEvent.mouseMove(tilt, { clientX: 100, clientY: 100 })
    expect(tilt.style.transform).toBe('')
  })

  it('respects live reduced-motion preference changes', () => {
    installMatchMedia(false)
    const { container } = render(<ServiceCard index={0} title="Python Developer" icon={icon} />)
    const tilt = container.firstChild

    fireEvent.mouseMove(tilt, { clientX: 100, clientY: 100 })
    expect(tilt.style.transform).toContain('rotateX')

    act(() => setReducedMotion(true))
    fireEvent.mouseLeave(tilt)
    fireEvent.mouseMove(tilt, { clientX: 100, clientY: 100 })
    // Reduced motion prevents any non-zero tilt; Tilt's mouseLeave sets an
    // identity transform, which is acceptable (no pointer-driven rotation).
    expect(tilt.style.transform).not.toMatch(/rotate[XY]\((?!0deg)/)

    act(() => setReducedMotion(false))
    fireEvent.mouseMove(tilt, { clientX: 100, clientY: 100 })
    expect(tilt.style.transform).toContain('rotateX')
  })
})
