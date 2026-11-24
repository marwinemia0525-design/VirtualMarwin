import { Link, useLocation } from "react-router-dom";
import { useEffect } from "react";

const NotFound = () => {
  const location = useLocation();

  useEffect(() => {
    console.error("404 Error: User attempted to access non-existent route:", location.pathname);
    const prevTitle = document.title;
    const prevDesc = document.querySelector('meta[name="description"]')?.getAttribute("content");
    document.title = "Page Not Found | Automate With Marwin";
    document
      .querySelector('meta[name="description"]')
      ?.setAttribute("content", "The page you're looking for doesn't exist. Return to Automate With Marwin's homepage.");
    return () => {
      document.title = prevTitle;
      if (prevDesc) document.querySelector('meta[name="description"]')?.setAttribute("content", prevDesc);
    };
  }, [location.pathname]);

  return (
    <div className="flex min-h-[70svh] items-center justify-center px-6">
      <div className="text-center">
        <h1 className="mb-4 text-4xl font-bold">404</h1>
        <p className="mb-6 text-lg text-muted-foreground">Page not found.</p>
        <div className="flex flex-wrap justify-center gap-3">
          <Link to="/#work" className="btn-line">See the case studies</Link>
          <a href="https://calendly.com/marwinemia0525/30min" target="_blank" rel="noopener noreferrer" className="btn-line">Book a call</a>
        </div>
      </div>
    </div>
  );
};

export default NotFound;
