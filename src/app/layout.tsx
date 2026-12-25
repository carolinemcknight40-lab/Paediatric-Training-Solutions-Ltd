import type { Metadata } from "next";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { PageScrollReset } from "@/components/page-scroll-reset";
import { indexable, siteUrl } from "@/data/site";
import "./globals.css";
export const metadata: Metadata = {
  metadataBase: siteUrl,
  title: {
    default: "Paediatric Training Solutions | Clinical Training & Consultancy",
    template: "%s | Paediatric Training Solutions",
  },
  description:
    "Specialist nurse-led clinical training, competency assessment and clinical consultancy for children's and adult services across the UK.",
  robots: { index: indexable, follow: indexable },
};
export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en-GB">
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
