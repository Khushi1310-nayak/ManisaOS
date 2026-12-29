"use client";

import type { ReactNode } from "react";
import FadeContent from "@/components/FadeContent";

type SectionHeadingProps = {
  number: string;
  kicker: string;
  title: string;
  italic?: string;
  description?: string;
  aside?: ReactNode;
};

export function SectionHeading({
  number,
  kicker,
  title,
  italic,
  description,
  aside,
}: SectionHeadingProps) {
  return (
    <div className="border-t border-rule pt-8 pb-12 md:pb-16">
      <FadeContent trigger="scroll" duration={0.9} blur>
      <div className="grid grid-cols-1 gap-6 md:grid-cols-12 md:items-end">
        <div className="md:col-span-8">
          <div className="flex items-center gap-4 editorial-kicker mb-5">
            <span className="text-brass font-mono tracking-normal">{number}</span>
            <span className="h-px w-8 bg-brass/70" />
            <span>{kicker}</span>
          </div>
          <h2 className="editorial-display text-[clamp(3.25rem,7vw,6.5rem)] text-ink">
            {title}{" "}
            {italic ? <span className="italic text-oxblood">{italic}</span> : null}
          </h2>
          {description ? (
            <p className="editorial-measure mt-5 text-base leading-relaxed text-ink-soft">
              {description}
            </p>
          ) : null}
        </div>
        {aside ? (
          <div className="md:col-span-4 md:text-right text-sm text-muted-foreground">
            {aside}
          </div>
        ) : null}
      </div>
      </FadeContent>
    </div>
  );
}
