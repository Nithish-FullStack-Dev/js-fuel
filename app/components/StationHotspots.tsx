"use client";
import Image from "next/image";
import { useState } from "react";

const details = [
  { label: "THE CANOPY", copy: "A consistent JS Fuel identity announces the stop from a distance.", x: "64%", y: "26%" },
  { label: "THE FORECOURT", copy: "A clear approach gives drivers room to find their fuel choice.", x: "45%", y: "68%" },
  { label: "THE DISPENSER", copy: "Four familiar fuel choices are presented at the point of use.", x: "80%", y: "60%" },
];
export function StationHotspots() {
  const [active, setActive] = useState(0);
  return <section className="hotspots section-pad"><div className="container"><div className="section-topline"><span className="eyebrow">THE STATION / EXPLORE</span><span>SELECT A DETAIL</span></div><div className="hotspots__layout"><div className="hotspots__image"><Image src="/images/editorial/station-at-dusk.webp" alt="Fuel station concept showing the canopy, forecourt and dispensers" fill sizes="(max-width: 800px) 100vw, 70vw" />{details.map((detail, i) => <button key={detail.label} type="button" className={active === i ? "is-active" : ""} style={{ left: detail.x, top: detail.y }} aria-label={"Explore " + detail.label.toLowerCase()} onClick={() => setActive(i)}><span>0{i + 1}</span></button>)}</div><div className="hotspots__detail"><span>0{active + 1} / 03</span><h2>{details[active].label}</h2><p>{details[active].copy}</p><div className="hotspots__controls">{details.map((detail, i) => <button key={detail.label} type="button" className={active === i ? "is-active" : ""} onClick={() => setActive(i)} aria-label={"Show " + detail.label.toLowerCase()} />)}</div></div></div></div></section>;
}
