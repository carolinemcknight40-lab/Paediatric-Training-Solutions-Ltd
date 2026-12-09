import Link from "next/link";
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
            Explore nurse-led training for paediatric and adult services in healthcare,
            education and social care. Browse the catalogue or ask about training
            tailored to your organisation.
          </p>
        </div>
      </section>
      <section className={`section ${styles.catalogueResults}`} aria-label="Find a training course">
        <div className="container"><CourseCatalogue courses={catalogue} /></div>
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
            <ButtonLink href="/contact">Enquire About Bespoke Training</ButtonLink>
          </div>
          <ul>
            <li>Training tailored to the needs of your service and workforce.</li>
            <li>Flexible scheduling, including evening, night and weekend sessions.</li>
            <li>Practical competency assessment and sign-off where appropriate.</li>
          </ul>
        </div>
      </section>
    </main>
  );
}
