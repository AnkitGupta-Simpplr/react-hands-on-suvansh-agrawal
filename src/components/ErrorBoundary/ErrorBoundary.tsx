import React, { Component, ErrorInfo, ReactNode } from "react";

interface ErrorBoundaryProps {
  children: ReactNode;
}

interface ErrorBoundaryState {
  hasError: boolean;
}

class ErrorBoundary extends Component<ErrorBoundaryProps, ErrorBoundaryState> {
  constructor(props: ErrorBoundaryProps) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError(_: Error): ErrorBoundaryState {
    // TODO: Update state so the next render shows the fallback UI.
    return { hasError: true };
  }

  // TODO: Log the error to an error reporting service

  render() {
    if (this.state.hasError) {
      // TODO: Render any custom fallback UI
      return "";
    }

    return this.props.children;
  }
}

export default ErrorBoundary;
