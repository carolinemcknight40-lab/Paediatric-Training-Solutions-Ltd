import Link from "next/link";
import { PortfolioDownload } from "@/components/portfolio-preview";
import { CourseCatalogue } from "@/components/course-catalogue";
import { ButtonLink, Eyebrow } from "@/components/ui";
import { catalogue } from "@/data/catalogue";
import { pageMetadata } from "@/data/site";
import styles from "@/components/catalogue.module.css";
import layout from "../company.module.css";

export const metadata = pageMetadata(
  "/training",
  "Clinical Training Courses",
  "Search 21 specialist nurse-led clinical training courses for children's and adults' services across health, education and social care.",
);

export default function Training() {
  return (
    <main id="main-content">
      <section className={`page-intro ${styles.catalogueIntro}`}>
        <div className="container">
          <Link className="breadcrumb" href="/">← Back to Home</Link>
          <Eyebrow>Training catalogue</Eyebrow>
          <h1>Clinical Training <em>Courses</em></h1>
          <p>
            We provide specialist nurse-led training for paediatric and adult services across healthcare, education and social care. Commission a single-topic session, a combined programme, a refresher or person-specific training for your team.
          </p>
        </div>
      </section>
      <section className={`section ${styles.catalogueResults}`} aria-label="Find a training course">
        <div className="container">
          <div className={styles.directoryHeading}>
            <div>
              <h2>Course directory</h2>
              <p>Duration and format are agreed around your learners, setting and clinical needs. We offer on-site training and live online sessions for suitable theory topics.</p>
            </div>
            <PortfolioDownload secondary />
          </div>
          <CourseCatalogue courses={catalogue} />
        </div>
      </section>
      <section id="bespoke-training" className={`section ${styles.bespoke}`}>
        <div className={`container ${layout.split}`}>
          <div>
            <Eyebrow>Tailored to your workforce</Eyebrow>
            <h2>Bespoke <em>training solutions</em></h2>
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
        </div>
      </section>
    </main>
  );
}
