"use client";

import { useRef, useEffect } from "react";
import gsap from "gsap";
import { CustomEase } from "gsap/CustomEase";
import Button from "@/components/ui/Button";

gsap.registerPlugin(CustomEase);
CustomEase.create("portfolio", "M0,0 C0.22,1 0.36,1 1,1");

const HEADLINE = "I build systems that scale to millions.";
const WORDS = HEADLINE.split(" ");

export default function Hero() {
  const wordRefs = useRef<HTMLSpanElement[]>([]);
  const subRef = useRef<HTMLParagraphElement>(null);
  const ctaRef = useRef<HTMLDivElement>(null);
  const eyebrowRef = useRef<HTMLParagraphElement>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    const spans = wordRefs.current.filter(Boolean);
    const sub = subRef.current;
    const cta = ctaRef.current;
    const eyebrow = eyebrowRef.current;
    if (!spans.length || !sub || !cta || !eyebrow) return;

    if (prefersReduced) return;

    const tl = gsap.timeline({ delay: 0.2 });

    // Eyebrow
    tl.fromTo(eyebrow,
      { opacity: 0, y: 10 },
      { opacity: 1, y: 0, duration: 0.5, ease: "portfolio" }
    );

    // Headline — word by word
    gsap.set(spans, { opacity: 0, y: 30 });
    tl.to(spans, {
      opacity: 1,
      y: 0,
      duration: 0.6,
      ease: "portfolio",
      stagger: 0.05,
    }, "-=0.2");

    // Subtitle
    tl.fromTo(sub,
      { opacity: 0, y: 20 },
      { opacity: 1, y: 0, duration: 0.6, ease: "portfolio" },
      "-=0.3"
    );

    // CTAs
    tl.fromTo(cta,
      { opacity: 0, y: 16 },
      { opacity: 1, y: 0, duration: 0.5, ease: "portfolio" },
      "-=0.3"
    );
  }, []);

  return (
    <section className="relative min-h-screen flex flex-col justify-center items-center px-8 pt-16">
      <div className="mx-auto w-full max-w-4xl text-center">

        {/* Eyebrow */}
        <p
          ref={eyebrowRef}
          className="font-mono text-gold text-xs tracking-[4px] uppercase mb-8"
        >
          Backend Engineer
        </p>

        {/* Headline — word-by-word reveal */}
        <h1 className="font-display text-6xl md:text-7xl lg:text-8xl text-text leading-none mb-8">
          {WORDS.map((word, i) => (
            <span key={i} className="inline-block overflow-hidden leading-[1.1]">
              <span
                ref={(el) => { if (el) wordRefs.current[i] = el; }}
                className="inline-block"
              >
                {i < WORDS.length - 1 ? `${word}\u00A0` : word}
              </span>
            </span>
          ))}
        </h1>

        {/* Subtitle */}
        <p
          ref={subRef}
          className="font-body text-muted text-xl md:text-2xl leading-relaxed max-w-xl mx-auto mb-12"
        >
          Airbnb. Hilton. Robotics. From 7M+ listings to autonomous vehicles.
        </p>

        {/* CTAs */}
        <div ref={ctaRef} className="flex flex-wrap items-center justify-center gap-4">
          <Button variant="primary" size="lg" href="#projects">
            View Work
          </Button>
          <Button variant="ghost" size="lg" href="#contact">
            Get in Touch
          </Button>
        </div>

      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2">
        <span className="font-mono text-tertiary text-xs tracking-[3px] uppercase">Scroll</span>
        <div className="w-px h-12 bg-gradient-to-b from-tertiary to-transparent" />
      </div>
    </section>
  );
}
