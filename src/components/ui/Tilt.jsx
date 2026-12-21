import { useRef } from 'react'
import PropTypes from 'prop-types'

// Behavior-preserving local replacement for react-tilt (which has no React 19 peer).
// Preserves max angle, hover scale and transition speed used by portfolio cards.
Tilt.propTypes = {
  options: PropTypes.shape({ max: PropTypes.number, scale: PropTypes.number, speed: PropTypes.number }),
  className: PropTypes.string,
  style: PropTypes.object,
  children: PropTypes.node,
}

export function Tilt({ options = {}, className = '', style, children, ...rest }) {
  const ref = useRef(null)
  const { max = 45, scale = 1, speed = 450 } = options

  const apply = (rx, ry) => {
    if (!ref.current) return
    ref.current.style.transform = `perspective(1000px) rotateX(${rx}deg) rotateY(${ry}deg) scale3d(${scale},${scale},${scale})`
  }

  const handleMove = (event) => {
    if (!max || !ref.current) return
    const rect = ref.current.getBoundingClientRect()
    const px = (event.clientX - rect.left) / rect.width - 0.5
    const py = (event.clientY - rect.top) / rect.height - 0.5
    apply(-py * max * 2, px * max * 2)
  }

  const handleLeave = () => apply(0, 0)

  return (
    <div
      ref={ref}
      className={className}
      style={{ transition: `transform ${speed}ms`, transformStyle: 'preserve-3d', ...style }}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      {...rest}
    >
      {children}
    </div>
  )
}
