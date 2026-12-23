import useContactForm from "../../hooks/useContactForm"

/**
 * Keeps transient form state inside the form subtree so typing does not
 * re-render the neighbouring Earth/Comet canvases and their motion wrappers.
 * Uses the existing useContactForm hook; markup and behaviour are unchanged
 * from the previous inline form.
 */
const ContactForm = () => {
  const {
    formRef,
    form,
    loading,
    notice,
    handleChange,
    handleSubmit,
  } = useContactForm()

  return (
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
          placeholder="write a message"
          className="bg-tertiary font-medium py-4 px-6 placeholder:text-secondary border-cyan-600 border-2 text-white rounded-lg outline-none"
        />
      </label>
      <button
        type="submit"
        disabled={loading}
        aria-busy={loading}
        className="bg-cyan-700 py-3 px-8 outline-none font-bold  text-white w-fit rounded-full shadow-primary  "
      >
        {loading ? 'sending...' : 'Send'}
      </button>
      {notice.text && (
        <p role={notice.error ? 'alert' : 'status'} className="text-sm font-medium text-white">
          {notice.text}
        </p>
      )}
    </form>
  )
}

export default ContactForm
