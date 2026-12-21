import { useRef, useState } from "react"
import { validateContactInput } from "../utils/contactValidation"

// Public client identifiers only; VITE_ values are embedded in the browser bundle.
const EMAILJS_SERVICE_ID = import.meta.env.VITE_EMAILJS_SERVICE_ID || 'service_v15tmbm'
const EMAILJS_TEMPLATE_ID = import.meta.env.VITE_EMAILJS_TEMPLATE_ID || 'template_tm210vw'
const EMAILJS_PUBLIC_KEY = import.meta.env.VITE_EMAILJS_PUBLIC_KEY || 'vaMsU_cHGc3tUgkRB'

export default function useContactForm() {
  const formRef = useRef();
  const [form, setForm] = useState({
    name: "",
    email: "",
    message: "",
  })
  const [loading, setLoading] = useState(false);
  const [notice, setNotice] = useState({ text: '', error: false })
  const inFlight = useRef(false)

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm({ ...form, [name]: value })
    if (notice.text) setNotice({ text: '', error: false })
  }

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (inFlight.current) return

    const result = validateContactInput(form)
    if (!result.valid) {
      setNotice({ text: result.error, error: true })
      return
    }
    if (!EMAILJS_SERVICE_ID || !EMAILJS_TEMPLATE_ID || !EMAILJS_PUBLIC_KEY) {
      setNotice({ text: 'Contact form is not configured. Please try again later.', error: true })
      return
    }

    inFlight.current = true
    setLoading(true)
    setNotice({ text: '', error: false })
    try {
      // Load EmailJS only when a valid submission is actually sent.
      const { default: emailjs } = await import('@emailjs/browser')
      await emailjs.send(
        EMAILJS_SERVICE_ID,
        EMAILJS_TEMPLATE_ID,
        {
          from_name: result.value.name,
          to_name: 'Hariom',
          from_email: result.value.email,
          to_email: 'b1865741@gmail.com',
          message: result.value.message,
        },
        EMAILJS_PUBLIC_KEY
      )
      setNotice({ text: 'Thank you! Your message has been sent.', error: false })
      setForm({ name: '', email: '', message: '' })
    } catch {
      // Do not echo provider errors: they can contain internal or personal data.
      console.error('EmailJS send failed')
      setNotice({ text: 'Message could not be sent. Please try again later.', error: true })
    } finally {
      inFlight.current = false
      setLoading(false)
    }
  }

  return {
    formRef,
    form,
    loading,
    notice,
    handleChange,
    handleSubmit,
  };
}
