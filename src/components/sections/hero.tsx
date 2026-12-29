"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowDownRight, ArrowUpRight, Download } from "lucide-react";
import { Button } from "@/components/ui/button";
import SplitText from "@/components/SplitText";
import FadeContent from "@/components/FadeContent";
import SpotlightCard from "@/components/SpotlightCard";
import Noise from "@/components/Noise";
import Magnet from "@/components/Magnet";
import { identity } from "@/data/content";

export function Hero() {
  return (
    <section id="home" className="relative overflow-hidden pt-28 md:pt-32 pb-16 md:pb-24">
      <div className="mx-auto max-w-[1400px] px-6 md:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          <div className="lg:col-span-7">
            <FadeContent trigger="mount" duration={0.8} className="flex items-center gap-4 editorial-kicker mb-8">
              <span className="h-px w-10 bg-oxblood" />
              <span>Selected Portfolio · 2026</span>
            </FadeContent>

            <SplitText
              text={identity.name}
              tag="h1"
              trigger="load"
              splitType="words"
              effect="rise"
              mask
              delay={110}
              duration={1.15}
              textAlign="left"
              className="editorial-display text-[clamp(4.25rem,10vw,9.5rem)] text-ink"
            />

            <FadeContent trigger="mount" delay={0.35} duration={0.9}>
              <p className="mt-7 text-[clamp(1.05rem,1.6vw,1.35rem)] tracking-[0.04em] text-ink font-medium">
                {identity.roleLine}
              </p>
              <p className="editorial-measure mt-5 text-base md:text-lg leading-[1.75] text-ink-soft">
                I build full-stack products where careful engineering meets applied AI — from fair
                collaboration analytics to multi-agent styling and event-driven market intelligence.
              </p>

              <div className="mt-8 border-l-2 border-brass pl-4">
                <p className="text-xs md:text-[13px] leading-relaxed tracking-wide text-ink-soft">
                  {identity.credentialsLine}
                </p>
                <p className="font-serif italic text-lg text-oxblood mt-2">
                  {identity.founderNote}
                </p>
              </div>

              <div className="mt-10 flex flex-wrap items-center gap-3">
                <Magnet magnetStrength={0.2} padding={18}>
                  <Button asChild variant="editorial-solid" className="h-12 px-7 text-xs">
                    <Link href="#work">
                      Explore Selected Work <ArrowDownRight className="ml-2 size-4 transition-transform duration-300 group-hover/button:translate-x-0.5 group-hover/button:translate-y-0.5" />
                    </Link>
                  </Button>
                </Magnet>
                <Magnet magnetStrength={0.2} padding={18}>
                  <Button asChild variant="editorial" className="h-12 px-7 text-xs">
                    <a href={identity.resumeUrl} target="_blank" rel="noreferrer">
                      Download Résumé <Download className="ml-2 size-3.5 transition-transform duration-300 group-hover/button:translate-y-0.5" />
                    </a>
                  </Button>
                </Magnet>
              </div>
            </FadeContent>
          </div>

          <div className="lg:col-span-5">
            <FadeContent trigger="mount" delay={0.25} duration={1}>
              <figure className="relative">
                <SpotlightCard
                  theme="light"
                  spotlightColor="rgba(122, 35, 48, 0.22)"
                  intensity={0.75}
                  borderGlow={0.45}
                  grain={0.04}
                  className="p-3 editorial-glass editorial-glow rounded-none"
                >
                  <div className="relative aspect-[4/5] w-full overflow-hidden bg-paper-deep">
                    <Image
                      src={identity.portrait}
                      alt="Portrait of Manisa Nayak"
                      fill
                      priority
                      sizes="(max-width: 1024px) 100vw, 40vw"
                      className="object-cover object-top"
                    />
                    <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink/25 via-transparent to-transparent" />
                    <Noise opacity={0.04} fps={0} blendMode="multiply" />
                  </div>
                </SpotlightCard>
                <figcaption className="mt-3 flex items-center justify-between text-[11px] uppercase tracking-[0.18em] text-muted-foreground">
                  <span className="font-serif normal-case italic text-base tracking-normal text-oxblood">
                    Manisa Nayak
                  </span>
                  <span className="inline-flex items-center gap-1">
                    Founder, ContriTrack <ArrowUpRight className="size-3" />
                  </span>
                </figcaption>
              </figure>
            </FadeContent>
          </div>
        </div>

        <div className="mt-16 md:mt-20 border-t border-rule pt-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-[11px] uppercase tracking-[0.22em] text-muted-foreground">
          <span>ContriTrack · STYLA · PulseMark</span>
          <a href="#about" className="inline-flex items-center gap-2 text-oxblood hover:underline underline-offset-4">
            Read the story <ArrowDownRight className="size-3.5" />
          </a>
        </div>
      </div>
    </section>
  );
}
