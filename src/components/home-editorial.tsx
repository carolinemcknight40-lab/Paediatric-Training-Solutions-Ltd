import Image from "next/image";
import { trainingAreas } from "@/data/content";
import { Reveal } from "./reveal";
import { ButtonLink, Eyebrow, TextLink } from "./ui";
import styles from "./home-editorial.module.css";

const responsiveImage = "(max-width: 760px) 92vw, (max-width: 1350px) 48vw, 630px";

export function Hero() {
  return (
    <section className={styles.hero} aria-labelledby="hero-heading">
      <div className={`container ${styles.feature}`}>
        <div className={styles.heroCopy}>
          <Eyebrow>Specialist nurse-led expertise</Eyebrow>
          <h1 id="hero-heading">Specialist clinical training & healthcare consultancy</h1>
          <p>Practical clinical education, competency assessment and consultancy for children’s and adults’ services across the UK.</p>
          <div className={styles.actions}>
            <ButtonLink href="/training">Explore Training</ButtonLink>
            <ButtonLink href="/clinical-consultancy" secondary>Explore Consultancy</ButtonLink>
          </div>
        </div>
        <div className={`editorial-photo ${styles.photo} ${styles.heroPhoto}`}>
          <Image src="/assets/home-1.png" alt="A trainer demonstrates clinical skills on a paediatric mannequin with two learners" fill sizes={responsiveImage} priority />
        </div>
      </div>
    </section>
  );
}

export function ClinicalCredibility() {
  return (
    <section className={styles.leadership} aria-labelledby="leadership-heading">
      <div className="container">
        <Reveal className={styles.credibility}>
          <div>
            <h2 className={styles.years} id="leadership-heading"><strong>28+</strong> <span>years in nursing and clinical leadership</span></h2>
            <div className={styles.bio}>
              <p><strong>Led by Caroline McKnight</strong>, Registered Nurse (Child) and Clinical Director. Caroline draws on senior NHS and independent-sector experience as a Matron and Registered Manager and is individually accredited by C-CAF as a care consultant.</p>
              <TextLink href="/about-us#caroline">Meet Caroline</TextLink>
            </div>
          </div>
          <div className={`editorial-photo ${styles.photo} ${styles.portrait}`}>
            <Image src="/assets/about-us-1.png" alt="Caroline McKnight, Founder and Clinical Director" fill sizes="(max-width: 560px) 90px, (max-width: 760px) 150px, 250px" />
          </div>
        </Reveal>
      </div>
    </section>
  );
}

export function TrainingOverview() {
  return (
    <section id="training" className={`section ${styles.training}`} aria-labelledby="training-heading">
      <div className="container">
        <Reveal className={styles.trainingPanel}>
          <div>
            <h2 id="training-heading">Explore Our Training</h2>
            <p>Explore nurse-led training for teams across healthcare, education and social care.</p>
          </div>
          <ul className={styles.subjects}>
            {trainingAreas.map(title => <li key={title}><h3>{title}</h3></li>)}
          </ul>
          <ButtonLink href="/training">Explore All Training Courses</ButtonLink>
        </Reveal>
      </div>
    </section>
  );
}

export function ServiceOverview() {
  return (
    <section className={styles.services} aria-label="Clinical services">
      <Reveal className={`container ${styles.serviceGrid}`}>
        <article className={styles.serviceTraining}>
          <h2>Clinical Training</h2>
          <p>Specialist and bespoke programmes for schools, healthcare teams and social care providers supporting children and adults.</p>
          <TextLink href="/training">View Training Courses</TextLink>
        </article>
        <article id="consultancy" className={styles.serviceConsultancy}>
          <div>
            <h2>Healthcare Consultancy</h2>
            <p>Support with clinical governance, CQC preparation, complex care service development and interim clinical leadership.</p>
            <TextLink href="/clinical-consultancy">Explore Clinical Consultancy</TextLink>
          </div>
          <div className={styles.servicePhoto}>
            <Image src="/assets/home-7.jpg" alt="Healthcare professionals discussing their work in a meeting room" fill sizes="(max-width: 760px) 90vw, (max-width: 1050px) 45vw, 260px" />
          </div>
        </article>
      </Reveal>
    </section>
  );
}

export function CompetencyAssessment() {
  return (
    <section className={styles.programmes} aria-labelledby="assessment-heading">
      <div className="container">
        <Reveal className={styles.assessment}>
          <div className={`editorial-photo ${styles.photo} ${styles.assessmentPhoto}`}>
            <Image src="/assets/original/bespoke-training.webp" alt="Caroline McKnight with a resuscitation training mannequin" fill sizes="(max-width: 560px) 190px, 220px" />
          </div>
          <div>
            <h2 id="assessment-heading">Clinical Competency Assessments</h2>
            <p>Practical skills assessment and documented sign-off can be included where appropriate. Ask which options apply to your setting and your team’s responsibilities.</p>
            <TextLink href="/contact">Enquire About Assessments</TextLink>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

export function TrainingProgrammes() {
  return (
    <section className={styles.programmes} aria-label="Training programme enquiries">
      <Reveal className={`container ${styles.programmeGrid}`}>
        <article>
          <h2>Train-the-Trainer Enquiries</h2>
          <p>Planning to develop trainers within your team? Tell us what you need and ask about availability.</p>
          <TextLink href="/contact">Ask About Train-the-Trainer</TextLink>
        </article>
        <article>
          <h2>Bespoke Training</h2>
          <p>Nurse-led programmes tailored to your workforce and care setting, with face-to-face, online and out-of-hours options by arrangement.</p>
          <TextLink href="/training#bespoke-training">Explore Bespoke Training</TextLink>
        </article>
      </Reveal>
    </section>
  );
}
