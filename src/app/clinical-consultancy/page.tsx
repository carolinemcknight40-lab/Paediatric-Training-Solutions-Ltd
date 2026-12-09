import Image from "next/image";
import { ButtonLink, Eyebrow } from "@/components/ui";
import { Reveal } from "@/components/reveal";
import { consultancyDescription } from "@/data/content";
import { pageMetadata } from "@/data/site";
import styles from "../company.module.css";

export const metadata = pageMetadata(
  "/clinical-consultancy", "Clinical Consultancy",
  "Nurse-led consultancy for UK adult and children’s services, covering clinical governance, CQC readiness, quality assurance and workforce development.",
);

const services = [
  ["CQC preparation and registration", "Support with registration, inspection preparation and mock inspections for adult and children’s service providers."],
  ["Clinical governance and quality assurance", "Governance frameworks, quality assurance and service reviews for complex care providers."],
  ["Policies and procedures", "Develop clinical policies, procedures, governance frameworks and risk assessments tailored to your service."],
  ["Service improvement and turnaround", "Improvement planning and implementation support for services rated Requires Improvement or Inadequate."],
  ["Children’s and adults’ complex care", "Strategic and practical support to develop complex care services, prioritising dignity, safety and outcomes."],
  ["Interim clinical leadership", "Interim management, mentoring and leadership support for services in transition."],
  ["Clinical audits and risk assessment", "Clinical audits, risk assessments and Regulation 44 independent visits and reports for Ofsted-registered children’s homes where independent-person eligibility requirements are met."],
  ["Workforce competency and supervision", "Staff training, workforce competency assessments and professional supervision."],
];

export default function ClinicalConsultancy() {
  return (
    <main id="main-content">
      <section className="page-intro">
        <div className={`container ${styles.split}`}>
          <div>
            <Eyebrow>Supporting UK care services</Eyebrow>
            <h1>Clinical <em>Consultancy</em></h1>
            <p>{consultancyDescription}</p>
            <p>Caroline combines more than 28 years of nursing experience with senior NHS and independent-sector leadership. She works with community and education settings as well as care providers to strengthen governance, prepare for inspection and develop staff.</p>
            <ButtonLink href="/contact">Enquire About Consultancy</ButtonLink>
          </div>
          <div className={`editorial-photo ${styles.photo}`}>
            <Image src="/assets/original/community-consultancy.webp" alt="Care-service managers reviewing quality improvement plans around a table" fill sizes="(max-width: 767px) 90vw, 45vw" />
          </div>
        </div>
      </section>
      <section className="section">
        <div className="container">
          <h2>How we can help</h2>
          <Reveal className={styles.editorialList}>
            {services.map(([title, description]) => <article key={title}><h3>{title}</h3><p>{description}</p></article>)}
          </Reveal>
        </div>
      </section>
      <section className={styles.band}>
        <div className={`container ${styles.split}`}>
          <div>
            <Eyebrow>Clinical leadership</Eyebrow>
            <h2>Led by <em>Caroline McKnight</em></h2>
            <p>Caroline draws on senior NHS and independent-sector experience as a Matron, Clinical Director and Registered Manager. She is individually accredited by C-CAF as a care consultant.</p>
          </div>
          <div><ButtonLink href="/about-us">Learn More About Us</ButtonLink></div>
        </div>
      </section>
    </main>
  );
}
