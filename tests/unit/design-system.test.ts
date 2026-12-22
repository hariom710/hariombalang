import fs from 'node:fs'
import path from 'node:path'
import React from 'react'
import { describe, it, expect, afterEach } from 'vitest'
import { render, screen, cleanup } from '@testing-library/react'
import { Button, Card, Badge, SectionHeading, StatusBanner } from '../../src/components/ui'

afterEach(() => {
  cleanup()
})

const hexToRgb = (hex: string): [number, number, number] => {
  const clean = hex.replace('#', '')
  const n = Number.parseInt(clean, 16)
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255]
}

const luminance = (hex: string): number => {
  const [r, g, b] = hexToRgb(hex).map((v) => {
    const s = v / 255
    return s <= 0.03928 ? s / 12.92 : ((s + 0.055) / 1.055) ** 2.4
  })
  return 0.2126 * r + 0.7152 * g + 0.0722 * b
}

const contrastRatio = (a: string, b: string): number => {
  const la = luminance(a)
  const lb = luminance(b)
  return (Math.max(la, lb) + 0.05) / (Math.min(la, lb) + 0.05)
}

describe('Phase 08: Design system tokens & WCAG contrast verification', () => {
  const rootDir = process.cwd()
  const tokensCss = fs.readFileSync(path.join(rootDir, 'src', 'styles', 'tokens.css'), 'utf8')
  const indexCss = fs.readFileSync(path.join(rootDir, 'src', 'index.css'), 'utf8')

  const readHexToken = (name: string): string => {
    const match = tokensCss.match(new RegExp(`${name}:\\s*(#[0-9a-fA-F]{6})`))
    if (!match) {
      throw new Error(`Missing hex token ${name} in tokens.css`)
    }
    return match[1]
  }

  it('imports tokens.css in src/index.css and exposes required CSS custom properties', () => {
    expect(indexCss).toContain('./styles/tokens.css')
    for (const token of [
      '--color-bg',
      '--color-surface',
      '--color-surface-elevated',
      '--color-text',
      '--color-text-muted',
      '--color-accent',
      '--color-accent-hover',
      '--color-focus',
      '--color-success',
      '--color-error',
      '--radius-card',
    ]) {
      expect(tokensCss).toContain(token)
    }
  })

  it('enforces WCAG AA/AAA (>= 4.5:1) contrast across all primary text and CTA pairs', () => {
    const bg = readHexToken('--color-bg')
    const surface = readHexToken('--color-surface')
    const elevated = readHexToken('--color-surface-elevated')
    const text = readHexToken('--color-text')
    const muted = readHexToken('--color-text-muted')
    const accent = readHexToken('--color-accent')
    const accentHover = readHexToken('--color-accent-hover')
    const focus = readHexToken('--color-focus')
    const success = readHexToken('--color-success')
    const error = readHexToken('--color-error')

    expect(contrastRatio(text, bg)).toBeGreaterThanOrEqual(7.0)
    expect(contrastRatio(text, surface)).toBeGreaterThanOrEqual(7.0)
    expect(contrastRatio(text, elevated)).toBeGreaterThanOrEqual(7.0)
    expect(contrastRatio(muted, bg)).toBeGreaterThanOrEqual(4.5)
    expect(contrastRatio(muted, surface)).toBeGreaterThanOrEqual(4.5)
    expect(contrastRatio(muted, elevated)).toBeGreaterThanOrEqual(4.5)
    expect(contrastRatio('#ffffff', accent)).toBeGreaterThanOrEqual(7.0)
    expect(contrastRatio('#ffffff', accentHover)).toBeGreaterThanOrEqual(7.0)
    expect(contrastRatio(focus, bg)).toBeGreaterThanOrEqual(4.5)
    expect(contrastRatio(success, surface)).toBeGreaterThanOrEqual(4.5)
    expect(contrastRatio(error, surface)).toBeGreaterThanOrEqual(4.5)
  })
})

describe('Phase 08: Reusable UI primitives', () => {
  it('renders Button as button or link with variants and disabled support', () => {
    const { rerender } = render(
      React.createElement(Button, { type: 'button', disabled: true }, 'Send Message'),
    )
    const btn = screen.getByRole('button', { name: 'Send Message' }) as HTMLButtonElement
    expect(btn.disabled).toBe(true)

    rerender(
      React.createElement(
        Button,
        { as: 'a', href: 'https://example.com/resume.pdf', target: '_blank', rel: 'noopener noreferrer' },
        'Resume',
      ),
    )
    const link = screen.getByRole('link', { name: 'Resume' })
    expect(link.getAttribute('rel')).toBe('noopener noreferrer')
  })

  it('renders Card, Badge, SectionHeading, and accessible StatusBanner live roles', () => {
    render(
      React.createElement(
        Card,
        { 'data-testid': 'ui-card' },
        React.createElement(SectionHeading, { subtitle: 'Verification', title: 'Design System' }),
        React.createElement(Badge, null, 'WCAG AAA 7.1:1'),
        React.createElement(StatusBanner, { tone: 'success' }, 'Saved cleanly.'),
        React.createElement(StatusBanner, { tone: 'error' }, 'Validation error.'),
      ),
    )

    expect(screen.getByTestId('ui-card')).toBeTruthy()
    expect(screen.getByRole('heading', { name: 'Design System' })).toBeTruthy()
    expect(screen.getByText('WCAG AAA 7.1:1')).toBeTruthy()
    expect(screen.getByRole('status').textContent).toBe('Saved cleanly.')
    expect(screen.getByRole('alert').textContent).toBe('Validation error.')
  })
})
