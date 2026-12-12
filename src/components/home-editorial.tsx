import Image from "next/image";
import { trainingCategories } from "@/data/training-categories";
import { heroIllustration, serviceIllustrations } from "@/data/illustrations";
import { ServiceCarousel, type ServiceItem } from "./service-carousel";
import Link from "next/link";
import { Reveal } from "./reveal";
import { ButtonLink, Eyebrow, TextLink } from "./ui";
import styles from "./home-editorial.module.css";
import { ArrowDown, ArrowUpRight, BookOpen, Check, ClipboardCheck, Monitor, ShieldCheck, Stethoscope } from "lucide-react";
import { consultancyDescription, consultancyServices, expertise, heroDescription } from "@/data/content";
import { catalogue } from "@/data/catalogue";

export function Hero() {
  return (
    <section className="hero" aria-labelledby="hero-heading">
      <div className="container hero-grid">
        <div className="hero-copy">
          <Eyebrow>
            <span className="eyebrow-line" />
            Specialist nurse-led expertise
          </Eyebrow>
          <h1 id="hero-heading">
            Clinical Training <span className="ampersand">&</span>
            <br />
            <em>Healthcare</em>
            <br />
            <em>Consultancy</em>
          </h1>
          <p className="hero-description">{heroDescription}</p>
          <div className="hero-actions">
            <ButtonLink href="/training">Explore Training</ButtonLink>
            <ButtonLink href="/clinical-consultancy" secondary>
              Explore Consultancy
            </ButtonLink>
          </div>
          <div className="hero-footnote">
            <ShieldCheck size={17} aria-hidden="true" />
            <span>
              Children’s & adult services <span className="divider-dot">·</span>{" "}
              Across the UK
            </span>
          </div>
        </div>
        <div className="hero-visual">
          <div className="hero-image">
            <Image
              src={heroIllustration.src}
              alt={heroIllustration.alt}
              fill
              sizes="(max-width: 767px) 100vw, 56vw"
              priority
            />
          </div>
          <div className={styles.heroDisclosure}>AI-generated illustration</div>
          <div className="experience-note">
            <span className="experience-icon">
              <Stethoscope size={28} strokeWidth={1.4} aria-hidden="true" />
            </span>
            <div>
              <strong>28+ years</strong>
              <p>of nursing & clinical leadership</p>
            </div>
            <span className="note-line" />
          </div>
        </div>
      </div>
      <div className={`container ${styles.carouselShell}`}><ServiceCarousel items={serviceItems} /></div>
      <div className="container hero-bottom">
        <p>Supporting the people who care for others.</p>
        <a href="#training" aria-label="Discover our clinical training">
          Discover our expertise
          <ArrowDown size={15} aria-hidden="true" />
        </a>
      </div>
    </section>
  );
}

