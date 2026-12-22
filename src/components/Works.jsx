import PropTypes from "prop-types"
import { Tilt } from "react-tilt"
import { motion } from 'framer-motion'
import { github } from "../assets"
import { Section } from "../hoc/SectionWrapper"
import { Badge, SectionHeading } from "./ui"
import { projects } from "../constants"
import { fadeIn, textVariant } from "../utils/motion"
import { openExternalUrl } from "../utils/security"

const ProjectCard = ({
  index,
  name,
  role,
  problem,
  architecture,
  highlights,
  description,
  tags,
  image,
  source_code_link,
  live_demo_link,
}) => {
  return (
    <motion.div
      variants={fadeIn("up", "spring", index % 3 * 0.5, 0.75)}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 0.1 }}
    >
      <Tilt
        options={{
          max: 45,
          scale: 1,
          speed: 450,
        }}
        className="bg-tertiary border border-[var(--color-border)] p-5 rounded-2xl gradient-border-hover sm:w-[360px] w-full flex flex-col justify-between h-full"
      >
        <div>
          <div className="relative w-full h-[230px]">
            <img
              src={image}
              alt={name}
              loading="lazy"
              className="w-full h-full object-cover rounded-2xl "
            />
            <div className="absolute inset-0 flex justify-end m-3 card-img_hover gap-2">
              {live_demo_link && (
                <button
                  type="button"
                  aria-label={`Open live demo for ${name}`}
                  onClick={() => openExternalUrl(live_demo_link)}
                  className="bg-[var(--color-accent)] w-11 h-11 rounded-full justify-center flex items-center cursor-pointer hover:bg-[var(--color-accent-hover)] transition-colors"
                >
                  <span aria-hidden="true" className="text-white text-[18px]">🌐</span>
                </button>
              )}
              <button
                type="button"
                aria-label={`Open GitHub source repository for ${name}`}
                onClick={() => openExternalUrl(source_code_link)}
                className="black-gradient w-11 h-11 rounded-full justify-center flex items-center cursor-pointer"
              >
                <img src={github} alt="" aria-hidden="true" className="w-3/4 h-3/4 object-contain" />
              </button>
            </div>
          </div>

          <div className="mt-5">
            {role && (
              <div className="mb-2">
                <Badge>{role}</Badge>
              </div>
            )}
            <h3 className="text-white font-bold text-[22px] leading-snug">{name}</h3>
            {problem && (
              <p className="mt-3 text-[var(--color-text-muted)] text-[14px] leading-relaxed">
                <span className="text-white font-semibold">Problem: </span>
                {problem}
              </p>
            )}
            {architecture && (
              <p className="mt-2 text-[var(--color-text-muted)] text-[14px] leading-relaxed">
                <span className="text-white font-semibold">Architecture: </span>
                {architecture}
              </p>
            )}
            {highlights?.length > 0 && (
              <ul className="mt-3 list-disc ml-4 space-y-1 text-[var(--color-text-muted)] text-[13px]">
                {highlights.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            )}
            {!problem && <p className="mt-2 text-secondary text-[14px]">{description}</p>}
          </div>
        </div>

        <div className="mt-4 flex flex-wrap gap-2">
          {tags.map((tag) => (
            <p key={tag.name} className={`text-[14px] ${tag.color}`}>
              #{tag.name}
            </p>
          ))}
        </div>
      </Tilt>
    </motion.div>
  )
}

ProjectCard.propTypes = {
  index: PropTypes.number.isRequired,
  name: PropTypes.string.isRequired,
  role: PropTypes.string,
  problem: PropTypes.string,
  architecture: PropTypes.string,
  highlights: PropTypes.arrayOf(PropTypes.string),
  description: PropTypes.string.isRequired,
  tags: PropTypes.arrayOf(
    PropTypes.shape({
      name: PropTypes.string.isRequired,
      color: PropTypes.string.isRequired,
    }),
  ).isRequired,
  image: PropTypes.string.isRequired,
  source_code_link: PropTypes.string.isRequired,
  live_demo_link: PropTypes.string,
}

const Works = () => {
  return (
    <Section idName="works">
      <motion.div variants={textVariant()} initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.5 }}>
        <SectionHeading subtitle="My Work" title="Projects." />
      </motion.div>
      <div className="w-full flex ">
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
      <div className="mt-20 flex flex-wrap gap-7">
        {projects.map((project, index) => (
          <ProjectCard
            key={`project-${index}`}
            index={index}
            {...project}
          />
        ))}

      </div>


    </Section>
  )
}

export default Works