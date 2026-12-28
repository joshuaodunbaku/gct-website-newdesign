import Seo from "@/seo/Seo";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import AboutHero from "@/sections/about/AboutHero";
import StorySection from "@/sections/about/StorySection";
import MissionSection from "@/sections/about/MissionSection";
import ValuesSection from "@/sections/about/ValuesSection";
import JourneySection from "@/sections/about/JourneySection";
import TeachSection from "@/sections/about/TeachSection";
import GallerySection from "@/sections/about/GallerySection";
import AboutCtaSection from "@/sections/about/AboutCtaSection";

export default function AboutPage() {
  return (
    <>
      <Seo
        title="About Us"
        description="GCTechies helps people learn by building. Discover our mission, values and the journey from curious to capable."
        path="/about"
      />
      <Header />
      <main
        className="min-vh-100 overflow-hidden"
        style={{ background: "var(--bg-page)", color: "var(--ink)" }}
      >
        <AboutHero />
        <StorySection />
        <MissionSection />
        <ValuesSection />
        <JourneySection />
        <TeachSection />
        <GallerySection />
        <AboutCtaSection />
      </main>
      <Footer />
    </>
  );
}
