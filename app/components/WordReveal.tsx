"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

export function WordReveal({ text }: { text: string }) {
  const ref = useRef<HTMLParagraphElement>(null);
  useEffect(() => {
    const element = ref.current;
    if (!element || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    gsap.registerPlugin(ScrollTrigger);
    const context = gsap.context(() => {
      gsap.fromTo(element.querySelectorAll(".word-reveal__word"),
        { color: "var(--brand-muted)" },
        { color: "var(--brand-foreground)", stagger: 0.08,
          scrollTrigger: { trigger: element, start: "top 85%", end: "bottom 45%", scrub: true } });
    }, element);
    return () => context.revert();
  }, [text]);
  return (
    <p
      ref={ref}
      className="word-reveal font-heading text-[clamp(2.5rem,6vw,7rem)] font-semibold uppercase leading-[1.1] tracking-[-.06em]"
      aria-label={text}
    >
      {text.split(" ").map((word, i) => (
        <span className="word-reveal__word" aria-hidden="true" key={i}>
          {word}{" "}
        </span>
      ))}
    </p>
  );
}
