import Image from "next/image";
import { display, eyebrow } from "./ui";

type Props = {
  label: string;
  title: string;
  accent: string;
  description: string;
  image: string;
  alt: string;
};
export function PageHero({
  label,
  title,
  accent,
  description,
  image,
  alt,
}: Props) {
  return (
    <section className="relative isolate flex min-h-[min(740px,90svh)] items-end bg-surface pt-36 pb-16 sm:pb-24">
      <Image
        src={image}
        alt={alt}
        fill
        priority
        sizes="100vw"
        className="-z-20 object-cover"
      />
      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-background via-background/75 to-background/25" />
      <div className="site-container">
        <span className={eyebrow}>{label}</span>
        <h1
          className={
            display + " mt-8 max-w-6xl break-words text-[clamp(3rem,9vw,9rem)]"
          }
        >
          {title}
          <br />
          <em className="not-italic text-primary">{accent}</em>
        </h1>
        <p className="mt-8 max-w-xl text-lead leading-relaxed">{description}</p>
      </div>
    </section>
  );
}
