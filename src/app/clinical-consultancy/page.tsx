import { ButtonLink, Eyebrow, TextLink } from "@/components/ui";
import { Reveal } from "@/components/reveal";
import { consultancyDescription } from "@/data/content";
import { pageMetadata } from "@/data/site";
import styles from "../company.module.css";

export const metadata = pageMetadata(
  "/clinical-consultancy", "Clinical Consultancy",
  "Nurse-led consultancy for UK adult and children’s services, covering clinical governance, CQC readiness, quality assurance and workforce development.",
);

const services = [
  ["Regulatory readiness and governance", "Support with CQC registration, mock CQC-aligned and Ofsted readiness reviews, evidence checks, gap analysis and action plans. We can review care plans, incident learning, risk registers, policies and staff competency records. These are independent reviews. Official inspections are carried out by the regulator."],
  ["Interim management and clinical leadership", "Time-limited interim clinical leadership, Registered Manager support where role and registration requirements permit, manager mentoring and workforce planning during recruitment, service change or operational pressure."],
  ["Complex care package review and costing", "Review assessed needs, care hours, staffing, skill mix, risk and package viability. Support can include commissioner engagement, costing, impact assessment and written recommendations as agreed."],
  ["Service mobilisation and improvement", "Support new services and care packages with demand and capacity planning, training matrices, induction, clinical escalation and implementation oversight. We also support services rated Requires Improvement or Inadequate."],
  ["Clinical audit and independent visits", "Clinical audits, policies, procedures and risk assessment, alongside Regulation 44 independent visits and reports for Ofsted-registered children’s homes where independent-person eligibility requirements are met."],
  ["Clinical supervision and workforce competency", "Reflective supervision for registered nurses, including those working in relative isolation in community, residential and complex care settings, alongside staff training and competency support."],
  ["Transition and Preparing for Adulthood", "Review cross-service pathways, multidisciplinary communication and person-centred planning to support continuity of care as young people move into adult services."],
];

export default function ClinicalConsultancy() {
  return (
    <main id="main-content">
      <section className="page-intro">
        <div className={`container ${styles.consultancyIntro}`}>
          <div>
            <Eyebrow>Supporting UK care services</Eyebrow>
            <h1>Clinical <em>Consultancy</em></h1>
          </div>
          <Reveal className={styles.consultancyLead}>
            <p>{consultancyDescription}</p>
            <p>We work with health, education and social care providers commissioning support for governance, workforce development and complex care services.</p>
            <ButtonLink href="/contact" light>Enquire About Consultancy</ButtonLink>
          </Reveal>
        </div>
      </section>
      <section className={`section ${styles.consultancyScope}`} aria-labelledby="consultancy-services">
        <div className="container">
          <h2 id="consultancy-services">How we can help</h2>
          <Reveal className={styles.editorialList}>
            {services.map(([title, description]) => <article key={title}><h3>{title}</h3><p>{description}</p></article>)}
          </Reveal>
        </div>
      </section>
      <section className={styles.band} aria-labelledby="consultancy-leadership">
        <div className={`container ${styles.consultancyLeadership}`}>
          <div>
            <Eyebrow>Clinical leadership</Eyebrow>
            <h2 id="consultancy-leadership">Led by <em>Caroline McKnight</em></h2>
          </div>
          <Reveal delay={0.04}>
            <p>Caroline brings over 28 years of nursing experience and has held senior NHS and independent-sector roles as a Matron, Director of Clinical Services and Registered Manager. C-CAF accredits her personally as a care consultant.</p>
            <p>In previous senior roles, Caroline reviewed 79 complex care packages and co-developed an NHS transition service. Adult-service assignments are accepted where the scope, expertise and governance arrangements are appropriate.</p>
            <div className={styles.consultancyActions}>
              <ButtonLink href="/contact">Discuss Your Service</ButtonLink>
              <TextLink href="/portfolio">View Our Portfolio</TextLink>
            </div>
          </Reveal>
        </div>
      </section>
    </main>
  );
}
