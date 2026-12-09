import { ContactSection } from "@/components/home-sections";
import { pageMetadata } from "@/data/site";

export const metadata = pageMetadata(
  "/contact", "Contact Us",
  "Contact Paediatric Training Solutions about nurse-led training, competency assessment or clinical consultancy for your organisation.",
);

export default function ContactPage() {
  return <main id="main-content"><ContactSection dedicated /></main>;
}
