import Reveal from "@/components/ui/Reveal";

// Photos already placed elsewhere in the project.
const USED_ELSEWHERE = new Set([
  "KGV_3206.jpg",
  "KGV_3210.jpg",
  "KGV_3226.jpg",
  "KGV_3228.jpg",
  "KGV_3235.jpg",
  "KGV_3236.jpg",
  "KGV_3298.jpg",
]);

const PHOTOS = Object.entries(
  import.meta.glob("@/assets/inSession/*.jpg", {
    eager: true,
    import: "default",
  }),
)
  .filter(([path]) => !USED_ELSEWHERE.has(path.split("/").pop()))
  .map(([path, src]) => ({
    src,
    name: path.split("/").pop().replace(/\.jpg$/, ""),
  }))
  .sort((a, b) => a.name.localeCompare(b.name, undefined, { numeric: true }));

export default function GallerySection() {
  return (
    <section className="section section--white">
      <div className="wrap">
        <Reveal>
          <div className="mx-auto text-center" style={{ maxWidth: "42rem" }}>
            <p className="eyebrow" style={{ color: "var(--gold-deep)" }}>
              IN SESSION
            </p>
            <h2 className="section-title">Learn. Build. Grow.</h2>
            <p className="section-lead mx-auto">
              Real sessions, real projects. This is what learning with
              GCTechies looks like.
            </p>
          </div>
        </Reveal>

        <Reveal delay={0.1}>
          <div className="gallery-grid">
            {PHOTOS.map(({ src, name }) => (
              <figure key={name} className="gallery-item">
                <img
                  src={src}
                  alt={`GCTechies session ${name}`}
                  loading="lazy"
                  decoding="async"
                />
              </figure>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
