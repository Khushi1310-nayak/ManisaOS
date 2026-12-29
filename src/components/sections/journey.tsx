"use client";

import { ArrowUpRight } from "lucide-react";
import FadeContent from "@/components/FadeContent";
import SpotlightCard from "@/components/SpotlightCard";
import { SectionHeading } from "@/components/section-heading";
import { certifications, experience, openSource } from "@/data/content";

export function Journey() {
  return (
    <section id="journey" className="pb-20 md:pb-28">
      <div className="mx-auto max-w-[1400px] px-6 md:px-12">
        <SectionHeading
          number="04"
          kicker="Journey"
          title="Experience,"
          italic="leadership & proof."
          description="Where I have worked, the open-source communities I have helped lead, and the credentials I have earned."
        />

        <div className="grid grid-cols-1 gap-16 lg:grid-cols-12">
          {/* Experience + Open Source */}
          <div className="lg:col-span-7">
            <p className="editorial-kicker mb-5">Experience</p>
            <div className="border-t border-rule">
              {experience.map((item) => (
                <div key={item.org} className="border-b border-rule py-6">
                  <div className="grid grid-cols-12 gap-3 items-baseline">
                    <div className="col-span-12 md:col-span-7">
                      <h3 className="font-serif text-2xl md:text-3xl text-ink">{item.role}</h3>
                      <p className="text-sm text-ink-soft mt-1">{item.org}</p>
                    </div>
                    <p className="col-span-12 md:col-span-5 md:text-right text-xs uppercase tracking-[0.14em] text-muted-foreground">
                      {item.period} · {item.location}
                    </p>
                  </div>
                  <p className="editorial-kicker mt-5 mb-3">{item.type}</p>
                  <ul className="list-disc pl-5 space-y-3 text-sm leading-[1.8] text-ink-soft editorial-measure">
                    {item.bullets.map((b) => <li key={b}>{b}</li>)}
                  </ul>
                  <p className="mt-5 text-xs tracking-wide text-muted-foreground">
                    {item.tags.join("  ·  ")}
                  </p>
                  {item.links?.length ? (
                    <div className="mt-4 flex flex-wrap gap-x-6 gap-y-2 border-t border-rule/70 pt-4">
                      {item.links.map((link) => (
                        <a
                          key={link.label}
                          href={link.href}
                          target={link.href.startsWith("http") ? "_blank" : undefined}
                          rel={link.href.startsWith("http") ? "noreferrer" : undefined}
                          className="editorial-link inline-flex items-center gap-1.5 text-xs uppercase tracking-[0.14em] text-oxblood hover:underline underline-offset-4"
                        >
                          {link.label} <ArrowUpRight className="size-3.5" />
                        </a>
                      ))}
                    </div>
                  ) : null}
                </div>
              ))}
            </div>

            <p className="editorial-kicker mt-14 mb-5">Open Source Leadership</p>
            <div className="border-t border-rule">
              {openSource.map((item) => (
                <div key={item.program} className="border-b border-rule py-6">
                  <p className="text-[11px] uppercase tracking-[0.2em] text-brass">
                    {item.program}
                  </p>
                  <h3 className="font-serif text-2xl md:text-3xl text-ink mt-2">{item.role}</h3>
                  <p className="mt-3 text-sm leading-[1.8] text-ink-soft editorial-measure">
                    {item.summary}
                  </p>
                  {item.facts ? (
                    <div className="mt-5 border-t border-rule/70 pt-4">
                      <p className="editorial-kicker mb-3">SkillVerse repository activity</p>
                      <div className="flex flex-wrap gap-x-8 gap-y-2">
                        {item.facts.map((f) => (
                          <div key={f.label} className="flex items-baseline gap-2">
                            <span className="font-serif text-2xl text-oxblood">{f.value}</span>
                            <span className="text-[11px] uppercase tracking-[0.14em] text-muted-foreground">
                              {f.label}
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>
                  ) : null}
                  {item.caseStudy ? (
                    <div className="mt-6 border-t border-rule/70 pt-5">
                      <p className="editorial-kicker mb-2">Maintainer case study</p>
                      <p className="text-sm leading-[1.8] text-ink-soft editorial-measure">
                        {item.caseStudy.repository}
                      </p>
                      <div className="mt-5 grid grid-cols-1 gap-6 md:grid-cols-2">
                        <div>
                          <p className="editorial-kicker mb-2">Responsibilities</p>
                          <ul className="list-disc space-y-2 pl-5 text-sm leading-[1.75] text-ink-soft">
                            {item.caseStudy.responsibilities.map((responsibility) => (
                              <li key={responsibility}>{responsibility}</li>
                            ))}
                          </ul>
                        </div>
                        <div>
                          <p className="editorial-kicker mb-2">How I reviewed contributions</p>
                          <p className="text-sm leading-[1.75] text-ink-soft">
                            {item.caseStudy.reviewApproach}
                          </p>
                          <div className="mt-3 flex flex-col items-start gap-2">
                            {item.caseStudy.reviewedWork.map((review) => (
                              <a
                                key={review.href}
                                href={review.href}
                                target="_blank"
                                rel="noreferrer"
                                className="editorial-link inline-flex items-center gap-1.5 text-xs text-oxblood hover:underline underline-offset-4"
                              >
                                {review.title} <ArrowUpRight className="size-3" />
                              </a>
                            ))}
                          </div>
                        </div>
                      </div>
                      <div className="mt-5 border-l-2 border-brass pl-4">
                        <p className="editorial-kicker mb-2">A difficult technical decision</p>
                        <h4 className="font-serif text-xl text-ink">
                          {item.caseStudy.technicalDecision.title}
                        </h4>
                        <p className="mt-2 text-sm leading-[1.75] text-ink-soft">
                          {item.caseStudy.technicalDecision.detail}
                        </p>
                        <a
                          href={item.caseStudy.technicalDecision.href}
                          target="_blank"
                          rel="noreferrer"
                          className="editorial-link mt-3 inline-flex items-center gap-1.5 text-xs uppercase tracking-[0.14em] text-oxblood hover:underline underline-offset-4"
                        >
                          Read the pull request <ArrowUpRight className="size-3.5" />
                        </a>
                      </div>
                      <div className="mt-5 grid grid-cols-1 gap-5 md:grid-cols-2">
                        <div>
                          <p className="editorial-kicker mb-2">What I learned</p>
                          <p className="text-sm leading-[1.75] text-ink-soft">
                            {item.caseStudy.learning}
                          </p>
                        </div>
                        <div>
                          <p className="editorial-kicker mb-2">Constraint to keep in view</p>
                          <p className="text-sm leading-[1.75] text-ink-soft">
                            {item.caseStudy.constraint}
                          </p>
                        </div>
                      </div>
                    </div>
                  ) : null}
                  {item.extra ? (
                    <p className="mt-4 text-xs text-muted-foreground">{item.extra}</p>
                  ) : null}
                  <a
                    href={item.link}
                    target="_blank"
                    rel="noreferrer"
                    className="editorial-link mt-4 inline-flex items-center gap-1.5 text-xs uppercase tracking-[0.14em] text-oxblood hover:underline underline-offset-4"
                  >
                    {item.linkLabel} <ArrowUpRight className="size-3.5" />
                  </a>
                </div>
              ))}
            </div>
          </div>

          {/* 6 Certifications */}
          <div className="lg:col-span-5">
            <p className="editorial-kicker mb-5">Certifications — 06</p>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-3">
              {certifications.map((cert, i) => (
                <FadeContent key={cert.title} trigger="scroll" duration={0.7} delay={i * 0.04}>
                  <SpotlightCard
                    theme="light"
                    spotlightColor="rgba(122, 35, 48, 0.18)"
                    intensity={0.7}
                    borderGlow={0.4}
                    grain={0.02}
                    className="editorial-glass editorial-glow rounded-none"
                  >
                    <a
                      href={cert.href}
                      target="_blank"
                      rel="noreferrer"
                      className="group block p-5 h-full"
                    >
                      <div className="flex items-start justify-between gap-3">
                        <span className="text-[11px] uppercase tracking-[0.2em] text-brass">
                          {String(i + 1).padStart(2, "0")} · {cert.issuer}
                        </span>
                        <ArrowUpRight className="size-3.5 text-muted-foreground group-hover:text-oxblood transition-colors shrink-0" />
                      </div>
                      <h4 className="font-serif text-xl md:text-2xl leading-snug text-ink group-hover:text-oxblood transition-colors mt-2">
                        {cert.title}
                      </h4>
                      {cert.date ? (
                        <p className="text-xs text-muted-foreground mt-2">{cert.date}</p>
                      ) : null}
                    </a>
                  </SpotlightCard>
                </FadeContent>
              ))}
            </div>
            <p className="mt-4 text-xs text-muted-foreground">
              Six selected credentials · click any entry to verify.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
