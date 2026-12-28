import { useMemo, useState } from "react";
import { useSearchParams } from "react-router-dom";
import Seo from "@/seo/Seo";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import CourseGrid from "@/components/course/CourseGrid";
import Reveal from "@/components/ui/Reveal";
import { courses, categories } from "@/data/courses";
import programmesImg from "@/assets/inSession/KGV_3240.jpg";

const ALL = "All Programmes";

export default function ProgrammesPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const categoryParam = searchParams.get("category");

  const [query, setQuery] = useState("");
  const [activeCategory, setActiveCategory] = useState(() => {
    const match = categories.find(
      (c) => c.toLowerCase() === (categoryParam || "").toLowerCase(),
    );
    return match || ALL;
  });

  const selectCategory = (cat) => {
    setActiveCategory(cat);
    const next = new URLSearchParams(searchParams);
    if (cat === ALL) {
      next.delete("category");
    } else {
      next.set("category", cat.toLowerCase());
    }
    setSearchParams(next, { replace: true });
  };

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return courses.filter((course) => {
      const matchesCategory =
        activeCategory === ALL ||
        course.categories.some(
          (c) => c.toLowerCase() === activeCategory.toLowerCase(),
        );
      const matchesQuery =
        !q ||
        course.name.toLowerCase().includes(q) ||
        course.shortDescription.toLowerCase().includes(q) ||
        course.categories.some((c) => c.toLowerCase().includes(q));
      return matchesCategory && matchesQuery;
    });
  }, [query, activeCategory]);

  return (
    <>
      <Seo
        title="Programmes"
        description="Browse all GCTechies training programmes — web development, software engineering, databases and cybersecurity."
        path="/programmes"
      />
      <Header />
      <main
        className="min-vh-100 overflow-hidden"
        style={{ background: "var(--bg-page)", color: "var(--ink)" }}
      >
        {/* Hero */}
        <section className="page-hero">
          <div className="page-hero__grid" aria-hidden />
          <div className="wrap page-hero__inner">
            <Reveal>
              <div className="row align-items-center g-5">
                <div className="col-lg-6">
                  <h1 className="page-hero__title">
                    Programmes built for
                    <br />
                    <span className="hl">real careers.</span>
                  </h1>
                  <p className="page-hero__sub">
                    Structured ICT courses designed to build practical,
                    career-relevant technical skills — from your first website
                    to production systems.
                  </p>
                </div>
                <div className="col-lg-6">
                  <Reveal delay={0.15}>
                    <div className="hero-media">
                      <div className="hero-media__glow" aria-hidden />
                      <div className="hero-media__frame">
                        <div className="hero-media__imgwrap">
                          <img
                            src={programmesImg}
                            alt="GCTechies learners in a programme session"
                            className="hero-media__img"
                          />
                          <div className="hero-media__shade" aria-hidden />
                        </div>
                      </div>
                    </div>
                  </Reveal>
                </div>
              </div>
            </Reveal>
          </div>
        </section>

        {/* Catalogue */}
        <section className="section" aria-labelledby="catalogue-heading">
          <div className="wrap">
            <h2 id="catalogue-heading" className="visually-hidden">
              Programme catalogue
            </h2>

            <Reveal>
              <div className="catalogue-controls">
                <div className="catalogue-search">
                  <span className="catalogue-search__icon" aria-hidden>
                    ⌕
                  </span>
                  <input
                    type="search"
                    placeholder="Search programmes or topics…"
                    aria-label="Search programmes"
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                  />
                </div>
                <div
                  className="catalogue-filters"
                  role="group"
                  aria-label="Filter by category"
                >
                  {[ALL, ...categories].map((cat) => (
                    <button
                      key={cat}
                      type="button"
                      className={`catalogue-filter${activeCategory === cat ? " is-active" : ""}`}
                      onClick={() => selectCategory(cat)}
                      aria-pressed={activeCategory === cat}
                    >
                      {cat}
                    </button>
                  ))}
                </div>
              </div>
            </Reveal>

            <p className="catalogue-count" aria-live="polite">
              Showing {filtered.length} of {courses.length} programmes
              {activeCategory !== ALL && ` in ${activeCategory}`}
              {query.trim() && ` matching “${query.trim()}”`}
            </p>

            <CourseGrid
              courses={filtered}
              emptyMessage="No programmes match your search. Try a different keyword or category."
            />
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
