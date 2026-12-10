import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { ReactNode } from "react";

export const eyebrow =
  "text-eyebrow font-bold uppercase tracking-[.22em] text-primary";
const displayBase =
  "font-heading font-semibold uppercase leading-[1.05] tracking-[-.065em] text-heading";
export const display = displayBase + " text-heading-h2";
export const pageTitle = displayBase + " text-heading-h1";
export const section = "py-section";
export const muted = "text-description text-muted-foreground leading-[1.75]";
export const button =
  "inline-flex min-h-13 items-center justify-between gap-8 bg-button px-5 py-3 text-button font-bold uppercase tracking-[.12em] text-button-foreground transition-[background,transform] duration-300 hover:-translate-y-1 hover:bg-foreground focus-visible:-translate-y-1";
export const textLink =
  "inline-flex items-center gap-5 border-b border-primary pb-2 text-button font-bold uppercase tracking-[.12em] text-primary transition-[gap] hover:gap-8";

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
      <ArrowUpRight size={18} aria-hidden="true" />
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
    <div className="mb-12 flex flex-wrap justify-between gap-4 border-t border-border pt-4">
      <span className={eyebrow}>
        {number} {children}
      </span>
    </div>
  );
}
