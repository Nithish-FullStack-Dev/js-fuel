import type { Metadata } from "next";
import { SiteHeader } from "./components/SiteHeader";
import { SiteFooter } from "./components/SiteFooter";
import { PageTransition } from "./components/PageTransition";
import "./globals.css";

export const metadata: Metadata = {
  title: { default: "JS Fuel — Energy in Motion", template: "%s | JS Fuel" },
  description:
    "Explore the JS Fuel station concept and its petrol, diesel, CNG and Auto LPG choices.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        {/* <PageTransition> */}
        <SiteHeader />
        {children}
        <SiteFooter />
        {/* </PageTransition> */}
      </body>
    </html>
  );
}
