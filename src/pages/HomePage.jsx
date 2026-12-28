import Seo from "@/seo/Seo";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import HeroSection from "@/sections/home/HeroSection";
import TechStripSection from "@/sections/home/TechStripSection";
import CoursesSection from "@/sections/home/CoursesSection";
import CybersecurityFeature from "@/sections/home/CybersecurityFeature";
import LearningPathSection from "@/sections/home/LearningPathSection";
import WhyUsSection from "@/sections/home/WhyUsSection";
import FinalCtaSection from "@/sections/home/FinalCtaSection";

export default function HomePage() {
  return (
    <>
      <Seo
        title="Learn to Build"
        description="GCTechies — learn coding through structured training and practical projects. From HTML & CSS to React and Next.js."
      />
      <Header />
      <main className="min-vh-100 overflow-hidden" style={{ background: "var(--bg-page)", color: "var(--ink)" }}>
        <HeroSection />
        <TechStripSection />
        <CoursesSection />
        <CybersecurityFeature />
        <LearningPathSection />
        <WhyUsSection />
        <FinalCtaSection />
      </main>
      <Footer />
    </>
  );
}
