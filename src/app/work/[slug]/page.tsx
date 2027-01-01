import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowUpRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import FadeContent from "@/components/FadeContent";
import GlareHover from "@/components/GlareHover";
import Noise from "@/components/Noise";
import { GithubIcon } from "@/components/brand-icons";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { projects } from "@/data/content";

type PageProps = { params: Promise<{ slug: string }> };

// The full case-study page is derived from the route slug, so it can't share a
// single prefetched App Shell across all /work/[slug] links (Next.js 16 instant navigation).
export const instant = false;

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);
  if (!project) return { title: "Case Study — Manisa Nayak" };
  return {
    title: `${project.name} — Case Study | Manisa Nayak`,
    description: project.thesis,
  };
}

export default async function CaseStudyPage({ params }: PageProps) {
  const { slug } = await params;
  const index = projects.findIndex((p) => p.slug === slug);
  if (index === -1) notFound();

  const project = projects[index];
  const next = projects[(index + 1) % projects.length];

  return (
    <div className="relative min-h-svh flex flex-col bg-paper text-ink">
      <Noise opacity={0.025} fps={0} fixed blendMode="multiply" />
      <SiteHeader />
      <main className="flex-1 pt-28 md:pt-32 pb-20">
        <div className="mx-auto max-w-[1400px] px-6 md:px-12">
          <Link
            href="/#work"
            className="editorial-link inline-flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-muted-foreground hover:text-oxblood"
          >
            <ArrowUpRight className="size-3.5 rotate-180" /> Back to selected work
          </Link>

          <div className="mt-10 border-t border-rule pt-8">
            <div className="flex items-center gap-4 editorial-kicker">
              <span className="font-mono text-brass tracking-normal">{project.index}</span>
              <span className="h-px w-8 bg-brass/70" />
              <span>Case Study · {project.kicker}</span>
            </div>

            <h1 className="editorial-display mt-6 text-[clamp(4rem,10vw,9rem)] text-ink">
              {project.name}
            </h1>
            <p className="font-serif italic text-[clamp(1.5rem,3vw,2.5rem)] text-oxblood mt-3 max-w-[24ch] leading-snug">
              {project.thesis}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Button asChild variant="editorial-solid" className="h-11 px-6 text-xs">
                <a href={project.live} target="_blank" rel="noreferrer">
                  Live System <ArrowUpRight className="ml-2 size-3.5" />
                </a>
              </Button>
              <Button asChild variant="editorial" className="h-11 px-6 text-xs">
                <a href={project.repo} target="_blank" rel="noreferrer">
                  GitHub Repository <GithubIcon className="ml-2 size-3.5" />
                </a>
              </Button>
              <span className="text-xs uppercase tracking-[0.16em] text-muted-foreground ml-2">
                {project.role}
                {project.status ? <span className="text-oxblood"> · {project.status}</span> : null}
              </span>
            </div>
          </div>

          <FadeContent trigger="mount" duration={0.9} className="mt-12">
            <GlareHover
              glareColor="#7a2330"
              glareOpacity={0.12}
              glareSize={320}
              className="editorial-glass editorial-glow border border-oxblood/25"
              borderRadius="0px"
              width="100%"
              height="100%"
            >
              <figure className="group p-3 md:p-5">
                <div className="relative aspect-[1200/630] w-full overflow-hidden bg-paper-deep">
                  <Image
                    src={project.image}
                    alt={project.imageAlt}
                    fill
                    priority
                    sizes="(max-width: 1024px) 100vw, (max-width: 1400px) 92vw, 1264px"
                    className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.025]"
                  />
                </div>
                <figcaption className="mt-3 flex flex-wrap items-center justify-between gap-2 text-[11px] uppercase tracking-[0.16em] text-muted-foreground">
                  <span>{project.imageAlt}</span>
                  <span>{project.stack.slice(0, 3).join(" / ")}</span>
                </figcaption>
              </figure>
            </GlareHover>
          </FadeContent>

          <div className="mt-16 grid grid-cols-1 gap-12 lg:grid-cols-12">
            <aside className="lg:col-span-4">
              <div className="lg:sticky lg:top-28 border-t border-rule pt-6 space-y-8">
                <div>
                  <p className="editorial-kicker mb-2">Role</p>
                  <p className="font-serif text-2xl text-ink">{project.role}</p>
                </div>
                <div>
                  <p className="editorial-kicker mb-2">Stack</p>
                  <p className="text-sm leading-relaxed text-ink-soft">
                    {project.stack.join("  ·  ")}
                  </p>
                </div>
                <div>
                  <p className="editorial-kicker mb-2">Links</p>
                  <div className="flex flex-col gap-2 text-sm">
                    <a href={project.live} target="_blank" rel="noreferrer" className="editorial-link inline-flex items-center gap-1.5 text-oxblood hover:underline underline-offset-4">
                      Live system <ArrowUpRight className="size-3.5" />
                    </a>
                    <a href={project.repo} target="_blank" rel="noreferrer" className="editorial-link inline-flex items-center gap-1.5 text-ink hover:text-oxblood hover:underline underline-offset-4">
                      Source repository <ArrowUpRight className="size-3.5" />
                    </a>
                  </div>
                </div>
              </div>
            </aside>

            <div className="lg:col-span-8 space-y-14">
              <FadeContent trigger="scroll" duration={0.8}>
                <section className="border-t border-rule pt-6">
                  <p className="editorial-kicker mb-4">01 · The problem</p>
                  <p className="editorial-display editorial-measure text-[clamp(1.6rem,2.8vw,2.4rem)] leading-[1.35] text-ink">
                    {project.problem}
                  </p>
                </section>
              </FadeContent>

              <FadeContent trigger="scroll" duration={0.8}>
                <section className="border-t border-rule pt-6">
                  <p className="editorial-kicker mb-4">02 · What I built</p>
                  <p className="editorial-measure text-base md:text-lg leading-[1.85] text-ink-soft">
                    {project.built}
                  </p>
                </section>
              </FadeContent>

              <FadeContent trigger="scroll" duration={0.8}>
                <section className="border-t border-rule pt-6">
                  <p className="editorial-kicker mb-4">03 · Engineering & architecture</p>
                  <ul className="list-disc pl-5 space-y-4 text-base leading-[1.8] text-ink-soft editorial-measure">
                    {project.details.map((d) => <li key={d}>{d}</li>)}
                  </ul>
                  <div className="mt-10 border-t border-rule/70 pt-5">
                    <p className="editorial-kicker mb-4">System flow</p>
                    <ol className="grid grid-cols-1 gap-0 sm:grid-cols-2">
                      {project.architecture.map((step, idx) => (
                        <li key={step.label} className="border-t border-rule/70 py-4 pr-5 sm:odd:mr-5">
                          <div className="mb-2 flex items-baseline gap-3">
                            <span className="font-mono text-[11px] text-brass">
                              {String(idx + 1).padStart(2, "0")}
                            </span>
                            <h3 className="font-serif text-xl text-ink">{step.label}</h3>
                          </div>
                          <p className="text-sm leading-[1.75] text-ink-soft">{step.detail}</p>
                        </li>
                      ))}
                    </ol>
                  </div>
                </section>
              </FadeContent>

              {project.challenges && project.challenges.length > 0 ? (
                <FadeContent trigger="scroll" duration={0.8}>
                  <section className="border-t border-rule pt-6">
                    <p className="editorial-kicker mb-4">04 · Engineering challenges & resolutions</p>
                    <div className="space-y-6 editorial-measure">
                      {project.challenges.map((c, idx) => (
                        <div key={idx} className="space-y-2">
                          <p className="font-serif italic text-lg text-oxblood leading-snug">
                            Challenge: {c.challenge}
                          </p>
                          <p className="text-base leading-[1.8] text-ink-soft">
                            <strong className="text-brass">Resolution:</strong> {c.solution}
                          </p>
                        </div>
                      ))}
                    </div>
                  </section>
                </FadeContent>
              ) : null}

              <FadeContent trigger="scroll" duration={0.8}>
                <section className="border-t border-rule pt-6">
                  <p className="editorial-kicker mb-4">
                    {project.challenges && project.challenges.length > 0 ? "05" : "04"} · Notes & constraints
                  </p>
                  <ul className="list-disc pl-5 space-y-4 text-base leading-[1.8] text-ink-soft editorial-measure">
                    {project.notes.map((n) => <li key={n}>{n}</li>)}
                  </ul>
                </section>
              </FadeContent>
            </div>
          </div>

          <div className="mt-20 border-t border-rule pt-8 flex flex-col sm:flex-row sm:items-end justify-between gap-6">
            <div>
              <p className="editorial-kicker mb-2">Next case study</p>
              <Link href={`/work/${next.slug}`} className="editorial-link editorial-display text-4xl md:text-6xl text-ink hover:text-oxblood inline-flex items-center gap-3">
                {next.name} <ArrowUpRight className="size-7 md:size-9 text-oxblood" />
              </Link>
            </div>
            <Link href="/#work" className="editorial-link text-xs uppercase tracking-[0.2em] text-muted-foreground hover:text-oxblood">
              All selected work <ArrowUpRight className="inline size-3.5" />
            </Link>
          </div>
        </div>
      </main>
      <SiteFooter />
    </div>
  );
}
