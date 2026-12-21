import { motion } from "framer-motion"
import { styles } from "../../styles"
import { education } from "../../constants/education"
import EducationCard from "../cards/EducationCard"

const Education = () => {
  return (
    <div className="mt-28 overflow-x-clip">
      <motion.div
        initial={{ opacity: 0, y: -50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.1 }}
        transition={{ type: "spring", duration: 1.25 }}
      >
        <p className={styles.sectionSubText}>Where I learned</p>
        <h2 className={`${styles.sectionHeadText} md:text-[50px] sm:text-[45px] xs:text-[40px] text-[30px] font-semibold leading-tight tracking-tight`}>Education.</h2>
      </motion.div>

      <motion.p
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.1 }}
        transition={{ duration: 1, delay: 0.1 }}
        className="mt-4 text-secondary text-[16px] max-w-3xl leading-[26px] mb-12"
      >
        My academic journey from Jawahar Navodaya Vidyalaya, Washim to Yeshwantrao Chavan College of Engineering, Nagpur — building a strong foundation in technology and computer science.
      </motion.p>

      <div className="flex flex-col gap-10">
        {education.map((edu, index) => (
          <EducationCard key={edu.degree} edu={edu} index={index} />
        ))}
      </div>

      {/* Decorative bottom element */}
      <motion.div
        className="mt-12 flex justify-center"
        initial={{ opacity: 0, scale: 0 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        transition={{ delay: 1.2, type: "spring", stiffness: 100 }}
      >
        <div className="edu-completion-badge relative px-8 py-3 rounded-full bg-tertiary border border-gray-700 overflow-hidden">
          <motion.div
            className="absolute inset-0 rounded-full"
            style={{ background: "linear-gradient(90deg, transparent, rgba(66, 133, 244, 0.15), transparent)" }}
            animate={{ x: ["-100%", "200%"] }}
            transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
          />
          <span className="relative text-sm text-gray-300 font-medium" style={{ WebkitTextFillColor: 'initial' }}>
            🎯 Continuously learning & growing
          </span>
        </div>
      </motion.div>
    </div>
  )
}

export default Education
