"use client";

import FadeContent from "@/components/FadeContent";
import { SectionHeading } from "@/components/section-heading";
import { skillGroups } from "@/data/content";

export function Skills() {
  return (
    <section id="skills" className="pb-20 md:pb-28">
      <div className="mx-auto max-w-[1400px] px-6 md:px-12">
        <SectionHeading
          number="03"
          kicker="Skills"
          title="Tools of the"
          italic="craft."
          description="A focused toolkit for building reliable full-stack systems and thoughtful AI products."
        />

        <div className="border-t border-rule">
          {skillGroups.map((group, i) => (
            <FadeContent key={group.label} trigger="scroll" duration={0.7} delay={i * 0.05}>
              <div className="group border-b border-rule py-6 md:py-8 grid grid-cols-1 md:grid-cols-12 gap-3 md:items-baseline transition-colors hover:bg-paper-deep/40">
                <div className="md:col-span-1 font-mono text-[11px] text-brass">
                  {String(i + 1).padStart(2, "0")}
                </div>
                <h3 className="md:col-span-3 font-serif text-3xl md:text-4xl text-ink group-hover:text-oxblood transition-colors">
                  {group.label}
                </h3>
                <p className="md:col-span-8 text-base md:text-lg text-ink-soft leading-relaxed">
                  {group.items.join("  ·  ")}
                </p>
              </div>
            </FadeContent>
          ))}
        </div>
      </div>
    </section>
  );
}
