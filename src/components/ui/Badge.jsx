import PropTypes from 'prop-types'

/**
 * Compact high-contrast pill tag with tabular numerals for credentials,
 * skills, and metadata labels.
 */
const Badge = ({ className = '', children, ...props }) => (
  <span
    className={`inline-flex items-center rounded-full px-3 py-1 text-[13px] font-medium tabular-nums bg-[var(--color-surface)] text-[var(--color-text-muted)] border border-[var(--color-border)] ${className}`.trim()}
    {...props}
  >
    {children}
  </span>
)

Badge.propTypes = {
  className: PropTypes.string,
  children: PropTypes.node.isRequired,
}

export default Badge
