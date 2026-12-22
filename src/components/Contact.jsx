import { lazy, Suspense, useRef, useState } from "react"
import { motion } from 'framer-motion'
import emailjs from '@emailjs/browser'
import { styles } from "../styles"
import { Section } from "../hoc/SectionWrapper"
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
  const formRef = useRef();
  const [earthRef, shouldLoadEarth] = useInViewport({ rootMargin: '400px 0px' });
  const submitLockRef = useRef(false);
  const [form, setForm] = useState({
    name: "",
    email: "",
    message: "",
    website: "",
  })
  const [loading, setLoading] = useState(false);
  const [statusMessage, setStatusMessage] = useState({ type: "", text: "" });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (submitLockRef.current || loading) {
      return;
    }

    // Honeypot check: ignore automated submissions silently
    if (form.website.trim()) {
      return;
    }

    const trimmedName = form.name.trim();
    const trimmedEmail = form.email.trim();
    const trimmedMessage = form.message.trim();

    if (!trimmedName || !trimmedEmail || !trimmedMessage) {
      const msg = 'Please fill all fields before sending.';
      setStatusMessage({ type: 'error', text: msg });
      alert(msg);
      return;
    }

    if (!EMAIL_PATTERN.test(trimmedEmail)) {
      const msg = 'Please enter a valid email address.';
      setStatusMessage({ type: 'error', text: msg });
      alert(msg);
      return;
    }

    if (
      trimmedName.length > MAX_NAME_LENGTH ||
      trimmedEmail.length > MAX_EMAIL_LENGTH ||
      trimmedMessage.length > MAX_MESSAGE_LENGTH
    ) {
      const msg = 'Input exceeds allowed character length limits.';
      setStatusMessage({ type: 'error', text: msg });
      alert(msg);
      return;
    }

    submitLockRef.current = true;
    setLoading(true);
    setStatusMessage({ type: 'info', text: 'Sending message...' });

    let timeoutId;
    try {
      const timeoutPromise = new Promise((_, reject) => {
        timeoutId = setTimeout(() => {
          reject(new Error('Request timed out. Please try again.'))
        }, EMAILJS_TIMEOUT_MS)
      });

      const sendPromise = emailjs.send(
        EMAILJS_SERVICE_ID,
        EMAILJS_TEMPLATE_ID,
        {
          from_name: trimmedName,
          to_name: 'Hariom',
          from_email: trimmedEmail,
          message: trimmedMessage,
        },
        EMAILJS_PUBLIC_KEY
      );

      await Promise.race([sendPromise, timeoutPromise]);
      const successText = 'Thank you! Your message has been sent.';
      setStatusMessage({ type: 'success', text: successText });
      alert(successText);
      setForm({
        name: '',
        email: '',
        message: '',
        website: '',
      })
    } catch (error) {
      console.error('EmailJS send failed:', error)
      const reason = error?.text || error?.message || 'Unknown error from EmailJS'
      const errorText = `Message could not be sent: ${reason}`;
      setStatusMessage({ type: 'error', text: errorText });
      alert(errorText);
    } finally {
      if (timeoutId) clearTimeout(timeoutId);
      submitLockRef.current = false;
      setLoading(false);
    }
  }
  return (
    <Section idName="contact">
      <div className="xl:mt-4 xl:flex-row flex-col-reverse flex gap-10 overflow-hidden ">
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
          <p className={styles.sectionSubText}>Currently Seeking. Looking for Software Engineer / ML Engineer roles where I can build scalable backend systems and AI-driven applications.</p>
          <p className={styles.sectionSubText}>Get in  touch</p>
          <h2 className={styles.heroHeadText}>Contact.</h2>
          <form
            ref={formRef}
            onSubmit={handleSubmit}
            className="mt-12 flex flex-col gap-8  "
          >
            <label className="flex flex-col">
              <span className="text-white font-medium mb-4"> Name
              </span>
              <input
                type="text"
                name="name"
                value={form.name}
                onChange={handleChange}
                required
                maxLength={MAX_NAME_LENGTH}
                placeholder="What is your name?"
                className="bg-tertiary  py-4 px-6 placeholder:text-secondary border-cyan-600 border-2 text-white rounded-lg outline-none font-medium"
              />
            </label>
            <label className="flex flex-col">
              <span className="text-white font-medium mb-4"> Email
              </span>
              <input
                type="email"
                name="email"
                value={form.email}
                onChange={handleChange}
                required
                maxLength={MAX_EMAIL_LENGTH}
                placeholder="What is your email"
                className="bg-tertiary font-medium py-4 px-6 placeholder:text-secondary border-cyan-600 border-2 text-white rounded-lg outline-none"
              />
            </label>
            <label className="flex flex-col">
              <span className="text-white font-medium mb-4"> Message</span>
              <textarea
                rows={5}
                name="message"
                value={form.message}
                onChange={handleChange}
                required
                maxLength={MAX_MESSAGE_LENGTH}
                placeholder="write a message"
                className="bg-tertiary font-medium py-4 px-6 placeholder:text-secondary border-cyan-600 border-2 text-white rounded-lg outline-none"
              />
            </label>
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
              <p
                role="status"
                aria-live="polite"
                data-testid="contact-status"
                className={`text-sm ${statusMessage.type === 'error' ? 'text-red-400' : 'text-cyan-300'}`}
              >
                {statusMessage.text}
              </p>
            )}
            <button
              type="submit"
              disabled={loading}
              className="bg-cyan-700 hover:bg-cyan-600 min-h-[44px] py-3 px-8 outline-none font-bold text-white w-fit rounded-full shadow-primary transition-colors disabled:opacity-60 disabled:cursor-not-allowed"
            >
              {loading ? 'sending...' : 'Send'}
            </button>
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