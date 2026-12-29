import { Component, ErrorInfo, ReactNode } from "react";

type Props = {
  children: ReactNode;
  onError?: () => void;
};

export class ModelErrorBoundary extends Component<Props, { failed: boolean }> {
  state = { failed: false };

  static getDerivedStateFromError() {
    return { failed: true };
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    console.error("3D model failed to load:", error, info.componentStack);
    this.props.onError?.();
  }

  render() {
    return this.state.failed ? null : this.props.children;
  }
}

export default ModelErrorBoundary;
