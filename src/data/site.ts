import type { Metadata } from "next";

export const siteUrl = new URL(process.env.SITE_URL || "https://www.paediatrictrainingsolutions.co.uk");
export const indexable = process.env.VERCEL_ENV === "production";
export const businessName = "Paediatric Training Solutions Ltd";
const socialImage = new URL("/images/branding/social-preview.png", siteUrl).href;

export function pageMetadata(path: string, title: string, description: string): Metadata {
  const canonical = new URL(path, siteUrl).href;
  const shareTitle = path === "/" ? title : title + " | Paediatric Training Solutions";
  return {
    title: path === "/" ? { absolute: title } : title,
    description,
    alternates: { canonical },
    openGraph: {
      type: "website", locale: "en_GB", siteName: businessName, url: canonical,
      title: shareTitle, description,
      images: [{ url: socialImage, width: 1200, height: 630, alt: businessName }],
    },
    twitter: {
      card: "summary_large_image", title: shareTitle, description,
      images: [{ url: socialImage, alt: businessName }],
    },
  };
}
