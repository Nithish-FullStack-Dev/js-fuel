import Image from "next/image";
import Link from "next/link";
import { eyebrow, textLink } from "./ui";

const fuels = [
  {
    id: "petrol",
    name: "Petrol",
    line: "Powering your everyday journeys",
    image: "/images/1.png",
    detail:
      "From daily commutes to weekend road trips, petrol offers a responsive and convenient driving experience. It is a versatile fuel choice for modern vehicles, supporting everyday mobility across city roads and highways.",
    features: [
      "Smooth and responsive driving experience",
      "Suitable for everyday city commuting",
      "Compatible with a wide range of petrol vehicles",
      "Convenient refuelling for daily journeys",
    ],
    suitableFor: "Cars, motorcycles, scooters and petrol-powered vehicles",
  },
  {
    id: "diesel",
    name: "Diesel",
    line: "Built for the longer journey",
    image: "/images/2.png",
    detail:
      "Diesel is a dependable fuel choice for vehicles that demand endurance, torque and efficiency. Whether it is commercial transportation, highway travel or demanding workloads, diesel supports vehicles built to go the extra mile.",
    features: [
      "Strong torque for demanding journeys",
      "Suitable for long-distance transportation",
      "Supports heavy-duty vehicle applications",
      "Efficient performance under sustained workloads",
    ],
    suitableFor: "SUVs, trucks, buses and diesel-powered commercial vehicles",
  },
  {
    id: "cng",
    name: "CNG",
    line: "A smarter approach to everyday mobility",
    image: "/images/3.png",
    detail:
      "Compressed Natural Gas offers an alternative approach to everyday transportation. With potentially lower running costs and reduced emissions compared to conventional fuels, CNG is a practical choice for compatible vehicles and frequent commuters.",
    features: [
      "Potentially lower everyday running costs",
      "Lower emissions of certain pollutants",
      "Suitable for frequent urban commuting",
      "An alternative to conventional liquid fuels",
    ],
    suitableFor: "CNG-compatible cars, taxis and commercial vehicles",
  },
  {
    id: "lpg",
    name: "Auto LPG",
    line: "More choices for modern mobility",
    image: "/images/4.png",
    detail:
      "Auto LPG provides an alternative fuel option for compatible vehicles, balancing everyday convenience with efficient mobility. It offers drivers another way to manage transportation costs while potentially reducing certain exhaust emissions.",
    features: [
      "Potentially economical fuel alternative",
      "Smooth operation in compatible engines",
      "Lower emissions of certain pollutants",
      "Suitable for personal and commercial mobility",
    ],
    suitableFor: "LPG-compatible cars, taxis and light commercial vehicles",
  },
];

export function FuelShowcase() {
  return (
    <section className="relative w-full py-12 md:py-20 lg:py-24">
      <div className="site-container">
        <div className="mb-10 flex items-center justify-between border-t border-border pt-4 md:mb-16">
          <span className="text-meta font-bold uppercase tracking-[0.2em]">
            The Fuel Range
          </span>

          <span className="font-heading text-label font-semibold text-primary">
            04 Fuel Types
          </span>
        </div>

        <div className="flex flex-col gap-12 md:gap-20 lg:gap-24">
          {fuels.map((fuel, index) => {
            const isReversed = index % 2 !== 0;

            return (
              <article
                key={fuel.id}
                className="grid min-w-0 items-center gap-8 lg:grid-cols-2 lg:gap-16 xl:gap-24"
              >
                <div
                  className={`relative h-[320px] min-w-0 overflow-hidden bg-[#171c20] sm:h-[420px] lg:h-[480px] xl:h-[540px] ${
                    isReversed ? "lg:order-2" : "lg:order-1"
                  }`}
                >
                  <Image
                    src={fuel.image}
                    alt=""
                    fill
                    sizes="(max-width: 1023px) 100vw, 50vw"
                    className="scale-110 object-cover opacity-25 blur-2xl"
                    aria-hidden="true"
                  />

                  <Image
                    src={fuel.image}
                    alt={`${fuel.name} dispenser`}
                    fill
                    sizes="(max-width: 1023px) 100vw, 50vw"
                    className="object-contain"
                  />

                  <div className="absolute right-5 top-5 rounded-full border border-white/25 bg-black/20 px-3 py-2 text-caption font-medium uppercase tracking-widest text-white backdrop-blur-md">
                    Fuel {String(index + 1).padStart(2, "0")}
                  </div>
                </div>

                <div
                  className={`flex min-w-0 flex-col items-start justify-center ${
                    isReversed ? "lg:order-1" : "lg:order-2"
                  }`}
                >
                  <span className="mt-5 text-meta font-medium text-primary uppercase tracking-widest text-muted-foreground">
                    {String(index + 1).padStart(2, "0")} / {fuel.line}
                  </span>

                  <h3 className="mt-4 break-words font-heading text-fuel-name font-semibold leading-[1.1] tracking-[-0.06em]">
                    {fuel.name}
                  </h3>

                  <p className="mt-6 text-description leading-relaxed text-muted-foreground">
                    {fuel.detail}
                  </p>

                  <div className="mt-8 w-full">
                    <h4 className="mb-5 font-heading text-heading-h4 font-semibold">
                      Key Benefits
                    </h4>

                    <ul className="grid grid-cols-1 gap-x-6 gap-y-5 sm:grid-cols-2">
                      {fuel.features.map((feature) => (
                        <li key={feature} className="flex items-start gap-3">
                          <span className="mt-2.5 size-1.5 shrink-0 rounded-full bg-primary" />

                          <span className="text-description leading-relaxed text-muted-foreground">
                            {feature}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-8 w-full border-y border-border py-5">
                    <span className="text-label font-semibold uppercase tracking-widest text-primary">
                      Suitable For
                    </span>

                    <p className="mt-3 text-description leading-relaxed text-muted-foreground">
                      {fuel.suitableFor}
                    </p>
                  </div>

                  <Link
                    href={`/fuels#${fuel.id}`}
                    className={`${textLink} mt-8`}
                  >
                    Explore {fuel.name} ↗
                  </Link>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
