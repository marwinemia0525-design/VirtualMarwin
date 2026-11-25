import { BrowserRouter, Routes, Route } from "react-router-dom";
import RouteProgress from "@/components/RouteProgress";
import { lazy, Suspense, type ReactNode } from "react";
import { AppShell } from "@/site/app/AppShell";
import { HomePage } from "@/site/features/home/HomePage";
const CaseStudiesPage = lazy(() => import("@/site/features/pages/CaseStudiesPage"));
const ServicesPage = lazy(() => import("@/site/features/pages/ServicesPage"));
const TestimonialsPage = lazy(() => import("@/site/features/pages/TestimonialsPage"));
const AboutPage = lazy(() => import("@/site/features/pages/AboutPage"));
const ContactPage = lazy(() => import("@/site/features/pages/ContactPage"));
const NotFound = lazy(() => import("./pages/NotFound"));
const RoiCalculator = lazy(() => import("./pages/RoiCalculator"));
const CaseStudyDwinVideo = lazy(() => import("./pages/CaseStudyDwinVideo"));
const CaseStudyReceptionist = lazy(() => import("./pages/CaseStudyReceptionist"));
const CaseStudyHealthcareFrontDesk = lazy(() => import("./pages/CaseStudyHealthcareFrontDesk"));
const CaseStudyContentPipeline = lazy(() => import("./pages/CaseStudyContentPipeline"));
const CaseStudyEcommerceReconciliation = lazy(() => import("./pages/CaseStudyEcommerceReconciliation"));
const CaseStudyInvoiceReconciliation = lazy(() => import("./pages/CaseStudyInvoiceReconciliation"));
const CaseStudyVapiGhlSync = lazy(() => import("./pages/CaseStudyVapiGhlSync"));

/** Old-style pages (case studies, ROI, 404): their Tailwind base rules are scoped to .legacy. */
const Legacy = ({ children }: { children: ReactNode }) => (
  <div className="legacy">
    <Suspense fallback={<RouteProgress />}>{children}</Suspense>
  </div>
);

/** The site pages that took over the old Home sections: lazy, so Home's bundle stays small. */
const Page = ({ children }: { children: ReactNode }) => <Suspense fallback={<RouteProgress />}>{children}</Suspense>;

const App = () => (
        <BrowserRouter>
          <Routes>
            <Route element={<AppShell />}>
            <Route path="/" element={<HomePage />} />
            <Route path="/case-studies" element={<Page><CaseStudiesPage /></Page>} />
            <Route path="/services" element={<Page><ServicesPage /></Page>} />
            <Route path="/testimonials" element={<Page><TestimonialsPage /></Page>} />
            <Route path="/about" element={<Page><AboutPage /></Page>} />
            <Route path="/contact" element={<Page><ContactPage /></Page>} />
            <Route path="/roi" element={<Legacy><RoiCalculator /></Legacy>} />
            <Route path="/case-studies/dwinvideo" element={<Legacy><CaseStudyDwinVideo /></Legacy>} />
            <Route path="/case-studies/ai-receptionist" element={<Legacy><CaseStudyReceptionist /></Legacy>} />
            <Route path="/case-studies/healthcare-front-desk" element={<Legacy><CaseStudyHealthcareFrontDesk /></Legacy>} />
            <Route path="/case-studies/content-pipeline" element={<Legacy><CaseStudyContentPipeline /></Legacy>} />
            <Route path="/case-studies/ecommerce-reconciliation" element={<Legacy><CaseStudyEcommerceReconciliation /></Legacy>} />
            <Route path="/case-studies/invoice-reconciliation" element={<Legacy><CaseStudyInvoiceReconciliation /></Legacy>} />
            <Route path="/case-studies/vapi-ghl-sync" element={<Legacy><CaseStudyVapiGhlSync /></Legacy>} />
            {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
            <Route path="*" element={<Legacy><NotFound /></Legacy>} />
          </Route>
          </Routes>
        </BrowserRouter>
);

export default App;
