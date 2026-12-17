import type { Metadata } from "next";
import { SiteHeader } from "./components/SiteHeader";
import { SiteFooter } from "./components/SiteFooter";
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
    <html lang="en" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: `try{var choice=localStorage.getItem("js-fuel-theme");var dark=choice?choice==="dark":matchMedia("(prefers-color-scheme: dark)").matches;document.documentElement.classList.toggle("dark",dark)}catch(e){document.documentElement.classList.toggle("dark",matchMedia("(prefers-color-scheme: dark)").matches)}` }} />
      </head>
      <body>
        <div className="apex-ambient-background" aria-hidden="true" />
        <div className="relative z-10">
          <SiteHeader />
          {children}
          <SiteFooter />
        </div>
      </body>
    </html>
  );
}
