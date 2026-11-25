import { Link, useLocation } from "react-router-dom";
import { useEffect } from "react";
import { ArrowUpRight } from "lucide-react";
import { CALENDLY } from "@/site/components/case/Case";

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
    <div className="cx nf">
      <h1 className="nf__code">404</h1>
      <p className="nf__text">Page not found.</p>
      <div className="nf__actions">
        <Link to="/case-studies" className="btn-line cx-btn-line">See the case studies</Link>
        <a href={CALENDLY} target="_blank" rel="noopener noreferrer" className="cx-btn">
          Book a call <ArrowUpRight aria-hidden="true" />
        </a>
      </div>
    </div>
  );
};

export default NotFound;
