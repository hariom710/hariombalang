import { BallCanvas } from "./canvas"
import { motion } from "framer-motion"
import { SectionWrapper } from "../hoc"
import { technologies } from "../constants"
import { fadeIn } from "../utils/motion"

const Tech = () => {
  return (
    <div className="relative">
      <motion.div
        variants={fadeIn("up", "spring", 0, 0.5)}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.2 }}
      >
        <p className="mb-2 text-secondary text-sm text-center">Technologies</p>
        <h2 className="text-[30px] font-semibold leading-tight tracking-tight text-white mb-6">Technology Stack</h2>
      </motion.div>

      <div className="flex flex-row flex-wrap justify-center items-center gap-6 sm:gap-8 lg:gap-10">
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

export default SectionWrapper(Tech,"tech")
