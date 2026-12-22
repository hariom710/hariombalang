import React from 'react'
import { describe, it, expect, vi, afterEach } from 'vitest'
import { render, screen, cleanup, fireEvent } from '@testing-library/react'
import GraphicsErrorBoundary from '../../src/components/errors/GraphicsErrorBoundary.jsx'
import CanvasErrorBridge from '../../src/components/errors/CanvasErrorBridge.jsx'

afterEach(() => {
  cleanup()
  vi.restoreAllMocks()
})

function HealthyGraphic() {
  return React.createElement('div', { 'data-testid': 'healthy-graphic' }, '3D Scene Active')
}

function CrashingGraphic({ shouldThrow = true }: { shouldThrow?: boolean }) {
  if (shouldThrow) {
    throw new Error('Simulated WebGL / GLTF failure')
  }
  return React.createElement('div', { 'data-testid': 'recovered-graphic' }, 'Recovered Scene')
}

function GraphicFallback({
  label,
  resetErrorBoundary,
}: {
  label?: string
  resetErrorBoundary?: () => void
}) {
  return React.createElement(
    'div',
    { 'data-testid': 'graphics-fallback' },
    React.createElement('span', null, label || 'Static fallback active'),
    resetErrorBoundary
      ? React.createElement(
          'button',
          { type: 'button', onClick: resetErrorBoundary },
          'Retry',
        )
      : null,
  )
}

describe('REL-01: GraphicsErrorBoundary & CanvasErrorBridge behavioral tests', () => {
  it('renders healthy children normally via this.props.children', () => {
    render(
      React.createElement(
        GraphicsErrorBoundary,
        { fallbackId: 'hero-3d', FallbackComponent: GraphicFallback },
        React.createElement(HealthyGraphic),
      ),
    )

    expect(screen.getByTestId('healthy-graphic').textContent).toBe('3D Scene Active')
    expect(screen.queryByTestId('graphics-fallback')).toBeNull()
  })

  it('catches child rendering exceptions, reports component fallbackId, and preserves sibling content', () => {
    const consoleErrorSpy = vi.spyOn(console, 'error').mockImplementation(() => {})
    const onErrorSpy = vi.fn()

    render(
      React.createElement(
        'main',
        null,
        React.createElement('h1', null, 'Hariom Balang'),
        React.createElement(
          GraphicsErrorBoundary,
          {
            fallbackId: 'hero-computer',
            FallbackComponent: GraphicFallback,
            fallbackProps: { label: 'Computer fallback' },
            onError: onErrorSpy,
          },
          React.createElement(CrashingGraphic, { shouldThrow: true }),
        ),
        React.createElement('section', { 'data-testid': 'contact-sibling' }, 'Contact Form'),
      ),
    )

    expect(screen.getByRole('heading', { level: 1 }).textContent).toBe('Hariom Balang')
    expect(screen.getByTestId('contact-sibling').textContent).toBe('Contact Form')
    expect(screen.getByTestId('graphics-fallback').textContent).toContain('Computer fallback')
    expect(onErrorSpy).toHaveBeenCalledTimes(1)
    expect(consoleErrorSpy).toHaveBeenCalledWith(
      'GraphicsErrorBoundary [hero-computer]:',
      'Simulated WebGL / GLTF failure',
    )
  })

  it('supports recovery when resetErrorBoundary or resetKey triggers a re-render', () => {
    vi.spyOn(console, 'error').mockImplementation(() => {})
    let shouldThrow = true

    function DynamicChild() {
      return React.createElement(CrashingGraphic, { shouldThrow })
    }

    render(
      React.createElement(
        GraphicsErrorBoundary,
        { fallbackId: 'recoverable', FallbackComponent: GraphicFallback },
        React.createElement(DynamicChild),
      ),
    )

    expect(screen.getByTestId('graphics-fallback')).toBeTruthy()

    shouldThrow = false
    fireEvent.click(screen.getByRole('button', { name: 'Retry' }))

    expect(screen.queryByTestId('graphics-fallback')).toBeNull()
    expect(screen.getByTestId('recovered-graphic').textContent).toBe('Recovered Scene')
  })

  it('CanvasErrorBridge renders null inside R3F and notifies outer DOM wrapper on error', () => {
    const consoleErrorSpy = vi.spyOn(console, 'error').mockImplementation(() => {})
    const onErrorSpy = vi.fn()

    const { container } = render(
      React.createElement(
        CanvasErrorBridge,
        { fallbackId: 'earth-scene', onError: onErrorSpy },
        React.createElement(CrashingGraphic, { shouldThrow: true }),
      ),
    )

    expect(container.innerHTML).toBe('')
    expect(onErrorSpy).toHaveBeenCalledTimes(1)
    expect(consoleErrorSpy).toHaveBeenCalledWith(
      'CanvasErrorBridge [earth-scene]:',
      'Simulated WebGL / GLTF failure',
    )
  })
})
