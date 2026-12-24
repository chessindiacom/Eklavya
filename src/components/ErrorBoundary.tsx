import { Component, type ErrorInfo, type ReactNode } from 'react';
import { OWNER } from '../data/siteData';

interface ErrorBoundaryProps {
  children: ReactNode;
}

interface ErrorBoundaryState {
  hasError: boolean;
  errorMessage: string;
}

export class ErrorBoundary extends Component<ErrorBoundaryProps, ErrorBoundaryState> {
  state: ErrorBoundaryState = {
    hasError: false,
    errorMessage: '',
  };

  static getDerivedStateFromError(error: Error): ErrorBoundaryState {
    return {
      hasError: true,
      errorMessage: error.message || 'An unexpected error occurred.',
    };
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    console.error('App error boundary caught:', error, info.componentStack);
  }

  handleReload = () => {
    this.setState({ hasError: false, errorMessage: '' });
    if (typeof window !== 'undefined') {
      window.location.reload();
    }
  };

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen flex items-center justify-center bg-[#F6F6F4] text-[#111315] p-6">
          <div className="max-w-md w-full rounded-2xl bg-white border border-[#E2E2DE] p-8 space-y-5 text-center">
            <h1 className="font-display text-2xl font-bold tracking-tight">
              Something went wrong while loading
            </h1>
            <p className="text-sm text-[#52555A] leading-relaxed">
              {this.state.errorMessage}
            </p>
            <div className="flex flex-col sm:flex-row gap-3 justify-center pt-1">
              <button
                type="button"
                onClick={this.handleReload}
                className="px-5 py-2.5 rounded-lg bg-[#1D4ED8] text-white text-sm font-semibold hover:bg-[#1E40AF] transition-colors cursor-pointer"
              >
                Reload Page
              </button>
              <a
                href={`https://wa.me/${OWNER.whatsappInternational}`}
                target="_blank"
                rel="noopener noreferrer"
                className="px-5 py-2.5 rounded-lg border border-[#DCDCD7] text-[#111315] text-sm font-semibold hover:bg-[#F6F6F4] transition-colors"
              >
                WhatsApp Support
              </a>
            </div>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
