import { useState } from 'react'
import PropTypes from 'prop-types'
import { motion } from 'framer-motion'
import { educations } from '../constants'
import { SectionHeading } from './ui'

const EducationCard = ({ edu, index, totalCount }) => {
  const [isHovered, setIsHovered] = useState(false)

  return (
    <motion.li
      initial={{ opacity: 0, x: index % 2 === 0 ? -60 : 60 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ type: 'spring', duration: 0.75, delay: 0.15 * index }}
      className="relative w-full"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {index < totalCount - 1 && (
        <motion.div
          className="absolute left-[21px] sm:left-[29px] top-[64px] sm:top-[80px] w-[3px] h-[calc(100%+20px)] z-0"
          initial={{ height: 0 }}
          whileInView={{ height: 'calc(100% + 20px)' }}
          viewport={{ once: true }}
          transition={{ duration: 1, delay: 0.5 + index * 0.3 }}
          style={{
            background: `linear-gradient(to bottom, ${edu.glowColor}, transparent)`,
          }}
        />
      )}

      <div className="flex items-start gap-3 sm:gap-5 relative z-10">
        <motion.div
          className={`edu-timeline-node flex-shrink-0 w-[44px] h-[44px] sm:w-[60px] sm:h-[60px] rounded-full bg-gradient-to-br ${edu.color} flex items-center justify-center text-xl sm:text-2xl shadow-lg relative`}
          whileHover={{ scale: 1.2, rotate: 360 }}
          transition={{ type: 'spring', stiffness: 200 }}
          animate={
            isHovered
              ? { boxShadow: `0 0 30px ${edu.glowColor}` }
              : { boxShadow: `0 0 10px ${edu.glowColor}44` }
          }
        >
          <span aria-hidden="true" className="drop-shadow-lg" style={{ WebkitTextFillColor: 'initial' }}>
            {edu.icon}
          </span>
          <motion.div
            className="absolute inset-0 rounded-full border-2"
            style={{ borderColor: edu.glowColor }}
            animate={{ scale: [1, 1.5, 1], opacity: [0.6, 0, 0.6] }}
            transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
          />
        </motion.div>

        <motion.div
          className="edu-card flex-1 min-w-0 relative overflow-hidden rounded-2xl p-[2px]"
          whileHover={{ scale: 1.02, y: -5 }}
          transition={{ type: 'spring', stiffness: 300, damping: 20 }}
        >
          <div
            className={`edu-gradient-border absolute inset-0 rounded-2xl bg-gradient-to-r ${edu.color} opacity-60`}
          />

          <div className="relative bg-tertiary rounded-2xl p-5 sm:p-8">
            <div className="edu-particles absolute inset-0 overflow-hidden rounded-2xl pointer-events-none">
              {[...Array(6)].map((_, i) => (
                <motion.div
                  key={i}
                  className="absolute w-1 h-1 rounded-full"
                  style={{
                    background: edu.glowColor,
                    left: `${15 + i * 15}%`,
                    top: `${20 + (i % 3) * 25}%`,
                  }}
                  animate={{ y: [-10, 10, -10], opacity: [0.2, 0.8, 0.2], scale: [0.5, 1.2, 0.5] }}
                  transition={{
                    duration: 2 + i * 0.5,
                    repeat: Infinity,
                    ease: 'easeInOut',
                    delay: i * 0.3,
                  }}
                />
              ))}
            </div>

            <div className="relative z-10">
              <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                <motion.h3
                  className="text-white text-[20px] sm:text-[24px] font-bold"
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.2 + index * 0.2 }}
                >
                  {edu.degree}
                </motion.h3>
                <motion.span
                  className={`edu-score-badge px-4 py-1.5 rounded-full text-sm font-bold bg-gradient-to-r ${edu.color} text-black shadow-lg`}
                  whileHover={{ scale: 1.1 }}
                  animate={{
                    boxShadow: [
                      `0 0 10px ${edu.glowColor}66`,
                      `0 0 25px ${edu.glowColor}99`,
                      `0 0 10px ${edu.glowColor}66`,
                    ],
                  }}
                  transition={{ duration: 2, repeat: Infinity }}
                >
                  {edu.score}
                </motion.span>
              </div>

              <motion.p
                className="text-secondary text-[15px] sm:text-[16px] font-semibold mb-1"
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.3 + index * 0.2 }}
              >
                {edu.field}
              </motion.p>

              <motion.p
                className="text-gray-400 text-[13px] sm:text-[14px] mb-3"
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.4 + index * 0.2 }}
              >
                <span aria-hidden="true">🏫</span> {edu.institution}
              </motion.p>

              <div className="flex flex-wrap items-center justify-between">
                <div className="flex flex-wrap gap-2">
                  {edu.highlights.map((tag, i) => (
                    <motion.span
                      key={tag}
                      className="edu-highlight-tag text-xs px-3 py-1 rounded-full bg-black-100 text-secondary border border-gray-700"
                      initial={{ opacity: 0, scale: 0 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      viewport={{ once: true }}
                      transition={{ delay: 0.5 + index * 0.2 + i * 0.1, type: 'spring' }}
                      whileHover={{ borderColor: edu.glowColor, color: '#fff' }}
                    >
                      {tag}
                    </motion.span>
                  ))}
                </div>
                <motion.span
                  className="text-xs text-[var(--color-text-muted)] mt-2 sm:mt-0 tabular-nums"
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.6 + index * 0.2 }}
                >
                  <span aria-hidden="true">📅</span> {edu.year}
                </motion.span>
              </div>
            </div>

            <motion.div
              className="edu-shimmer absolute bottom-0 left-0 h-[2px] w-full"
              style={{
                background: `linear-gradient(90deg, transparent, ${edu.glowColor}, transparent)`,
              }}
              animate={{ x: ['-100%', '100%'] }}
              transition={{ duration: 3, repeat: Infinity, ease: 'linear' }}
            />
          </div>
        </motion.div>
      </div>
    </motion.li>
  )
}

