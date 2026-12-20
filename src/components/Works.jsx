import { Tilt } from "./Tilt"
import { usePrefersReducedMotion } from "../utils/usePrefersReducedMotion"
import { motion } from 'framer-motion'
import { styles } from "../styles"
import { github } from "../assets"
import { SectionWrapper } from "../hoc"
import { projects } from "../constants"
import { fadeIn, textVariant } from "../utils/motion"




const ProjectCard = ({ index, name, description, tags, image, source_code_link, live_demo_link }) => {
  const reduceMotion = usePrefersReducedMotion()
  return (
    <motion.div
      variants={fadeIn("up", "spring", index % 3 * 0.5, 0.75)}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 0.1 }}
    >      <Tilt
      options={{
        max: reduceMotion ? 0 : 45,
        scale: 1,
        speed: 450
      }}
      className="bg-[var(--color-bg-tertiary)]  p-5 rounded-2xl gradient-border-hover flex-initial basis-full max-w-[380px] min-w-0 sm:flex-initial sm:basis-[calc((100%-24px)/2)] lg:flex-initial lg:basis-[calc((100%-48px)/3)]"
    >
        <div className="relative w-full h-[230px]">
          <img
            src={image}
            alt={name}
            loading="lazy"
            decoding="async"
            className="w-full h-full object-cover rounded-2xl " />
          <div className="absolute inset-0 flex justify-end m-3 card-img_hover gap-2">
            {live_demo_link && (
              <div onClick={() => window.open(live_demo_link, "_blank", "noopener,noreferrer")} className="bg-[var(--color-border-focus)] w-10 h-10 rounded-full justify-center flex items-center cursor-pointer hover:bg-[#7a4ad4] transition-colors">
                <span className="text-white text-[18px]">🌐</span>
              </div>
            )}
            <div onClick={() => window.open(source_code_link, "_blank", "noopener,noreferrer")} className="black-gradient w-10 h-10 rounded-full justify-center flex items-center cursor-pointer">

              <img src={github} alt="github" loading="lazy" decoding="async" className="w-3/4 h-3/4 object-contain" />

            </div>
          </div>

        </div>

        <div className="mt-5">
          <h3 className="text-white font-bold text-[24px] ">{name}</h3>
          <p className="mt-2 text-secondary text-[14px]">{description}</p>
        </div>

        <div className="mt-4 flex flex-wrap gap-2">
          {tags.map((tag) => (
            <p key={tag.name} className={`text-[14px] ${tag.color}`}>
              #{tag.name}
            </p>
          )
          )}

        </div>

      </Tilt>

    </motion.div>
  )

}

const Works = () => {
  return (
    <>

      <motion.div variants={textVariant()} initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.5 }}>
        <p className={styles.sectionSubText}>My Work</p>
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

export default SectionWrapper(Works, "works")