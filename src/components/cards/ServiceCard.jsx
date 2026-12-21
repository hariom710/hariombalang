import { motion } from 'framer-motion'
import { Tilt } from "../ui/Tilt"
import { fadeIn } from "../../utils/motion"
import { usePrefersReducedMotion } from "../../utils/usePrefersReducedMotion"

const ServiceCard =({index,title,icon}) =>{
  const reduceMotion = usePrefersReducedMotion();
  return (
    <Tilt
      className="xs:w-[260px] w-full"
      options={{
        max: reduceMotion ? 0 : 45,
        scale: 1,
        speed: 450,
      }}
    >
      <motion.div variants={fadeIn("right","spring",0.5 * index,0.7)} className='w-full rounded-2xl p-8 bg-tertiary shadow-lg transition-all hover:shadow-xl hover:-translate-y-1 cursor-pointer'>
        <div className='flex flex-col items-start gap-4'>
            <img src={icon} alt={title} className='w-14 h-14 object-contain mb-3' loading='lazy'/>
            <h3 className='text-gray-100 hover:first-letter:text-orange-500 text-xl font-bold font-mono text-center'>
             {title}
            </h3>
        </div>
      </motion.div>

    </Tilt>
  )
}

export default ServiceCard
