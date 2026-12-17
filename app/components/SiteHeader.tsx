"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { ChevronDown, Menu, Moon, Sun, X } from "lucide-react";

const links = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About Us" },
  { href: "/fuels", label: "Fuels" },
  { href: "/experience", label: "Experience" },
  { href: "/contact", label: "Contact Us" },
];
const fuels = [
  { name: "Petrol", id: "petrol", image: "/images/1.png" },
  { name: "Diesel", id: "diesel", image: "/images/2.png" },
  { name: "CNG", id: "cng", image: "/images/3.png" },
  { name: "Auto LPG", id: "lpg", image: "/images/4.png" },
];

export function Brand() {
  return (
    <Link href="/" aria-label="JS Fuel home" className="shrink-0">
      {/* Light mode */}
      <Image
        src="/images/logo-black.png"
        alt="JS Fuel"
        width={180}
        height={60}
        className="block h-8 w-auto object-contain md:h-10 dark:hidden"
        priority
      />

      {/* Dark mode */}
      <Image
        src="/images/logo-white.png"
        alt="JS Fuel"
        width={180}
        height={60}
        className="hidden h-8 w-auto object-contain md:h-10 dark:block"
        priority
      />
    </Link>
  );
}

export function SiteHeader() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [fuelOpen, setFuelOpen] = useState(false);
  const [preview, setPreview] = useState(0);
  const [scrolled, setScrolled] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener("scroll", onScroll, { passive: true });
    const frame = requestAnimationFrame(onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(frame);
    };
  }, []);
  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMobileOpen(false);
        setFuelOpen(false);
      }
    };
    const onPointer = (event: PointerEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      )
        setFuelOpen(false);
    };
    window.addEventListener("keydown", onKey);
    window.addEventListener("pointerdown", onPointer);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("pointerdown", onPointer);
    };
  }, []);
  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  const toggleTheme = () => {
    const root = document.documentElement;
    const dark = !root.classList.contains("dark");
    if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches)
      root.classList.add("theme-transition");
    root.classList.toggle("dark", dark);
    try {
      localStorage.setItem("js-fuel-theme", dark ? "dark" : "light");
    } catch {}
    window.setTimeout(() => root.classList.remove("theme-transition"), 400);
  };
  const closeMenus = () => {
    setMobileOpen(false);
    setFuelOpen(false);
  };

  return (
    <>
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-2 focus:z-[100] focus:rounded-lg focus:bg-apex-accent focus:px-3 focus:py-2 focus:text-apex-obsidian"
      >
        Skip to main content
      </a>
      <header
        className={`apex-glass-nav ${scrolled ? "apex-glass-nav-scrolled" : ""} fixed inset-x-3 top-3 z-50 mx-auto flex h-16 max-w-[1400px] items-center justify-between rounded-2xl px-4 sm:inset-x-5 md:h-[72px] md:px-7`}
      >
        <Brand />
        <nav
          className="hidden items-center gap-6 lg:flex xl:gap-9"
          aria-label="Main navigation"
        >
          {links.map((link) =>
            link.href === "/fuels" ? (
              <div
                className="relative"
                ref={dropdownRef}
                key={link.href}
                onMouseEnter={() => setFuelOpen(true)}
                onMouseLeave={() => setFuelOpen(false)}
              >
                <button
                  type="button"
                  aria-expanded={fuelOpen}
                  aria-controls="fuel-menu"
                  aria-current={pathname === "/fuels" ? "page" : undefined}
                  onClick={() => setFuelOpen(!fuelOpen)}
                  className={`flex items-center gap-1 border-b-2 px-0 py-2 font-display text-sm font-semibold transition-colors hover:text-apex-accent-accessible dark:hover:text-apex-accent ${pathname === "/fuels" ? "border-apex-accent text-apex-accent-accessible dark:text-apex-accent" : "border-transparent text-page-primary"}`}
                >
                  Fuels{" "}
                  <ChevronDown
                    className={`transition-transform ${fuelOpen ? "rotate-180" : ""}`}
                    size={15}
                    aria-hidden="true"
                  />
                </button>
                {fuelOpen && (
                  <div
                    id="fuel-menu"
                    className="apex-glass-menu absolute left-1/2 top-full -translate-x-1/2 grid w-[700px] grid-cols-[1fr_280px] gap-4 rounded-2xl p-4 text-page-primary"
                  >
                    <div className="grid gap-1">
                      <Link
                        href="/fuels"
                        onClick={closeMenus}
                        className="rounded-lg px-3 py-2 font-semibold hover:bg-apex-accent/10"
                      >
                        Explore all fuels
                      </Link>
                      {fuels.map((fuel, i) => (
                        <Link
                          key={fuel.id}
                          href={`/fuels#${fuel.id}`}
                          onMouseEnter={() => setPreview(i)}
                          onFocus={() => setPreview(i)}
                          onClick={closeMenus}
                          className="rounded-lg px-3 py-2 font-semibold hover:bg-apex-accent/10"
                        >
                          <span className="mr-3 font-mono text-xs text-apex-accent-accessible dark:text-apex-accent">
                            0{i + 1}
                          </span>
                          {fuel.name}
                        </Link>
                      ))}
                    </div>
                    <div className="apex-glass-subtle relative overflow-hidden rounded-xl">
                      <Image
                        src={fuels[preview].image}
                        alt={`${fuels[preview].name} dispenser`}
                        fill
                        sizes="280px"
                        className="object-contain p-3"
                      />
                    </div>
                  </div>
                )}
              </div>
            ) : (
              <Link
                key={link.href}
                href={link.href}
                aria-current={pathname === link.href ? "page" : undefined}
                className={`border-b-2 py-2 font-display text-sm font-semibold no-underline transition-colors hover:text-apex-accent-accessible dark:hover:text-apex-accent ${pathname === link.href ? "border-apex-accent text-apex-accent-accessible dark:text-apex-accent" : "border-transparent text-page-primary"}`}
              >
                {link.label}
              </Link>
            ),
          )}
        </nav>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={toggleTheme}
            aria-label="Toggle light and dark theme"
            title="Toggle light and dark theme"
            className="apex-glass-subtle grid size-10 place-items-center rounded-xl text-page-primary transition hover:border-apex-accent/50"
          >
            <Moon size={18} className="dark:hidden" aria-hidden="true" />
            <Sun size={18} className="hidden dark:block" aria-hidden="true" />
          </button>
          <Link
            href="/contact"
            className="hidden min-h-10 items-center rounded-xl bg-apex-accent px-5 font-display text-sm font-bold text-apex-obsidian no-underline shadow-apex-button transition hover:bg-apex-accent-hover md:flex"
          >
            Enquire Now
          </Link>
          <button
            type="button"
            className="apex-glass-subtle grid size-10 place-items-center rounded-xl text-page-primary lg:hidden"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileOpen}
            aria-controls="mobile-menu"
          >
            {mobileOpen ? <X size={21} /> : <Menu size={21} />}
          </button>
        </div>
      </header>
      {mobileOpen && (
        <nav
          id="mobile-menu"
          aria-label="Mobile navigation"
          className="apex-glass-menu fixed inset-x-3 top-[84px] z-40 grid max-h-[calc(100dvh-96px)] gap-1 overflow-y-auto rounded-2xl p-4 text-page-primary sm:inset-x-5 lg:hidden"
        >
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={closeMenus}
              aria-current={pathname === link.href ? "page" : undefined}
              className={`rounded-lg px-3 py-2 font-display text-lg font-semibold hover:bg-apex-accent/10 ${pathname === link.href ? "bg-apex-accent/10 text-apex-accent-accessible dark:text-apex-accent" : ""}`}
            >
              {link.label}
            </Link>
          ))}
          <div className="grid grid-cols-2 gap-1 border-t border-page-divider pt-2">
            {fuels.map((fuel) => (
              <Link
                key={fuel.id}
                href={`/fuels#${fuel.id}`}
                onClick={closeMenus}
                className="rounded-lg px-3 py-2 text-sm hover:bg-apex-accent/10"
              >
                {fuel.name}
              </Link>
            ))}
          </div>
          <Link
            href="/contact"
            onClick={closeMenus}
            className="mt-2 rounded-xl bg-apex-accent px-4 py-3 text-center font-bold text-apex-obsidian"
          >
            Enquire Now
          </Link>
        </nav>
      )}
    </>
  );
}
