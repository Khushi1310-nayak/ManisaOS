"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";

export function EditorialCursor() {
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const fine = window.matchMedia("(pointer: fine)");
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (!fine.matches || reduce.matches) return;

    const dot = dotRef.current;
    const ring = ringRef.current;
    if (!dot || !ring) return;

    document.documentElement.classList.add("has-editorial-cursor");
    gsap.set([dot, ring], { xPercent: -50, yPercent: -50, opacity: 0 });

    const dotX = gsap.quickTo(dot, "x", { duration: 0.08, ease: "power3.out" });
    const dotY = gsap.quickTo(dot, "y", { duration: 0.08, ease: "power3.out" });
    const ringX = gsap.quickTo(ring, "x", { duration: 0.32, ease: "power3.out" });
    const ringY = gsap.quickTo(ring, "y", { duration: 0.32, ease: "power3.out" });

    let shown = false;
    const onMove = (e: PointerEvent) => {
      if (!shown) {
        shown = true;
        gsap.to([dot, ring], { opacity: 1, duration: 0.35 });
      }
      dotX(e.clientX);
      dotY(e.clientY);
      ringX(e.clientX);
      ringY(e.clientY);
    };

    const interactive = "a, button, [role='button'], input, textarea, select, summary";
    const onOver = (e: PointerEvent) => {
      const target = e.target as Element | null;
      const active = !!target?.closest(interactive);
      gsap.to(ring, {
        scale: active ? 1.75 : 1,
        borderColor: active ? "rgba(122, 35, 48, 0.85)" : "rgba(176, 141, 87, 0.55)",
        backgroundColor: active ? "rgba(122, 35, 48, 0.08)" : "rgba(122, 35, 48, 0)",
        duration: 0.32,
        ease: "power3.out",
      });
      gsap.to(dot, { scale: active ? 0.55 : 1, duration: 0.25 });
    };

    const onDown = () => gsap.to(ring, { scale: 0.82, duration: 0.18 });
    const onUp = () => gsap.to(ring, { scale: 1, duration: 0.25 });
    const onLeave = () => gsap.to([dot, ring], { opacity: 0, duration: 0.25 });

    window.addEventListener("pointermove", onMove, { passive: true });
    document.addEventListener("pointerover", onOver, { passive: true });
    window.addEventListener("pointerdown", onDown, { passive: true });
    window.addEventListener("pointerup", onUp, { passive: true });
    document.addEventListener("pointerleave", onLeave, { passive: true });

    return () => {
      document.documentElement.classList.remove("has-editorial-cursor");
      window.removeEventListener("pointermove", onMove);
      document.removeEventListener("pointerover", onOver);
      window.removeEventListener("pointerdown", onDown);
      window.removeEventListener("pointerup", onUp);
      document.removeEventListener("pointerleave", onLeave);
    };
  }, []);

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-[9999] hidden md:block">
      <div
        ref={ringRef}
        className="fixed top-0 left-0 size-9 rounded-full border border-brass/55 opacity-0 will-change-transform"
      />
      <div
        ref={dotRef}
        className="fixed top-0 left-0 size-1.5 rounded-full bg-oxblood opacity-0 will-change-transform"
      />
    </div>
  );
}
