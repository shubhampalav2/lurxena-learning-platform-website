import { Component, type ErrorInfo, type ReactNode, useEffect } from "react";
import { Navigate, useLocation, useNavigate } from "react-router-dom";
import "./ErrorBoundary.css";

type ErrorBoundaryProps = { children: ReactNode };
type ErrorBoundaryState = { error: Error | null };

class ErrorBoundary extends Component<ErrorBoundaryProps, ErrorBoundaryState> {
    state: ErrorBoundaryState = { error: null };

    static getDerivedStateFromError(error: Error): ErrorBoundaryState {
        return { error };
    }

    componentDidCatch(error: Error, info: ErrorInfo) {
        console.error("Application render error:", error, info.componentStack);
    }

    render() {
        if (this.state.error) {
            return <ErrorRedirect error={this.state.error} />;
        }

        return this.props.children;
    }
}

function ErrorRedirect({ error }: { error: Error }) {
    const navigate = useNavigate();

    useEffect(() => {
        navigate("/error", { replace: true, state: { fromApplicationError: true, message: error.message } });
    }, [error, navigate]);

    return <ErrorBoundaryPage message={error.message} />;
}

export function ErrorRoutePage() {
    const location = useLocation();
    const state = location.state as { fromApplicationError?: boolean; message?: string } | null;
    if (!state?.fromApplicationError) return <Navigate to="/" replace />;

    const message = state.message;
    return <ErrorBoundaryPage message={message} />;
}

function ErrorBoundaryPage({ message }: { message?: string }) {
    return (
        <main className="app-error-page" role="alert">
            <div className="app-error-card">
                <p className="app-error-eyebrow">APPLICATION ERROR</p>
                <h1>Something went wrong</h1>
                <p>We hit an unexpected problem while loading this page. Please try again.</p>
                {message && <details className="app-error-details"><summary>Error details</summary><pre>{message}</pre></details>}
                <button className="app-error-retry" onClick={() => window.location.reload()}>Reload page</button>
            </div>
        </main>
    );
}

export default ErrorBoundary;
