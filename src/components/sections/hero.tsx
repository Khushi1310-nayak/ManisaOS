"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Download } from "lucide-react";
import { Button } from "@/components/ui/button";
import FadeContent from "@/components/FadeContent";
import ShinyText from "@/components/ShinyText";
import SpotlightCard from "@/components/SpotlightCard";
import Noise from "@/components/Noise";
import { identity } from "@/data/content";

export function Hero() {
  return (
    <section id="home" className="relative overflow-hidden pt-28 md:pt-32 pb-16 md:pb-24">
      <div className="mx-auto max-w-[1400px] px-6 md:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          <div className="lg:col-span-7">
            <FadeContent trigger="mount" delay={0.12} duration={1.8} blur={6}>
              <h1
                aria-label={identity.name}
                className="editorial-display flex flex-wrap items-baseline gap-x-[0.2em] text-[clamp(4.25rem,10vw,9.5rem)] leading-[0.98]"
              >
                <ShinyText
                  text="Manisa"
                  color="#171411"
                  shineColor="#7a2330"
                  trigger="hover"
                  speed={2.6}
                  shineWidth={24}
                  glow={0.12}
                  className="inline-block"
                />
                <ShinyText
                  text="Nayak"
                  color="#7a2330"
                  shineColor="#c9a86a"
                  trigger="hover"
                  speed={2.6}
                  shineWidth={24}
                  glow={0.12}
                  className="inline-block"
                />
              </h1>
            </FadeContent>

            <FadeContent trigger="mount" delay={0.55} duration={1.2} blur>
              <ShinyText
                text={identity.roleLine}
                color="#7a2330"
                shineColor="#c9a86a"
                trigger="hover"
                speed={2.8}
                shineWidth={24}
                glow={0.12}
                className="mt-7 inline-block text-[clamp(1.05rem,1.6vw,1.35rem)] font-medium tracking-[0.04em]"
              />
              <p className="editorial-measure mt-5 text-base md:text-lg leading-[1.75] text-ink-soft">
                I build full-stack products where careful engineering meets applied AI — from fair
                collaboration analytics to multi-agent styling and event-driven market intelligence.
              </p>

              <div className="mt-8 border-l-2 border-brass pl-4">
                <p className="text-sm md:text-base font-semibold leading-relaxed tracking-wide text-ink">
                  {identity.heroStatement}
                </p>
                <p className="font-serif italic text-lg text-oxblood mt-2">
                  {identity.founderNote}
                </p>
              </div>

              <div className="mt-10 flex flex-wrap items-center gap-3">
                <Button asChild variant="editorial-solid" className="h-12 px-7 text-xs">
                  <Link href="#work">
                    Explore Selected Work <ArrowUpRight className="ml-2 size-4" />
                  </Link>
                </Button>
                <Button asChild variant="editorial" className="h-12 px-7 text-xs">
                  <a href={identity.resumeUrl} target="_blank" rel="noreferrer">
                    Download Résumé <Download className="ml-2 size-3.5" />
                  </a>
                </Button>
              </div>
            </FadeContent>
          </div>

          <div className="lg:col-span-5">
            <FadeContent trigger="mount" delay={0.38} duration={1.4} blur>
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
            Read the story <ArrowUpRight className="size-3.5" />
          </a>
        </div>
      </div>
    </section>
  );
}
