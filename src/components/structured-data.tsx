import { businessName, siteUrl } from "@/data/site";
import { email } from "@/data/content";
import type { CatalogueCourse } from "@/data/catalogue";

export function StructuredData({ course }: { course?: CatalogueCourse }) {
  const organisation = {
    "@type": "Organization",
    "@id": new URL("/#organisation", siteUrl).href,
    name: businessName,
    url: siteUrl.href,
    email,
    logo: new URL("/images/branding/company-logo.webp", siteUrl).href,
  };
  const entity = course ? {
    "@type": "Course",
    name: course.title,
    description: course.details.overview,
    url: new URL(course.href, siteUrl).href,
    provider: organisation,
  } : organisation;
  const json = JSON.stringify({ "@context": "https://schema.org", ...entity });
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: json.replace(/</g, "\\u003c") }} />;
}
