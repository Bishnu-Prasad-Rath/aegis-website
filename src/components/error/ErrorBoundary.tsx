import { Component, type ReactNode } from 'react';

interface ErrorBoundaryProps {
  children: ReactNode;
  /** Optional heading shown above the recovery message. */
  context?: string;
}

interface ErrorBoundaryState {
  hasError: boolean;
  error: Error | null;
}

/**
 * Class component — React 19 still requires class components for
 * getDerivedStateFromError / componentDidCatch; function components
 * cannot recover from a render error.
 *
 * Catches render errors anywhere in its subtree and renders a
 * graceful recovery UI instead of a blank page.
 */
export class ErrorBoundary extends Component<ErrorBoundaryProps, ErrorBoundaryState> {
  constructor(props: ErrorBoundaryProps) {
    super(props);
    this.state = { hasError: false, error: null };
  }

  static getDerivedStateFromError(error: Error): ErrorBoundaryState {
    return { hasError: true, error };
  }

  componentDidCatch(error: Error): void {
    // Keep this side-effect-free so it stays testable; swap for
    // console.error / Sentry / logging service in production.
    console.error('[ErrorBoundary] Uncaught render error:', error);
  }

  handleReset = (): void => {
    this.setState({ hasError: false, error: null });
  };

  render(): ReactNode {
    if (this.state.hasError) {
      return (
        <div
          role="alert"
          className="flex min-h-screen flex-col items-center justify-center gap-6 bg-base px-6 text-center"
        >
          <div className="flex items-center gap-3 font-mono text-xs text-muted uppercase tracking-widest">
            <span className="h-2 w-2 rounded-full bg-accent-amber" aria-hidden="true" />
            {this.props.context ?? 'Application error'}
          </div>
          <h1 className="text-3xl font-medium tracking-tight text-primary">
            Something broke. We caught it.
          </h1>
          <p className="max-w-md text-sm leading-relaxed text-secondary">
            An unexpected error occurred while rendering this page. The rest of the
            application is unaffected — reload to continue.
          </p>
          {import.meta.env.DEV && this.state.error && (
            <pre className="max-w-2xl overflow-auto rounded-lg border border-border bg-surface p-4 text-left font-mono text-xs text-accent-amber">
              {this.state.error.stack ?? this.state.error.message}
            </pre>
          )}
          <button
            type="button"
            onClick={this.handleReset}
            className="rounded-full bg-primary px-6 py-2.5 text-sm font-medium text-base transition-colors hover:bg-secondary outline-none focus-visible:ring-2 focus-visible:ring-primary"
          >
            Try again
          </button>
        </div>
      );
    }

    return this.props.children;
  }
}