import { Component } from 'react'
import PropTypes from 'prop-types'

/**
 * GraphicsErrorBoundary - isolates optional graphics rendering failures
 * so they cannot unmount essential website content.
 */
class GraphicsErrorBoundary extends Component {
  constructor(props) {
    super(props)
    this.state = { hasError: false, error: null }
  }

  static propTypes = {
    fallbackId: PropTypes.string,
    FallbackComponent: PropTypes.elementType,
    fallbackProps: PropTypes.object,
    onError: PropTypes.func,
    resetKey: PropTypes.oneOfType([PropTypes.string, PropTypes.number]),
    children: PropTypes.node.isRequired,
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, error }
  }

  componentDidCatch(error) {
    const identifier = this.props.fallbackId || 'unknown-graphics'
    console.error(`GraphicsErrorBoundary [${identifier}]:`, error?.message || error)
    if (typeof this.props.onError === 'function') {
      this.props.onError(error)
    }
  }

  componentDidUpdate(prevProps) {
    if (this.state.hasError && prevProps.resetKey !== this.props.resetKey) {
      this.setState({ hasError: false, error: null })
    }
  }

  resetErrorBoundary = () => {
    this.setState({ hasError: false, error: null })
  }

  render() {
    if (this.state.hasError) {
      const { FallbackComponent, fallbackProps = {} } = this.props
      return FallbackComponent ? (
        <FallbackComponent
          {...fallbackProps}
          error={this.state.error}
          resetErrorBoundary={this.resetErrorBoundary}
        />
      ) : null
    }
    return this.props.children
  }
}

export default GraphicsErrorBoundary
