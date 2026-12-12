import { PortfolioPreview } from "@/components/portfolio-preview";
import { ClinicalCredibility, CompetencyAssessment, ConsultancyOverview, ExpertiseSection, Hero, TrainingOverview, TrainingProgrammes, TrustSection } from "@/components/home-editorial";
import { Testimonials, ContactSection, ValuesSection } from "@/components/home-sections";

export const metadata = {
  description: "Specialist nurse-led clinical training, competency assessment and clinical consultancy for children’s and adults’ services across the UK.",
  alternates: { canonical: "/" },
};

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
    </main>
  );
}
