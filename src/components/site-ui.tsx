import Link from "next/link";
import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

export function Container({ children, className }: { children: ReactNode; className?: string }) {
  return <div className={cn("mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8", className)}>{children}</div>;
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "center",
  dark = false,
}: {
  eyebrow?: string;
  title: string;
  description?: string;
  align?: "center" | "left";
  dark?: boolean;
}) {
  return (
    <div className={cn("max-w-3xl", align === "center" ? "mx-auto text-center" : "text-left")}>
      {eyebrow ? (
        <p className={cn("text-sm font-bold uppercase tracking-[0.18em]", dark ? "text-brand-highlight" : "text-brand-primary")}>{eyebrow}</p>
      ) : null}
      <h2 className={cn("mt-3 text-3xl font-extrabold tracking-tight sm:text-4xl", dark ? "text-white" : "text-brand-heading")}>{title}</h2>
      {description ? <p className={cn("mt-4 text-base leading-7 sm:text-lg", dark ? "text-white/70" : "text-brand-secondary")}>{description}</p> : null}
    </div>
  );
}

export function ButtonLink({
  href,
  children,
  variant = "primary",
  className,
}: {
  href: string;
  children: ReactNode;
  variant?: "primary" | "secondary" | "outline" | "light" | "ghost";
  className?: string;
}) {
  const styles = {
    primary: "bg-brand-primary text-white hover:bg-brand-primary-hover",
    secondary: "bg-brand-navy text-white hover:bg-brand-dark",
    outline: "border border-brand-primary text-brand-primary hover:bg-brand-highlight",
    light: "bg-white text-brand-heading hover:bg-brand-alt",
    ghost: "text-brand-primary hover:underline",
  }[variant];
  return (
    <Link href={href} className={cn("inline-flex items-center justify-center rounded-lg px-5 py-3 text-sm font-semibold transition", styles, className)}>
      {children}
    </Link>
  );
}

export function PageHero({
  eyebrow,
  title,
  description,
  children,
}: {
  eyebrow?: string;
  title: string;
  description?: string;
  children?: ReactNode;
}) {
  return (
    <section className="bg-brand-gradient py-14 text-white sm:py-16">
      <Container className="text-center">
        {eyebrow ? <p className="text-sm font-bold uppercase tracking-[0.2em] text-brand-highlight">{eyebrow}</p> : null}
        <h1 className="mt-3 text-4xl font-extrabold tracking-tight sm:text-5xl">{title}</h1>
        {description ? <p className="mx-auto mt-4 max-w-3xl text-white/75">{description}</p> : null}
        {children ? <div className="mt-7 flex flex-col justify-center gap-3 sm:flex-row">{children}</div> : null}
      </Container>
    </section>
  );
}

export function Card({ children, className }: { children: ReactNode; className?: string }) {
  return <div className={cn("rounded-2xl border border-brand-border bg-white shadow-sm", className)}>{children}</div>;
}
