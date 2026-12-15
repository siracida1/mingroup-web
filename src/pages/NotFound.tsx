import { useLocation } from "react-router-dom";
import { useEffect } from "react";

const NotFound = () => {
  const location = useLocation();

  useEffect(() => {
    console.error("404 Error: User attempted to access non-existent route:", location.pathname);
  }, [location.pathname]);

  return (
    <div className="flex min-h-screen items-center justify-center bg-white dark:bg-black px-6">
      <div className="text-center">
        <h1 className="mb-4 text-6xl font-semibold tracking-tight text-[#1d1d1f] dark:text-white">404</h1>
        <p className="mb-6 text-xl text-[#6e6e73] dark:text-[#a1a1a6]">Oops! Page not found</p>
        <a
          href="/"
          className="inline-flex items-center justify-center rounded-full bg-[#0071e3] hover:bg-[#0077ED] text-white px-6 py-3 text-sm font-medium transition-all duration-300 hover:scale-[1.02] active:scale-[0.98]"
        >
          Return to Home
        </a>
      </div>
    </div>
  );
};

export default NotFound;
