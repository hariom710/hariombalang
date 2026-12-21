import { describe, expect, it, vi, beforeEach } from 'vitest'
import { fireEvent, render, screen, waitFor } from '@testing-library/react'

vi.mock('@emailjs/browser', () => ({ default: { send: vi.fn() } }))
vi.mock('../../src/components/canvas', () => ({ EarthCanvas: () => null }))

import emailjs from '@emailjs/browser'
import Contact from '../../src/components/sections/Contact'

describe('Contact form (mocked EmailJS)', () => {
  beforeEach(() => {
    window.alert = vi.fn()
    emailjs.send.mockReset()
  })

  it('does not submit when required fields are empty', async () => {
    render(<Contact />)
    fireEvent.submit(document.querySelector('form'))
    expect(emailjs.send).not.toHaveBeenCalled()
    expect(screen.getByRole('alert').textContent).toContain('Please fill all fields before sending.')
  })

  it('submits captured values and shows success feedback', async () => {
    emailjs.send.mockResolvedValue({ status: 200, text: 'OK' })
    render(<Contact />)
    fireEvent.change(screen.getByLabelText(/name/i), { target: { value: 'Ada' } })
    fireEvent.change(screen.getByLabelText(/email/i), { target: { value: 'ada@example.com' } })
    fireEvent.change(screen.getByLabelText(/message/i), { target: { value: 'Hello there' } })
    fireEvent.submit(document.querySelector('form'))
    await waitFor(() => expect(emailjs.send).toHaveBeenCalledTimes(1))
    expect(emailjs.send.mock.calls[0][2]).toMatchObject({ from_name: 'Ada', from_email: 'ada@example.com', message: 'Hello there' })
    await waitFor(() => expect(screen.getByRole('status').textContent).toContain('Thank you! Your message has been sent.'))
  })

  it('shows error feedback when EmailJS fails', async () => {
    emailjs.send.mockRejectedValue({ text: 'mock failure' })
    render(<Contact />)
    fireEvent.change(screen.getByLabelText(/name/i), { target: { value: 'Ada' } })
    fireEvent.change(screen.getByLabelText(/email/i), { target: { value: 'ada@example.com' } })
    fireEvent.change(screen.getByLabelText(/message/i), { target: { value: 'Hello there' } })
    fireEvent.submit(document.querySelector('form'))
    await waitFor(() => expect(screen.getByRole('alert').textContent).toContain('Message could not be sent'))
    expect(document.body.textContent).not.toContain('mock failure')
  })
})
