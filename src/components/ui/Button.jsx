import PropTypes from 'prop-types'

const VARIANT_CLASSES = {
  primary:
    'bg-[var(--color-accent)] hover:bg-[var(--color-accent-hover)] text-white shadow-sm',
  secondary:
    'bg-[var(--color-surface)] hover:bg-[var(--color-surface-elevated)] text-[var(--color-text)] border border-[var(--color-border-strong)]',
  ghost:
    'bg-transparent hover:bg-[var(--color-surface)] text-[var(--color-text)]',
}

const SIZE_CLASSES = {
  sm: 'px-4 py-2 text-[14px] min-h-[36px]',
  md: 'px-5 py-2.5 text-[15px] min-h-[44px]',
  lg: 'px-7 py-3 text-[16px] min-h-[48px]',
}

/**
 * Token-backed Button / link-CTA primitive supporting accessible contrast,
 * focus-visible outlines, and uniform spacing across interactive actions.
 */
const Button = ({
  as = 'button',
  variant = 'primary',
  size = 'md',
  className = '',
  children,
  ...props
}) => {
  const Component = as
  const variantCls = VARIANT_CLASSES[variant] || VARIANT_CLASSES.primary
  const sizeCls = SIZE_CLASSES[size] || SIZE_CLASSES.md

  return (
    <Component
      className={`inline-flex items-center justify-center gap-2 rounded-full font-medium transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-focus)] disabled:opacity-50 disabled:cursor-not-allowed ${variantCls} ${sizeCls} ${className}`.trim()}
      {...props}
    >
      {children}
    </Component>
  )
}

Button.propTypes = {
  as: PropTypes.oneOf(['button', 'a']),
  variant: PropTypes.oneOf(['primary', 'secondary', 'ghost']),
  size: PropTypes.oneOf(['sm', 'md', 'lg']),
  className: PropTypes.string,
  children: PropTypes.node.isRequired,
}

export default Button
