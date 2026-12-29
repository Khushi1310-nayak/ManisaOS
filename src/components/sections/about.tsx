"use client";

import FadeContent from "@/components/FadeContent";
import AnimatedContent from "@/components/AnimatedContent";
import { SectionHeading } from "@/components/section-heading";
import { drives, identity } from "@/data/content";

export function About() {
  return (
    <section id="about" className="pb-20 md:pb-28">
      <div className="mx-auto max-w-[1400px] px-6 md:px-12">
        <SectionHeading
          number="01"
          kicker="About"
          title="Products, open source"
          italic="& applied AI."
        />

        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <FadeContent duration={0.9} blur>
              <p className="editorial-display editorial-dropcap text-[clamp(1.9rem,3.4vw,3.1rem)] leading-[1.28] text-ink max-w-[28ch]">
                {identity.about}
              </p>
            </FadeContent>
            <FadeContent delay={0.15} duration={0.8}>
              <p className="editorial-measure mt-8 text-base leading-[1.8] text-ink-soft">
                My work moves between product ownership and engineering: shaping the problem,
                choosing a system boundary, integrating AI where it serves the product, and following
                through on reliability. Maintaining SkillVerse adds another perspective — good
                open-source work depends on clear issues, thoughtful reviews, and making it easier
                for contributors to ship together.
              </p>
            </FadeContent>
          </div>

          <div className="lg:col-span-5">
            <p className="editorial-kicker mb-6">What Drives Me</p>
            <div className="border-t border-rule">
              {drives.map((drive, i) => (
                <AnimatedContent
                  key={drive.title}
                  trigger="scroll"
                  distance={16}
                  duration={0.7}
                  delay={i * 0.05}
                  className="group border-b border-rule py-5 transition-colors hover:bg-paper-deep/40"
                >
                  <div className="grid grid-cols-12 gap-3 items-baseline px-2">
                    <span className="col-span-2 font-mono text-[11px] text-brass">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <h3 className="col-span-10 font-serif text-[1.75rem] leading-none text-ink group-hover:text-oxblood transition-colors">
                      {drive.title}
                    </h3>
                    <p className="col-span-10 col-start-3 mt-2 text-sm leading-relaxed text-ink-soft">
                      {drive.body}
                    </p>
                  </div>
                </AnimatedContent>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
