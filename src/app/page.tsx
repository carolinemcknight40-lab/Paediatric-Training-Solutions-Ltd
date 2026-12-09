import { ClinicalCredibility, CompetencyAssessment, Hero, ServiceOverview, TrainingOverview, TrainingProgrammes } from "@/components/home-editorial";
import { Testimonials, ContactSection } from "@/components/home-sections";
import { EnquiryBanner } from "@/components/footer";
export const metadata = {
  description: "Specialist nurse-led clinical training, competency assessment and clinical consultancy for children’s and adults’ services across the UK.",
  alternates: { canonical: "/" },
};
export default function Home() {
  return (
    <main id="main-content">
      <Hero />
      <ServiceOverview />
      <TrainingOverview />
      <ClinicalCredibility />
      <CompetencyAssessment />
      <TrainingProgrammes />
      <Testimonials />
      <EnquiryBanner homepage />
      <ContactSection />
    </main>
  );
}
