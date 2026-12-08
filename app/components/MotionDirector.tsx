"use client";
import { useEffect } from "react";
import { usePathname } from "next/navigation";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

export function MotionDirector() {
  const pathname = usePathname();
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    gsap.registerPlugin(ScrollTrigger);
    const ctx = gsap.context(() => {
      const intro = gsap.timeline({ defaults: { ease: "power4.out" } });
      if (document.querySelector(".hero")) {
        intro.fromTo(".hero__frame", { clipPath: "inset(0 100% 0 0)" }, { clipPath: "inset(0 0 0 0)", duration: 1.25, ease: "power4.inOut" }, .2)
          .from(".hero__brandline", { scaleX: 0, duration: .9 }, .15)
          .from(".hero__title .char", { yPercent: 120, rotate: 5, duration: .85, stagger: .015 }, .58)
          .from(".hero__bottom > *", { opacity: 0, y: 25, duration: .6, stagger: .12 }, 1.2)
          .from(".site-header", { yPercent: -110, duration: .75 }, 1.15);
        gsap.to(".hero__frame img", { scale: 1.14, yPercent: 8, ease: "none", scrollTrigger: { trigger: ".hero", start: "top top", end: "bottom top", scrub: true } });
        gsap.to(".hero__title", { xPercent: -10, yPercent: -25, opacity: .25, ease: "none", scrollTrigger: { trigger: ".hero", start: "top top", end: "bottom top", scrub: true } });
        gsap.to(".hero__graphic", { rotate: 90, yPercent: -40, ease: "none", scrollTrigger: { trigger: ".hero", start: "top top", end: "bottom top", scrub: true } });
      }
      gsap.utils.toArray<HTMLElement>(".word-reveal").forEach(el => {
        const words = el.querySelectorAll(".word-reveal__word");
        gsap.fromTo(words, { color: "var(--color-text-dim)" }, { color: "var(--color-foreground)", stagger: .08, ease: "none", scrollTrigger: { trigger: el, start: "top 80%", end: "bottom 40%", scrub: true } });
      });
      gsap.utils.toArray<HTMLElement>(".reveal-heading").forEach(el => {
        gsap.from(el, { clipPath: "inset(0 0 100% 0)", yPercent: 10, duration: 1.1, ease: "power4.inOut", scrollTrigger: { trigger: el, start: "top 84%", once: true } });
      });
      gsap.utils.toArray<HTMLElement>(".image-reveal").forEach(el => {
        gsap.from(el, { clipPath: "inset(0 0 100% 0)", duration: 1.3, ease: "power4.inOut", scrollTrigger: { trigger: el, start: "top 82%", once: true } });
      });
      gsap.utils.toArray<HTMLElement>(".parallax-media img").forEach(el => gsap.fromTo(el, { yPercent: -9, scale: 1.08 }, { yPercent: 9, scale: 1.08, ease: "none", scrollTrigger: { trigger: el.parentElement, start: "top bottom", end: "bottom top", scrub: true } }));
      gsap.utils.toArray<HTMLElement>(".numbers__facts strong").forEach(el => {
        const count = { n: 0 }, end = Number(el.dataset.count || 0);
        gsap.to(count, { n: end, duration: 1.5, onUpdate: () => { el.textContent = String(Math.round(count.n)).padStart(2, "0"); }, scrollTrigger: { trigger: el, start: "top 90%", once: true } });
      });
      const path = document.querySelector<SVGPathElement>(".journey__path");
      if (path) { const length = path.getTotalLength(); gsap.set(path, { strokeDasharray: length, strokeDashoffset: length }); gsap.to(path, { strokeDashoffset: 0, ease: "none", scrollTrigger: { trigger: ".journey", start: "top 70%", end: "bottom 30%", scrub: true } }); }
      if (document.querySelector(".closing__content .display-heading")) gsap.from(".closing__content .display-heading", { clipPath: "inset(0 0 100% 0)", scale: 1.1, duration: 1.25, ease: "power4.inOut", scrollTrigger: { trigger: ".closing", start: "top 65%", once: true } });
      if (document.querySelector(".page-hero__content h1")) gsap.from(".page-hero__content h1", { clipPath: "inset(0 0 100% 0)", yPercent: 20, duration: 1.2, ease: "power4.out" });
    });
    const magnetic = Array.from(document.querySelectorAll<HTMLElement>(".magnetic, .button--primary"));
    const cleanups = magnetic.map(el => {
      const move = (event: PointerEvent) => {
        if (event.pointerType === "touch") return;
        const rect = el.getBoundingClientRect();
        gsap.to(el, { x: (event.clientX - rect.left - rect.width / 2) * .16, y: (event.clientY - rect.top - rect.height / 2) * .16, duration: .35, ease: "power2.out" });
      };
      const leave = () => gsap.to(el, { x: 0, y: 0, duration: .55, ease: "elastic.out(1,.45)" });
      el.addEventListener("pointermove", move);
      el.addEventListener("pointerleave", leave);
      return () => { el.removeEventListener("pointermove", move); el.removeEventListener("pointerleave", leave); };
    });
    return () => { cleanups.forEach(cleanup => cleanup()); ctx.revert(); };
  }, [pathname]);
  return null;
}
