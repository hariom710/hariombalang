import { Component } from 'react'

// Isolates genuine WebGL/asset-load failures to a single canvas so one failed
// model or texture cannot unmount the whole portfolio. Normal rendering returns
// children directly with no extra DOM or animation changes.
export default class GraphicsErrorBoundary extends Component {
  constructor(props) {
    super(props)
    this.state = { failed: false }
  }

  static getDerivedStateFromError() {
    return { failed: true }
  }

  componentDidCatch(error) {
    console.error('3D scene failed to load:', error?.message || 'unknown error')
  }

  render() {
    if (this.state.failed) {
      return (
        <div className="w-full h-full flex items-center justify-center text-secondary text-xs text-center px-4">
          3D view unavailable
        </div>
      )
    }
    return this.props.children
  }
}
