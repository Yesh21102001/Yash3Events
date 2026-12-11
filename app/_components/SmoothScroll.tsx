"use client";

import Lenis from "lenis";
import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";

/**
 * Inertial smooth scrolling + a CSS variable (--scroll-y) for parallax.
 * Skipped entirely for people who prefer reduced motion. Touch devices keep
 * their native momentum scrolling.
 */
export default function SmoothScroll() {
  const pathname = usePathname();
  const lenisRef = useRef<Lenis | null>(null);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const lenis = new Lenis({
      lerp: 0.085,
      wheelMultiplier: 0.9,
      anchors: { offset: -80 },
    });
    lenisRef.current = lenis;

    const root = document.documentElement;
    lenis.on("scroll", ({ scroll }: { scroll: number }) => {
      root.style.setProperty("--scroll-y", String(Math.round(scroll)));
    });

    let frame = requestAnimationFrame(function raf(time) {
      lenis.raf(time);
      frame = requestAnimationFrame(raf);
    });

    return () => {
      cancelAnimationFrame(frame);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  // New page: start at the top (unless the URL has a #anchor).
  useEffect(() => {
    if (!window.location.hash) lenisRef.current?.scrollTo(0, { immediate: true });
  }, [pathname]);

  return null;
}
