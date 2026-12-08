import type { Metadata } from "next";
import localFont from "next/font/local";
import { SiteHeader } from "./components/SiteHeader";
import { SiteFooter } from "./components/SiteFooter";
import { MotionDirector } from "./components/MotionDirector";
import "./globals.css";

const heading = localFont({ variable: "--font-poppins", display: "swap", src: [
  { path: "../node_modules/@fontsource/poppins/files/poppins-latin-400-normal.woff2", weight: "400" },
  { path: "../node_modules/@fontsource/poppins/files/poppins-latin-500-normal.woff2", weight: "500" },
  { path: "../node_modules/@fontsource/poppins/files/poppins-latin-600-normal.woff2", weight: "600" },
  { path: "../node_modules/@fontsource/poppins/files/poppins-latin-700-normal.woff2", weight: "700" },
] });
const body = localFont({ variable: "--font-montserrat", display: "swap", src: [
  { path: "../node_modules/@fontsource/montserrat/files/montserrat-latin-400-normal.woff2", weight: "400" },
  { path: "../node_modules/@fontsource/montserrat/files/montserrat-latin-500-normal.woff2", weight: "500" },
  { path: "../node_modules/@fontsource/montserrat/files/montserrat-latin-600-normal.woff2", weight: "600" },
  { path: "../node_modules/@fontsource/montserrat/files/montserrat-latin-700-normal.woff2", weight: "700" },
] });

export const metadata: Metadata = {
  title: { default: "JS Fuel — Energy in Motion", template: "%s | JS Fuel" },
  description: "Explore the JS Fuel forecourt experience and a choice of petrol, diesel, CNG and Auto LPG.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return <html lang="en" className={heading.variable + " " + body.variable}><body><SiteHeader /><MotionDirector />{children}<SiteFooter /></body></html>;
}
