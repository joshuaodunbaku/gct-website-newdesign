import Seo from "@/seo/Seo";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import ContactHero from "@/sections/contact/ContactHero";
import ContactSection from "@/sections/contact/ContactSection";

export default function ContactPage() {
  return (
    <>
      <Seo
        title="Contact Us"
        description="Get in touch with GCTechies. Ask about courses, get technical support or explore a partnership."
        path="/contact"
      />
      <Header />
      <main
        className="min-vh-100 overflow-hidden"
        style={{ background: "var(--bg-page)", color: "var(--ink)" }}
      >
        <ContactHero />
        <ContactSection />
      </main>
      <Footer />
    </>
  );
}
