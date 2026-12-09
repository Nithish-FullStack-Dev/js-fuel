"use client";

import { useEffect, useRef, type ReactNode } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

export function RevealHeading({ children, className = "" }: { children: ReactNode; className?: string }) {
  const ref = useRef<HTMLHeadingElement>(null);
  useEffect(() => {
    const element = ref.current;
    if (!element || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    gsap.registerPlugin(ScrollTrigger);
    const context = gsap.context(() => {
      gsap.from(element, {
        clipPath: "inset(0 0 100% 0)", y: 25, duration: 1,
        ease: "power4.out", scrollTrigger: { trigger: element, start: "top 85%", once: true },
      });
    }, element);
    return () => context.revert();
  }, []);
  return <h2 ref={ref} className={className}>{children}</h2>;
}
