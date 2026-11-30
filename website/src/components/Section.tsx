import { ReactNode } from "react";

interface SectionProps {
  children: ReactNode;
  className?: string;
  id?: string;
}

export function Section({ children, className = "", id }: SectionProps) {
  return (
    <section id={id} className={`relative py-12 sm:py-16 lg:py-24 ${className}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">{children}</div>
    </section>
  );
}

export function SectionHeader({
  title,
  headline,
  subtitle,
}: {
  title: string;
  headline: string;
  subtitle?: string;
}) {
  return (
    <div className="mb-8 sm:mb-12">
      <span className="text-accent text-xs sm:text-sm font-mono tracking-widest uppercase">
        {title}
      </span>
      <h2 className="mt-2.5 text-2xl sm:text-4xl font-bold tracking-tight">
        {headline}
      </h2>
      {subtitle && (
        <p className="mt-3 text-muted text-base sm:text-lg max-w-2xl">{subtitle}</p>
      )}
      <div className="divider-gothic mt-5 sm:mt-7 w-24 sm:w-32" />
    </div>
  );
}
