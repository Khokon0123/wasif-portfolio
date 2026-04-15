import Section from "@/components/ui/Section";
import ScrollReveal from "@/components/ui/ScrollReveal";

const ITEMS = [
  {
    number: "01",
    label: "Experience",
    heading: "Production at scale.",
    body: "Backend engineer at Airbnb (7M+ listings) and Hilton, shipping microservices, real-time data pipelines, and distributed systems used by millions of people worldwide.",
  },
  {
    number: "02",
    label: "Education",
    heading: "CS + Astrophysics, 3.82 GPA.",
    body: "Ohio Wesleyan University, graduating May 2026. Double major spanning software systems and the physics of the cosmos — a foundation for thinking at every scale.",
  },
  {
    number: "03",
    label: "Innovation",
    heading: "Robotics & HackPrinceton.",
    body: "Built a ROS2 autonomous vehicle with real-time perception and control. HackPrinceton winner. Engineering isn't just code — it's systems that move through the physical world.",
  },
] as const;

export default function About() {
  return (
    <Section id="about" eyebrow="About" sectionNumber="01" className="py-32">
      <div className="grid grid-cols-1 gap-16 lg:grid-cols-3 lg:gap-8">
        {ITEMS.map(({ number, label, heading, body }, i) => (
          <ScrollReveal key={number} direction="up" delay={i * 0.1}>
            <div className="border-t border-border pt-8">
              <span className="font-mono text-gold text-xs tracking-[4px] uppercase block mb-6">
                {number} — {label}
              </span>
              <h3 className="font-display text-2xl text-text leading-snug mb-4">
                {heading}
              </h3>
              <p className="font-body text-muted text-base leading-relaxed">
                {body}
              </p>
            </div>
          </ScrollReveal>
        ))}
      </div>
    </Section>
  );
}
