import { Component } from 'react'
import { RefreshCw } from 'lucide-react'

export class ErrorBoundary extends Component {
  constructor(props) {
    super(props)
    this.state = { hasError: false }
  }

  static getDerivedStateFromError() {
    return { hasError: true }
  }

  componentDidCatch(error, info) {
    console.error('Portfolio UI error:', error, info)
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="container-page flex min-h-[70vh] flex-col items-start justify-center py-16">
          <p className="eyebrow">Interface error</p>
          <h1 className="mt-3 text-4xl font-extrabold tracking-[-0.04em]">Something broke on screen.</h1>
          <p className="mt-3 max-w-xl text-muted">
            The page hit an unexpected error. Reloading usually fixes it; the resume and contact
            details remain available below.
          </p>
          <div className="mt-6 flex flex-wrap gap-2.5">
            <button
              type="button"
              onClick={() => window.location.reload()}
              className="btn btn-primary"
            >
              <RefreshCw className="size-4" aria-hidden="true" />
              Reload page
            </button>
            <a href="mailto:antonywilson210@gmail.com" className="btn btn-secondary">
              Email Antony
            </a>
          </div>
        </div>
      )
    }

    return this.props.children
  }
}
