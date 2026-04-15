"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import gsap from "gsap";

const NAV_LINKS = [
  { label: "About",      href: "#about"      },
  { label: "Projects",   href: "#projects"   },
  { label: "Experience", href: "#experience" },
  { label: "Contact",    href: "#contact"    },
] as const;

export default function Navbar() {
  const [solid, setSolid] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const overlayRef = useRef<HTMLDivElement>(null);
  const linkRefs = useRef<HTMLAnchorElement[]>([]);

  // Transparent → solid at 100px
  useEffect(() => {
    const onScroll = () => setSolid(window.scrollY > 100);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Staggered mobile overlay open/close
  useEffect(() => {
    const overlay = overlayRef.current;
    const links = linkRefs.current.filter(Boolean);
    if (!overlay) return;

    if (menuOpen) {
      gsap.set(overlay, { display: "flex" });
      gsap.fromTo(overlay, { opacity: 0 }, { opacity: 1, duration: 0.3, ease: "power2.out" });
      gsap.fromTo(links, { opacity: 0, y: 20 }, {
        opacity: 1, y: 0, duration: 0.4, ease: "power3.out", stagger: 0.07, delay: 0.1,
      });
    } else {
      gsap.to(overlay, {
        opacity: 0, duration: 0.25, ease: "power2.in",
        onComplete: () => gsap.set(overlay, { display: "none" }),
      });
    }
  }, [menuOpen]);

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          solid ? "bg-bg border-b border-border" : "bg-transparent"
        }`}
      >
        <div className="mx-auto max-w-7xl px-8 h-16 flex items-center justify-between">
          {/* Logo */}
          <Link
            href="/"
            className="font-display text-xl text-text hover:text-gold transition-colors duration-300"
          >
            Wasif Karim
          </Link>

          {/* Desktop nav */}
          <nav className="hidden md:flex items-center gap-8">
            {NAV_LINKS.map(({ label, href }) => (
              <Link
                key={label}
                href={href}
                className="font-mono text-xs text-muted tracking-[2px] uppercase hover:text-text transition-colors duration-300"
              >
                {label}
              </Link>
            ))}
          </nav>

          {/* Mobile hamburger */}
          <button
            className="md:hidden flex flex-col gap-1.5 p-1"
            onClick={() => setMenuOpen((o) => !o)}
            aria-label={menuOpen ? "Close menu" : "Open menu"}
          >
            <span className={`block w-6 h-px bg-text transition-all duration-300 ${menuOpen ? "rotate-45 translate-y-2.5" : ""}`} />
            <span className={`block w-6 h-px bg-text transition-all duration-300 ${menuOpen ? "opacity-0" : ""}`} />
            <span className={`block w-6 h-px bg-text transition-all duration-300 ${menuOpen ? "-rotate-45 -translate-y-2.5" : ""}`} />
          </button>
        </div>
      </header>

      {/* Mobile fullscreen overlay */}
      <div
        ref={overlayRef}
        className="fixed inset-0 z-40 bg-bg hidden flex-col items-center justify-center gap-10"
      >
        {NAV_LINKS.map(({ label, href }, i) => (
          <Link
            key={label}
            href={href}
            ref={(el) => { if (el) linkRefs.current[i] = el; }}
            onClick={() => setMenuOpen(false)}
            className="font-display text-4xl text-text hover:text-gold transition-colors duration-300"
          >
            {label}
          </Link>
        ))}
      </div>
    </>
  );
}
