"use client";

import { useRef, useEffect } from "react";
import gsap from "gsap";

const ITEMS = [
  "Airbnb",
  "Hilton",
  "Ohio Wesleyan University",
  "HackPrinceton Winner",
  "Airbnb",
  "Hilton",
  "Ohio Wesleyan University",
  "HackPrinceton Winner",
] as const;

export default function Marquee() {
  const trackRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;

    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced) return;

    // Animate to -50% (one full copy), then wrap — creates seamless infinite loop
    const tween = gsap.to(track, {
      xPercent: -50,
      duration: 20,
      ease: "none",
      repeat: -1,
      modifiers: {
        xPercent: gsap.utils.wrap(-50, 0),
      },
    });

    return () => { tween.kill(); };
  }, []);

  return (
    <div className="py-16 border-y border-border overflow-hidden">
      <div ref={trackRef} className="flex whitespace-nowrap">
        {ITEMS.map((item, i) => (
          <span key={i} className="inline-flex items-center gap-8 px-12">
            <span className="font-display text-2xl text-muted/40 italic">
              {item}
            </span>
            <span className="w-1.5 h-1.5 bg-gold shrink-0" />
          </span>
        ))}
      </div>
    </div>
  );
}
