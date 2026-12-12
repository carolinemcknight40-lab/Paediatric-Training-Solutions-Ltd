import { CarolineProfile, ValuesSection } from "@/components/home-sections";
import { ButtonLink, Eyebrow, TextLink } from "@/components/ui";
import { Reveal } from "@/components/reveal";
import { supportAudiences } from "@/data/content";
import { pageMetadata } from "@/data/site";
import styles from "../company.module.css";

export const metadata = pageMetadata(
  "/about-us", "About Us",
  "Meet the team behind Paediatric Training Solutions and learn about our nurse-led training, competency assessment and clinical consultancy across the UK.",
);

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
      <section id="who-we-work-with" className={styles.band}>
        <div className="container">
          <h2>Who we work with</h2>
          <p className={styles.lead}>Across health, education and social care, we help teams develop their workforce, improve services and strengthen clinical governance.</p>
          <Reveal className={styles.editorialList}>
            {supportAudiences.map(({ title, description }) => <article key={title}><h3>{title}</h3><p>{description}</p></article>)}
          </Reveal>
        </div>
      </section>
      <ValuesSection />
      <section className={styles.band}>
        <div className={`container ${styles.split}`}>
          <h2>Discuss your <em>requirements</em></h2>
          <div><ButtonLink href="/contact">Contact Us</ButtonLink></div>
        </div>
      </section>
    </main>
  );
}
