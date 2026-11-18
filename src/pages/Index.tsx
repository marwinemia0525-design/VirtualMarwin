import { lazy, Suspense } from "react";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import FeaturedCaseStudy from "@/components/FeaturedCaseStudy";

// Phase 1 redesign: AnimatedBackground, Reveal, Automations, Experience,
// AdditionalCertifications and ToolsPlatforms are unmounted, not deleted.
// Nothing here starts at opacity 0: every section is visible on first paint.
const About = lazy(() => import("@/components/About"));
const Certifications = lazy(() => import("@/components/Certifications"));
const Testimonials = lazy(() => import("@/components/Testimonials"));
const Contact = lazy(() => import("@/components/Contact"));
const Footer = lazy(() => import("@/components/Footer"));

const Index = () => {
  return (
    <div className="min-h-screen relative">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:top-2 focus:left-2 focus:z-50 focus:bg-card focus:text-foreground focus:px-4 focus:py-2 focus:rounded"
      >
        Skip to content
      </a>
      <Navbar />
      <main id="main">
        <Hero />
        <FeaturedCaseStudy />
        <Suspense fallback={null}>
          <About />
          <Certifications />
          <Testimonials />
          <Contact />
        </Suspense>
      </main>
      <Suspense fallback={null}>
        <Footer />
      </Suspense>
    </div>
  );
};

export default Index;
