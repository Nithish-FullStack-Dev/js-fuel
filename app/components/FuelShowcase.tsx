import Image from "next/image";
import { ButtonLink, eyebrow } from "./ui";

export const fuels = [
  {
    id: "petrol",
    name: "Petrol",
    line: "Powering everyday journeys",
    image: "/images/1.png",
    detail:
      "From daily commutes to weekend road trips, petrol offers a responsive and convenient driving experience. It is a versatile fuel choice for modern vehicles, supporting everyday mobility across city roads and highways.",
    features: [
      "Smooth and responsive driving experience",
      "Suitable for everyday city commuting",
      "Compatible with a wide range of petrol vehicles",
      "Convenient refuelling for daily journeys",
    ],
    suitable: "Cars, motorcycles, scooters and petrol-powered vehicles",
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
    suitable: "SUVs, trucks, buses and diesel-powered commercial vehicles",
  },
  {
    id: "cng",
    name: "CNG",
    line: "A practical alternative for daily movement",
    image: "/images/3.png",
    detail:
      "Compressed Natural Gas offers an alternative approach to everyday transportation. With potentially lower running costs and reduced emissions compared to conventional fuels, CNG is a practical choice for compatible vehicles and frequent commuters.",
    features: [
      "Potentially lower everyday running costs",
      "Lower emissions of certain pollutants",
      "Suitable for frequent urban commuting",
      "An alternative to conventional liquid fuels",
    ],
    suitable: "CNG-compatible cars, taxis and commercial vehicles",
  },
  {
    id: "lpg",
    name: "Auto LPG",
    line: "More choice for modern mobility",
    image: "/images/4.png",
    detail:
      "Auto LPG provides an alternative fuel option for compatible vehicles, balancing everyday convenience with efficient mobility. It offers drivers another way to manage transportation costs while potentially reducing certain exhaust emissions.",
    features: [
      "Potentially economical fuel alternative",
      "Smooth operation in compatible engines",
      "Lower emissions of certain pollutants",
      "Suitable for personal and commercial mobility",
    ],
    suitable: "LPG-compatible cars, taxis and light commercial vehicles",
  },
];

export function FuelShowcase({ onPage = false }: { onPage?: boolean }) {
  return (
    <div className="grid gap-7">
      {fuels.map((fuel, i) => (
        <article
          id={onPage ? fuel.id : undefined}
          key={fuel.id}
          className="apex-glass-surface apex-glass-panel grid scroll-mt-28 gap-6 rounded-3xl p-4 md:grid-cols-2 md:gap-10 md:p-7 lg:gap-14 lg:p-10"
        >
          <div
            className={`apex-glass-surface apex-glass-image-frame image-reveal relative min-h-[340px] overflow-hidden rounded-2xl p-3 md:min-h-[480px] ${i % 2 ? "md:order-2" : ""}`}
          >
            <div className="apex-glass-subtle relative h-full min-h-[315px] overflow-hidden rounded-xl md:min-h-[450px]">
              <Image
                src={fuel.image}
                alt={`${fuel.name} dispenser concept`}
                fill
                sizes="(max-width:768px) 100vw, 45vw"
                className="object-cover p-3"
              />
            </div>
          </div>
          <div className="flex min-w-0 flex-col justify-center p-2 text-page-primary md:p-3">
            <span className={eyebrow}>Fuel 0{i + 1} / 04</span>
            <h3 className="mt-3 font-display text-[clamp(2.6rem,4vw,4.8rem)] font-extrabold leading-none tracking-[-.05em]">
              {fuel.name}
            </h3>
            <h4 className="mt-4 font-display text-[clamp(1.25rem,2vw,1.8rem)] font-semibold leading-tight">
              {fuel.line}
            </h4>
            <p className="mt-5 leading-7 text-page-secondary">{fuel.detail}</p>
            <div className="mt-6 grid gap-4 border-t border-page-divider pt-5 sm:grid-cols-2">
              <div className="apex-glass-subtle rounded-xl p-4">
                <h5 className={eyebrow}>Key Benefits</h5>
                <ul className="mt-3 list-disc space-y-1 pl-5 text-sm leading-6 text-page-secondary marker:text-apex-accent">
                  {fuel.features.map((feature) => (
                    <li key={feature}>{feature}</li>
                  ))}
                </ul>
              </div>
              <div className="apex-glass-subtle rounded-xl p-4">
                <h5 className={eyebrow}>Suitable Vehicles</h5>
                <p className="mt-3 text-sm leading-6 text-page-secondary">
                  {fuel.suitable}
                </p>
              </div>
            </div>
            <div className="mt-6">
              <ButtonLink href={onPage ? "/contact" : `/fuels#${fuel.id}`}>
                {onPage ? `Enquire about ${fuel.name}` : `Explore ${fuel.name}`}
              </ButtonLink>
            </div>
          </div>
        </article>
      ))}
    </div>
  );
}
