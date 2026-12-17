import type { Metadata } from "next";
import { PageHero } from "../components/PageHero";
import { ContactForm } from "../components/ContactForm";
import { section, display, eyebrow } from "../components/ui";
export const metadata: Metadata = { title: "Contact Us" };
export default function ContactPage() {
  return <main id="main-content"><div id="top"><PageHero label="Contact JS Fuel" title="Let's start a" accent="conversation." description="Ask about the fuel range, station concept or business opportunities." image="/images/editorial/distribution-truck.webp" alt="Fuel distribution truck" /></div>
    <section className={section}><div className="mx-auto grid max-w-[1320px] gap-8 px-5 lg:grid-cols-[.75fr_1.25fr] lg:gap-12">
      <div><span className={eyebrow}>Business enquiries</span><h2 className={display+" mt-3"}>Tell us what you need.</h2><p className="mt-5 text-page-secondary">Share your question and choose the product or subject that fits. We will review your enquiry and respond through the contact information you provide.</p></div><ContactForm />
    </div></section>
  </main>;
}
