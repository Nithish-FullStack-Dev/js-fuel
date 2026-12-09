"use client";

import { useEffect, useRef, type ReactNode } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

export function ImageReveal({ children, className = "" }: { children: ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const element = ref.current;
    if (!element || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    gsap.registerPlugin(ScrollTrigger);
    const context = gsap.context(() => {
      gsap.from(element, {
        clipPath: "inset(0 0 100% 0)", duration: 1.2,
        ease: "power4.inOut", scrollTrigger: { trigger: element, start: "top 85%", once: true },
      });
    }, element);
    return () => context.revert();
  }, []);
  return <div ref={ref} className={"image-reveal " + className}>{children}</div>;
}
