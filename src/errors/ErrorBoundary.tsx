import React from "react";
import ErrorScreen from "./ErrorScreen";

// TODO: Network error handling
// TODO: React Query error boundary integration
// TODO: UI/UX for offline mode (banner + retry rules)
// TODO: Add JS global error handler from react-native-exception-handler

type Props = {
  children: React.ReactNode;
};

type State = {
  hasError: boolean;
  error: Error | null;
};

export default class ErrorBoundary extends React.Component<Props, State> {
  constructor(props: Props) {
    super(props);
    this.state = { hasError: false, error: null };
  }

  static getDerivedStateFromError(error: Error) {
    return { hasError: true, error };
  }

  componentDidCatch(error: Error, info: React.ErrorInfo) {
    console.log("ErrorBoundary caught an error:", error, info);
    // Later: integrate Sentry or your logging service here.
  }

  reset = () => {
    this.setState({ hasError: false, error: null });
  };

  render() {
    if (this.state.hasError) {
      return <ErrorScreen onReset={this.reset} error={this.state.error} />;
    }
    return this.props.children;
  }
}
