import { motion } from 'framer-motion'
import { styles } from '../../styles'
import { services } from '../../constants'
import { fadeIn, textVariant } from '../../utils/motion'
import { SectionWrapper } from '../../hoc'
import ServiceCard from '../cards/ServiceCard'
import Education from './Education'

const About = () => {
  return (
  <>
  <motion.div variants={textVariant()}>
    <p className={styles.sectionSubText}>Get to know me</p>
    <h2 className={`${styles.sectionHeadText} md:text-[50px] sm:text-[45px] xs:text-[40px] text-[30px] font-semibold leading-tight tracking-tight`}>Overview.</h2>
  </motion.div>

  <motion.p variants={fadeIn("normal","normal",0.1,1)}
    className='mt-3 text-[17px] leading-relaxed max-w-2xl text-gray-200'>
    I am Hariom Balang, I am dedicated to creating innovative and efficient software solutions. With a strong foundation in multiple programming languages and development methodologies, I have a proven track record of delivering high-quality code and successful projects. My expertise in both front-end and back-end development enables me to design seamless user experiences and robust system architectures. I am an enthusiastic collaborator, adept at working in cross-functional teams to transform complex ideas into practical and scalable applications. A keen problem solver and continuous learner, I stay up-to-date with the latest technologies to drive continuous improvement in my work. I am passionate about leveraging my skills and creativity to make a positive impact in the digital landscape.

</motion.p>

<div className='mt-20 flex flex-wrap justify-center items-stretch gap-6 sm:gap-8'>
  {services.map((service,index)=>(
    <ServiceCard key={service.title} index={index} {...service} />

  ))}

</div>

{/* ========== EDUCATION SECTION ========== */}
<Education />

  </>
  )
}

export default SectionWrapper(About,"about")
