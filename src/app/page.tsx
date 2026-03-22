import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { HeroSection } from "@/components/sections/HeroSection";
import { AboutSection } from "@/components/sections/AboutSection";
import { EducationSection } from "@/components/sections/EducationSection";
import { ResearchSection } from "@/components/sections/ResearchSection";
import { ResearchInsights } from "@/components/sections/ResearchInsights";
import { InternshipSection } from "@/components/sections/InternshipSection";
import { ProjectsSection } from "@/components/sections/ProjectsSection";
import { SkillsSection } from "@/components/sections/SkillsSection";
import { PublicationsSection } from "@/components/sections/PublicationsSection";
import { BlogSection } from "@/components/sections/BlogSection";
import { ContactSection } from "@/components/sections/ContactSection";

export default function Home() {
  return (
    <main className="min-h-screen bg-background text-foreground selection:bg-accent/30 selection:text-primary pb-20">
      <Navbar />
      
      <HeroSection />
      <AboutSection />
      <EducationSection />
      <ResearchSection />
      <ResearchInsights />
      <InternshipSection />
      <ProjectsSection />
      <SkillsSection />
      <PublicationsSection />
      <BlogSection />
      <ContactSection />

      <Footer />
    </main>
  );
}
