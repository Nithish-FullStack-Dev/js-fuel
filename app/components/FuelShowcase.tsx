"use client";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowUpRight } from "lucide-react";

const fuels = [
  { id: "petrol", name: "Petrol", line: "The everyday drive", image: "/images/1.png", detail: "A familiar choice for the journeys that fill every day." },
  { id: "diesel", name: "Diesel", line: "The longer haul", image: "/images/2.png", detail: "A fuel option for journeys that demand more distance and utility." },
  { id: "cng", name: "CNG", line: "Another route", image: "/images/3.png", detail: "A distinct fuel choice within the JS Fuel station range." },
  { id: "lpg", name: "Auto LPG", line: "More choice", image: "/images/4.png", detail: "Another way to choose the fuel that fits your journey." },
];
export function FuelShowcase() {
  const [active, setActive] = useState(0);
  const wrap = useRef<HTMLDivElement>(null);
  const activeRef = useRef(0);
  useEffect(() => {
    if (!wrap.current || window.matchMedia("(max-width: 800px)").matches || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    gsap.registerPlugin(ScrollTrigger);
    const trigger = ScrollTrigger.create({ trigger: wrap.current, start: "top top", end: "bottom bottom", onUpdate: self => {
      const index = Math.min(3, Math.floor(self.progress * 4));
      if (index !== activeRef.current) { activeRef.current = index; setActive(index); }
    } });
    return () => trigger.kill();
  }, []);
  const select = (index: number) => {
    activeRef.current = index;
    setActive(index);
    if (wrap.current && window.matchMedia("(min-width: 801px)").matches) {
      const y = wrap.current.getBoundingClientRect().top + window.scrollY + (wrap.current.offsetHeight - window.innerHeight) * ((index + .1) / 4);
      window.scrollTo({ top: y, behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth" });
    }
  };
  return <div className="fuel-scroll" ref={wrap}><div className="fuel-scroll__sticky"><div className="fuel-scroll__index"><span>THE FUEL RANGE</span><span>0{active + 1} / 04</span></div><div className="fuel-scroll__body"><div className="fuel-scroll__visual"><div className="fuel-scroll__visual-track">{fuels.map((fuel, i) => <Image key={fuel.id} src={fuel.image} alt={"JS Fuel " + fuel.name + " dispenser"} fill sizes="(max-width: 800px) 100vw, 48vw" className={active === i ? "is-active" : ""} />)}</div><div className="fuel-scroll__orbit" aria-hidden="true">JS FUEL · ENERGY IN MOTION ·</div><span className="fuel-scroll__visual-label">PRODUCT / 0{active + 1}</span></div><div className="fuel-scroll__content"><span className="eyebrow">CHOOSE YOUR ENERGY</span><div key={active} className="fuel-scroll__active"><span>0{active + 1} / FOUR CHOICES</span><h3>{fuels[active].name}</h3><p>{fuels[active].detail}</p><Link className="text-link" href={"/fuels#" + fuels[active].id}>Explore {fuels[active].name} <ArrowUpRight size={18} /></Link></div><div className="fuel-scroll__selectors" role="tablist" aria-label="Fuel types">{fuels.map((fuel, i) => <button type="button" role="tab" aria-selected={active === i} key={fuel.id} className={active === i ? "is-active" : ""} onClick={() => select(i)}><span>0{i + 1}</span>{fuel.name}<small>{fuel.line}</small></button>)}</div></div></div><div className="fuel-scroll__progress"><span style={{ width: ((active + 1) * 25) + "%" }} /></div></div></div>;
}
