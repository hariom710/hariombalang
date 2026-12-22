import React from 'react'
import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest'
import { render, screen, fireEvent, waitFor, cleanup } from '@testing-library/react'
import emailjs from '@emailjs/browser'
import Contact from '../../src/components/Contact.jsx'

vi.mock('@emailjs/browser', () => ({
  default: {
    send: vi.fn(),
  },
}))

vi.mock('framer-motion', () => {
  const ReactActual = require('react')
  const createMotionComponent = (tag: string) =>
    ReactActual.forwardRef((props: Record<string, unknown>, ref: unknown) => {
      const cleaned = { ...props }
      delete cleaned.variants
      delete cleaned.initial
      delete cleaned.whileInView
      delete cleaned.viewport
      delete cleaned.transition
      delete cleaned.animate
      return ReactActual.createElement(tag, { ...cleaned, ref })
    })
  const cache: Record<string, unknown> = {}
  return {
    motion: new Proxy(
      {},
      {
        get: (_target, prop: string) => {
          if (!cache[prop]) {
            cache[prop] = createMotionComponent(prop)
          }
          return cache[prop]
        },
      },
    ),
  }
})

describe('Phase 11 (AT-006): Contact accessibility, inline validation & reliability', () => {
  let alertSpy: ReturnType<typeof vi.spyOn>

  beforeEach(() => {
    alertSpy = vi.spyOn(window, 'alert').mockImplementation(() => {})
    vi.mocked(emailjs.send).mockReset()
  })

  afterEach(() => {
    cleanup()
    vi.restoreAllMocks()
  })

  it('uses inline role="alert" validation without blocking window.alert() dialogs', async () => {
    render(React.createElement(Contact))

    fireEvent.change(screen.getByLabelText('Name'), { target: { value: '   ' } })
    fireEvent.change(screen.getByLabelText('Email'), { target: { value: 'valid@example.com' } })
    fireEvent.change(screen.getByLabelText('Message'), { target: { value: 'Hello Hariom' } })
    fireEvent.submit(screen.getByRole('button', { name: 'Send' }).closest('form')!)

    const alertBanner = await screen.findByRole('alert')
    expect(alertBanner.textContent).toContain('Please fill all fields before sending.')
    expect(screen.getByLabelText('Name').getAttribute('aria-invalid')).toBe('true')
    expect(alertSpy).not.toHaveBeenCalled()
    expect(emailjs.send).not.toHaveBeenCalled()
  })

  it('prevents duplicate submissions, preserves inputs on failure, and resets cleanly on success without alert()', async () => {
    let rejectSend: ((err: Error) => void) | null = null
    vi.mocked(emailjs.send).mockImplementationOnce(
      () =>
        new Promise((_resolve, reject) => {
          rejectSend = reject
        }),
    )

    render(React.createElement(Contact))

    const nameInput = screen.getByLabelText('Name') as HTMLInputElement
    const emailInput = screen.getByLabelText('Email') as HTMLInputElement
    const messageInput = screen.getByLabelText('Message') as HTMLTextAreaElement

    fireEvent.change(nameInput, { target: { value: 'Recruiter' } })
    fireEvent.change(emailInput, { target: { value: 'recruiter@example.com' } })
    fireEvent.change(messageInput, { target: { value: 'Interview inquiry' } })

    expect(screen.getByText('17 / 2000')).toBeTruthy()

    const form = screen.getByRole('button', { name: 'Send' }).closest('form')!
    fireEvent.submit(form)
    fireEvent.submit(form)

    expect(emailjs.send).toHaveBeenCalledTimes(1)
    expect(screen.getByRole('button', { name: 'Sending...' })).toHaveProperty('disabled', true)

    rejectSend!(new Error('Network error'))

    const errorBanner = await screen.findByRole('alert')
    expect(errorBanner.textContent).toContain('Message could not be sent: Network error')
    expect(nameInput.value).toBe('Recruiter')
    expect(messageInput.value).toBe('Interview inquiry')
    expect(alertSpy).not.toHaveBeenCalled()

    vi.mocked(emailjs.send).mockResolvedValueOnce({ status: 200, text: 'OK' })
    fireEvent.submit(form)

    await waitFor(() => {
      const statusBanner = screen.getByRole('status')
      expect(statusBanner.textContent).toContain('Thank you! Your message has been sent.')
    })

    expect(nameInput.value).toBe('')
    expect(emailInput.value).toBe('')
    expect(messageInput.value).toBe('')
    expect(alertSpy).not.toHaveBeenCalled()
  })
})
