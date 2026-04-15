import { type ReactNode } from "react";

export interface SectionProps {
  children: ReactNode;
  id?: string;
  className?: string;
  eyebrow?: string;
  sectionNumber?: string;
}

export default function Section({
  children,
  id,
  className,
  eyebrow,
  sectionNumber,
}: SectionProps) {
  return (
    <section id={id} className={className}>
      <div className="mx-auto w-full max-w-7xl px-8">
        {(eyebrow || sectionNumber) && (
          <div className="mb-8 flex items-center gap-6">
            {sectionNumber && (
              <span
                aria-hidden="true"
                className="font-mono text-6xl text-gold opacity-20 leading-none select-none"
              >
                {sectionNumber}
              </span>
            )}
            {eyebrow && (
              <span
                role="doc-subtitle"
                className="font-mono text-xs text-gold tracking-[4px] uppercase"
              >
                {eyebrow}
              </span>
            )}
          </div>
        )}
        {children}
      </div>
    </section>
  );
}
