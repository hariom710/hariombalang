import { motion } from "framer-motion"
import { usePrefersReducedMotion } from "../../utils/usePrefersReducedMotion"
import { VerticalTimeline } from "react-vertical-timeline-component"
import { styles } from "../../styles"
import { experiences } from "../../constants"
import { SectionWrapper } from "../../hoc"
import { textVariant } from "../../utils/motion"
import 'react-vertical-timeline-component/style.min.css'
import { Tilt } from "../ui/Tilt"
import ExperienceCard from "../cards/ExperienceCard"

const Experience = () => {
  const reduceMotion = usePrefersReducedMotion()
  return (
    <>
    
    <motion.div variants={textVariant()}>
    <Tilt
      options={{
        max: reduceMotion ? 0 : 45,
        scale:1,
        speed:450
      }}  className="bg-none p-4  sm:w-[360px] w-full"
      >
    <p className={styles.sectionSubText}>Where I&apos;ve worked</p>
    <h2 className={`${styles.sectionHeadText} md:text-[50px] sm:text-[45px] xs:text-[40px] text-[30px] font-semibold leading-tight tracking-tight`}>Experience.</h2>
    </Tilt>

    </motion.div>
    <div className="mt-20 flex flex-col  ">
      <VerticalTimeline lineColor={' #e580ff'} >
          {experiences.map((experience,index) =>(
            <ExperienceCard key={index} experience={experience} />

         ) )}

      </VerticalTimeline>

    </div>
    </>

  )
}




export default  SectionWrapper(Experience,"work")