EducationCard.propTypes = {
  edu: PropTypes.shape({
    degree: PropTypes.string.isRequired,
    field: PropTypes.string.isRequired,
    institution: PropTypes.string.isRequired,
    year: PropTypes.string.isRequired,
    score: PropTypes.string.isRequired,
    icon: PropTypes.string.isRequired,
    color: PropTypes.string.isRequired,
    glowColor: PropTypes.string.isRequired,
    highlights: PropTypes.arrayOf(PropTypes.string).isRequired,
  }).isRequired,
  index: PropTypes.number.isRequired,
  totalCount: PropTypes.number.isRequired,
}

const EducationSection = () => (
  <div className="mt-28">
    <motion.div
      initial={{ opacity: 0, y: -50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.1 }}
      transition={{ type: 'spring', duration: 1.25 }}
    >
      <SectionHeading subtitle="What I have studied" title="Education." />
    </motion.div>

    <motion.p
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.1 }}
      transition={{ duration: 1, delay: 0.1 }}
      className="mt-4 text-secondary text-[16px] max-w-3xl leading-[26px] mb-12"
    >
      My academic journey from Jawahar Navodaya Vidyalaya, Washim to Yeshwantrao Chavan College of
      Engineering, Nagpur — building a strong foundation in technology and computer science.
    </motion.p>

    <ol className="flex flex-col gap-10 list-none">
      {educations.map((edu, index) => (
        <EducationCard
          key={edu.degree}
          edu={edu}
          index={index}
          totalCount={educations.length}
        />
      ))}
    </ol>

    <motion.div
      className="mt-12 flex justify-center"
      initial={{ opacity: 0, scale: 0 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true }}
      transition={{ delay: 1.2, type: 'spring', stiffness: 100 }}
    >
      <div className="edu-completion-badge relative px-8 py-3 rounded-full bg-tertiary border border-gray-700 overflow-hidden">
        <motion.div
          className="absolute inset-0 rounded-full"
          style={{
            background: 'linear-gradient(90deg, transparent, rgba(66, 133, 244, 0.15), transparent)',
          }}
          animate={{ x: ['-100%', '200%'] }}
          transition={{ duration: 3, repeat: Infinity, ease: 'linear' }}
        />
        <span
          className="relative text-sm text-gray-300 font-medium"
          style={{ WebkitTextFillColor: 'initial' }}
        >
          <span aria-hidden="true">🎯</span> Continuously learning &amp; growing
        </span>
      </div>
    </motion.div>
  </div>
)

export default EducationSection
