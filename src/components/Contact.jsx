import { lazy, Suspense, useRef, useState } from "react"
import { motion } from 'framer-motion'
import emailjs from '@emailjs/browser'
import { styles } from "../styles"
import { Section } from "../hoc/SectionWrapper"
import { StatusBanner } from "./ui"
import { slideIn } from "../utils/motion"
import GraphicsErrorBoundary from "./errors/GraphicsErrorBoundary"
import { EarthFallback } from "./errors/GraphicsFallbacks"
import useInViewport from "../hooks/useInViewport"

const EarthCanvas = lazy(() => import('./canvas/Earth'))

const EMAILJS_SERVICE_ID = import.meta.env.VITE_EMAILJS_SERVICE_ID || 'service_v15tmbm'
const EMAILJS_TEMPLATE_ID = import.meta.env.VITE_EMAILJS_TEMPLATE_ID || 'template_tm210vw'
const EMAILJS_PUBLIC_KEY = import.meta.env.VITE_EMAILJS_PUBLIC_KEY || 'vaMsU_cHGc3tUgkRB'
const EMAILJS_TIMEOUT_MS = 12000
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

const MAX_NAME_LENGTH = 100
const MAX_EMAIL_LENGTH = 254
const MAX_MESSAGE_LENGTH = 2000

