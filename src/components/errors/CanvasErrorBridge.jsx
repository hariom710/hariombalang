import { Component } from 'react'
import PropTypes from 'prop-types'

/**
 * CanvasErrorBridge - catches errors thrown inside React Three Fiber's
 * reconciler without rendering HTML DOM nodes inside a Three.js scene.
 * Notifies the outer DOM wrapper via onError so a DOM fallback can render.
 */
class CanvasErrorBridge extends Component {
  constructor(props) {
    super(props)
    this.state = { hasError: false }
  }

  static propTypes = {
    fallbackId: PropTypes.string,
    onError: PropTypes.func,
    children: PropTypes.node.isRequired,
  }

  static getDerivedStateFromError() {
    return { hasError: true }
  }

  componentDidCatch(error) {
    const identifier = this.props.fallbackId || 'r3f-canvas'
    console.error(`CanvasErrorBridge [${identifier}]:`, error?.message || error)
    if (typeof this.props.onError === 'function') {
      this.props.onError(error)
    }
  }

  render() {
    if (this.state.hasError) {
      return null
    }
    return this.props.children
  }
}

export default CanvasErrorBridge
