"use client";

import * as React from "react";
import { AlertTriangle, RefreshCw } from "lucide-react";
import { GlassCard } from "@/components/ui/glass-card";
import { Button } from "@/components/ui/button";

interface ErrorBoundaryState {
  hasError: boolean;
  error: Error | null;
}

interface ErrorBoundaryProps {
  children: React.ReactNode;
  fallback?: React.ReactNode;
}

export class ErrorBoundary extends React.Component<ErrorBoundaryProps, ErrorBoundaryState> {
  state: ErrorBoundaryState = { hasError: false, error: null };

  static getDerivedStateFromError(error: Error): ErrorBoundaryState {
    return { hasError: true, error };
  }

  componentDidCatch(error: Error, errorInfo: React.ErrorInfo) {
    console.error("[ErrorBoundary] Caught error:", error, errorInfo);
  }

  handleRetry = () => {
    this.setState({ hasError: false, error: null });
  };

  render() {
    if (this.state.hasError) {
      if (this.props.fallback) {
        return this.props.fallback;
      }

      return (
        <GlassCard variant="strong" className="flex min-h-[300px] items-center justify-center p-8 text-center">
          <div className="space-y-4 max-w-md">
            <AlertTriangle className="mx-auto h-12 w-12 text-[var(--nexora-accent)]" aria-hidden="true" />
            <h2 className="font-display text-xl font-bold text-[var(--nexora-text)]">Something went wrong</h2>
            <p className="text-sm text-[var(--nexora-muted)]">
              {process.env.NODE_ENV === "production"
                ? "An unexpected error occurred. Please try again."
                : (this.state.error?.message ?? "An unexpected error occurred. Please try again.")}
            </p>
            <Button variant="primary" size="md" onClick={this.handleRetry}>
              <RefreshCw className="h-4 w-4" aria-hidden="true" />
              Try Again
            </Button>
          </div>
        </GlassCard>
      );
    }

    return this.props.children;
  }
}