import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { notFound } from "next/navigation";
import { Button } from "@/components/ui/button";
import FadeContent from "@/components/FadeContent";
import Noise from "@/components/Noise";
import SpotlightCard from "@/components/SpotlightCard";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { openSource } from "@/data/content";

export const metadata: Metadata = {
  title: "SkillVerse Maintainer Case Study | Manisa Nayak",
  description:
    "How Manisa Nayak maintained SkillVerse, reviewed contributor work, and handled a pair-session Firestore permission decision.",
};

export default function SkillVerseCaseStudyPage() {
  const item = openSource.find((entry) => entry.caseStudy);
  const study = item?.caseStudy;
  if (!item || !study) notFound();

  return (
    <div className="relative flex min-h-svh flex-col bg-paper text-ink">
      <Noise opacity={0.025} fps={0} fixed blendMode="multiply" />
      <SiteHeader />
      <main className="flex-1 pb-20 pt-28 md:pt-32">
        <div className="mx-auto max-w-[1400px] px-6 md:px-12">
          <Link
            href="/#journey"
            className="editorial-link inline-flex items-center gap-2 text-xs uppercase tracking-[0.18em] text-muted-foreground hover:text-oxblood"
          >
            <ArrowLeft className="size-3.5" /> Back to Journey
          </Link>

          <FadeContent trigger="mount" delay={0.12} duration={1.2} blur className="mt-10">
            <div className="border-t border-rule pt-8">
              <div className="flex items-center gap-4 editorial-kicker">
                <span className="font-mono tracking-normal text-brass">01</span>
                <span className="h-px w-8 bg-brass/70" />
                <span>Open source leadership · ECSoC ’26</span>
              </div>
              <h1 className="editorial-display mt-6 text-[clamp(3.75rem,9vw,8rem)] leading-[0.95] text-ink">
                SkillVerse
              </h1>
              <p className="mt-5 max-w-[55ch] font-serif text-[clamp(1.5rem,3vw,2.5rem)] italic leading-snug text-oxblood">
                Maintaining a learning platform means making room for good contributions to grow.
              </p>
              <div className="mt-8 flex flex-wrap items-center gap-3">
                <Button asChild variant="editorial-solid" className="h-11 px-6 text-xs">
                  <a href={item.link} target="_blank" rel="noreferrer">
                    View SkillVerse <ArrowUpRight className="ml-2 size-3.5" />
                  </a>
                </Button>
                <span className="text-xs uppercase tracking-[0.15em] text-muted-foreground">
                  Project Admin · Maintainer
                </span>
              </div>
            </div>
          </FadeContent>

          {item.facts ? (
            <FadeContent trigger="scroll" duration={0.9} delay={0.08} className="mt-12">
              <div className="grid grid-cols-2 border-y border-rule sm:grid-cols-4">
                {item.facts.map((fact, index) => (
                  <div key={fact.label} className="border-rule py-5 pr-4 even:pl-4 sm:border-r sm:px-5 sm:first:pl-0 sm:last:border-r-0">
                    <p className="font-serif text-3xl text-oxblood md:text-4xl">{fact.value}</p>
                    <p className="mt-1 text-[10px] uppercase tracking-[0.17em] text-muted-foreground">
                      {fact.label}
                    </p>
                    <span className="sr-only">Metric {index + 1}</span>
                  </div>
                ))}
              </div>
            </FadeContent>
          ) : null}

          <div className="mt-16 grid grid-cols-1 gap-14 lg:grid-cols-12 lg:gap-20">
            <aside className="lg:col-span-3">
              <div className="space-y-8 border-t border-rule pt-5 lg:sticky lg:top-28">
                <div>
                  <p className="editorial-kicker mb-2">My role</p>
                  <p className="font-serif text-2xl text-ink">Maintainer & project admin</p>
                </div>
                <div>
                  <p className="editorial-kicker mb-2">Program</p>
                  <p className="text-sm leading-relaxed text-ink-soft">ECSoC ’26 · Elite Coders Summer of Code</p>
                </div>
                <div>
                  <p className="editorial-kicker mb-2">Focus</p>
                  <p className="text-sm leading-relaxed text-ink-soft">
                    Contributor reviews, collaboration features, authentication, and platform reliability.
                  </p>
                </div>
              </div>
            </aside>

            <div className="space-y-16 lg:col-span-9">
              <FadeContent trigger="scroll" duration={0.9}>
                <section className="border-t border-rule pt-6">
                  <p className="editorial-kicker mb-4">01 · The repository</p>
                  <p className="editorial-measure text-base leading-[1.9] text-ink-soft md:text-lg">
                    {study.repository}
                  </p>
                  <div className="mt-7 grid grid-cols-1 gap-3 sm:grid-cols-2">
                    {["Course library & interview prep", "In-browser coding playground", "Algorithm visualizers", "Pair programming & community"].map((feature, index) => (
                      <div key={feature} className="flex items-center gap-4 border-t border-rule/70 py-4">
                        <span className="font-mono text-[11px] tracking-[0.12em] text-brass">
                          {String(index + 1).padStart(2, "0")}
                        </span>
                        <span className="font-serif text-xl text-ink">{feature}</span>
                      </div>
                    ))}
                  </div>
                </section>
              </FadeContent>

              <FadeContent trigger="scroll" duration={0.9} delay={0.05}>
                <section className="border-t border-rule pt-6">
                  <p className="editorial-kicker mb-4">02 · What I owned</p>
                  <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
                    {study.responsibilities.map((responsibility, index) => (
                      <SpotlightCard
                        key={responsibility}
                        theme="light"
                        spotlightColor="rgba(122, 35, 48, 0.14)"
                        intensity={0.55}
                        borderGlow={0.3}
                        grain={0.015}
                        className="editorial-glass editorial-glow min-h-full rounded-none p-5 md:p-6"
                      >
                        <p className="mb-5 font-mono text-[11px] tracking-[0.16em] text-brass">
                          RESPONSIBILITY {String(index + 1).padStart(2, "0")}
                        </p>
                        <p className="text-sm leading-[1.85] text-ink-soft">{responsibility}</p>
                      </SpotlightCard>
                    ))}
                  </div>
                </section>
              </FadeContent>

              <FadeContent trigger="scroll" duration={0.9}>
                <section className="border-t border-rule pt-6">
                  <p className="editorial-kicker mb-4">03 · How I reviewed contributions</p>
                  <p className="editorial-measure text-base leading-[1.9] text-ink-soft md:text-lg">
                    {study.reviewApproach}
                  </p>
                  <div className="mt-7 grid grid-cols-1 gap-3 md:grid-cols-2">
                    {study.reviewedWork.map((review, index) => (
                      <a
                        key={review.href}
                        href={review.href}
                        target="_blank"
                        rel="noreferrer"
                        className="group editorial-glass editorial-glow flex min-h-28 items-center justify-between gap-5 border border-oxblood/20 p-5 transition-transform duration-500 hover:-translate-y-1 md:p-6"
                      >
                        <span>
                          <span className="mb-2 block font-mono text-[11px] tracking-[0.16em] text-brass">
                            REVIEW EXAMPLE {String(index + 1).padStart(2, "0")}
                          </span>
                          <span className="font-serif text-xl leading-snug text-ink transition-colors group-hover:text-oxblood md:text-2xl">
                            {review.title}
                          </span>
                        </span>
                        <ArrowUpRight className="size-4 shrink-0 text-oxblood transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1" />
                      </a>
                    ))}
                  </div>
                </section>
              </FadeContent>

              <FadeContent trigger="scroll" duration={0.9}>
                <section className="relative overflow-hidden border border-oxblood/30 bg-[radial-gradient(ellipse_at_15%_20%,rgba(122,35,48,0.1),transparent_65%)] p-6 shadow-[0_18px_60px_-45px_rgba(122,35,48,0.7)] md:p-10">
                  <p className="editorial-kicker mb-4">04 · A difficult technical decision</p>
                  <h2 className="font-serif text-[clamp(1.8rem,3vw,2.6rem)] leading-tight text-ink">
                    {study.technicalDecision.title}
                  </h2>
                  <p className="editorial-measure mt-5 text-base leading-[1.9] text-ink-soft md:text-lg">
                    {study.technicalDecision.detail}
                  </p>
                  <a
                    href={study.technicalDecision.href}
                    target="_blank"
                    rel="noreferrer"
                    className="editorial-link mt-6 inline-flex items-center gap-2 text-xs uppercase tracking-[0.15em] text-oxblood hover:underline underline-offset-4"
                  >
                    Read PR #375 <ArrowUpRight className="size-3.5" />
                  </a>
                </section>
              </FadeContent>

              <FadeContent trigger="scroll" duration={0.9}>
                <section className="grid grid-cols-1 gap-8 md:grid-cols-2">
                  <div className="border-t border-rule pt-6">
                    <p className="editorial-kicker mb-4">05 · What I learned</p>
                    <p className="text-sm leading-[1.9] text-ink-soft md:text-base">{study.learning}</p>
                  </div>
                  <div className="border-t border-rule pt-6">
                    <p className="editorial-kicker mb-4">06 · Constraint to keep in view</p>
                    <p className="text-sm leading-[1.9] text-ink-soft md:text-base">{study.constraint}</p>
                  </div>
                </section>
              </FadeContent>

              {item.extra ? (
                <FadeContent trigger="scroll" duration={0.8}>
                  <p className="border-l-2 border-brass pl-5 text-sm leading-relaxed text-ink-soft">
                    {item.extra}
                  </p>
                </FadeContent>
              ) : null}
            </div>
          </div>
        </div>
      </main>
      <SiteFooter />
    </div>
  );
}
