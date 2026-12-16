import { describe, expect, it } from 'vitest'
import { validateContactInput } from '../../src/utils/contactValidation'

const base = { name: 'Ada Lovelace', email: 'ada@example.com', message: 'Hello from the portfolio.' }

describe('contact form input validation', () => {
  it('accepts valid input and trims name and email without altering the message', () => {
    const result = validateContactInput({ ...base, name: '  Ada  ', email: ' ada@example.com ' })
    expect(result.valid).toBe(true)
    expect(result.value.name).toBe('Ada')
    expect(result.value.email).toBe('ada@example.com')
    expect(result.value.message).toBe(base.message)
  })

  it('accepts Unicode names and multiline messages', () => {
    const result = validateContactInput({ ...base, name: '张伟', message: 'Line one\nLine two' })
    expect(result.valid).toBe(true)
  })

  it.each([
    ['name', '   '],
    ['email', '   '],
    ['message', '   '],
  ])('rejects whitespace-only %s', (field, value) => {
    expect(validateContactInput({ ...base, [field]: value }).valid).toBe(false)
  })

  it('rejects malformed email addresses', () => {
    expect(validateContactInput({ ...base, email: 'not-an-email' }).valid).toBe(false)
  })

  it('rejects oversized fields', () => {
    expect(validateContactInput({ ...base, name: 'a'.repeat(101) }).valid).toBe(false)
    expect(validateContactInput({ ...base, email: `${'a'.repeat(250)}@example.com` }).valid).toBe(false)
    expect(validateContactInput({ ...base, message: 'a'.repeat(2001) }).valid).toBe(false)
  })

  it('rejects control characters', () => {
    expect(validateContactInput({ ...base, name: 'Ada\u0001' }).valid).toBe(false)
    expect(validateContactInput({ ...base, message: 'Hello\u0007' }).valid).toBe(false)
  })
})
