"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { ArrowUpRight, Menu, X } from "lucide-react";
import Image from "next/image";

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
    const handleResize = () => {
      if (window.innerWidth >= 1024) {
        setOpen(false);
      }
    };

    window.addEventListener("resize", handleResize);

    return () => {
      window.removeEventListener("resize", handleResize);
    };
  }, []);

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
            aria-label="JS Fuel home"
            onClick={() => setOpen(false)}
            className="shrink-0 font-heading text-2xl font-bold tracking-[-0.07em] text-foreground"
          >
            <Image
              src="/images/logo-white.png"
              alt="Js fuel"
              width={180}
              height={60}
              className="h-10 w-auto object-contain md:h-14"
              priority
            />
          </Link>

          <nav
            aria-label="Main navigation"
            className="hidden items-center gap-6 lg:flex xl:gap-10"
          >
            {links.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                aria-current={pathname === link.href ? "page" : undefined}
                className={`group relative py-3 text-xs font-semibold uppercase tracking-widest transition-colors duration-300 hover:text-primary ${
                  pathname === link.href ? "text-primary" : "text-foreground"
                }`}
              >
                {link.label}

                <span
                  className={`absolute bottom-0 left-0 h-[2px] w-full origin-left bg-primary transition-transform duration-500 ease-out ${
                    pathname === link.href
                      ? "scale-x-100"
                      : "scale-x-0 group-hover:scale-x-100"
                  }`}
                />
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-4">
            <Link
              href="/contact"
              className="group hidden items-center gap-2 border border-primary px-5 py-3 text-xs font-semibold uppercase tracking-widest text-primary transition-colors duration-300 hover:bg-primary hover:text-background lg:flex"
            >
              Enquire
              <ArrowUpRight
                size={16}
                className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
              />
            </Link>

            <button
              type="button"
              onClick={() => setOpen((previous) => !previous)}
              aria-label={open ? "Close menu" : "Open menu"}
              aria-expanded={open}
              aria-controls="site-menu"
              className="relative z-[120] flex size-11 items-center justify-center border border-border transition-colors duration-300 hover:border-primary hover:text-primary lg:hidden"
            >
              <Menu
                className={`absolute size-6 transition-[transform,opacity] duration-300 ${
                  open
                    ? "rotate-90 scale-50 opacity-0"
                    : "rotate-0 scale-100 opacity-100"
                }`}
              />

              <X
                className={`absolute size-6 transition-[transform,opacity] duration-300 ${
                  open
                    ? "rotate-0 scale-100 opacity-100"
                    : "-rotate-90 scale-50 opacity-0"
                }`}
              />
            </button>
          </div>
        </div>
      </header>

      <nav
        id="site-menu"
        aria-label="Mobile navigation"
        aria-hidden={!open}
        inert={!open}
        className={`fixed inset-0 z-[100] h-dvh overflow-y-auto bg-surface px-gutter pt-20 pb-4 transition-[transform,opacity] duration-700 ease-[cubic-bezier(0.76,0,0.24,1)] motion-reduce:transition-none lg:hidden ${
          open
            ? "translate-y-0 opacity-100"
            : "pointer-events-none -translate-y-full opacity-0"
        }`}
      >
        <div className="site-container flex min-h-full flex-col py-3">
          <p className="mb-3 border-b border-border pb-3 text-[10px] font-semibold uppercase tracking-widest text-primary">
            Navigation
          </p>

          <div className="flex flex-col gap-1">
            {links.map((link, index) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                aria-current={pathname === link.href ? "page" : undefined}
                style={{
                  transitionDelay: open
                    ? `${60 + index * 50}ms`
                    : `${Math.max(0, 240 - index * 50)}ms`,
                }}
                className={`group flex items-center gap-3 border-b border-border py-3 transition-[transform,opacity] duration-[400ms] motion-reduce:transition-none ${
                  open
                    ? "translate-y-0 opacity-100 ease-out"
                    : "translate-y-5 opacity-0 ease-in"
                }`}
              >
                <span className="w-5 shrink-0 text-[10px] text-primary">
                  {String(index + 1).padStart(2, "0")}
                </span>

                <span
                  className={`min-w-0 flex-1 font-heading text-[clamp(1.5rem,6vw,2.5rem)] leading-[1.15] font-semibold tracking-[-0.05em] uppercase transition-colors duration-300 group-hover:text-primary ${
                    pathname === link.href ? "text-primary" : "text-foreground"
                  }`}
                >
                  {link.label}
                </span>

                <ArrowUpRight className="size-5 shrink-0 transition-[color,transform] duration-300 group-hover:translate-x-1 group-hover:-translate-y-1 group-hover:text-primary" />
              </Link>
            ))}
          </div>

          <Link
            href="/contact"
            onClick={() => setOpen(false)}
            style={{
              transitionDelay: open ? "300ms" : "0ms",
            }}
            className={`mt-5 flex items-center justify-between border border-primary px-4 py-3 text-xs font-semibold uppercase tracking-widest text-primary transition-[transform,opacity,background-color,color] duration-[400ms] hover:bg-primary hover:text-background motion-reduce:transition-none ${
              open
                ? "translate-y-0 opacity-100 ease-out"
                : "translate-y-5 opacity-0 ease-in"
            }`}
          >
            Make an enquiry
            <ArrowUpRight size={16} />
          </Link>

          <div className="mt-auto flex items-center justify-between gap-2 pt-5 text-[9px] tracking-widest text-muted-foreground uppercase">
            <span>JS Fuel</span>
            <span>Fueling every journey</span>
          </div>
        </div>
      </nav>
    </>
  );
}
