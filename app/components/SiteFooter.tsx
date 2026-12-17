import Link from "next/link";
import { ArrowUp, ArrowUpRight } from "lucide-react";
import { Brand } from "./SiteHeader";
import { eyebrow } from "./ui";

export function SiteFooter() {
  return (
    <footer className="apex-glass-surface apex-glass-footer relative mx-3 mb-3 rounded-3xl text-page-primary sm:mx-5">
      <div className="mx-auto max-w-[1400px] px-6 pt-14 md:px-10 md:pt-20">
        <div className="flex flex-wrap items-start justify-between gap-8 border-b border-page-divider pb-10">
          <div>
            <span className={eyebrow}>Keep moving</span>
            <h2 className="mt-3 max-w-2xl font-display text-[clamp(2.2rem,4vw,4rem)] font-bold leading-tight tracking-[-.04em]">
              Fuel the next move.
            </h2>
          </div>
          <a
            href="#top"
            aria-label="Back to top"
            className="apex-glass-surface apex-glass-subtle inline-flex items-center gap-2 rounded-xl px-4 py-2 font-semibold transition hover:border-apex-accent/50"
          >
            Back to Top <ArrowUp size={16} />
          </a>
        </div>
        <div className="grid gap-10 py-12 sm:grid-cols-2 lg:grid-cols-[2fr_1fr_1fr_1.2fr]">
          <div>
            <Brand />
            <p className="mt-5 max-w-xs text-page-secondary">
              Four fuel choices in one considered forecourt concept, designed
              around everyday mobility.
            </p>
          </div>
          <div>
            <h3 className={eyebrow}>Quick Links</h3>
            <nav
              aria-label="Footer navigation"
              className="mt-5 grid gap-2 text-page-secondary"
            >
              {[
                ["Home", "/"],
                ["About Us", "/about"],
                ["Fuels", "/fuels"],
                ["Experience", "/experience"],
                ["Contact Us", "/contact"],
              ].map(([label, href]) => (
                <Link
                  key={href}
                  href={href}
                  className="w-fit transition hover:text-apex-accent-accessible dark:hover:text-apex-accent"
                >
                  {label}
                </Link>
              ))}
            </nav>
          </div>
          <div>
            <h3 className={eyebrow}>Fuel Range</h3>
            <nav
              aria-label="Fuel range"
              className="mt-5 grid gap-2 text-page-secondary"
            >
              {[
                ["Petrol", "petrol"],
                ["Diesel", "diesel"],
                ["CNG", "cng"],
                ["Auto LPG", "lpg"],
              ].map(([label, id]) => (
                <Link
                  key={id}
                  href={`/fuels#${id}`}
                  className="w-fit transition hover:text-apex-accent-accessible dark:hover:text-apex-accent"
                >
                  {label}
                </Link>
              ))}
            </nav>
          </div>
          <div>
            <h3 className={eyebrow}>Enquiries</h3>
            <p className="mt-5 text-page-secondary">
              Ask us about the fuel range or station concept.
            </p>
            <Link
              href="/contact"
              className="mt-4 inline-flex items-center gap-1 font-bold text-apex-accent-accessible dark:text-apex-accent"
            >
              Start an enquiry <ArrowUpRight size={16} />
            </Link>
          </div>
        </div>
        <div className="flex flex-wrap justify-between gap-2 border-t border-page-divider py-5 font-display text-xs text-page-muted">
          <span>© 2026 JS Fuel. All rights reserved.</span>
          <span>
            Designed by{" "}
            <a
              href="https://www.outrightcreators.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="font-medium text-[var(--apex-text-secondary)] underline decoration-[var(--apex-divider)] underline-offset-4 transition-colors duration-200 hover:text-[var(--apex-accent)]"
            >
              Outright Creators
            </a>
            .
          </span>
        </div>
      </div>
    </footer>
  );
}
