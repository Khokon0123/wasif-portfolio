import Section from "@/components/ui/Section";
import ScrollReveal from "@/components/ui/ScrollReveal";

const EXPERIENCE = [
  {
    role: "Software Engineer",
    company: "Airbnb",
    period: "Oct 2025 – Feb 2026",
    type: "Internship",
    bullets: [
      "Shipped Python microservices within the Listings platform serving 7M+ active listings globally",
      "Reduced API latency 25% via REST API optimization and Redis distributed caching",
      "Designed and maintained PostgreSQL schemas supporting high-throughput listing data",
    ],
  },
  {
    role: "Software Engineer Intern",
    company: "Hilton",
    period: "Summer 2025",
    type: "Internship",
    bullets: [
      "Designed and deployed a real-time availability microservice consumed by 3 internal teams",
      "Built REST APIs and automated integration tests covering 95% of new service surface area",
      "Collaborated cross-functionally to ship hotel availability data to production within the internship term",
    ],
  },
  {
    role: "Software Engineer Intern",
    company: "Hilton",
    period: "Summer 2024",
    type: "Internship",
    bullets: [
      "Built data ingestion pipelines processing hotel inventory across 7,000+ properties",
      "Optimized slow SQL queries on multi-million row tables — query time down 60%",
      "Delivered internal tooling dashboard used daily by the revenue management team",
    ],
  },
  {
    role: "Research Assistant — CS",
    company: "Ohio Wesleyan University",
    period: "Aug 2024 – Present",
    type: "Research",
    bullets: [
      "Developing ROS2-based autonomous vehicle with SLAM navigation and LiDAR perception",
      "Implementing real-time sensor fusion for obstacle detection and path planning",
      "Won HackPrinceton with AI-powered scheduling system built in 24 hours",
    ],
  },
] as const;

export default function Experience() {
  return (
    <Section id="experience" eyebrow="Experience" sectionNumber="04" className="py-32">
      <div className="relative">
        {/* Vertical timeline line */}
        <div className="absolute left-0 top-0 bottom-0 w-px bg-border hidden lg:block" />

        <div className="space-y-16">
          {EXPERIENCE.map((job, i) => (
            <ScrollReveal key={i} direction="up" delay={i * 0.08}>
              <div className="lg:grid lg:grid-cols-[200px_1fr] lg:gap-16 lg:pl-10">
                {/* Timeline dot */}
                <div className="relative hidden lg:block">
                  <div className="absolute -left-[41px] top-1.5 w-2 h-2 bg-gold" />
                  <span className="font-mono text-xs text-muted">{job.period}</span>
                  <span className="font-mono text-xs text-tertiary block mt-1 tracking-[2px] uppercase">
                    {job.type}
                  </span>
                </div>

                {/* Content */}
                <div>
                  <div className="mb-4">
                    <span className="font-mono text-xs text-muted block mb-3 lg:hidden">
                      {job.period}
                    </span>
                    <h3 className="font-display text-2xl text-text leading-tight">
                      {job.role}
                    </h3>
                    <p className="font-mono text-gold text-sm tracking-[2px] uppercase mt-1">
                      {job.company}
                    </p>
                  </div>
                  <ul className="space-y-2">
                    {job.bullets.map((bullet, j) => (
                      <li
                        key={j}
                        className="font-body text-muted text-sm leading-relaxed flex gap-3"
                      >
                        <span className="text-accent shrink-0 mt-0.5">—</span>
                        {bullet}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </Section>
  );
}
