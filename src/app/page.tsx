import { About } from "@/components/sections/About";
import { Certifications } from "@/components/sections/Certifications";
import { Competitions } from "@/components/sections/Competitions";
import { Experience } from "@/components/sections/Experience";
import { Hero } from "@/components/sections/Hero";
import { SelectedWork } from "@/components/sections/SelectedWork";
import { TechStack } from "@/components/sections/TechStack";
import { Reveal } from "@/components/ui/Reveal";

export default function Home() {
  return (
    <main id="main" className="[&>section:not(:first-child)]:relative">
      <Hero />
      <About />
      <TechStack />
      <SelectedWork />
      <Experience />
      <Competitions />
      <Certifications />
      <Reveal />
    </main>
  );
}