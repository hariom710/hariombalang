import { describe, it, expect, vi, afterEach } from 'vitest'
import * as constants from '../../src/constants/index.js'
import { isSafeExternalUrl } from '../../src/utils/security.js'
import { scrollToHashTarget } from '../../src/hooks/useHashNavigation.js'

describe('Phase 04 centralized content & hash navigation helpers', () => {
  afterEach(() => {
    document.body.innerHTML = ''
    vi.restoreAllMocks()
  })

  it('centralizes portfolio content without dead tutorial placeholders', () => {
    expect('testimonials' in constants).toBe(false)
    expect(constants.navLinks.length).toBeGreaterThanOrEqual(3)
    expect(constants.services.length).toBeGreaterThan(0)
    expect(constants.educations).toHaveLength(3)
    expect(constants.technologies.length).toBe(13)
    expect(constants.projects.length).toBeGreaterThanOrEqual(3)
    expect(constants.certificates.length).toBeGreaterThanOrEqual(8)
    expect(constants.codingProfiles.length).toBe(4)
    expect(constants.socialLinks.length).toBe(5)
    expect(isSafeExternalUrl(constants.resumeUrl)).toBe(true)

    for (const profile of constants.codingProfiles) {
      expect(isSafeExternalUrl(profile.url)).toBe(true)
    }
    for (const social of constants.socialLinks) {
      expect(isSafeExternalUrl(social.url)).toBe(true)
    }
  })

  it('scrolls to existing hash target elements and ignores empty or missing targets', () => {
    const target = document.createElement('span')
    target.id = 'contact'
    target.scrollIntoView = vi.fn()
    document.body.appendChild(target)

    expect(scrollToHashTarget('#contact')).toBe(true)
    expect(target.scrollIntoView).toHaveBeenCalledWith({ behavior: 'instant', block: 'start' })
    expect(scrollToHashTarget('')).toBe(false)
    expect(scrollToHashTarget('#missing-section')).toBe(false)
  })
})
