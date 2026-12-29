import storyImg from "@/assets/inSession/KGV_3286.jpeg";
import Reveal from "@/components/ui/Reveal";

export default function StorySection() {
  return (
    <section className="section section--white" id="story">
      <div className="wrap">
        <div className="row align-items-center g-5">
          {/* Image */}
          <div className="col-lg-5">
            <Reveal>
              <div className="position-relative">
                <div
                  className="position-absolute rounded-4"
                  style={{
                    inset: "-1.25rem",
                    background: "#f6f7ed",
                    filter: "blur(40px)",
                  }}
                  aria-hidden
                />
                <div
                  className="position-relative overflow-hidden rounded-4"
                  style={{
                    border: "1px solid rgba(0,0,0,0.06)",
                    background: "#f6f7ed",
                    padding: "0.5rem",
                    boxShadow: "0 25px 70px rgba(21,27,40,0.10)",
                  }}
                >
                  <img
                    src={storyImg}
                    alt="GCTechies learners in a session"
                    className="w-100 rounded-4"
                    loading="lazy"
                    decoding="async"
                    style={{ height: "clamp(26rem, 50vw, 31rem)", objectFit: "cover", display: "block" }}
                  />
                </div>

                <div
                  className="position-absolute bottom-0 end-0 translate-middle-y me-n3 rounded-4 bg-dark text-white p-4"
                  style={{
                    background: "var(--ink)",
                    boxShadow: "0 20px 40px rgba(21,27,40,0.3)",
                  }}
                >
                  <p
                    className="mb-1"
                    style={{
                      fontSize: "0.625rem",
                      fontWeight: 700,
                      letterSpacing: "0.18em",
                      textTransform: "uppercase",
                      color: "var(--accent)",
                    }}
                  >
                    Our philosophy
                  </p>
                  <p className="mb-0 fw-bold">Learn → Build → Grow</p>
                </div>
              </div>
            </Reveal>
          </div>

          {/* Text */}
          <div className="col-lg-7">
            <Reveal delay={0.1}>
              <p className="eyebrow" style={{ color: "var(--gold-deep)" }}>
                WHY WE EXIST
              </p>
              <h2
                className="mt-3 fw-bold"
                style={{
                  fontSize: "clamp(2.25rem, 4.5vw, 3rem)",
                  letterSpacing: "-0.045em",
                  lineHeight: 1.1,
                }}
              >
                Technology should feel
                <br />
                possible.
              </h2>
              <div
                className="mt-4"
                style={{
                  fontSize: "1.125rem",
                  lineHeight: "2rem",
                  color: "var(--muted)",
                  display: "flex",
                  flexDirection: "column",
                  gap: "1.25rem",
                }}
              >
                <p className="mb-0">
                  Learning technology can be confusing. There are countless
                  tutorials, frameworks, tools and opinions competing for your
                  attention.
                </p>
                <p className="mb-0">
                  GCTechies was created around a simpler idea: give learners a
                  clear direction, teach the fundamentals properly and then help
                  them apply what they know.
                </p>
                <p className="mb-0">
                  Instead of measuring progress only by how many lessons you
                  have completed, we believe progress should also be measured
                  by what you can create.
                </p>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
