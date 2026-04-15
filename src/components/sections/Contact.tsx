import Section from "@/components/ui/Section";
import ScrollReveal from "@/components/ui/ScrollReveal";
import Button from "@/components/ui/Button";

const LINKS = [
  { label: "Email",    value: "mwkarim@owu.edu",              href: "mailto:mwkarim@owu.edu"                     },
  { label: "Phone",    value: "(740) 803-6371",               href: "tel:+17408036371"                           },
  { label: "GitHub",   value: "github.com/Wasif-Karim03",     href: "https://github.com/Wasif-Karim03"           },
  { label: "LinkedIn", value: "linkedin.com/in/wasifkarim",   href: "https://linkedin.com/in/wasifkarim"         },
] as const;

export default function Contact() {
  return (
    <Section id="contact" eyebrow="Contact" sectionNumber="05" className="py-32">
      <div className="grid grid-cols-1 gap-16 lg:grid-cols-2 lg:gap-24">

        {/* Left — headline + CTA */}
        <div>
          <ScrollReveal direction="up">
            <h2 className="font-display text-5xl text-text leading-tight mb-6">
              Let&apos;s build something that matters.
            </h2>
          </ScrollReveal>
          <ScrollReveal direction="up" delay={0.1}>
            <p className="font-body text-muted text-lg leading-relaxed mb-10 max-w-sm">
              Open to backend engineering roles, distributed systems challenges,
              and founders who need a technical co-pilot. STEM OPT — no
              sponsorship required.
            </p>
          </ScrollReveal>
          <ScrollReveal direction="up" delay={0.2}>
            <Button variant="primary" size="lg" href="mailto:mwkarim@owu.edu">
              Send a Message
            </Button>
          </ScrollReveal>
        </div>

        {/* Right — contact links + badge */}
        <div className="space-y-6">
          {LINKS.map(({ label, value, href }, i) => (
            <ScrollReveal key={label} direction="up" delay={i * 0.07}>
              <a
                href={href}
                target={href.startsWith("http") ? "_blank" : undefined}
                rel={href.startsWith("http") ? "noopener noreferrer" : undefined}
                className="flex items-center justify-between border-b border-border pb-6 group"
              >
                <span className="font-mono text-xs text-gold tracking-[3px] uppercase">
                  {label}
                </span>
                <span className="font-body text-muted text-sm group-hover:text-text transition-colors duration-300">
                  {value}
                </span>
              </a>
            </ScrollReveal>
          ))}

          {/* STEM OPT Badge */}
          <ScrollReveal direction="up" delay={0.35}>
            <div className="border border-success/30 bg-success/5 px-6 py-4 mt-8">
              <p className="font-mono text-success text-xs tracking-[3px] uppercase">
                ✓ STEM OPT — No Sponsorship Required
              </p>
              <p className="font-body text-muted text-sm mt-1">
                Authorized to work in the US through STEM OPT extension.
                Available May 2026.
              </p>
            </div>
          </ScrollReveal>
        </div>

      </div>
    </Section>
  );
}
