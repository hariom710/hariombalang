import {motion} from 'framer-motion'
import { usePrefersReducedMotion } from '../utils/usePrefersReducedMotion'
import { styles } from '../styles'
import { ComputersCanvas } from './canvas'
import { SectionWrapper } from '../hoc'
import { Typewriter } from 'react-simple-typewriter'

const Hero = () => {
  const reduceMotion = usePrefersReducedMotion()
  return (
 <section className='relative w-full h-screen mx-auto'>
  <div className={`${styles.paddingX} absolute inset-0 top-[120px] max-w-7xl mx-auto flex flex-row items-start gap-5`}>
    <div className='flex flex-col justify-center items-center mt-5'>
      <div className='w-6 h-6 rounded-full bg-[#915eff]'/>
        <div className='w-1 sm:h-80 h-40 violet-gradient'/>

        </div>
        
        <div > 
          <h1 className={`${styles.heroHeadText} text-white`}>Hi, I'm <span className='text-[#915eff]'>Hariom</span> — Software Engineer</h1>
           
          <p className={`${styles.heroSubText} mt-2 text-white-100`}>
            <span>
              {reduceMotion ? (
                'Django Developer'
              ) : (
                <Typewriter
                  words={['Django Developer','Ethical Hacker','Python Developer','.Net Developer','ML Engineer', 'Cloud & DevOps Engineer','Learner']}
                  loop={true}
                  typeSpeed={90}
                  deleteSpeed={50}
                  delaySpeed={1500}
                />
              )}
            </span>
          </p>
          </div>
         
      </div>
       
      <ComputersCanvas />
      <div className='absolute xs:bottom-10 bottom-32 w-full flex justify-center items-center'>
        <a href='#about' aria-label='Scroll to About section'>
          <div className='w-[35px] h-[64px] rounded-3xl border-4 border-secondary flex justify-center items-start p-2'>
            <motion.div
              animate={{
                y: [0, 24, 0],
              }}
              transition={{
                duration: 1.5,
                repeat: Infinity,
                repeatType: "loop",
              }}
              className='w-3 h-3 rounded-full bg-secondary mb-1'
            />
          </div>
        </a>
      </div>
      

       <div className='absolute right-0 top-0 flex flex-col items-end gap-4 pt-4'>
        <a
          href='https://drive.google.com/file/d/1TuRVhUbJ5A7uhiCzmYMH6hK_aVup206Y/view?usp=sharing'
          target='_blank'
          rel='noopener noreferrer'
          className='bg-[var(--color-action-primary)] text-white px-4 py-2 rounded-full text-[14px] font-medium hover:bg-[var(--color-action-primary-hover)] transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-border-focus)]'
          aria-label='Resume'
        >
          Resume
        </a>
        <a
          href='#contact'
          className='bg-[var(--color-action-secondary)] text-white px-4 py-2 rounded-full text-[14px] font-medium hover:bg-[var(--color-action-secondary-hover)] transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-border-focus)]'
          aria-label='Contact'
        >
          Contact
        </a>
      </div>
      
 </section>
  )
}

export default SectionWrapper(Hero,"hero")