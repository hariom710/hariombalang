import PropTypes from 'prop-types'
import { styles } from '../../styles'

/**
 * Consistent section title header applying Phase 08 type hierarchy and
 * balanced heading wrapping.
 */
const SectionHeading = ({ subtitle, title, className = '' }) => (
  <div className={className}>
    {subtitle && <p className={styles.sectionSubText}>{subtitle}</p>}
    <h2 className={styles.sectionHeadText}>{title}</h2>
  </div>
)

SectionHeading.propTypes = {
  subtitle: PropTypes.string,
  title: PropTypes.string.isRequired,
  className: PropTypes.string,
}

export default SectionHeading
