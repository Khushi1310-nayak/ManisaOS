import Noise from "@/components/Noise";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { Hero } from "@/components/sections/hero";
import { About } from "@/components/sections/about";
import { Projects } from "@/components/sections/projects";
import { Skills } from "@/components/sections/skills";
import { Journey } from "@/components/sections/journey";
import { Contact } from "@/components/sections/contact";

export default function Home() {
  return (
    <div className="relative min-h-svh flex flex-col bg-paper text-ink">
      <Noise opacity={0.025} fps={0} fixed blendMode="multiply" />
      <SiteHeader />
      <main className="flex-1">
        <Hero />
        <About />
        <Projects />
        <Skills />
        <Journey />
        <Contact />
      </main>
      <SiteFooter />
    </div>
  );
}
