import { Suspense, lazy } from "react";
import { Navigate, Route, Routes } from "react-router-dom";

const HomePage = lazy(() => import("@/pages/HomePage"));
const AboutPage = lazy(() => import("@/pages/AboutPage"));
const ProgrammesPage = lazy(() => import("@/pages/ProgrammesPage"));
const CourseDetailsPage = lazy(() => import("@/pages/CourseDetailsPage"));
const CybersecurityPage = lazy(() => import("@/pages/CybersecurityPage"));
const WhyChooseUsPage = lazy(() => import("@/pages/WhyChooseUsPage"));
const ContactPage = lazy(() => import("@/pages/ContactPage"));
const PrivacyPolicyPage = lazy(() => import("@/pages/PrivacyPolicyPage"));
const TermsPage = lazy(() => import("@/pages/TermsPage"));
const NotFoundPage = lazy(() => import("@/pages/NotFoundPage"));

function PageFallback() {
  return (
    <div
      className="d-flex min-vh-100 align-items-center justify-content-center"
      style={{ background: "var(--bg-page)" }}
    >
      <div className="spinner-border" role="status" aria-label="Loading">
        <span className="visually-hidden">Loading…</span>
      </div>
    </div>
  );
}

export default function AppRoutes() {
  return (
    <Suspense fallback={<PageFallback />}>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="/programmes" element={<ProgrammesPage />} />
        <Route path="/courses" element={<Navigate to="/programmes" replace />} />
        {/* Dedicated programme route must precede :slug */}
        <Route
          path="/programmes/cybersecurity"
          element={<CybersecurityPage />}
        />
        <Route path="/programmes/:slug" element={<CourseDetailsPage />} />
        <Route path="/why-choose-us" element={<WhyChooseUsPage />} />
        <Route path="/contact" element={<ContactPage />} />
        <Route path="/privacy-policy" element={<PrivacyPolicyPage />} />
        <Route path="/terms" element={<TermsPage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </Suspense>
  );
}
