"use client";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

const stages = [
  { title: "Arrive.", label: "THE FORECOURT", text: "A recognisable canopy and clear approach make the first moment of the stop feel familiar.", image: "/images/editorial/station-at-dusk.webp" },
  { title: "Choose.", label: "FOUR FUEL OPTIONS", text: "Petrol, diesel, CNG and Auto LPG come together in one coherent fuel range.", image: "/images/editorial/dispenser-architecture.webp" },
  { title: "Continue.", label: "BACK TO THE ROAD", text: "A straightforward station experience keeps the focus on the journey ahead.", image: "/images/editorial/distribution-truck.webp" },
];
export function Journey() {
  const [active, setActive] = useState(0);
  const current = useRef(0);
  const ref = useRef<HTMLElement>(null);
  useEffect(() => {
    if (!ref.current || window.matchMedia("(max-width: 800px)").matches || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    gsap.registerPlugin(ScrollTrigger);
    const st = ScrollTrigger.create({ trigger: ref.current, start: "top top", end: "bottom bottom", onUpdate: self => {
      const index = Math.min(2, Math.floor(self.progress * 3));
      if (index !== current.current) { current.current = index; setActive(index); }
    } });
    return () => st.kill();
  }, []);
  return <section ref={ref} className="journey" id="journey"><div className="journey__sticky"><div className="journey__media parallax-media">{stages.map((stage, i) => <Image key={stage.title} src={stage.image} alt="" fill sizes="100vw" className={active === i ? "is-active" : ""} />)}<div className="journey__shade" /></div><div className="container journey__content"><div className="eyebrow">05 / THE JS FUEL STOP</div><div className="journey__content-grid"><div className="journey__map"><svg viewBox="0 0 80 360" aria-hidden="true"><path className="journey__path" d="M40 0 C40 75 15 95 40 175 S70 255 40 360" fill="none" stroke="currentColor" strokeWidth="2" /></svg>{stages.map((stage, i) => <button key={stage.title} type="button" className={active === i ? "is-active" : ""} onClick={() => { setActive(i); current.current = i; if (ref.current && window.innerWidth > 800) window.scrollTo({ top: ref.current.offsetTop + (ref.current.offsetHeight - window.innerHeight) * ((i + .1) / 3), behavior: "smooth" }); }} aria-label={"Go to " + stage.title}>{String(i + 1).padStart(2, "0")}</button>)}</div><div key={active} className="journey__story"><span>0{active + 1} / 03 — {stages[active].label}</span><h2>{stages[active].title}</h2><p>{stages[active].text}</p></div></div><div className="journey__progress">THE EXPERIENCE, FROM APPROACH TO ONWARD MOVEMENT <span>0{active + 1} / 03</span></div></div></div></section>;
}
