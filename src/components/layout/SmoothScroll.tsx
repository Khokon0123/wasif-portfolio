"use client";

import { useEffect, type ReactNode } from "react";
import Lenis from "lenis";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { setLenis } from "@/lib/lenis";

gsap.registerPlugin(ScrollTrigger);

export interface SmoothScrollProps {
  children: ReactNode;
}

export default function SmoothScroll({ children }: SmoothScrollProps) {
  useEffect(() => {
    // autoRaf defaults to false in lenis v1.3 — GSAP drives the tick
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      orientation: "vertical",
      smoothWheel: true,
    });

    setLenis(lenis);

    // Single animation driver: GSAP ticker → lenis.raf → DOM scroll position
    // gsap ticker time is in seconds; lenis.raf expects milliseconds
    const onTick = (time: number) => lenis.raf(time * 1000);
    gsap.ticker.add(onTick);

    // Prevent GSAP from compensating for lag spikes by jumping time forward,
    // which would cause Lenis to teleport instead of scroll smoothly
    gsap.ticker.lagSmoothing(0);

    // Keep ScrollTrigger positions in sync with Lenis smoothed scroll offset
    lenis.on("scroll", ScrollTrigger.update);

    return () => {
      gsap.ticker.remove(onTick);
      lenis.destroy();
      setLenis(null);
    };
  }, []);

  return <>{children}</>;
}
