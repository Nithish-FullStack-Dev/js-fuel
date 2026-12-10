import type { Metadata } from "next";
import { PageHero } from "../components/PageHero";
import { ContactForm } from "../components/ContactForm";
import { display, eyebrow, muted, section } from "../components/ui";
export const metadata: Metadata = { title: "Contact" };
export default function ContactPage() {
  return (
    <main id="top">
      <PageHero
        label="04 / CONTACT"
        title="THE NEXT"
        accent="CONVERSATION."
        description="Ask about the fuel range, station concept or business opportunities."
        image="/images/editorial/distribution-truck.webp"
        alt="Fuel logistics facility"
      />
      <section className={section}>
        <div className="site-container grid gap-14 lg:grid-cols-[.8fr_1.2fr]">
          <div>
            <span className={eyebrow}>Get in touch</span>
            <h2 className={display + " mt-8"}>
              LET’S
              <br />
              <em className="not-italic text-primary">TALK.</em>
            </h2>
            <p className={muted + " mt-8 max-w-md"}>
              Share your question and choose the product or subject that fits.
              Verified public phone and email details have not yet been
              provided.
            </p>
            <div className="mt-10 border-t border-border pt-5">
              <strong className="text-description">Contact information pending</strong>
              <p className={muted + " mt-2"}>
                Enquiry delivery will be available after a secure endpoint is
                configured.
              </p>
            </div>
          </div>
          <ContactForm />
        </div>
      </section>
    </main>
  );
}
