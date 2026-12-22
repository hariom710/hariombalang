import PropTypes from 'prop-types'

const TONE_CLASSES = {
  success: 'bg-emerald-950/60 border-[var(--color-success)]/40 text-[var(--color-success)]',
  error: 'bg-red-950/60 border-[var(--color-error)]/40 text-[var(--color-error)]',
  info: 'bg-sky-950/60 border-[var(--color-info)]/40 text-[var(--color-info)]',
}

/**
 * Accessible inline status banner using ARIA live roles (alert for errors,
 * polite status for confirmations) with high-contrast semantic tokens.
 */
const StatusBanner = ({ tone = 'info', className = '', children, ...props }) => {
  const isError = tone === 'error'
  const toneCls = TONE_CLASSES[tone] || TONE_CLASSES.info

  return (
    <div
      role={isError ? 'alert' : 'status'}
      aria-live={isError ? 'assertive' : 'polite'}
      className={`rounded-[var(--radius-input)] border px-4 py-3 text-[14px] font-medium ${toneCls} ${className}`.trim()}
      {...props}
    >
      {children}
    </div>
  )
}

StatusBanner.propTypes = {
  tone: PropTypes.oneOf(['success', 'error', 'info']),
  className: PropTypes.string,
  children: PropTypes.node.isRequired,
}

export default StatusBanner
