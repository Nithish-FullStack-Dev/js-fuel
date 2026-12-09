"use client";
import Image from "next/image";
import { useState } from "react";
import { eyebrow, section } from "./ui";
const details = [
  {
    label: "The canopy",
    copy: "A consistent station identity announces the stop from a distance.",
    position: "left-[64%] top-[26%]",
  },
  {
    label: "The forecourt",
    copy: "A clear approach helps drivers find their fuel choice.",
    position: "left-[45%] top-[68%]",
  },
  {
    label: "The dispenser",
    copy: "Four familiar fuel choices are presented at the point of use.",
    position: "left-[80%] top-[60%]",
  },
];
export function StationHotspots() {
  const [active, setActive] = useState(0);
  return (
    <section className={section + " bg-surface"}>
      <div className="site-container">
        <div className="flex justify-between border-t border-border pt-4">
          <span className={eyebrow}>The station / explore</span>
          <span className="text-xs uppercase tracking-widest text-muted-foreground">
            Select a detail
          </span>
        </div>
        <div className="mt-12 grid gap-10 lg:grid-cols-[1.7fr_.7fr]">
          <div className="relative aspect-[4/3] overflow-hidden sm:aspect-[16/10]">
            <Image
              src="/images/editorial/station-at-dusk.webp"
              alt="Station concept showing canopy, forecourt and dispensers"
              fill
              sizes="(max-width: 1024px) 100vw, 70vw"
              className="object-cover"
            />
            {details.map((detail, i) => (
              <button
                type="button"
                key={detail.label}
                onClick={() => setActive(i)}
                aria-label={"Explore " + detail.label}
                aria-pressed={active === i}
                className={
                  "absolute grid size-9 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full border border-primary text-xs font-bold transition-transform hover:scale-125 sm:size-12 " +
                  detail.position +
                  (active === i
                    ? " bg-primary text-background"
                    : " bg-background/85 text-primary")
                }
              >
                {i + 1}
              </button>
            ))}
          </div>
          <div className="border-t-2 border-primary pt-5">
            <span className={eyebrow}>0{active + 1} / 03</span>
            <h2 className="mt-10 font-heading text-[clamp(2.5rem,4vw,4rem)] font-semibold leading-tight tracking-[-.06em]">
              {details[active].label}
            </h2>
            <p className="mt-4 max-w-sm leading-relaxed text-muted-foreground">
              {details[active].copy}
            </p>
            <div className="mt-10 flex gap-2">
              {details.map((detail, i) => (
                <button
                  key={detail.label}
                  type="button"
                  onClick={() => setActive(i)}
                  aria-label={"Show " + detail.label}
                  aria-pressed={active === i}
                  className={
                    "h-1 w-10 " + (active === i ? "bg-primary" : "bg-border")
                  }
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
