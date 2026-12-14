import { CarolineProfile } from "@/components/home-sections";
import { ButtonLink, Eyebrow, TextLink } from "@/components/ui";
import { Reveal } from "@/components/reveal";
import { pageMetadata } from "@/data/site";
import styles from "../company.module.css";

export const metadata = pageMetadata(
  "/about-us", "About Us",
  "Meet the team behind Paediatric Training Solutions and learn about our nurse-led training, competency assessment and clinical consultancy across the UK.",
);

const audiences = [
  {
    title: "Healthcare Services",
    description: "Clinical training, governance reviews, quality assurance, audits and service improvement for NHS and independent healthcare providers.",
  },
  {
    title: "Schools & Colleges",
    description: "Specialist healthcare training, individual healthcare planning, clinical risk assessments and support with safe care provision.",
  },
  {
    title: "Special Educational Needs Settings",
    description: "Complex care training, competency assessments, clinical policies and governance support for specialist educational settings.",
  },
  {
    title: "Local Authorities",
    description: "Training, safeguarding, quality assurance, service reviews and consultancy for commissioned children’s and adult services.",
  },
  {
    title: "Care Providers",
    description: "Clinical training, competency frameworks, CQC readiness, mock inspections, policy development and interim management support.",
  },
  {
    title: "Charities & Third Sector",
    description: "Bespoke training, clinical governance, risk management, service development and regulatory compliance support.",
  },
  {
    title: "Foster Carers & Fostering Agencies",
    description: "Specialist training for foster carers, healthcare planning, risk assessments and professional advice for fostering services.",
  },
  {
    title: "Community & Support Organisations",
    description: "Clinical training, competency assessments, care planning and governance advice for community teams and personal assistants.",
  },
];

const reasons = [
  {
    title: "28+ Years of Nursing & Leadership",
    description: "Clinical leadership and trusted expertise from a former senior NHS Matron at the core of every training session.",
  },
  {
    title: "Specialist Nurse-Led Training",
    description: "Training delivered by experienced Registered Nurses, ensuring high standards of clinical education and best practice.",
  },
  {
    title: "Bespoke Clinical Programmes",
    description: "Programmes designed specifically for your organisation’s unique needs, complex care requirements and staff teams.",
  },
  {
    title: "Practical Competency Assessment & Sign-Off",
    description: "Hands-on demonstrations and robust clinical competency assessments followed by professional sign-off where appropriate.",
  },
  {
    title: "Flexible Nationwide Delivery",
    description: "Face-to-face, online and out-of-hours training delivered across the UK to suit your service requirements.",
  },
  {
    title: "Professional Governance & Support",
    description: "Ongoing clinical consultancy, governance advice and professional support for managers and clinical leads.",
  },
];

export default function About() {
  return (
    <main id="main-content">
      <section className="page-intro">
        <div className="container">
          <Eyebrow>About Us</Eyebrow>
          <h1>Paediatric Training Solutions</h1>
          <p>We provide specialist nurse-led clinical training, competency assessment and consultancy for children’s and adults’ services across the UK.</p>
          <p>Caroline McKnight founded the company to help healthcare, education and social care teams support children and young people with complex health needs safely and confidently.</p>
        </div>
      </section>
      <CarolineProfile />
      <section className={styles.band}>
        <div className="container">
          <h2>Why we exist</h2>
          <Reveal className={styles.cards}>
            <article><h3>Purpose</h3><p>Help teams develop the confidence and clinical competence to deliver safe, effective care for children and young people.</p></article>
            <article><h3>Mission</h3><p>Provide specialist nurse-led education and competency-based training that supports patient safety and best practice.</p></article>
            <article><h3>Vision</h3><p>Help services improve outcomes through clinical education so that every child receives high-quality care.</p></article>
          </Reveal>
        </div>
      </section>
      <section className={`section ${styles.serviceList}`}>
        <div className="container">
          <Eyebrow>Our services</Eyebrow>
          <h2>Training, assessment <em>and consultancy</em></h2>
          <Reveal className={styles.editorialList} delay={0.04}>
            <article><h3>Nurse-led clinical training</h3><p>Experienced registered nurses tailor each programme to the service, team and complex care needs. Face-to-face, online and out-of-hours options are available across the UK.</p><TextLink href="/training">Explore training courses</TextLink></article>
            <article><h3>Competency assessment</h3><p>Practical demonstrations, skills assessment and documented competency sign-off where appropriate.</p><TextLink href="/contact">Ask about competency assessment</TextLink></article>
            <article><h3>Clinical consultancy</h3><p>Ongoing advice and practical support for managers and clinical leads with governance, quality assurance, CQC preparation and service development.</p><TextLink href="/clinical-consultancy">Explore clinical consultancy</TextLink></article>
          </Reveal>
        </div>
      </section>
      <section id="who-we-work-with" className={styles.band} aria-labelledby="audiences-heading">
        <div className="container">
          <h2 id="audiences-heading">Who We Work With</h2>
          <p className={styles.audienceIntro}>We work with healthcare, education and social care organisations across the UK, providing specialist nurse-led clinical training, competency assessments, consultancy and governance support. From developing workforce skills to improving service quality, regulatory compliance and patient safety, our services are tailored to the needs of each organisation.</p>
          <Reveal className={styles.audienceGrid}>
            {audiences.map(({ title, description }) => (
              <article key={title}>
                <h3>{title}</h3>
                <p>{description}</p>
              </article>
            ))}
          </Reveal>
        </div>
      </section>
      <section className="section" aria-labelledby="why-choose-heading">
        <div className="container">
          <h2 id="why-choose-heading">Why Choose Paediatric Training Solutions?</h2>
          <Reveal className={styles.reasons}>
            {reasons.map(({ title, description }) => (
              <article key={title}>
                <h3>{title}</h3>
                <p>{description}</p>
              </article>
            ))}
          </Reveal>
        </div>
      </section>
      <section className={styles.band}>
        <div className={`container ${styles.split}`}>
          <h2>Discuss your <em>requirements</em></h2>
          <div><ButtonLink href="/contact">Contact Us</ButtonLink></div>
        </div>
      </section>
    </main>
  );
}
