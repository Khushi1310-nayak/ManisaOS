import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { SoundToggle } from "@/components/click-feedback";
import { identity } from "@/data/content";

export function SiteFooter() {
  return (
    <footer className="border-t border-rule bg-paper-deep/60">
      <div className="mx-auto max-w-[1400px] px-6 md:px-12 py-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        <div className="flex items-center gap-3">
          <span className="w-8 h-8 border border-oxblood text-oxblood flex items-center justify-center font-serif italic text-base leading-none">
            {identity.monogram}
          </span>
          <span className="font-serif text-xl text-ink">{identity.name}</span>
          <span className="hidden sm:inline text-xs text-muted-foreground ml-3">
            © 2026 · {identity.founderNote}
          </span>
        </div>
        <div className="flex items-center gap-6 text-xs tracking-wide uppercase">
          <SoundToggle />
          <a href={identity.github} target="_blank" rel="noreferrer" className="hover:text-oxblood transition-colors inline-flex items-center gap-1">
            GitHub <ArrowUpRight className="size-3" />
          </a>
          <a href={identity.linkedin} target="_blank" rel="noreferrer" className="hover:text-oxblood transition-colors inline-flex items-center gap-1">
            LinkedIn <ArrowUpRight className="size-3" />
          </a>
          <Link href="#home" className="hover:text-oxblood transition-colors inline-flex items-center gap-1">
            Top <ArrowUpRight className="size-3 rotate-180" />
          </Link>
        </div>
      </div>
    </footer>
  );
}
