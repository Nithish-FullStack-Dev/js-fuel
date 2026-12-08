import Image from "next/image";

export function PageHero({ label, title, accent, description, image, alt, variant = "default" }: { label: string; title: string; accent: string; description: string; image: string; alt: string; variant?: "default" | "about" | "fuels" | "experience" | "contact" }) {
  return <section className={"page-hero page-hero--" + variant}><div className="page-hero__media"><Image src={image} alt={alt} fill priority sizes="(max-width: 800px) 100vw, 70vw" /></div><div className="container page-hero__content"><span className="eyebrow">{label}</span><h1 className="display-heading">{title}<br /><em>{accent}</em></h1><p>{description}</p></div><div className="page-hero__vertical" aria-hidden="true">JS FUEL / ENERGY IN MOTION</div></section>;
}
