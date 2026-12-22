const ALLOWED_EXTERNAL_PROTOCOLS = new Set(['https:', 'http:'])

/**
 * Validates that a destination URL parses cleanly and uses http(s) before
 * opening in a new browsing context.
 */
export const isSafeExternalUrl = (rawUrl) => {
  if (typeof rawUrl !== 'string') return false
  const trimmed = rawUrl.trim()
  if (!trimmed) return false

  try {
    const parsed = new URL(trimmed)
    return ALLOWED_EXTERNAL_PROTOCOLS.has(parsed.protocol)
  } catch {
    return false
  }
}

/**
 * Safely opens an external HTTP(S) URL in a new tab with noopener and
 * noreferrer isolation to prevent reverse-tabnabbing (SEC-06).
 */
export const openExternalUrl = (rawUrl) => {
  if (!isSafeExternalUrl(rawUrl) || typeof window === 'undefined') {
    return null
  }
  return window.open(rawUrl.trim(), '_blank', 'noopener,noreferrer')
}
