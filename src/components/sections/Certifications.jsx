import { motion } from "framer-motion"
import { styles } from "../../styles"
import { SectionWrapper } from "../../hoc"
import { certificates } from "../../constants"
import CertificateCard from "../cards/CertificateCard"

const Certifications = () => {
  return (
    <>
      <motion.div
        initial={{ opacity: 0, y: -50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.1 }}
        transition={{ type: "spring", duration: 1.25 }}
      >
        <p className={styles.sectionSubText}>What I&apos;ve earned</p>
        <h2 className={`${styles.sectionHeadText} md:text-[50px] sm:text-[45px] xs:text-[40px] text-[30px] font-semibold leading-tight tracking-tight`}>Certifications.</h2>
      </motion.div>

      <div className="w-full flex">
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.1 }}
          transition={{ duration: 1, delay: 0.1 }}
          className="mt-3 text-secondary text-[17px] max-w-3xl leading-[30px]"
        >
          Here are some of the professional certificates I have earned,
          showcasing my dedication to continuous learning and skill development
          across various domains of software engineering.
        </motion.p>
      </div>

      <div className="mt-20 flex flex-wrap justify-center items-stretch gap-6 lg:gap-8">
        {certificates.map((cert, index) => (
          <CertificateCard
            key={`certificate-${index}`}
            index={index}
            {...cert}
          />
        ))}
      </div>
    </>
  )
}

export default SectionWrapper(Certifications, "certificates")