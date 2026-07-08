import React, { Component, ErrorInfo, ReactNode } from 'react'

interface Props {
  children: ReactNode
}

interface State {
  hasError: boolean
  error: Error | null
}

export default class ErrorBoundary extends Component<Props, State> {
  public state: State = {
    hasError: false,
    error: null
  }

  public static getDerivedStateFromError(error: Error): State {
    return { hasError: true, error }
  }

  public componentDidCatch(error: Error, errorInfo: ErrorInfo) {
    console.error('Uncaught error in AstroVeda app:', error, errorInfo)
  }

  public render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen flex items-center justify-center p-8 bg-[#04020d]" style={{ fontFamily: 'system-ui, sans-serif' }}>
          <div className="max-w-md w-full glass-card p-8 rounded-xl border border-gold-glow/20 text-center relative overflow-hidden">
            {/* Background blur decorative element */}
            <div className="absolute -top-12 -left-12 w-24 h-24 bg-gold-glow/5 rounded-full blur-xl pointer-events-none" />
            <div className="absolute -bottom-12 -right-12 w-24 h-24 bg-indigo-500/5 rounded-full blur-xl pointer-events-none" />
            
            <div className="text-gold-glow text-4xl mb-4">✶</div>
            <h1 className="font-serif text-2xl font-semibold text-[#f0eaf8] mb-3">Something Went Astray</h1>
            <p className="text-[#8a7fa8] text-sm mb-6 leading-relaxed">
              The cosmic alignment encountered a minor disturbance. Our astrologers have been notified.
            </p>
            
            {import.meta.env.DEV && this.state.error && (
              <pre className="text-left bg-black/40 border border-white/5 rounded-md p-4 mb-6 text-xs overflow-x-auto text-[#f87171] max-h-40 font-mono">
                {this.state.error.toString()}
              </pre>
            )}

            <button 
              onClick={() => window.location.reload()}
              className="btn-gold px-6 py-2.5 rounded-sm text-sm font-semibold tracking-wide w-full"
            >
              Align Cosmos (Reload)
            </button>
          </div>
        </div>
      )
    }

    return this.props.children
  }
}
