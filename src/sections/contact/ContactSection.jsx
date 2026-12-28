import contactPanelImg from "@/assets/inSession/KGV_3235.jpg";
import ContactForm from "@/components/forms/ContactForm";
import Reveal from "@/components/ui/Reveal";
import { siteInfo } from "@/data/site";

export default function ContactSection() {
  return (
    <section className="section pt-0">
      <div className="wrap">
        <div className="contact-grid">
          {/* Info panel */}
          <Reveal>
            <div className="contact-info">
              <div className="contact-ring contact-ring--lg" aria-hidden />
              <div className="contact-ring contact-ring--sm" aria-hidden />

              <div className="position-relative">
                <div className="contact-info__photo">
                  <img
                    src={contactPanelImg}
                    alt="GCTechies session in progress"
                    loading="lazy"
                  />
                </div>
                <p className="contact-info__eyebrow">Contact information</p>
                <h2 className="contact-info__title">
                  We are here to help you move forward.
                </h2>
                <p className="contact-info__sub">
                  Whether you have questions about our programmes, need
                  enrolment guidance, or want to explore a partnership, we are
                  ready to hear from you.
                </p>
              </div>

              <div className="contact-info__meta">
                <div>
                  <p className="contact-info__label">Email us</p>
                  <a
                    href={`mailto:${siteInfo.email}`}
                    className="contact-info__value"
                  >
                    {siteInfo.email}
                  </a>
                </div>

                <div>
                  <p className="contact-info__label">Call or WhatsApp</p>
                  <a
                    href={`tel:${siteInfo.phone.replace(/\s/g, "")}`}
                    className="contact-info__value"
                  >
                    {siteInfo.phone}
                  </a>
                </div>

                <div>
                  <p className="contact-info__label">Our location</p>
                  <p className="contact-info__value">{siteInfo.location}</p>
                </div>

                <div className="contact-map">
                  <iframe
                    title="GCTechies location map"
                    src={siteInfo.mapsUrl}
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    allowFullScreen
                  />
                </div>

                <div className="contact-info__divider">
                  {siteInfo.name}
                  <br />
                  Learn. Build. Grow.
                </div>
              </div>
            </div>
          </Reveal>

          {/* Form */}
          <Reveal delay={0.1}>
            <div className="contact-card">
              <p className="contact-card__eyebrow">Send an enquiry</p>
              <h2 className="contact-card__title">Tell us about it.</h2>
              <p className="contact-card__sub">
                Complete the form below. Fields marked with an asterisk are
                required.
              </p>
              <ContactForm />
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
