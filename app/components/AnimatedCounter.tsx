"use client";
import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
export function AnimatedCounter({ end }: { end: number }) {
  const ref = useRef<HTMLElement>(null);
  const [value, setValue] = useState(end);
  useEffect(() => {
    if (!ref.current || matchMedia("(prefers-reduced-motion: reduce)").matches)
      return;
    gsap.registerPlugin(ScrollTrigger);
    const counter = { value: 0 };
    const ctx = gsap.context(() => {
      const tween = gsap.to(counter, {
        value: end,
        duration: 1.4,
        paused: true,
        ease: "power2.out",
        onStart: () => setValue(0),
        onUpdate: () => setValue(Math.round(counter.value)),
      });
      ScrollTrigger.create({
        trigger: ref.current,
        start: "top 90%",
        once: true,
        onEnter: () => tween.play(),
      });
    }, ref);
    return () => ctx.revert();
  }, [end]);
  return (
    <strong
      ref={ref}
      className="font-heading text-[clamp(4rem,10vw,10rem)] font-semibold leading-none tracking-[-.08em] text-primary"
    >
      {String(value).padStart(2, "0")}
    </strong>
  );
}
