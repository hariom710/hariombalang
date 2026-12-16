const NAME_MAX = 100
const EMAIL_MAX = 254
const MESSAGE_MAX = 2000
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
const hasControlChars = (value) => [...value].some((char) => {
  const code = char.codePointAt(0)
  return code <= 8 || code === 11 || code === 12 || (code >= 14 && code <= 31) || code === 127
})

export function validateContactInput({ name, email, message }) {
  const trimmedName = name.trim()
  const trimmedEmail = email.trim()
  const trimmedMessage = message.trim()

  if (!trimmedName || !trimmedEmail || !trimmedMessage) {
    return { valid: false, error: 'Please fill all fields before sending.' }
  }
  if (trimmedName.length > NAME_MAX || trimmedEmail.length > EMAIL_MAX || trimmedMessage.length > MESSAGE_MAX) {
    return { valid: false, error: 'One or more fields are too long. Please shorten them and try again.' }
  }
  if (hasControlChars(trimmedName) || hasControlChars(trimmedEmail) || hasControlChars(trimmedMessage)) {
    return { valid: false, error: 'Please remove unsupported characters and try again.' }
  }
  if (!EMAIL_PATTERN.test(trimmedEmail)) {
    return { valid: false, error: 'Please enter a valid email address.' }
  }
  return { valid: true, value: { name: trimmedName, email: trimmedEmail, message } }
}
