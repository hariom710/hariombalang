import { BallCanvas } from "../canvas"
import { motion } from "framer-motion"
import { SectionWrapper } from "../../hoc"
import { technologies } from "../../constants"
import { fadeIn } from "../../utils/motion"
import { styles } from "../../styles"

const TechStack = () => {
  return (
    <div className="relative">
      <motion.div
        variants={fadeIn("up", "spring", 0, 0.5)}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.2 }}
      >
        <p className={styles.sectionSubText}>
          What I work with
        </p>

        <h2
          className={`${styles.sectionHeadText} md:text-[50px] sm:text-[45px] xs:text-[40px] text-[30px] font-semibold leading-tight tracking-tight`}
        >
          Tech Stack.
        </h2>
      </motion.div>

      <div className="mt-6 flex flex-row flex-wrap justify-center items-center gap-6 sm:gap-8 lg:gap-10">
        {technologies.map((technology) => (
          <div
            className="w-28 h-28 flex items-center justify-center"
            key={technology.name}
          >
            <BallCanvas icon={technology.icon} />
          </div>
        ))}
      </div>
    </div>
  )
}

export default SectionWrapper(TechStack, "tech")