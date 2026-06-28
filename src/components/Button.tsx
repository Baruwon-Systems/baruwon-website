import type { ReactNode } from "react";
import { Link } from "react-router-dom";

type ButtonVariant = "primary" | "secondary" | "ghost";

type ButtonProps = {
  children: ReactNode;
  className?: string;
  href?: string;
  to?: string;
  type?: "button" | "submit";
  variant?: ButtonVariant;
};

const variantClasses: Record<ButtonVariant, string> = {
  primary:
    "border-brand-teal bg-brand-teal text-white hover:bg-[#0f625a] focus-visible:outline-brand-teal",
  secondary:
    "border-brand-line bg-white text-brand-ink hover:border-brand-teal hover:text-brand-teal focus-visible:outline-brand-teal",
  ghost:
    "border-transparent bg-transparent text-brand-ink hover:bg-brand-soft focus-visible:outline-brand-teal",
};

function joinClasses(...classes: Array<string | undefined>) {
  return classes.filter(Boolean).join(" ");
}

export function Button({
  children,
  className,
  href,
  to,
  type = "button",
  variant = "primary",
}: ButtonProps) {
  const classes = joinClasses(
    "inline-flex min-h-11 items-center justify-center gap-2 rounded-md border px-5 text-sm font-semibold transition focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2",
    variantClasses[variant],
    className,
  );

  if (to) {
    return (
      <Link className={classes} to={to}>
        {children}
      </Link>
    );
  }

  if (href) {
    return (
      <a className={classes} href={href}>
        {children}
      </a>
    );
  }

  return (
    <button className={classes} type={type}>
      {children}
    </button>
  );
}
