import { Component } from "react";
import NotFound from "../pages/NotFound";

function isNetworkError(error) {
  if (typeof navigator !== "undefined" && !navigator.onLine) {
    return true;
  }
  const message = String(error?.message || error || "").toLowerCase();
  return (
    message.includes("failed to fetch") ||
    message.includes("dynamically imported module") ||
    message.includes("loading chunk") ||
    message.includes("networkerror") ||
    message.includes("network error")
  );
}

export default class RouteErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, error: null };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, error };
  }

  handleRetry = () => {
    this.setState({ hasError: false, error: null });
  };

  render() {
    if (this.state.hasError) {
      const mode = isNetworkError(this.state.error) ? "offline" : "not-found";
      return <NotFound mode={mode} onRetry={this.handleRetry} />;
    }

    return this.props.children;
  }
}
