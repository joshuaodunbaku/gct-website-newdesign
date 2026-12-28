import Seo from "@/seo/Seo";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";

export default function LegalLayout({ title, updated, children, path }) {
  return (
    <>
      <Seo
        title={title}
        description={`${title} for the ${"GCTechies"} website.`}
        path={path}
      />
      <Header />
      <main
        className="min-vh-100"
        style={{ background: "var(--bg-page)", color: "var(--ink)" }}
      >
        <section className="page-hero">
          <div className="page-hero__grid" aria-hidden />
          <div className="wrap page-hero__inner">
            <h1 className="page-hero__title">{title}</h1>
            {updated && (
              <p className="page-hero__sub" style={{ marginTop: "1.5rem" }}>
                Last updated: {updated}
              </p>
            )}
          </div>
        </section>
        <section className="section pt-0">
          <div className="wrap">
            <div className="legal-content">{children}</div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