const Contact = () => {
  const formRef = useRef()
  const [earthRef, shouldLoadEarth] = useInViewport({ rootMargin: '400px 0px' })
  const submitLockRef = useRef(false)
  const [form, setForm] = useState({
    name: "",
    email: "",
    message: "",
    website: "",
  })
  const [fieldErrors, setFieldErrors] = useState({
    name: "",
    email: "",
    message: "",
  })
  const [loading, setLoading] = useState(false)
  const [statusMessage, setStatusMessage] = useState({ type: "", text: "" })

  const handleChange = (e) => {
    const { name, value } = e.target
    setForm((prev) => ({ ...prev, [name]: value }))
    if (fieldErrors[name]) {
      setFieldErrors((prev) => ({ ...prev, [name]: "" }))
    }
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (submitLockRef.current || loading) {
      return
    }

    // Honeypot check: ignore automated submissions silently
    if (form.website.trim()) {
      return
    }

    const trimmedName = form.name.trim()
    const trimmedEmail = form.email.trim()
    const trimmedMessage = form.message.trim()

    const nextErrors = { name: "", email: "", message: "" }
    if (!trimmedName) nextErrors.name = 'Please enter your name.'
    if (!trimmedEmail) nextErrors.email = 'Please enter your email address.'
    if (!trimmedMessage) nextErrors.message = 'Please enter a message.'

    if (nextErrors.name || nextErrors.email || nextErrors.message) {
      setFieldErrors(nextErrors)
      setStatusMessage({ type: 'error', text: 'Please fill all fields before sending.' })
      return
    }

    if (!EMAIL_PATTERN.test(trimmedEmail)) {
      setFieldErrors((prev) => ({ ...prev, email: 'Please enter a valid email address.' }))
      setStatusMessage({ type: 'error', text: 'Please enter a valid email address.' })
      return
    }

    if (
      trimmedName.length > MAX_NAME_LENGTH ||
      trimmedEmail.length > MAX_EMAIL_LENGTH ||
      trimmedMessage.length > MAX_MESSAGE_LENGTH
    ) {
      setStatusMessage({ type: 'error', text: 'Input exceeds allowed character length limits.' })
      return
    }

    setFieldErrors({ name: "", email: "", message: "" })
    submitLockRef.current = true
    setLoading(true)
    setStatusMessage({ type: 'info', text: 'Sending message...' })

    let timeoutId
    try {
      const timeoutPromise = new Promise((_, reject) => {
        timeoutId = setTimeout(() => {
          reject(new Error('Request timed out. Please try again.'))
        }, EMAILJS_TIMEOUT_MS)
      })

      const sendPromise = emailjs.send(
        EMAILJS_SERVICE_ID,
        EMAILJS_TEMPLATE_ID,
        {
          from_name: trimmedName,
          to_name: 'Hariom',
          from_email: trimmedEmail,
          message: trimmedMessage,
        },
        EMAILJS_PUBLIC_KEY,
      )

      await Promise.race([sendPromise, timeoutPromise])
      setStatusMessage({ type: 'success', text: 'Thank you! Your message has been sent.' })
      setForm({
        name: '',
        email: '',
        message: '',
        website: '',
      })
    } catch (error) {
      console.error('EmailJS send failed:', error)
      const reason = error?.text || error?.message || 'Unknown error from EmailJS'
      setStatusMessage({ type: 'error', text: `Message could not be sent: ${reason}` })
    } finally {
      if (timeoutId) clearTimeout(timeoutId)
      submitLockRef.current = false
      setLoading(false)
    }
  }

  return (
    <Section idName="contact" ariaLabel="Contact">
      <div className="xl:mt-4 xl:flex-row flex-col-reverse flex gap-10 overflow-hidden">
        <motion.div
          variants={slideIn("left", "tween", 0.2, 1)}
          className="flex-[0.75] relative rounded-2xl p-[2px]"
        >
          {/* Google colors rotating gradient border */}
          <div className="absolute inset-0 rounded-2xl overflow-hidden">
            <div
              className="absolute inset-[-50%] animate-spin-slow"
              style={{
                background: 'conic-gradient(from 0deg, #4285F4, #EA4335, #FBBC05, #34A853, #4285F4)',
              }}
            />
          </div>

          <div className="relative bg-black-100 p-6 sm:p-8 rounded-2xl z-10">
            <p className={styles.sectionSubText}>
              Currently Seeking. Looking for Software Engineer / ML Engineer roles where I can build scalable backend systems and AI-driven applications.
            </p>
            <p className={styles.sectionSubText}>Get in touch</p>
            <h2 className={styles.heroHeadText}>Contact.</h2>

            <form
              ref={formRef}
              onSubmit={handleSubmit}
              className="mt-10 flex flex-col gap-6"
              aria-describedby="contact-alt-channel"
            >
              <div className="flex flex-col">
                <label htmlFor="contact-name" className="text-white font-medium mb-3">
                  Name
                </label>
                <input
                  id="contact-name"
                  type="text"
                  name="name"
                  autoComplete="name"
                  value={form.name}
                  onChange={handleChange}
                  required
                  maxLength={MAX_NAME_LENGTH}
                  aria-invalid={Boolean(fieldErrors.name)}
                  aria-describedby={fieldErrors.name ? 'contact-name-error' : undefined}
                  placeholder="What is your name?"
                  className="bg-tertiary py-4 px-6 placeholder:text-[var(--color-text-muted)] border-cyan-600 border-2 text-white rounded-lg outline-none font-medium"
                />
                {fieldErrors.name && (
                  <p id="contact-name-error" className="mt-2 text-xs text-[var(--color-error)]">
                    {fieldErrors.name}
                  </p>
                )}
              </div>

              <div className="flex flex-col">
                <label htmlFor="contact-email" className="text-white font-medium mb-3">
                  Email
                </label>
                <input
                  id="contact-email"
                  type="email"
                  name="email"
                  autoComplete="email"
                  value={form.email}
                  onChange={handleChange}
                  required
                  maxLength={MAX_EMAIL_LENGTH}
                  aria-invalid={Boolean(fieldErrors.email)}
                  aria-describedby={fieldErrors.email ? 'contact-email-error' : undefined}
                  placeholder="What is your email?"
                  className="bg-tertiary font-medium py-4 px-6 placeholder:text-[var(--color-text-muted)] border-cyan-600 border-2 text-white rounded-lg outline-none"
                />
                {fieldErrors.email && (
                  <p id="contact-email-error" className="mt-2 text-xs text-[var(--color-error)]">
                    {fieldErrors.email}
                  </p>
                )}
              </div>

              <div className="flex flex-col">
                <div className="flex items-center justify-between mb-3 gap-2">
                  <label htmlFor="contact-message" className="text-white font-medium">
                    Message
                  </label>
                  <span className="text-xs text-[var(--color-text-muted)] tabular-nums">
                    {form.message.length} / {MAX_MESSAGE_LENGTH}
                  </span>
                </div>
                <textarea
                  id="contact-message"
                  rows={5}
                  name="message"
                  value={form.message}
                  onChange={handleChange}
                  required
                  maxLength={MAX_MESSAGE_LENGTH}
                  aria-invalid={Boolean(fieldErrors.message)}
                  aria-describedby={fieldErrors.message ? 'contact-message-error' : undefined}
                  placeholder="Write a message"
                  className="bg-tertiary font-medium py-4 px-6 placeholder:text-[var(--color-text-muted)] border-cyan-600 border-2 text-white rounded-lg outline-none"
                />
                {fieldErrors.message && (
                  <p id="contact-message-error" className="mt-2 text-xs text-[var(--color-error)]">
                    {fieldErrors.message}
                  </p>
                )}
              </div>

              <input
                type="text"
                name="website"
                value={form.website}
                onChange={handleChange}
                tabIndex={-1}
                autoComplete="off"
                aria-hidden="true"
                className="sr-only"
              />

              {statusMessage.text && (
                <StatusBanner
                  tone={
                    statusMessage.type === 'error'
                      ? 'error'
                      : statusMessage.type === 'success'
                        ? 'success'
                        : 'info'
                  }
                  data-testid="contact-status"
                >
                  {statusMessage.text}
                </StatusBanner>
              )}

              <div className="flex flex-wrap items-center justify-between gap-4">
                <button
                  type="submit"
                  disabled={loading}
                  aria-busy={loading}
                  className="bg-cyan-700 hover:bg-cyan-600 min-h-[44px] py-3 px-8 outline-none font-bold text-white w-fit rounded-full shadow-primary transition-colors disabled:opacity-60 disabled:cursor-not-allowed"
                >
                  {loading ? 'Sending...' : 'Send'}
                </button>

                <p id="contact-alt-channel" className="text-xs text-[var(--color-text-muted)]">
                  Or connect directly via{' '}
                  <a
                    href="https://www.linkedin.com/in/hariombalang/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="underline text-[#c4b5fd] hover:text-white inline-flex items-center min-h-[44px]"
                  >
                    LinkedIn
                  </a>
                  .
                </p>
              </div>
            </form>
          </div>
        </motion.div>

        <motion.div
          ref={earthRef}
          variants={slideIn("right", "tween", 0.2, 1)}
          className="xl:flex-1 xl:h-auto md:h-[550px] h-[350px]"
        >
          <GraphicsErrorBoundary fallbackId="contact-earth" FallbackComponent={EarthFallback}>
            {shouldLoadEarth ? (
              <Suspense fallback={<EarthFallback />}>
                <EarthCanvas />
              </Suspense>
            ) : (
              <EarthFallback />
            )}
          </GraphicsErrorBoundary>
        </motion.div>
      </div>
    </Section>
  )
}

export default Contact
