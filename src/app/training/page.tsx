import Link from "next/link";
import { PortfolioDownload } from "@/components/portfolio-preview";
import { CourseCatalogue } from "@/components/course-catalogue";
import { ButtonLink, Eyebrow, TextLink } from "@/components/ui";
import { Reveal } from "@/components/reveal";
import { catalogue } from "@/data/catalogue";
import { pageMetadata } from "@/data/site";
import styles from "@/components/catalogue.module.css";

export const metadata = pageMetadata(
  "/training",
  "Clinical Training Courses",
  "Search 21 specialist nurse-led clinical training courses for children's and adults' services across health, education and social care.",
);

export default function Training() {
  return (
    <main id="main-content">
      <section className={styles.catalogueIntro} aria-labelledby="training-title">
        <div className={`container ${styles.introLayout}`}>
          <div>
            <Link className="breadcrumb" href="/">← Back to Home</Link>
            <Eyebrow>Training catalogue</Eyebrow>
            <h1 id="training-title">Clinical Training <em>Courses</em></h1>
          </div>
          <div className={styles.introCopy}>
            <p>
              We provide specialist nurse-led training for paediatric and adult services across healthcare, education and social care. Commission a single-topic session, a combined programme, a refresher or person-specific training for your team.
            </p>
            <TextLink href="#course-directory">Browse the course directory</TextLink>
          </div>
        </div>
      </section>
      <CourseCatalogue courses={catalogue} />
      <section className={styles.services} aria-labelledby="training-services-heading">
        <div className="container">
          <h2 id="training-services-heading">Additional training services</h2>
          <div className={styles.servicesGrid}>
            <Reveal className={styles.serviceTile}>
              <h3>Clinical Competency Assessments</h3>
              <p>Demonstration, supervised practice and documented, task-specific sign-off can be commissioned where appropriate. Employers retain responsibility for authorisation, delegation and reassessment.</p>
              <TextLink href="/contact">Enquire About Assessments</TextLink>
            </Reveal>
            <Reveal className={styles.serviceTile} delay={0.06}>
              <h3>Train-the-Trainer</h3>
              <p>Develop your organisation’s internal training capability. Programmes can cover epilepsy and rescue medication, oxygen, suction, tracheostomy and non-invasive ventilation within the agreed clinical scope.</p>
              <TextLink href="/contact">Ask About Train-the-Trainer</TextLink>
            </Reveal>
            <section id="bespoke-training" className={styles.bespoke} aria-labelledby="bespoke-training-heading">
              <div>
                <Eyebrow>Tailored to your workforce</Eyebrow>
                <h3 id="bespoke-training-heading">Bespoke <em>training solutions</em></h3>
                <p>
                  We tailor nurse-led clinical skills training, refresher sessions and
                  competency assessment to your team, care setting and the people you support.
                </p>
                <p>Ask about additional portfolio topics such as vagus nerve stimulation awareness, continence, stoma care, catheterisation and haemoglobinopathy awareness.</p>
                <ButtonLink href="/contact">Enquire About Bespoke Training</ButtonLink>
              </div>
              <ul>
                <li>Training tailored to the needs of your service and workforce.</li>
                <li>One-hour topic refreshers, half-day and full-day programmes, with INSET days, evenings and weekends by arrangement.</li>
                <li>Supervised practice and task-specific sign-off where commissioned and appropriate.</li>
              </ul>
            </section>
            <div className={styles.portfolioRow}>
              <div>
                <h3>Training portfolio</h3>
                <TextLink href="/portfolio">View Training Portfolio</TextLink>
              </div>
              <PortfolioDownload secondary />
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
