import React from 'react'
import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest'
import { render, fireEvent, cleanup } from '@testing-library/react'
import Works from '../../src/components/Works.jsx'
import Certificates from '../../src/components/Certificates.jsx'
import { isSafeExternalUrl, openExternalUrl } from '../../src/utils/security.js'

describe('SEC-06: External link and window.open security', () => {
  beforeEach(() => {
    class MockIntersectionObserver {
      observe() {}
      unobserve() {}
      disconnect() {}
    }
    globalThis.IntersectionObserver =
      MockIntersectionObserver as unknown as typeof IntersectionObserver
  })

  afterEach(() => {
    cleanup()
    vi.restoreAllMocks()
  })

  it('passes noopener,noreferrer on every Works window.open call', () => {
    const openSpy = vi.spyOn(window, 'open').mockImplementation(() => null)
    const { container } = render(React.createElement(Works))

    const buttons = container.querySelectorAll('.card-img_hover > button')
    expect(buttons.length).toBeGreaterThanOrEqual(4)

    for (const button of buttons) {
      fireEvent.click(button)
    }

    expect(openSpy).toHaveBeenCalledTimes(buttons.length)
    for (const call of openSpy.mock.calls) {
      expect(call[1]).toBe('_blank')
      expect(call[2]).toContain('noopener')
      expect(call[2]).toContain('noreferrer')
    }
  })

  it('passes noopener,noreferrer on every Certificates window.open call and target="_blank" anchor', () => {
    const openSpy = vi.spyOn(window, 'open').mockImplementation(() => null)
    const { container } = render(React.createElement(Certificates))

    const buttons = container.querySelectorAll('.card-img_hover > button')
    expect(buttons.length).toBe(8)

    for (const button of buttons) {
      fireEvent.click(button)
    }

    expect(openSpy).toHaveBeenCalledTimes(8)
    for (const call of openSpy.mock.calls) {
      expect(call[1]).toBe('_blank')
      expect(call[2]).toContain('noopener')
      expect(call[2]).toContain('noreferrer')
    }

    const anchors = container.querySelectorAll('a[target="_blank"]')
    expect(anchors.length).toBe(8)
    for (const anchor of anchors) {
      const rel = anchor.getAttribute('rel') || ''
      expect(rel).toContain('noopener')
      expect(rel).toContain('noreferrer')
    }
  })

  it('rejects unsafe javascript:/data: URLs in openExternalUrl while opening https: safely', () => {
    const openSpy = vi.spyOn(window, 'open').mockImplementation(() => null)

    expect(isSafeExternalUrl('javascript:alert(1)')).toBe(false)
    expect(isSafeExternalUrl('data:text/html,<script>alert(1)</script>')).toBe(false)
    expect(isSafeExternalUrl('https://github.com/hariom710')).toBe(true)

    openExternalUrl('javascript:alert(1)')
    openExternalUrl('data:text/html,test')
    expect(openSpy).not.toHaveBeenCalled()

    openExternalUrl('https://github.com/hariom710')
    expect(openSpy).toHaveBeenCalledWith('https://github.com/hariom710', '_blank', 'noopener,noreferrer')
  })
})
