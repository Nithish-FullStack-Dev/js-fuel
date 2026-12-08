"use client";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ArrowUpRight, Menu, X } from "lucide-react";

const links = [
  { href: "/", label: "Home", image: "/images/editorial/station-at-dusk.webp" },
  { href: "/about", label: "About", image: "/images/editorial/distribution-truck.webp" },
  { href: "/fuels", label: "Our fuels", image: "/images/1.png" },
  { href: "/experience", label: "Experience", image: "/images/editorial/dispenser-architecture.webp" },
  { href: "/contact", label: "Contact", image: "/images/editorial/distribution-truck.webp" },
];

export function SiteHeader() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(0);
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const overlay = useRef<HTMLElement>(null);
  const toggle = useRef<HTMLButtonElement>(null);
  const previousFocus = useRef<HTMLElement | null>(null);
  useEffect(() => {
    let last = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 40);
      setHidden(y > 300 && y > last + 4);
      if (y < last - 4) setHidden(false);
      last = y;
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  useEffect(() => {
    if (!overlay.current) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    gsap.killTweensOf(overlay.current);
    gsap.killTweensOf(".menu-overlay__link");
    document.body.classList.toggle("menu-open", open);
    if (open) {
      previousFocus.current = document.activeElement as HTMLElement;
      gsap.to(overlay.current, { clipPath: "inset(0 0 0 0)", duration: reduce ? 0 : .72, ease: "power4.inOut", onComplete: () => overlay.current?.querySelector<HTMLAnchorElement>("a")?.focus() });
      gsap.fromTo(".menu-overlay__link", { yPercent: 115 }, { yPercent: 0, duration: reduce ? 0 : .85, stagger: .07, delay: reduce ? 0 : .22, ease: "power4.out" });
    } else {
      gsap.to(overlay.current, { clipPath: "inset(0 0 100% 0)", duration: reduce ? 0 : .62, ease: "power4.inOut" });
      previousFocus.current?.focus();
    }
    return () => { document.body.classList.remove("menu-open"); };
  }, [open]);
  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
      if (event.key === "Tab" && overlay.current) {
        const elements = Array.from(overlay.current.querySelectorAll<HTMLElement>("a,button"));
        const first = elements[0], last = elements[elements.length - 1];
        if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last.focus(); }
        else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first.focus(); }
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);
  return <>
    <header className={"site-header site-header--v2" + (scrolled || pathname !== "/" || open ? " site-header--solid" : "") + (hidden && !open ? " site-header--hidden" : "")}>
      <Link className="site-logo" href="/" aria-label="JS Fuel home"><span className="site-logo__symbol">JS<span className="site-logo__slash">/</span></span><span>FUEL<small>ENERGY IN MOTION</small></span></Link>
      <nav className="desktop-nav" aria-label="Primary navigation">{links.slice(1, 4).map((link, i) => <Link key={link.href} href={link.href} aria-current={pathname === link.href ? "page" : undefined} style={{ animationDelay: (i * .09) + "s" }}><span className="nav-roll"><span>{link.label}</span><span aria-hidden="true">{link.label}</span></span></Link>)}</nav>
      <div className="site-header__actions"><Link className="header-contact magnetic" href="/contact">START A CONVERSATION <ArrowUpRight size={16} /></Link><button ref={toggle} className="menu-toggle menu-toggle--v2" type="button" aria-label={open ? "Close menu" : "Open menu"} aria-expanded={open} aria-controls="fullscreen-navigation" onClick={() => setOpen(!open)}><span>{open ? "CLOSE" : "MENU"}</span>{open ? <X size={19} /> : <Menu size={19} />}</button></div>
    </header>
    <nav ref={overlay} id="fullscreen-navigation" className="menu-overlay" aria-label="Fullscreen navigation" inert={!open}>
      <div className="menu-overlay__rail"><span>JS FUEL / EXPLORE</span><span>ENERGY IN MOTION</span></div>
      <div className="menu-overlay__layout"><div className="menu-overlay__links">{links.map((link, i) => <div className="menu-overlay__row" key={link.href}><span>0{i + 1}</span><div className="menu-overlay__mask"><Link className="menu-overlay__link" href={link.href} onMouseEnter={() => setActive(i)} onFocus={() => setActive(i)} onClick={() => setOpen(false)} aria-current={pathname === link.href ? "page" : undefined}>{link.label}<ArrowUpRight size={30} /></Link></div></div>)}</div><div className="menu-overlay__visual">{links.map((link, i) => <Image key={link.href} src={link.image} alt="" fill sizes="40vw" className={active === i ? "is-active" : ""} />)}<span>SELECT A DESTINATION / 0{active + 1}</span></div></div>
      <div className="menu-overlay__foot"><span>FOUR FUELS. ONE CONTINUOUS JOURNEY.</span><Link href="/contact" onClick={() => setOpen(false)}>LET&apos;S TALK <ArrowUpRight size={16} /></Link></div>
    </nav>
  </>;
}
