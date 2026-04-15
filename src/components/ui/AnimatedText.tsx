"use client";

import { useRef, useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { CustomEase } from "gsap/CustomEase";

gsap.registerPlugin(ScrollTrigger, CustomEase);
CustomEase.create("portfolio", "M0,0 C0.22,1 0.36,1 1,1");

export interface AnimatedTextProps {
  text: string;
  tag?: "h1" | "h2" | "h3" | "p";
  delay?: number;
  className?: string;
}

export default function AnimatedText({
  text,
  tag = "p",
  delay = 0,
  className,
}: AnimatedTextProps) {
  const containerRef = useRef<HTMLElement>(null);
  const wordRefs = useRef<HTMLSpanElement[]>([]);

  const words = text.split(" ");

  useEffect(() => {
    const el = containerRef.current;
    const spans = wordRefs.current.filter(Boolean);
    if (!el || !spans.length) return;

    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced) return;

    gsap.set(spans, { opacity: 0, y: 24 });

    const ctx = gsap.context(() => {
      gsap.to(spans, {
        opacity: 1,
        y: 0,
        duration: 0.6,
        ease: "portfolio",
        stagger: 0.05,
        delay,
        scrollTrigger: {
          trigger: el,
          start: "top 85%",
          once: true,
        },
      });
    }, el);

    return () => ctx.revert();
  }, [delay]);

  const Tag = tag as React.ElementType;

  return (
    <Tag ref={containerRef} className={className}>
      {words.map((word, i) => (
        // overflow-hidden clips the word while it sits below baseline
        <span key={i} className="inline-block overflow-hidden leading-[1.15]">
          <span
            ref={(el) => { if (el) wordRefs.current[i] = el; }}
            className="inline-block"
          >
            {i < words.length - 1 ? `${word}\u00A0` : word}
          </span>
        </span>
      ))}
    </Tag>
  );
}
