import { isSafeExternalUrl } from '../utils/security.js'

const PLACEHOLDER_PATTERN = /\b(lorem ipsum|todo|tbd|john doe|acme corp|sample text)\b/i

const isNonEmptyString = (val) => typeof val === 'string' && val.trim().length > 0

/**
 * Validates centralized portfolio content structures to catch missing fields,
 * unsafe external URLs, empty case studies, or accidental placeholder text.
 */
export const validatePortfolioContent = (content) => {
  const errors = []

  if (!content || typeof content !== 'object') {
    return { ok: false, errors: ['Content module export is missing or invalid'] }
  }

  const checkString = (label, value) => {
    if (!isNonEmptyString(value)) {
      errors.push(`${label} must be a non-empty string`)
      return
    }
    if (PLACEHOLDER_PATTERN.test(value)) {
      errors.push(`${label} contains placeholder text: "${value}"`)
    }
  }

  for (const exp of content.experiences || []) {
    checkString(`experience.title (${exp.company_name})`, exp.title)
    checkString(`experience.company (${exp.title})`, exp.company_name)
    checkString(`experience.date (${exp.title})`, exp.date)
    if (!Array.isArray(exp.points) || exp.points.length === 0) {
      errors.push(`experience.points missing for ${exp.title}`)
    }
  }

  for (const project of content.projects || []) {
    checkString('project.name', project.name)
    checkString(`project.role (${project.name})`, project.role)
    checkString(`project.problem (${project.name})`, project.problem)
    checkString(`project.architecture (${project.name})`, project.architecture)
    checkString(`project.description (${project.name})`, project.description)
    if (!Array.isArray(project.highlights) || project.highlights.length === 0) {
      errors.push(`project.highlights missing for ${project.name}`)
    }
    if (!isSafeExternalUrl(project.source_code_link)) {
      errors.push(`Unsafe source_code_link for ${project.name}`)
    }
    if (project.live_demo_link && !isSafeExternalUrl(project.live_demo_link)) {
      errors.push(`Unsafe live_demo_link for ${project.name}`)
    }
  }

  for (const cert of content.certificates || []) {
    checkString('certificate.name', cert.name)
    checkString(`certificate.category (${cert.name})`, cert.category)
    checkString(`certificate.issuer (${cert.name})`, cert.issuer)
    checkString(`certificate.date (${cert.name})`, cert.date)
    if (!isSafeExternalUrl(cert.credential_link)) {
      errors.push(`Unsafe credential_link for ${cert.name}`)
    }
  }

  for (const group of content.skillCategories || []) {
    checkString('skillCategory.category', group.category)
    if (!Array.isArray(group.items) || group.items.length === 0) {
      errors.push(`skillCategory "${group.category}" has no skills`)
    }
  }

  for (const social of content.socialLinks || []) {
    checkString(`social.id`, social.id)
    checkString(`social.label`, social.label)
    if (!isSafeExternalUrl(social.url)) {
      errors.push(`Unsafe social URL for ${social.id}`)
    }
  }

  if (!isSafeExternalUrl(content.resumeUrl)) {
    errors.push('Unsafe resumeUrl')
  }

  return { ok: errors.length === 0, errors }
}

export default validatePortfolioContent
