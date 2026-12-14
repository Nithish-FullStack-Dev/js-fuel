import { eyebrow, section, display, muted } from "./ui";

const details = [
  {
    label: "The Canopy",
    copy: "A distinctive station identity designed for clear visibility, providing a sheltered and convenient refuelling environment for customers throughout their journey.",
  },
  {
    label: "The Forecourt",
    copy: "A thoughtfully arranged station layout with spacious vehicle access, clear navigation and convenient movement between fuel dispensers.",
  },
  {
    label: "The Dispenser",
    copy: "Designed to offer a straightforward refuelling experience with multiple fuel choices, including Petrol, Diesel, CNG and Auto LPG.",
  },
];

export function StationHotspots() {
  return (
    <section className={`${section} bg-surface`}>
      <div className="site-container">
        <div className="border-t border-border pt-4">
          <span className={eyebrow}>The Station Experience</span>
        </div>

        <div className="mx-auto mt-12 max-w-4xl text-center">
          <span className={eyebrow}>Designed Around Your Journey</span>

          <h2 className={`${display} mt-5`}>More Than Just a Fuel Station</h2>

          <p className={`${muted} mx-auto mt-6 max-w-3xl`}>
            The JS Fuel station concept brings together thoughtful design,
            convenient accessibility and multiple fuel choices to create a
            welcoming experience for everyday commuters, travellers and
            commercial drivers.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-8 md:mt-16 md:grid-cols-3 lg:gap-12">
          {details.map((detail, index) => (
            <article
              key={detail.label}
              className="border-t-2 border-primary pt-8"
            >
              <span className="font-heading text-heading-h2 font-semibold text-primary">
                {String(index + 1).padStart(2, "0")}
              </span>

              <h3 className="mt-6 font-heading text-heading-h4 font-semibold text-heading">
                {detail.label}
              </h3>

              <p className={`${muted} mt-4`}>{detail.copy}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
