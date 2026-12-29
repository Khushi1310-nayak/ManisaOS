"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, BookOpen } from "lucide-react";
import { Button } from "@/components/ui/button";
import FadeContent from "@/components/FadeContent";
import GlareHover from "@/components/GlareHover";
import { GithubIcon } from "@/components/brand-icons";
import { SectionHeading } from "@/components/section-heading";
import { identity, projects, type Project } from "@/data/content";

function ProjectCaseStudy({ project }: { project: Project }) {
  return (
    <article className="border-t border-rule py-12 md:py-16">
      <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
        <div className="lg:col-span-5 flex flex-col">
          <div className="flex items-center gap-4 editorial-kicker">
            <span className="font-mono text-brass tracking-normal">{project.index}</span>
            <span className="h-px w-8 bg-brass/70" />
            <span>{project.kicker}</span>
          </div>

          <h3 className="editorial-display mt-6 text-[clamp(3.2rem,6vw,5.5rem)] text-ink">
            {project.name}
          </h3>
          <p className="font-serif italic text-xl md:text-2xl text-oxblood mt-3 leading-snug">
            {project.thesis}
          </p>

          <div className="mt-7 space-y-5 text-sm leading-[1.8] text-ink-soft">
            <div>
              <span className="block editorial-kicker mb-1">The problem</span>
              <p className="editorial-measure">{project.problem}</p>
            </div>
            <div>
              <span className="block editorial-kicker mb-1">What I built</span>
              <p className="editorial-measure">{project.built}</p>
            </div>
          </div>

          <p className="mt-6 text-xs uppercase tracking-[0.18em] text-muted-foreground">
            Role — {project.role}
            {project.status ? <span className="text-oxblood"> · {project.status}</span> : null}
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-2.5">
            <Button asChild variant="editorial-solid" className="h-11 px-5 text-xs">
              <a href={project.live} target="_blank" rel="noreferrer">
                Live System <ArrowUpRight className="ml-2 size-3.5 transition-transform duration-300 group-hover/button:translate-x-0.5 group-hover/button:-translate-y-0.5" />
              </a>
            </Button>
            <Button asChild variant="editorial" className="h-11 px-5 text-xs">
              <a href={project.repo} target="_blank" rel="noreferrer">
                GitHub <GithubIcon className="ml-2 size-3.5" />
              </a>
            </Button>
            <Button asChild variant="ghost" className="rounded-none h-11 px-3 text-ink hover:text-oxblood hover:bg-oxblood/5 tracking-[0.12em] uppercase text-xs editorial-link">
              <Link href={`/work/${project.slug}`}>
                <BookOpen className="mr-2 size-3.5" /> Case Study
                <ArrowUpRight className="ml-1.5 size-3.5 transition-transform duration-300 group-hover/button:translate-x-0.5 group-hover/button:-translate-y-0.5" />
              </Link>
            </Button>
          </div>
        </div>

        <div className="lg:col-span-7">
          <FadeContent trigger="scroll" duration={0.85} blur>
            <GlareHover
              glareColor="#7a2330"
              glareOpacity={0.14}
              glareSize={280}
              className="editorial-glass editorial-glow border border-oxblood/25"
              borderRadius="0px"
              width="100%"
              height="100%"
            >
              <figure className="group p-3 md:p-4">
                <div className="relative aspect-[1200/630] w-full overflow-hidden bg-paper-deep">
                  <Image
                    src={project.image}
                    alt={project.imageAlt}
                    fill
                    sizes="(max-width: 1024px) 100vw, 55vw"
                    className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.035]"
                  />
                </div>
                <figcaption className="mt-3 flex flex-wrap items-center justify-between gap-2 text-[11px] uppercase tracking-[0.16em] text-muted-foreground">
                  <span>{project.name} — {project.kicker}</span>
                  <span>{project.stack.slice(0, 3).join(" / ")}</span>
                </figcaption>
              </figure>
            </GlareHover>
          </FadeContent>
          <p className="mt-5 text-xs leading-relaxed text-muted-foreground md:text-right">
            {project.stack.join("  ·  ")}
          </p>
        </div>
      </div>
    </article>
  );
}

export function Projects() {
  return (
    <section id="work" className="pb-20 md:pb-28">
      <div className="mx-auto max-w-[1400px] px-6 md:px-12">
        <SectionHeading
          number="02"
          kicker="Selected Work"
          title="Three products,"
          italic="built end to end."
          description="Flagship work from first problem statement through shipped architecture. Each one solves a specific, real friction."
          aside={
            <Link href={identity.github} className="editorial-link hover:text-oxblood underline underline-offset-4">
              All repositories →
            </Link>
          }
        />
        {projects.map((project) => (
          <ProjectCaseStudy key={project.name} project={project} />
        ))}
        <div className="border-t border-rule" />
      </div>
    </section>
  );
}
