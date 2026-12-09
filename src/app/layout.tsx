import type { Metadata } from "next";
import localFont from "next/font/local";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { PageScrollReset } from "@/components/page-scroll-reset";
import { siteUrl } from "@/data/site";
import "./globals.css";

const inter = localFont({ src: "./fonts/inter.woff2", weight: "400 700", variable: "--font-inter" });
const manrope = localFont({ src: "./fonts/manrope.woff2", weight: "400 800", variable: "--font-manrope" });
export const metadata: Metadata = {
  metadataBase: siteUrl,
  title: {
    default: "Paediatric Training Solutions | Clinical Training & Consultancy",
    template: "%s | Paediatric Training Solutions",
  },
  description:
    "Specialist nurse-led clinical training, competency assessment and clinical consultancy for children's and adult services across the UK. Private Phase 1 prototype.",
  robots: { index: false, follow: false },
};
export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en-GB" className={`${inter.variable} ${manrope.variable}`}>
      <body>
        <a className="skip-link" href="#main-content">
          Skip to content
        </a>
        <Header />
        <PageScrollReset />
        {children}
        <Footer />
      </body>
    </html>
  );
}
