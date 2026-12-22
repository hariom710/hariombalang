import PropTypes from 'prop-types'
import { motion } from 'framer-motion'
import { styles } from '../styles'
import { staggerContainer } from '../utils/motion'

/**
 * Shared animated section landmark wrapper providing consistent max-width
 * container spacing, horizontal overflow clipping for horizontal motion entrances,
 * and a hash anchor span for in-page and deep-link navigation.
 */
export const Section = ({ idName, children, className = '', ariaLabel }) => (
  <motion.section
    variants={staggerContainer()}
    initial="hidden"
    whileInView="show"
    viewport={{ once: true, amount: 0.05 }}
    aria-label={ariaLabel || idName}
    className={`${styles.padding} max-w-7xl mx-auto relative z-0 overflow-x-clip ${className}`.trim()}
  >
    <span className="hash-span" id={idName}>
      &nbsp;
    </span>
    {children}
  </motion.section>
)

Section.propTypes = {
  idName: PropTypes.string.isRequired,
  children: PropTypes.node.isRequired,
  className: PropTypes.string,
  ariaLabel: PropTypes.string,
}

const SectionWrapper = (Component, idName) =>
  function HOC() {
    return (
      <Section idName={idName}>
        <Component />
      </Section>
    )
  }

export default SectionWrapper
