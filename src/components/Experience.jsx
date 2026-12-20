import { motion } from "framer-motion"
import { usePrefersReducedMotion } from "../utils/usePrefersReducedMotion"
import { VerticalTimeline, VerticalTimelineElement } from "react-vertical-timeline-component"
import { styles } from "../styles"
import { experiences } from "../constants"
import { SectionWrapper } from "../hoc"
import { textVariant } from "../utils/motion"
import 'react-vertical-timeline-component/style.min.css'
import { Tilt } from "./Tilt"

const ExperienceCard =({experience})=>{
  return (
  <VerticalTimelineElement  contentStyle={{ background :'#1d1836', color:'#fff'}}
                            contentArrowStyle={{borderRight :'7px solid #232631'}}
                            
     date={experience.date}
     iconStyle={{background:experience.iconBg}}
     icon={
      
      <div className=" flex justify-center items-center w-full h-full">
        


        <img src={experience.icon}
        alt={experience.company_name}
        loading="lazy"
        decoding="async"
        className="w-[80%] h-[80%] object-contain rounded-full border-2 border-gray-700"
        />
      </div>
     } >

      <div>
        <h3 className="text-white text-[22px] font-bold blue-text-gradient" >{experience.title}</h3>
        <p className=" text-secondary text-[15px] font-medium" style={{margin :0}}> {experience.company_name}</p>
        
      </div>


      <ul className="mt-4 list-disc ml-4 space-y-1.5">
        {experience.points.map((point,index)=>(
        
        <li 
            key={`experience-point-${index}`} 
            className="text-white-100 text-[13px] leading-relaxed pl-2">
          {point}
        </li>
       ) )}
      </ul>
      
  </VerticalTimelineElement>

  )
}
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
