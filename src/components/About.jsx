import PropTypes from 'prop-types'
import { Tilt } from 'react-tilt'
import { motion } from 'framer-motion'
import { services } from '../constants'
import { fadeIn, textVariant } from '../utils/motion'
import { Section } from '../hoc/SectionWrapper'
import { SectionHeading } from './ui'
import EducationSection from './EducationSection'

const ServiceCard = ({ index, title, icon }) => (
  <Tilt
    options={{
      max: 45,
      scale: 1,
      speed: 450,
    }}
    className="xs:w-[250px] w-full"
  >
    <motion.div
      variants={fadeIn('right', 'spring', 0.5 * index, 0.7)}
      className="w-full green-pink-gradient p-[1px] rounded-[20px] shadow-card"
    >
      <div className="bg-tertiary rounded-[40px] py-5 px-12 min-h-[280px] flex justify-evenly items-center flex-col">
        <img src={icon} alt={title} className="w-16 h-16 object-contain" loading="lazy" />
        <h3 className="text-gray-100 hover:first-letter:text-orange-500 px-1 py-2 rounded-full text-[20px] font-bold font-mono text-center">
          {title}
        </h3>
      </div>
    </motion.div>
  </Tilt>
)

ServiceCard.propTypes = {
  index: PropTypes.number.isRequired,
  title: PropTypes.string.isRequired,
  icon: PropTypes.string.isRequired,
}

const About = () => (
  <Section idName="about">
    <motion.div variants={textVariant()}>
      <SectionHeading subtitle="Introduction" title="Overview." />
    </motion.div>

    <motion.p
      variants={fadeIn(' ', ' ', 0.1, 1)}
      className="mt-3 text-[17px] max-w-3xl leading-[28px] text-gray-200"
    >
      I am Hariom Balang, a B.Tech Computer Technology undergraduate and Trainee Analyst at Capgemini,
      focused on backend systems, full-stack web engineering, and applied machine learning. I build
      scalable REST services with Python, Django, C#/.NET, and modern React interfaces backed by SQL
      and data-driven ML pipelines, pairing clean engineering architecture with continuous problem
      solving across competitive programming and cloud platforms.
    </motion.p>

    <div className="mt-16 sm:mt-20 flex flex-wrap justify-center sm:justify-start gap-8 sm:gap-10">
      {services.map((service, index) => (
        <ServiceCard key={service.title} index={index} {...service} />
      ))}
    </div>

    <EducationSection />
  </Section>
)

export default About
