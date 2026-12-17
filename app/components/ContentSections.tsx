import Image from "next/image";
import { ButtonLink, TextLink, display, eyebrow } from "./ui";
import type { ReactNode } from "react";

export function SectionHeading({label,title,description}:{label:string;title:string;description?:string}) {
  return <div className="mb-8 flex flex-wrap items-end justify-between gap-5 md:mb-12">
    <div><span className={eyebrow}>{label}</span><h2 className={display+" mt-3 max-w-4xl"}>{title}</h2></div>
    {description && <p className="max-w-md text-page-secondary">{description}</p>}
  </div>;
}

export function ImagePanel({label,title,children,image,alt,cta,reverse=false}:{label:string;title:string;children:ReactNode;image:string;alt:string;cta?:{label:string;href:string};reverse?:boolean}) {
  return <div className="apex-glass-surface apex-glass-panel grid items-center gap-7 rounded-3xl p-5 md:grid-cols-2 md:gap-10 md:p-10">
    <div className={`p-1 md:p-2 ${reverse?"md:order-2":""}`}><span className={eyebrow}>{label}</span><h2 className={display+" mt-4"}>{title}</h2><div className="mt-6 space-y-4 text-page-secondary [&_p]:leading-7">{children}</div>{cta && <div className="mt-7"><TextLink href={cta.href}>{cta.label}</TextLink></div>}</div>
    <div className="apex-glass-surface apex-glass-image-frame image-reveal overflow-hidden rounded-3xl p-3"><div className="relative min-h-[300px] overflow-hidden rounded-2xl md:min-h-[440px]"><Image src={image} alt={alt} fill sizes="(max-width:768px) 100vw, 50vw" className="object-cover" /></div></div>
  </div>;
}

export function ValueGrid({items}:{items:[string,string][]}) {
  return <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">{items.map(([title,copy],i)=><article key={title} className="apex-glass-surface apex-glass-elevated apex-glass-interactive rounded-3xl p-6 transition-transform duration-300 hover:-translate-y-1 motion-reduce:transition-none">
    <span className={eyebrow}>0{i+1}</span><h3 className="mt-8 font-display text-2xl font-bold leading-tight text-page-primary">{title}</h3><p className="mt-3 text-page-secondary">{copy}</p>
  </article>)}</div>;
}

export function CtaPanel({label,title,buttonLabel="Enquire Now",href="/contact"}:{label:string;title:string;buttonLabel?:string;href?:string}) {
  return <div className="apex-glass-surface apex-glass-orange flex flex-wrap items-center justify-between gap-6 rounded-3xl p-7 md:p-12">
    <div><span className={eyebrow}>{label}</span><h2 className="mt-3 max-w-2xl font-display text-[clamp(2rem,3.5vw,3.5rem)] font-bold leading-tight tracking-[-.04em] text-page-primary">{title}</h2></div><ButtonLink href={href}>{buttonLabel}</ButtonLink>
  </div>;
}

export function FaqList() {
  const faqs = [
    ["Which fuels are featured?","The JS Fuel concept presents petrol, diesel, CNG and Auto LPG. Availability at a specific station has not been confirmed."],
    ["Where can I find a station?","Verified station locations have not been supplied yet. Send an enquiry if you need information about a particular location."],
    ["Can I enquire about a specific fuel?","Yes. Choose the fuel in the enquiry form and describe what you need so your request can be directed appropriately."],
    ["Is the station imagery from a live location?","The editorial imagery presents the station concept. Approved photographs of operating locations should replace it when available."]
  ];
  return <div className="grid gap-3">{faqs.map(([question,answer],i)=><details key={question} className="faq-item apex-glass-surface apex-glass-adaptive group rounded-2xl">
    <summary className="flex list-none items-center justify-between gap-4 p-5 font-display text-lg font-semibold text-page-primary marker:hidden [&::-webkit-details-marker]:hidden"><span><span className="mr-4 font-mono text-xs text-apex-accent-accessible dark:text-apex-accent">0{i+1}</span>{question}</span><span aria-hidden="true" className="text-2xl leading-none text-apex-accent-accessible transition-transform group-open:rotate-45 dark:text-apex-accent">+</span></summary>
    <p className="faq-answer max-w-3xl px-5 pb-5 pl-12 text-page-secondary">{answer}</p>
  </details>)}</div>;
}
