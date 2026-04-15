import Link from "next/link";

const NAV_LINKS = [
  { label: "About",      href: "#about"      },
  { label: "Projects",   href: "#projects"   },
  { label: "Experience", href: "#experience" },
  { label: "Contact",    href: "#contact"    },
] as const;

const SOCIAL_LINKS = [
  { label: "GitHub",   href: "https://github.com/Wasif-Karim03"         },
  { label: "LinkedIn", href: "https://linkedin.com/in/wasifkarim"       },
  { label: "Email",    href: "mailto:mwkarim@owu.edu"                   },
] as const;

export default function Footer() {
  return (
    <footer className="border-t border-border py-16">
      <div className="mx-auto max-w-7xl px-8">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-3">

          {/* Col 1 — Identity */}
          <div>
            <p className="font-display text-xl text-text mb-2">Wasif Karim</p>
            <p className="font-body text-muted text-sm leading-relaxed max-w-xs">
              Backend engineer. Distributed systems. From 7M+ listings to
              autonomous vehicles.
            </p>
          </div>

          {/* Col 2 — Nav */}
          <div>
            <p className="font-mono text-gold text-xs tracking-[3px] uppercase mb-6">
              Navigation
            </p>
            <ul className="space-y-3">
              {NAV_LINKS.map(({ label, href }) => (
                <li key={label}>
                  <Link
                    href={href}
                    className="font-body text-muted text-sm hover:text-text transition-colors duration-300"
                  >
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 3 — Social */}
          <div>
            <p className="font-mono text-gold text-xs tracking-[3px] uppercase mb-6">
              Connect
            </p>
            <ul className="space-y-3">
              {SOCIAL_LINKS.map(({ label, href }) => (
                <li key={label}>
                  <a
                    href={href}
                    target={href.startsWith("http") ? "_blank" : undefined}
                    rel={href.startsWith("http") ? "noopener noreferrer" : undefined}
                    className="font-body text-muted text-sm hover:text-text transition-colors duration-300"
                  >
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

        </div>

        {/* Bottom bar */}
        <div className="mt-16 pt-8 border-t border-border flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
          <p className="font-mono text-tertiary text-xs">
            © {new Date().getFullYear()} Wasif Karim. All rights reserved.
          </p>
          <p className="font-mono text-tertiary text-xs tracking-[2px] uppercase">
            STEM OPT — Available May 2026
          </p>
        </div>
      </div>
    </footer>
  );
}
