"use client";

import FadeContent from "@/components/FadeContent";
import AnimatedContent from "@/components/AnimatedContent";
import { SectionHeading } from "@/components/section-heading";
import { aboutPoints, drives, identity } from "@/data/content";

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
              <p className="editorial-display mb-8 max-w-[24ch] text-[clamp(1.8rem,3vw,2.7rem)] font-semibold leading-[1.18] text-ink">
                {identity.aboutLead}
              </p>
              <div className="border-t border-rule">
                {aboutPoints.map((point, i) => (
                  <div key={point.title} className="grid grid-cols-[2.5rem_1fr] gap-3 border-b border-rule py-5">
                    <span className="pt-1 font-mono text-[11px] text-brass">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <div>
                      <h3 className="font-serif text-[1.45rem] leading-tight text-ink">
                        {point.title}
                      </h3>
                      <p className="mt-2 max-w-[52ch] text-sm leading-relaxed text-ink-soft">
                        {point.body}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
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
