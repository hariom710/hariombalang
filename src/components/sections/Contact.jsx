import { motion } from 'framer-motion'
import { styles } from "../../styles"
import { EarthCanvas } from '../canvas'
import Comet from '../canvas/Comet'
import { SectionWrapper } from "../../hoc"
import { slideIn } from "../../utils/motion"
import useContactForm from "../../hooks/useContactForm"

const Contact = () => {
  const {
    formRef,
    form,
    loading,
    notice,
    handleChange,
    handleSubmit,
  } = useContactForm()

  return (
    <div className="flex flex-col gap-10">

      {/* Career Opportunities */}
      <motion.div
        variants={slideIn("left", "tween", 0.2, 1)}
        className="w-full"
      >
        <h2 className={`${styles.sectionHeadText} md:text-[50px] sm:text-[45px] xs:text-[40px] text-[30px] font-semibold leading-tight tracking-tight`}>
          What I&apos;m looking for
        </h2>

        <p className="mt-4 text-secondary text-[17px] max-w-4xl leading-[30px]">
          Seeking Software Engineer and ML Engineer roles where I can build scalable backend systems, develop intelligent applications, and solve meaningful real-world problems.
        </p>
      </motion.div>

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

        <div className="relative bg-black-100 p-8 rounded-2xl z-10">
          <h2 className={`${styles.sectionHeadText} md:text-[50px] sm:text-[45px] xs:text-[40px] text-[30px] font-semibold leading-tight tracking-tight`}>
            Contact.
          </h2>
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
        </div>
      </motion.div>
      <motion.div
        variants={slideIn("right", "tween", 0.2, 1)}
        className="xl:flex-1 xl:h-[620px] md:h-[550px] h-[350px] min-w-0 max-w-full relative"
      >
        <EarthCanvas />
        <Comet />
      </motion.div>
      </div>
    </div>
  )
}
export default SectionWrapper(Contact, "contact")