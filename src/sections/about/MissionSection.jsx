import Reveal from "@/components/ui/Reveal";

export default function MissionSection() {
  return (
    <section className="section">
      <div className="wrap">
        <Reveal>
          <div className="mission-banner">
            <div className="row align-items-center g-5">
              <div className="col-lg-5">
                <p className="mission-banner__eyebrow">Our mission</p>
                <h2 className="mission-banner__title">
                  Make learning
                  <br />
                  useful.
                </h2>
              </div>
              <div className="col-lg-7">
                <p className="mission-banner__text mb-0">
                  Our mission is to make technology education more practical,
                  structured and accessible. We want learners to move from
                  consuming information to understanding concepts, building
                  projects and developing the confidence to create
                  independently.
                </p>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
