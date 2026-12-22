import { describe, it, expect, vi, afterEach } from 'vitest'
import * as constants from '../../src/constants/index.js'
import { isSafeExternalUrl } from '../../src/utils/security.js'
import { scrollToHashTarget } from '../../src/hooks/useHashNavigation.js'
import { validatePortfolioContent } from '../../src/validation/contentSchema.js'

describe('Phase 04 & Phase 10 centralized content, case studies & hash navigation', () => {
  afterEach(() => {
    document.body.innerHTML = ''
    vi.restoreAllMocks()
  })

  it('validates complete portfolio content, case studies, skills, and unique social links', () => {
    expect('testimonials' in constants).toBe(false)
    expect(constants.navLinks.length).toBeGreaterThanOrEqual(3)
    expect(constants.services.length).toBeGreaterThanOrEqual(4)
    expect(constants.educations).toHaveLength(3)
    expect(constants.technologies.length).toBe(13)
    expect(constants.skillCategories.length).toBe(4)
    expect(constants.projects.length).toBeGreaterThanOrEqual(3)
    expect(constants.certificates.length).toBeGreaterThanOrEqual(8)
    expect(constants.codingProfiles.length).toBe(4)
    expect(constants.socialLinks.length).toBe(5)

    const result = validatePortfolioContent(constants)
    expect(result).toEqual({ ok: true, errors: [] })

    // Verify no facebook-icon-to-instagram alias remains in socialLinks
    const socialIds = constants.socialLinks.map((s) => s.id)
    const socialUrls = constants.socialLinks.map((s) => s.url)
    expect(new Set(socialIds).size).toBe(constants.socialLinks.length)
    expect(new Set(socialUrls).size).toBe(constants.socialLinks.length)
    expect(socialIds).not.toContain('facebook')

    // Verify experiences stay in reverse chronological order (2026 -> 2025)
    expect(constants.experiences[0].company_name).toBe('Capgemini')
    expect(constants.experiences[constants.experiences.length - 1].date).toBe('Mar 2025')
    expect(isSafeExternalUrl(constants.resumeUrl)).toBe(true)

    for (const profile of constants.codingProfiles) {
      expect(isSafeExternalUrl(profile.url)).toBe(true)
    }
  })

  it('rejects placeholder copy or unsafe URLs via contentSchema validator', () => {
    const invalidResult = validatePortfolioContent({
      ...constants,
      projects: [
        {
          ...constants.projects[0],
          problem: 'Lorem ipsum dolor sit amet',
          source_code_link: 'javascript:alert(1)',
        },
      ],
    })

    expect(invalidResult.ok).toBe(false)
    expect(invalidResult.errors.some((err) => err.includes('placeholder text'))).toBe(true)
    expect(invalidResult.errors.some((err) => err.includes('Unsafe source_code_link'))).toBe(true)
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
