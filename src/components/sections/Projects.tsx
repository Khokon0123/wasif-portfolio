"use client";

import { motion, useReducedMotion } from "framer-motion";
import Section from "@/components/ui/Section";
import ScrollReveal from "@/components/ui/ScrollReveal";
import Button from "@/components/ui/Button";

const PROJECTS = [
  {
    index: "01",
    title: "Airbnb Microservices Platform",
    category: "Distributed Systems",
    description:
      "Built Python microservice with REST APIs & Redis caching across 7M+ listings, reducing latency by 25%.",
    tags: ["Python", "Flask", "Redis", "PostgreSQL", "AWS"],
    href: "https://github.com/Wasif-Karim03",
  },
  {
    index: "02",
    title: "Autonomous Vehicle (ROS2)",
    category: "Robotics & AI",
    description:
      "ROS2 + LiDAR-SLAM ground vehicle with sensor fusion for 2D mapping & motion planning.",
    tags: ["ROS2", "C++", "Python", "SLAM", "LiDAR"],
    href: "https://github.com/Wasif-Karim03",
  },
  {
    index: "03",
    title: "OnlySwap Campus Marketplace",
    category: "Full Stack / Hackathon",
    description:
      "React Native campus marketplace app with Node.js backend. 245+ users. 2nd place HackPrinceton.",
    tags: ["React Native", "Node.js", "Firebase", "JavaScript"],
    href: "https://github.com/Wasif-Karim03",
  },
] as const;

function ProjectCard({
  project,
  reduced,
}: {
  project: (typeof PROJECTS)[number];
  reduced: boolean;
}) {
  return (
    <motion.div
      className="relative border border-border overflow-hidden group"
      whileHover={reduced ? {} : { borderColor: "var(--color-accent)" }}
      transition={{ duration: 0.3 }}
    >
      {/* Static content */}
      <div className="p-8">
        <div className="flex items-start justify-between mb-8">
          <span className="font-mono text-gold text-xs tracking-[3px] uppercase">
            {project.index}
          </span>
          <span className="font-mono text-tertiary text-xs tracking-[2px] uppercase">
            {project.category}
          </span>
        </div>
        <h3 className="font-display text-2xl text-text leading-snug mb-3">
          {project.title}
        </h3>
        <p className="font-body text-muted text-sm leading-relaxed">
          {project.description}
        </p>
        <div className="flex flex-wrap gap-2 mt-6">
          {project.tags.map((tag) => (
            <span
              key={tag}
              className="font-mono text-xs text-muted border border-border px-2 py-1"
            >
              {tag}
            </span>
          ))}
        </div>
      </div>

      {/* Hover reveal overlay — slides up from bottom */}
      <motion.div
        className="absolute inset-0 bg-bg-elevated p-8 flex flex-col justify-between"
        initial={{ y: "100%" }}
        whileHover={{ y: reduced ? "100%" : 0 }}
        transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
      >
        <div>
          <span className="font-mono text-gold text-xs tracking-[3px] uppercase block mb-4">
            {project.index} — {project.category}
          </span>
          <h3 className="font-display text-2xl text-text leading-snug mb-4">
            {project.title}
          </h3>
          <p className="font-body text-muted text-sm leading-relaxed">
            {project.description}
          </p>
        </div>
        <Button variant="ghost" size="sm" href={project.href}>
          View on GitHub →
        </Button>
      </motion.div>
    </motion.div>
  );
}

export default function Projects() {
  const reduced = useReducedMotion() ?? false;

  return (
    <Section id="projects" eyebrow="Projects" sectionNumber="03" className="py-32">
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
        {PROJECTS.map((project, i) => (
          <ScrollReveal key={project.index} direction="up" delay={i * 0.1}>
            <ProjectCard project={project} reduced={reduced} />
          </ScrollReveal>
        ))}
      </div>
    </Section>
  );
}
