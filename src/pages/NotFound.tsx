import { useLocation } from "react-router-dom";
import { useEffect } from "react";

const NotFound = () => {
    const location = useLocation();

    useEffect(() => {
        console.error(
        "404 Error: User attempted to access non-existent route:",
        location.pathname
        );
    }, [location.pathname]);

    return (
        <div className="min-h-[60vh] flex items-center justify-center bg-portfolio-bg text-portfolio-text-primary">
        <div className="text-center">
            <h1 className="font-display text-4xl font-bold mb-4">404</h1>
            <p className="text-xl text-portfolio-text-secondary mb-4">Oops! Page not found</p>
            <a href="/" className="text-portfolio-accent-text hover:underline">
            Return to Home
            </a>
        </div>
        </div>
    );
};

export default NotFound;