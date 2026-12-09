"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { ArrowUpRight } from "lucide-react";

const links = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/fuels", label: "Fuels" },
  { href: "/experience", label: "Experience" },
  { href: "/contact", label: "Contact" },
];

export function SiteHeader() {
  const pathname = usePathname();

  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 30);
    };

    handleScroll();

    window.addEventListener("scroll", handleScroll, {
      passive: true,
    });

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!open) return;

    const previousOverflow = document.body.style.overflow;

    document.body.style.overflow = "hidden";

    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
      }
    };

    window.addEventListener("keydown", handleEscape);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleEscape);
    };
  }, [open]);

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-[110] h-20 border-b border-border/40 transition-colors duration-500 ${
          scrolled || open || pathname !== "/"
            ? "bg-background/95 backdrop-blur-xl"
            : "bg-transparent"
        }`}
      >
        <div className="site-container flex h-full items-center justify-between gap-6">
          <Link
            href="/"
            onClick={() => setOpen(false)}
            className="font-heading text-2xl font-bold tracking-[-0.07em] text-foreground"
          >
            <span className="text-primary">JS/</span>FUEL
          </Link>

          <nav
            aria-label="Main navigation"
            className="hidden items-center gap-8 lg:flex"
          >
            {links.slice(1, 4).map((link) => (
              <Link
                key={link.href}
                href={link.href}
                aria-current={pathname === link.href ? "page" : undefined}
                className={`relative py-2 text-xs font-semibold uppercase tracking-widest transition-colors duration-300 hover:text-primary ${
                  pathname === link.href ? "text-primary" : "text-foreground"
                }`}
              >
                {link.label}

                {pathname === link.href && (
                  <span className="absolute bottom-0 left-0 h-px w-full bg-primary" />
                )}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-5">
            <Link
              href="/contact"
              onClick={() => setOpen(false)}
              className="hidden items-center gap-2 text-xs font-semibold uppercase tracking-widest text-primary transition-colors hover:text-foreground sm:flex"
            >
              Enquire
              <ArrowUpRight size={16} />
            </Link>

            <button
              type="button"
              onClick={() => setOpen(!open)}
              aria-label={open ? "Close menu" : "Open menu"}
              aria-expanded={open}
              aria-controls="site-menu"
              className="relative z-[120] flex size-11 items-center justify-center border border-border transition-colors duration-300 hover:border-primary"
            >
              <div className="relative h-5 w-5">
                <span
                  className={`absolute left-0 top-[5px] h-[2px] w-5 bg-foreground transition-transform duration-500 ease-in-out ${
                    open ? "translate-y-[4px] rotate-45" : ""
                  }`}
                />

                <span
                  className={`absolute left-0 top-[13px] h-[2px] w-5 bg-foreground transition-transform duration-500 ease-in-out ${
                    open ? "-translate-y-[4px] -rotate-45" : ""
                  }`}
                />
              </div>
            </button>
          </div>
        </div>
      </header>

      <nav
        id="site-menu"
        aria-label="Full navigation"
        aria-hidden={!open}
        inert={!open}
        className={`fixed inset-0 z-[100] overflow-y-auto bg-surface px-gutter pb-8 pt-24 transition-[transform,opacity] duration-700 ease-[cubic-bezier(0.76,0,0.24,1)] motion-reduce:transition-none ${
          open
            ? "translate-y-0 opacity-100"
            : "pointer-events-none -translate-y-full opacity-0"
        }`}
      >
        <div className="site-container flex min-h-full flex-col md:justify-center py-4">
          <p className="mb-6 border-b border-border pb-4 text-xs font-semibold uppercase tracking-widest text-primary">
            Navigation
          </p>

          <div className="flex flex-col gap-5">
            {links.map((link, index) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                aria-current={pathname === link.href ? "page" : undefined}
                style={{
                  transitionDelay: open ? `${140 + index * 65}ms` : "0ms",
                }}
                className={`group flex items-center gap-4 border-b border-border py-3 transition-[transform,opacity] duration-500 ease-out motion-reduce:transition-none sm:py-4 ${
                  open ? "translate-y-0 opacity-100" : "translate-y-5 opacity-0"
                }`}
              >
                <span className="w-5 shrink-0 text-xs text-primary">
                  0{index + 1}
                </span>

                <span
                  className={`min-w-0 flex-1 font-heading text-[clamp(2rem,5.5vw,4.5rem)] font-semibold uppercase leading-tight tracking-[-0.05em] transition-colors duration-300 group-hover:text-primary ${
                    pathname === link.href ? "text-primary" : "text-foreground"
                  }`}
                >
                  {link.label}
                </span>

                <ArrowUpRight className="size-6 shrink-0 transition-[color,transform] duration-300 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-primary sm:size-8" />
              </Link>
            ))}
          </div>

          <div className="mt-8 flex items-center justify-between text-xs uppercase tracking-widest text-muted-foreground">
            <span>JS Fuel</span>
            <span>Fueling every journey</span>
          </div>
        </div>
      </nav>
    </>
  );
}
