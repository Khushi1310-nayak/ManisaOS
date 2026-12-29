"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowUpRight, Menu } from "lucide-react";
import { Button } from "@/components/ui/button";
import Magnet from "@/components/Magnet";
import { Sheet, SheetContent, SheetTrigger, SheetClose, SheetTitle } from "@/components/ui/sheet";
import { identity } from "@/data/content";

const nav = [
  { label: "About", href: "#about" },
  { label: "Work", href: "#work" },
  { label: "Skills", href: "#skills" },
  { label: "Journey", href: "#journey" },
  { label: "Contact", href: "#contact" },
];

export function SiteHeader() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-500 ${
        scrolled
          ? "bg-paper/92 backdrop-blur-md border-b border-rule"
          : "bg-transparent border-b border-transparent"
      }`}
    >
      <div className="mx-auto max-w-[1400px] px-6 md:px-12 h-20 flex items-center justify-between gap-6">
        <Link href="#home" className="group flex items-center gap-3" aria-label="Manisa Nayak — Home">
          <span className="w-9 h-9 border border-oxblood text-oxblood flex items-center justify-center font-serif italic text-lg leading-none transition-colors duration-300 group-hover:bg-oxblood group-hover:text-paper">
            {identity.monogram}
          </span>
          <span className="font-serif text-2xl tracking-tight text-ink">{identity.name}</span>
        </Link>

        <nav className="hidden md:flex items-center gap-8" aria-label="Main navigation">
          {nav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="relative text-[13px] tracking-wide text-ink-soft hover:text-oxblood transition-colors after:content-[''] after:absolute after:-bottom-1 after:left-0 after:h-px after:w-0 after:bg-oxblood after:transition-all after:duration-300 hover:after:w-full"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <Magnet magnetStrength={0.22} padding={14} className="hidden sm:block">
            <Button asChild variant="editorial-solid" className="h-10 px-5 text-xs">
              <Link href="#contact">
                Let&apos;s Talk <ArrowUpRight className="ml-1.5 size-3.5 transition-transform duration-300 group-hover/button:translate-x-0.5 group-hover/button:-translate-y-0.5" />
              </Link>
            </Button>
          </Magnet>

          <Sheet>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon" className="md:hidden text-ink hover:text-oxblood" aria-label="Open menu">
                <Menu className="size-5" />
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="bg-paper border-l border-rule p-8 sm:max-w-sm">
              <SheetTitle className="font-serif text-3xl text-ink mb-10">{identity.name}</SheetTitle>
              <nav className="flex flex-col divide-y divide-rule" aria-label="Mobile navigation">
                {nav.map((item, i) => (
                  <SheetClose asChild key={item.href}>
                    <Link
                      href={item.href}
                      className="py-5 flex items-baseline gap-4 font-serif text-3xl text-ink hover:text-oxblood transition-colors"
                    >
                      <span className="font-sans text-[11px] tracking-widest text-brass">0{i + 1}</span>
                      {item.label}
                    </Link>
                  </SheetClose>
                ))}
              </nav>
              <div className="mt-10 text-sm text-muted-foreground">
                <a href={`mailto:${identity.email}`} className="underline underline-offset-4 hover:text-oxblood">
                  {identity.email}
                </a>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
