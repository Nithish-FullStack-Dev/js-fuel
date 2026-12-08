import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { PageHero } from "../components/PageHero";

export const metadata: Metadata = { title: "Contact" };
export default function ContactPage() {
  return <main id="top"><PageHero variant="contact" label="04 / CONTACT" title="THE NEXT" accent="CONVERSATION." description="Connect with JS Fuel about the forecourt experience, fuel range or future opportunities." image="/images/editorial/distribution-truck.webp" alt="Fuel logistics facility at sunrise" />
    <section className="section-pad"><div className="container contact-panel"><div><span className="eyebrow">GET IN TOUCH</span><h2 className="display-heading" style={{ marginTop: 45 }}>LET&apos;S<br /><em>TALK.</em></h2></div><div><p>JS Fuel has not provided a verified public email address, telephone number or enquiry endpoint in the existing project. Please add approved contact details here before publishing this page.</p><div className="contact-note"><strong>Contact information pending</strong><p>Business enquiries and customer support details will appear here once supplied by JS Fuel.</p></div><p>In the meantime, explore the fuel range and station experience.</p><Link className="text-link" href="/fuels">Explore our fuels <ArrowUpRight size={18} /></Link></div></div></section>
  </main>;
}
