import AnimatedText from "@/components/ui/AnimatedText";
import Button from "@/components/ui/Button";
import ScrollReveal from "@/components/ui/ScrollReveal";
import Section from "@/components/ui/Section";

// ─── Static data ─────────────────────────────────────────────────────────────

const COLORS = [
  { label: "bg",           hex: "#0a0a0a", cls: "bg-bg",           border: true  },
  { label: "bg-secondary", hex: "#111111", cls: "bg-bg-secondary",  border: true  },
  { label: "bg-elevated",  hex: "#1a1a1a", cls: "bg-bg-elevated",   border: true  },
  { label: "text",         hex: "#f5f0e8", cls: "bg-text",          border: false },
  { label: "muted",        hex: "#8a8070", cls: "bg-muted",         border: false },
  { label: "tertiary",     hex: "#5a5348", cls: "bg-tertiary",      border: false },
  { label: "accent",       hex: "#4A6CF7", cls: "bg-accent",        border: false },
  { label: "accent-hover", hex: "#5B7CF8", cls: "bg-accent-hover",  border: false },
  { label: "gold",         hex: "#c9a84c", cls: "bg-gold",          border: false },
  { label: "border",       hex: "#222222", cls: "bg-border",        border: true  },
  { label: "success",      hex: "#34D399", cls: "bg-success",       border: false },
] as const;

const TYPE_SCALE = [
  { tag: "h1", size: "text-7xl",  font: "font-display", label: "Display / H1",  sample: "Scale to millions" },
  { tag: "h2", size: "text-5xl",  font: "font-display", label: "Heading / H2",  sample: "Production systems" },
  { tag: "h3", size: "text-3xl",  font: "font-display", label: "Heading / H3",  sample: "Backend Engineer"   },
  { tag: "p",  size: "text-xl",   font: "font-body",    label: "Body Large",    sample: "Airbnb. Hilton. Robotics. From 7M+ listings to autonomous vehicles." },
  { tag: "p",  size: "text-base", font: "font-body",    label: "Body Base",     sample: "Building distributed systems, microservice architectures, and real-time data pipelines at scale." },
  { tag: "p",  size: "text-sm",   font: "font-body",    label: "Body Small",    sample: "CS + Astrophysics — Ohio Wesleyan University — 3.82 GPA" },
  { tag: "p",  size: "text-xs",   font: "font-mono",    label: "Mono / Label",  sample: "01 — EXPERIENCE  /  STEM OPT — NO SPONSORSHIP REQUIRED" },
] as const;

const SPACING = [
  { token: "2",  px: "16px",  w: "w-4"  },
  { token: "4",  px: "32px",  w: "w-8"  },
  { token: "8",  px: "64px",  w: "w-16" },
  { token: "16", px: "128px", w: "w-32" },
  { token: "18", px: "72px",  w: "w-18" },
  { token: "22", px: "88px",  w: "w-22" },
  { token: "26", px: "104px", w: "w-26" },
] as const;

// ─── Page ─────────────────────────────────────────────────────────────────────

