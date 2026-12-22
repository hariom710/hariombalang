import PropTypes from 'prop-types'

/**
 * Tokenized surface container enforcing consistent 16px border radius and
 * disciplined single-border surface hierarchy across cards.
 */
const Card = ({ as = 'div', className = '', children, ...props }) => {
  const Component = as

  return (
    <Component
      className={`bg-[var(--color-surface-card)] border border-[var(--color-border)] rounded-[var(--radius-card)] shadow-[var(--shadow-card)] ${className}`.trim()}
      {...props}
    >
      {children}
    </Component>
  )
}

Card.propTypes = {
  as: PropTypes.elementType,
  className: PropTypes.string,
  children: PropTypes.node.isRequired,
}

export default Card
