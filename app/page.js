import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import ExperienceSection from "@/components/ExperienceSection";
import ProjectSection from "@/components/ProjectSection";
import AboutSection from "@/components/AboutSection";
import ContactSection from "@/components/ContactSection";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <div className="mx-auto max-w-6xl px-5 sm:px-8">
      <Navbar />
      <main>
        <HeroSection />
        <ExperienceSection />
        <ProjectSection />
        <AboutSection />
        <ContactSection />
      </main>
      <Footer />
    </div>
  );
}