export default function DesignSystemPage() {
  return (
    <main className="min-h-screen py-16 space-y-32">

      {/* ── Header ── */}
      <div className="mx-auto max-w-7xl px-8">
        <p className="font-mono text-gold text-xs tracking-[4px] uppercase mb-8">
          Living Reference
        </p>
        <AnimatedText
          text="Design System"
          tag="h1"
          className="font-display text-7xl text-text leading-none mb-6"
        />
        <ScrollReveal direction="up" delay={0.3}>
          <p className="font-body text-muted text-lg max-w-xl">
            Tokens, typography, components, and motion — the complete visual
            language for Wasif Karim&apos;s portfolio.
          </p>
        </ScrollReveal>
        <div className="mt-12 h-px bg-border" />
      </div>

      {/* ── 01 Colors ── */}
      <Section eyebrow="Color Tokens" sectionNumber="01">
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6">
          {COLORS.map((c) => (
            <ScrollReveal key={c.label} direction="up">
              <div className={`h-20 w-full ${c.cls} ${c.border ? "border border-border" : ""} mb-3`} />
              <p className="font-body text-text text-sm font-medium">{c.label}</p>
              <p className="font-mono text-muted text-xs mt-0.5">{c.hex}</p>
            </ScrollReveal>
          ))}
        </div>
      </Section>

      {/* ── 02 Typography ── */}
      <Section eyebrow="Typography Scale" sectionNumber="02">
        <div className="space-y-10">
          {TYPE_SCALE.map(({ tag: Tag, size, font, label, sample }) => (
            <ScrollReveal key={label} direction="up">
              <div className="border-b border-border pb-10">
                <div className="flex items-baseline gap-6 mb-4">
                  <span className="font-mono text-gold text-xs tracking-[3px] uppercase w-28 shrink-0">
                    {label}
                  </span>
                  <span className="font-mono text-tertiary text-xs">
                    {size} · {font}
                  </span>
                </div>
                <Tag className={`${size} ${font} text-text leading-tight`}>
                  {sample}
                </Tag>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </Section>

      {/* ── 03 Spacing ── */}
      <Section eyebrow="Spacing Scale" sectionNumber="03">
        <p className="font-mono text-muted text-xs mb-10 tracking-[2px]">
          8px base grid — tokens 18, 22, 26 are extended
        </p>
        <div className="space-y-5">
          {SPACING.map(({ token, px, w }) => (
            <ScrollReveal key={token} direction="left">
              <div className="flex items-center gap-8">
                <span className="font-mono text-muted text-xs w-10 text-right shrink-0">
                  {token}
                </span>
                <div className={`${w} h-4 bg-accent/30 border border-accent/50 shrink-0`} />
                <span className="font-mono text-tertiary text-xs">{px}</span>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </Section>

      {/* ── 04 AnimatedText ── */}
      <Section eyebrow="AnimatedText" sectionNumber="04">
        <p className="font-mono text-tertiary text-xs mb-16 tracking-[2px]">
          Scroll to trigger — word-by-word via GSAP ScrollTrigger
        </p>
        <div className="space-y-16">
          <div>
            <p className="font-mono text-gold text-xs tracking-[3px] uppercase mb-6">
              tag=&quot;h1&quot;
            </p>
            <AnimatedText
              text="I build systems that scale to millions."
              tag="h1"
              className="font-display text-5xl text-text leading-tight"
            />
          </div>
          <div>
            <p className="font-mono text-gold text-xs tracking-[3px] uppercase mb-6">
              tag=&quot;h2&quot; · delay=0.2
            </p>
            <AnimatedText
              text="Airbnb. Hilton. Robotics. From 7M+ listings to autonomous vehicles."
              tag="h2"
              delay={0.2}
              className="font-display text-3xl text-muted leading-snug"
            />
          </div>
          <div>
            <p className="font-mono text-gold text-xs tracking-[3px] uppercase mb-6">
              tag=&quot;p&quot; · delay=0.4
            </p>
            <AnimatedText
              text="Backend engineer with production experience building distributed systems at scale."
              tag="p"
              delay={0.4}
              className="font-body text-lg text-muted leading-relaxed max-w-2xl"
            />
          </div>
        </div>
      </Section>

      {/* ── 05 ScrollReveal ── */}
      <Section eyebrow="ScrollReveal" sectionNumber="05">
        <p className="font-mono text-tertiary text-xs mb-16 tracking-[2px]">
          Block-level fade + translate — four directions
        </p>
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
          {(["up", "down", "left", "right"] as const).map((dir) => (
            <ScrollReveal key={dir} direction={dir}>
              <div className="border border-border p-8">
                <p className="font-mono text-gold text-xs tracking-[3px] uppercase mb-3">
                  direction=&quot;{dir}&quot;
                </p>
                <p className="font-body text-muted text-sm leading-relaxed">
                  Enters from the{" "}
                  {dir === "up" ? "bottom" : dir === "down" ? "top" : dir === "left" ? "right" : "left"}.
                  {" "}0.6s, power3.out, fires once.
                </p>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </Section>

      {/* ── 06 Button ── */}
      <Section eyebrow="Button" sectionNumber="06">
        <div className="space-y-12">
          {(["sm", "md", "lg"] as const).map((size) => (
            <ScrollReveal key={size} direction="up">
              <p className="font-mono text-tertiary text-xs tracking-[3px] uppercase mb-6">
                size=&quot;{size}&quot;
              </p>
              <div className="flex flex-wrap items-center gap-4">
                <Button variant="primary"   size={size}>Primary</Button>
                <Button variant="secondary" size={size}>Secondary</Button>
                <Button variant="ghost"     size={size}>Ghost</Button>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </Section>

      {/* ── 07 Section ── */}
      <Section eyebrow="Section Component" sectionNumber="07">
        <p className="font-mono text-tertiary text-xs mb-12 tracking-[2px]">
          eyebrow + sectionNumber combinations
        </p>
        <div className="space-y-2">
          {[
            { eyebrow: "About",      num: "01" },
            { eyebrow: "Projects",   num: "02" },
            { eyebrow: "Experience", num: "03" },
            { eyebrow: "Contact",    num: "04" },
          ].map(({ eyebrow, num }) => (
            <ScrollReveal key={num} direction="up">
              <div className="border border-border">
                <Section eyebrow={eyebrow} sectionNumber={num}>
                  <p className="font-body text-tertiary text-sm">
                    Section body content.
                  </p>
                </Section>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </Section>

      {/* ── Footer ── */}
      <div className="mx-auto max-w-7xl px-8 pb-8">
        <div className="h-px bg-border mb-8" />
        <p className="font-mono text-tertiary text-xs tracking-[3px] uppercase">
          Wasif Karim — Design System v1
        </p>
      </div>

    </main>
  );
}
