import {motion} from 'framer-motion'
import { fadeIn } from '../../utils/motion'

const FeedbackCard =({index,testimonial,name,designation,company,image})=>((
  <motion.div
      variants={fadeIn("","spring",index*0.5,0.75)}
       className='bg-black-200 p-10 rounded-3xl xs:w-[320px] w-full '

     >
      <p className='text-white font-black text-[48px]'>&quot;</p>
  
    <div className='mt-1'>
    <p className='text-white tracking-wider text-[18px]' >{testimonial}</p>
    <div className='mt-7 flex justify-between items-center gap-1'>

    <div className='flex flex-1 flex-col'>
      <p className='text-white font-medium text-[16px]'>
        <div className='orange-text-gradient mt-1  '>@{name}</div>
      </p>
      <div className='hover:first-line:text-gray-400 text-secondary text-[13px]'>{designation} at </div> <div className='hover:first-line:text-green-400 text-secondary text-[13px] '> {company}</div>

    </div>
    <img
    src={image}
    alt={`feedback-by-${name}`}
    loading='lazy'
    className='w-12 h-12 rounded-full object-cover'
    
    
    />
    </div>

    </div>
    

    

  </motion.div>
))

export default FeedbackCard
