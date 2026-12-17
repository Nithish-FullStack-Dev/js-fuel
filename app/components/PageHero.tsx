import Image from "next/image";
type Props = { label:string; title:string; accent:string; description:string; image:string; alt:string };
export function PageHero({label,title,accent,description,image,alt}:Props) {
  return <section className="relative isolate flex min-h-[490px] items-center justify-center overflow-hidden px-5 pb-16 pt-32 text-center text-white md:min-h-[610px]">
    <Image src={image} alt={alt} fill priority sizes="100vw" className="-z-20 object-cover" />
    <div className="hero-shade absolute inset-0 -z-10" />
    <div className="hero-enter mx-auto max-w-5xl"><span className="inline-flex rounded-full border border-apex-accent/50 bg-apex-graphite/65 px-5 py-2 font-mono text-xs font-semibold uppercase tracking-[.18em] text-apex-accent">{label}</span>
      <h1 className="mt-6 font-display text-[clamp(2.8rem,5vw,5.8rem)] font-extrabold uppercase leading-[1.06] tracking-[-.05em]">{title} <span className="text-apex-accent">{accent}</span></h1>
      <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-white/90">{description}</p>
    </div>
  </section>;
}
