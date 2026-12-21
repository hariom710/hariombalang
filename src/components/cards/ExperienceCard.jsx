import { VerticalTimelineElement } from "react-vertical-timeline-component"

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

export default ExperienceCard
