import { PortfolioPreview } from "@/components/portfolio-preview";
import { ClinicalCredibility, CompetencyAssessment, ConsultancyOverview, ExpertiseSection, Hero, TrainingOverview, TrainingProgrammes, TrustSection } from "@/components/home-editorial";
import { Testimonials, ContactSection, ValuesSection } from "@/components/home-sections";
import { StructuredData } from "@/components/structured-data";
import { pageMetadata } from "@/data/site";

export const metadata = pageMetadata(
  "/", "Paediatric Training Solutions | Clinical Training & Consultancy",
  "Specialist nurse-led clinical training, competency assessment and clinical consultancy for children’s and adults’ services across the UK.",
);

export default function Home() {
  return (
    <main id="main-content">
      <Hero />
      <TrustSection />
      <TrainingOverview />
      <ConsultancyOverview />
      <ValuesSection />
      <ExpertiseSection />
      <CompetencyAssessment />
      <TrainingProgrammes />
      <ClinicalCredibility />
      <PortfolioPreview />
      <Testimonials />
      <ContactSection />
      <StructuredData />
    </main>
  );
}
