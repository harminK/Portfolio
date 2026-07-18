import { Hero } from "@/components/sections/Hero";
import { AboutPreview } from "@/components/sections/AboutPreview";
import { SkillsHighlight } from "@/components/sections/SkillsHighlight";
import { FeaturedProjects } from "@/components/sections/FeaturedProjects";
import { Experience } from "@/components/sections/Experience";
import { Achievements } from "@/components/sections/Achievements";
import { WhyWorkWithMe } from "@/components/sections/WhyWorkWithMe";
import { ContactCTA } from "@/components/sections/ContactCTA";

export default function Home() {
  return (
    <main className="bg-background overflow-x-hidden min-h-screen">
      <Hero />
      <AboutPreview />
      <SkillsHighlight />
      <FeaturedProjects />
      <Experience />
      <Achievements />
      <WhyWorkWithMe />
      <ContactCTA />
    </main>
  );
}