export function TrustSection() {
  const items = [
    {
      icon: Stethoscope,
      title: "Registered Nurse (Child)",
      text: "Senior clinical leadership",
    },
    {
      icon: ClipboardCheck,
      title: "Practical competency",
      text: "Assessment where appropriate",
    },
    {
      icon: BookOpen,
      title: "Tailored to your team",
      text: "Training for organisations",
    },
    {
      icon: Monitor,
      title: "Flexible delivery",
      text: "Face-to-face & online",
    },
  ];
  return (
    <section
      className="trust-section"
      aria-label="Clinical experience and training approach"
    >
      <div className="container trust-grid">
        {items.map(({ icon: Icon, title, text }) => (
          <div className="trust-item" key={title}>
            <Icon size={27} strokeWidth={1.35} aria-hidden="true" />
            <div>
              <h2>{title}</h2>
              <p>{text}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export function ClinicalCredibility() {
  return (
    <section className={styles.leadership} aria-labelledby="leadership-heading">
      <div className={`container ${styles.credibility}`}>
        <Reveal className={styles.intro}>
          <Eyebrow>Meet Our Founder &amp; Clinical Director</Eyebrow>
          <h2 id="leadership-heading">Caroline McKnight</h2>
          <p className={styles.role}>Registered Nurse (Child)</p>
          <p className={styles.bio}>Caroline leads clinical education, competency assessment and governance support, drawing on senior experience in the NHS and independent sector.</p>
          <TextLink href="/about-us#caroline">Meet Caroline</TextLink>
        </Reveal>
        <Reveal as="figure" className={`editorial-photo ${styles.portrait}`} delay={0.06}>
          <Image src="/assets/about-us-1.png" alt="Caroline McKnight, Founder and Clinical Director" fill sizes="(max-width: 620px) 50vw, (max-width: 1100px) 32vw, 360px" />
        </Reveal>
        <Reveal className={styles.years} delay={0.12}>
          <p><strong>28+</strong> years in nursing and clinical leadership</p>
        </Reveal>
        <Reveal className={styles.credentials} delay={0.18}>
          <h3>Leadership, qualifications &amp; accreditation</h3>
          <dl>
            <div>
              <dt>Clinical leadership</dt>
              <dd>Matron and Registered Manager</dd>
            </div>
            <div>
              <dt>Education and training</dt>
              <dd>Level 3 Award in Education and Training</dd>
              <dd>Basic Life Support Instructor</dd>
            </div>
            <div>
              <dt>C-CAF accreditation</dt>
              <dd>Individually accredited care consultant</dd>
            </div>
          </dl>
        </Reveal>
      </div>
    </section>
  );
}

export function TrainingOverview() {
  return (
    <section id="training" className={`section ${styles.training}`} aria-labelledby="training-heading">
      <Reveal className={`container ${styles.trainingPanel}`}>
        <div className={styles.trainingIntro}>
          <Eyebrow>Specialist Clinical Training</Eyebrow>
          <h2 id="training-heading">Building confidence. <em>Enhancing care.</em></h2>
          <p>Explore our comprehensive range of nurse-led clinical training courses designed to develop knowledge, practical skills and confidence in delivering care.</p>
          <p className={styles.courseCount}><strong>{catalogue.length}</strong> Specialist training courses</p>
          <ButtonLink href="/training">Explore All Training Courses</ButtonLink>
        </div>
        <ul className={styles.subjects}>
          {trainingCategories.map(({ id, title }) => (
            <li key={id}><h3><Link href={"/training#" + id}>{title}<ArrowUpRight size={18} aria-hidden="true" /></Link></h3></li>
          ))}
        </ul>
      </Reveal>
    </section>
  );
}

export function ConsultancyOverview() {
  return (
    <section className="consultancy-section" aria-labelledby="consultancy-overview-heading">
      <Reveal className="container consultancy-grid">
        <div className="consultancy-copy">
          <Eyebrow>Clarity. Confidence. Clinical leadership.</Eyebrow>
          <h2 id="consultancy-overview-heading">Clinical <em>Consultancy</em></h2>
          <p>{consultancyDescription}</p>
          <ButtonLink href="/clinical-consultancy" light>Explore Consultancy</ButtonLink>
        </div>
        <ul className="service-list">
          {consultancyServices.map((item, index) => (
            <li key={item}><span>0{index + 1}</span>{item}</li>
          ))}
        </ul>
      </Reveal>
    </section>
  );
}

export function ExpertiseSection() {
  return (
    <section className="expertise-section">
      <div className="container expertise-grid">
        <div>
          <Eyebrow>Beyond the classroom</Eyebrow>
          <h2>
            The Difference
            <br />
            Our <em>Expertise</em>
            <br />
            Makes
          </h2>
          <div className="expertise-rule" />
          <p>
            Drawing on over 28 years of nursing experience and senior clinical
            leadership, we deliver bespoke, evidence-informed training tailored
            to the needs of each organisation, its workforce and the people they
            support.
          </p>
        </div>
        <div className="expertise-list">
          {expertise.map((item, i) => (
            <article key={item.title}>
              <span className="expertise-index">0{i + 1}</span>
              <div>
                <h3>{item.title}</h3>
                <p>{item.description}</p>
              </div>
              <Check size={20} aria-hidden="true" />
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

const serviceItems: ServiceItem[] = [
  {
    title: "Specialist Clinical Training",
    description: "Nurse-led programmes for teams supporting children and adults in health, education and social care.",
    illustration: serviceIllustrations.specialist,
    position: "54% center",
    href: "/training",
  },
  {
    title: "Clinical Consultancy",
    description: "Independent support with governance, regulatory readiness, complex care and interim clinical leadership.",
    href: "/clinical-consultancy",
  },
  {
    title: "Clinical Competency Assessments",
    description: "Supervised practice and task-specific, documented sign-off where commissioned and appropriate.",
    illustration: serviceIllustrations.competency,
    position: "54% center",
    href: "#competency-assessments",
  },
  {
    title: "Train-the-Trainer",
    description: "Programmes for organisations developing internal trainers, with content and assessment agreed in advance.",
    illustration: serviceIllustrations.trainer,
    position: "36% center",
    href: "#train-the-trainer",
  },
  {
    title: "Bespoke Training",
    description: "Person-specific programmes, combined sessions and refreshers tailored to your workforce and care setting.",
    illustration: serviceIllustrations.bespoke,
    href: "/training#bespoke-training",
  },
];

export function CompetencyAssessment() {
  return (
    <section id="competency-assessments" className={styles.programmes} aria-labelledby="assessment-heading">
      <div className="container">
        <Reveal className={styles.assessment}>
          <div className={styles.assessmentLabel}><Eyebrow>Practical skills and sign-off</Eyebrow></div>
          <div>
            <h2 id="assessment-heading">Clinical Competency Assessments</h2>
            <p>Demonstration, supervised practice and documented, task-specific sign-off can be commissioned where appropriate. Employers retain responsibility for authorisation, delegation and reassessment.</p>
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
        <article id="train-the-trainer">
          <h2>Train-the-Trainer</h2>
          <p>Develop your organisation’s internal training capability. Programmes can cover epilepsy and rescue medication, oxygen, suction, tracheostomy and non-invasive ventilation within the agreed clinical scope.</p>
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
