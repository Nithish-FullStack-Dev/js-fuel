"use client";
import Image from "next/image";
import { useState } from "react";
import { display, eyebrow } from "./ui";
const stages = [
  {title:"Arrive",label:"The forecourt",text:"A recognisable canopy, clear signage and a considered approach define the first moment of the stop.",image:"/images/editorial/station-at-dusk.webp"},
  {title:"Choose",label:"At the dispenser",text:"Readable product cues bring Petrol, Diesel, CNG and Auto LPG together in one straightforward range.",image:"/images/editorial/dispenser-architecture.webp"},
  {title:"Continue",label:"Back to the road",text:"A practical station layout supports simple movement through the forecourt and a confident return to the journey.",image:"/images/editorial/distribution-truck.webp"}
];
export function Journey() {
  const [active,setActive]=useState(0);
  return <section id="journey" className="py-16 md:py-24 lg:py-28"><div className="mx-auto max-w-[1320px] px-5">
    <div className="mb-9 md:mb-12"><span className={eyebrow}>The station experience</span><h2 className={display+" mt-3"}>A stop that moves with you.</h2><p className="mt-4 max-w-xl text-page-secondary">Explore the journey from arrival to departure.</p></div>
    <div className="grid items-center gap-6 lg:grid-cols-[.8fr_1.2fr] lg:gap-10">
      <div className="grid gap-3">{stages.map((stage,i)=><button key={stage.title} type="button" aria-expanded={active===i} aria-controls="journey-image" onClick={()=>setActive(i)}
        className={`apex-glass-surface ${active===i?"apex-glass-orange":"apex-glass-adaptive"} apex-glass-interactive rounded-2xl p-5 text-left text-page-primary transition-all duration-300 motion-reduce:transition-none`}>
        <span className="flex items-center gap-4 font-display text-2xl font-bold"><span className={eyebrow}>0{i+1}</span>{stage.title}</span>
        <span className={`block overflow-hidden pl-10 text-sm leading-6 text-page-secondary transition-all duration-300 motion-reduce:transition-none ${active===i?"mt-3 max-h-36 opacity-100":"max-h-0 opacity-0"}`}>{stage.text}</span>
      </button>)}</div>
      <div id="journey-image" className="apex-glass-surface apex-glass-image-frame relative min-h-[360px] overflow-hidden rounded-3xl p-3 md:min-h-[500px]" aria-live="polite">
        <div className="relative h-full min-h-[334px] overflow-hidden rounded-2xl md:min-h-[474px]">{stages.map((stage,i)=><Image key={stage.title} src={stage.image} alt={active===i?`${stage.label} at the JS Fuel station concept`:""} fill sizes="(max-width:1024px) 100vw, 55vw" aria-hidden={active!==i} className={`object-cover transition-opacity duration-500 motion-reduce:transition-none ${active===i?"opacity-100":"opacity-0"}`} />)}
          <span className="absolute bottom-4 left-4 rounded-lg bg-apex-obsidian/85 px-4 py-2 font-mono text-xs uppercase tracking-wider text-white">0{active+1} / 03 — {stages[active].label}</span>
        </div>
      </div>
    </div>
  </div></section>;
}
