"use client";

import FadeContent from "@/components/FadeContent";
import { SectionHeading } from "@/components/section-heading";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { aboutPoints, identity } from "@/data/content";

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

        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-4">
            <FadeContent duration={0.9} blur>
              <p className="editorial-display max-w-[18ch] text-[clamp(1.8rem,3vw,2.7rem)] font-semibold leading-[1.18] text-ink">
                {identity.aboutLead}
              </p>
              <p className="mt-5 max-w-[34ch] text-sm leading-relaxed text-ink-soft">
                A few ways that work shows up across products, applied AI, and open source.
              </p>
            </FadeContent>
          </div>

          <div className="lg:col-span-8">
            <FadeContent duration={0.9} blur delay={0.12}>
              <Accordion type="single" collapsible defaultValue="point-0" className="flex flex-col gap-3">
                {aboutPoints.map((point, i) => (
                  <AccordionItem
                    key={point.title}
                    value={`point-${i}`}
                    className="group/point relative border border-rule/75 bg-paper/45 px-5 transition-all duration-500 ease-out hover:border-oxblood/35 hover:bg-[radial-gradient(ellipse_at_20%_50%,rgba(122,35,48,0.075),transparent_72%)] hover:shadow-[0_12px_34px_-28px_rgba(122,35,48,0.7)] data-[state=open]:border-oxblood/45 data-[state=open]:bg-[radial-gradient(ellipse_at_20%_50%,rgba(122,35,48,0.09),transparent_75%)] data-[state=open]:shadow-[0_16px_42px_-30px_rgba(122,35,48,0.8)] md:px-7"
                  >
                    <AccordionTrigger className="group/trigger min-h-[6.25rem] items-center gap-5 rounded-none py-6 no-underline hover:no-underline focus-visible:ring-oxblood/40 [&>svg]:size-5 [&>svg]:text-oxblood/60 [&>svg]:transition-transform [&>svg]:duration-500 group-data-[state=open]/point:[&>svg]:rotate-180 group-data-[state=open]/point:[&>svg]:text-oxblood">
                      <span className="w-10 shrink-0 font-mono text-[11px] tracking-[0.16em] text-brass transition-colors duration-300 group-hover/trigger:text-oxblood group-aria-expanded/trigger:text-oxblood">
                        {String(i + 1).padStart(2, "0")}
                      </span>
                      <span className="font-serif text-[clamp(1.5rem,2.5vw,2.1rem)] leading-tight text-ink transition-[color,transform] duration-500 ease-out group-hover/trigger:translate-x-1 group-hover/trigger:text-oxblood group-aria-expanded/trigger:translate-x-1 group-aria-expanded/trigger:text-oxblood">
                        {point.title}
                      </span>
                    </AccordionTrigger>
                    <AccordionContent className="pb-8 pl-[3.75rem] pr-8 md:pl-[4.1rem] md:pr-12">
                      <p className="max-w-[62ch] text-sm leading-[1.9] text-ink-soft md:text-base">
                        {point.body}
                      </p>
                    </AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            </FadeContent>
          </div>
        </div>
      </div>
    </section>
  );
}
