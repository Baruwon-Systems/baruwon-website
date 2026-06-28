import type { ReactNode } from "react";

type SectionProps = {
  children: ReactNode;
  className?: string;
  description?: string;
  eyebrow?: string;
  id?: string;
  title?: string;
  variant?: "default" | "surface" | "soft";
};

const variantClasses = {
  default: "bg-brand-paper",
  surface: "bg-white",
  soft: "bg-brand-soft",
};

export function Section({
  children,
  className,
  description,
  eyebrow,
  id,
  title,
  variant = "default",
}: SectionProps) {
  return (
    <section className={variantClasses[variant]} id={id}>
      <div className={["mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20", className].filter(Boolean).join(" ")}>
        {eyebrow || title || description ? (
          <div className="mb-10 max-w-3xl">
            {eyebrow ? (
              <p className="mb-3 text-sm font-semibold uppercase text-brand-teal">
                {eyebrow}
              </p>
            ) : null}
            {title ? (
              <h2 className="text-3xl font-semibold text-brand-ink sm:text-4xl">
                {title}
              </h2>
            ) : null}
            {description ? (
              <p className="mt-4 text-base leading-7 text-brand-muted">
                {description}
              </p>
            ) : null}
          </div>
        ) : null}
        {children}
      </div>
    </section>
  );
}
