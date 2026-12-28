import { Link } from "react-router-dom";
import Seo from "@/seo/Seo";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import Reveal from "@/components/ui/Reveal";

export default function NotFoundPage() {
  return (
    <>
      <Seo
        title="Page Not Found"
        description="The page you are looking for does not exist."
        path="/404"
      />
      <Header />
      <main
        className="min-vh-100 d-flex align-items-center"
        style={{ background: "var(--bg-page)", color: "var(--ink)" }}
      >
        <div className="wrap w-100 py-5">
          <Reveal>
            <div className="mx-auto text-center" style={{ maxWidth: "40rem" }}>
              <p className="eyebrow">404</p>
              <h1 className="page-hero__title">Page not found</h1>
              <p className="section-lead mx-auto mt-3">
                The page you&apos;re looking for doesn&apos;t exist or has
                moved.
              </p>
              <div className="d-flex flex-wrap justify-content-center gap-3 mt-4">
                <Link to="/" className="btn btn-dark">
                  Back to Home <span aria-hidden>→</span>
                </Link>
                <Link to="/programmes" className="btn btn-ghost">
                  Browse Programmes
                </Link>
              </div>
            </div>
          </Reveal>
        </div>
      </main>
      <Footer />
    </>
  );
}
