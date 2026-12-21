import { motion } from 'framer-motion'
import { styles } from "../../styles"
import { SectionWrapper } from "../../hoc"
import { projects } from "../../constants"
import { fadeIn, textVariant } from "../../utils/motion"
import ProjectCard from "../cards/ProjectCard"

const Projects = () => {
  return (
    <>

      <motion.div variants={textVariant()} initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.5 }}>
        <p className={styles.sectionSubText}>What I&apos;ve built</p>
        <h2 className={styles.sectionHeadText} >Projects.</h2>

      </motion.div>
      <div className='w-full flex '>
        <motion.p
          variants={fadeIn("", "", 0.1, 1)}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.5 }}
          className="mt-3 text-secondary text-[17px] max-w-3xl leading-[30px]"
        >
          I am a Computer Science student passionate about building scalable web applications and intelligent AI-driven systems. I specialize in full-stack development using Django, React, and modern machine learning techniques.

          I focus on creating high-performance, secure, and production-ready solutions by applying best practices such as API design, system optimization, and real-time data processing. My goal is to develop impactful applications that solve real-world problems.
        </motion.p>

      </div>
      <div className="mt-20 flex flex-wrap justify-center items-stretch gap-6 lg:gap-8">
        {projects.map((project, index) => (
          <ProjectCard
            key={`project-${index}`}
            index={index}
            {...project}
          />
        ))}

      </div>


    </>
  )
}

export default SectionWrapper(Projects, "works")