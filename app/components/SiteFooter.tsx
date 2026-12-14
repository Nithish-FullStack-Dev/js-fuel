import Link from "next/link";
import { ArrowUp, ArrowUpRight } from "lucide-react";
import { display, eyebrow } from "./ui";
import Image from "next/image";

export function SiteFooter() {
  return (
    <footer className="bg-surface px-gutter pt-20 text-foreground">
      <div className="site-container">
        <div className="flex items-start justify-between gap-6 border-b border-border pb-16">
          <div>
            <span className={eyebrow}>Keep moving</span>
            <h2 className={display + " mt-6"}>
              FUEL THE
              <br />
              <em className="not-italic text-primary">NEXT MOVE.</em>
            </h2>
          </div>
          <a
            href="#top"
            aria-label="Back to top"
            className="grid size-12 shrink-0 place-items-center border border-border transition-colors hover:border-primary hover:text-primary"
          >
            <ArrowUp size={20} />
          </a>
        </div>
        <div className="grid gap-12 py-16 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <Image
              src="/images/logo-white.png"
              alt="Js fuel"
              width={180}
              height={60}
              className="h-10 w-auto object-contain md:h-14"
              priority
            />
            <p className="mt-4 max-w-55 text-description leading-relaxed text-muted-foreground">
              Petrol · Diesel · CNG · Auto LPG
            </p>
          </div>
          <div>
            <h3 className={eyebrow}>Explore</h3>
            <div className="mt-6 grid gap-3 text-heading">
              {[
                ["About", "/about"],
                ["Fuels", "/fuels"],
                ["Experience", "/experience"],
                ["Contact", "/contact"],
              ].map(([label, href]) => (
                <Link
                  className="w-fit transition-colors hover:text-primary"
                  key={href}
                  href={href}
                >
                  {label}
                </Link>
              ))}
            </div>
          </div>
          <div>
            <h3 className={eyebrow}>Fuel range</h3>
            <div className="mt-6 grid gap-3 text-heading">
              {[
                ["Petrol", "petrol"],
                ["Diesel", "diesel"],
                ["CNG", "cng"],
                ["Auto LPG", "lpg"],
              ].map(([label, id]) => (
                <Link
                  className="w-fit transition-colors hover:text-primary"
                  key={id}
                  href={"/fuels#" + id}
                >
                  {label}
                </Link>
              ))}
            </div>
          </div>
          <div>
            <h3 className={eyebrow}>Enquiries</h3>
            <Link
              href="/contact"
              className="mt-6 inline-flex items-center gap-2 border-b border-primary pb-2 text-nav text-primary"
            >
              Start a conversation <ArrowUpRight size={16} />
            </Link>
            <p className="mt-5 text-description leading-relaxed text-muted-foreground">
              Direct contact details will be listed when verified.
            </p>
          </div>
        </div>
        <div className="flex flex-wrap justify-between gap-3 border-t border-border py-6 text-caption uppercase tracking-widest text-muted-foreground">
          <span>© JS Fuel</span>
          <span>Station concept and fuel range</span>
        </div>
      </div>
    </footer>
  );
}
