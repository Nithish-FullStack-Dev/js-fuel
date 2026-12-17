import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { ReactNode } from "react";

export const eyebrow =
  "font-mono text-[11px] font-semibold uppercase tracking-[.18em] text-apex-accent-accessible dark:text-apex-accent";
export const display =
  "font-display text-[clamp(2.2rem,4vw,4.5rem)] font-bold leading-[1.08] tracking-[-.045em] text-page-primary";
export const section = "md:py-12 py-8";
export const muted = "text-base leading-7 text-page-muted";
export const button =
  "inline-flex min-h-12 items-center justify-center gap-3 rounded-xl bg-apex-accent px-6 py-3 font-display text-sm font-bold text-apex-obsidian shadow-apex-button transition hover:-translate-y-0.5 hover:bg-apex-accent-hover focus-visible:outline-apex-accent motion-reduce:transition-none";
export const textLink =
  "inline-flex items-center gap-2 border-b border-apex-accent pb-1 font-display text-sm font-bold text-apex-accent-accessible transition hover:gap-3 dark:text-apex-accent";
export function ButtonLink({
  href,
  children,
}: {
  href: string;
  children: ReactNode;
}) {
  return (
    <Link className={button} href={href}>
      {children}
      <ArrowUpRight size={17} aria-hidden="true" />
    </Link>
  );
}
export function TextLink({
  href,
  children,
}: {
  href: string;
  children: ReactNode;
}) {
  return (
    <Link className={textLink} href={href}>
      {children}
      <ArrowUpRight size={17} aria-hidden="true" />
    </Link>
  );
}
export function SectionLabel({
  number,
  children,
}: {
  number?: string;
  children: ReactNode;
}) {
  return (
    <span className={eyebrow}>
      {number} {children}
    </span>
  );
}
