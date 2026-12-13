"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import Lenis from "lenis";
import "lenis/dist/lenis.css";

/**
 * Adds a small amount of scroll "resistance": wheel and trackpad scrolling eases
 * toward its target instead of jumping, and travels a bit less per wheel tick.
 * Touch devices keep native scrolling. Visitors who prefer reduced motion get
 * normal scrolling.
 *
 * Tuning: lower LERP = heavier/more drag; lower WHEEL = less distance per tick.
 */
const LERP = 0.075;
const WHEEL = 0.8;

let lenis: Lenis | null = null;

export function SmoothScroll() {
  const pathname = usePathname();

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    lenis = new Lenis({
      lerp: LERP,
      wheelMultiplier: WHEEL,
      smoothWheel: true,
      syncTouch: false,
      anchors: true,
    });

    let frame = 0;
    const raf = (time: number) => {
      lenis?.raf(time);
      frame = requestAnimationFrame(raf);
    };
    frame = requestAnimationFrame(raf);

    return () => {
      cancelAnimationFrame(frame);
      lenis?.destroy();
      lenis = null;
    };
  }, []);

  // Start each new page at the top without an animated scroll.
  useEffect(() => {
    lenis?.scrollTo(0, { immediate: true });
  }, [pathname]);

  return null;
}
