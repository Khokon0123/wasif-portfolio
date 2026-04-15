"use client";

import { useRef } from "react";
import Section from "@/components/ui/Section";
import ScrollReveal from "@/components/ui/ScrollReveal";

const SKILL_GROUPS = [
  {
    category: "Languages",
    skills: ["Python", "C++", "Java", "TypeScript"],
  },
  {
    category: "Backend",
    skills: ["Node.js", "Flask", "FastAPI", "REST"],
  },
  {
    category: "Mobile & Web",
    skills: ["React Native", "Firebase"],
  },
  {
    category: "Cloud & Data",
    skills: ["AWS", "Docker", "PostgreSQL", "Redis"],
  },
  {
    category: "AI & Robotics",
    skills: ["TensorFlow", "ROS2", "SLAM", "LiDAR"],
  },
] as const;

export default function Skills() {
  const trackRef = useRef<HTMLDivElement>(null);

  return (
    <Section id="skills" eyebrow="Skills" sectionNumber="02" className="py-32">
      <ScrollReveal direction="up">
        {/* Horizontally scrollable card track */}
        <div
          ref={trackRef}
          className="flex gap-4 overflow-x-auto pb-4 -mx-8 px-8 scrollbar-none"
          style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
        >
          {SKILL_GROUPS.map(({ category, skills }) => (
            <div
              key={category}
              className="shrink-0 w-64 border border-border p-6 transition-colors duration-200 hover:border-accent/40"
            >
              <p className="font-mono text-gold text-xs tracking-[3px] uppercase mb-6">
                {category}
              </p>
              <ul className="space-y-3">
                {skills.map((skill) => (
                  <li
                    key={skill}
                    className="font-body text-muted text-sm flex items-center gap-3"
                  >
                    <span className="w-1 h-1 bg-accent shrink-0" />
                    {skill}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </ScrollReveal>
    </Section>
  );
}
