import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import type { CatalogueCourse } from "@/data/catalogue";
import { ButtonLink, Eyebrow } from "./ui";
import { CourseArt } from "./course-art";
import styles from "./catalogue.module.css";

const contents = [
  ["overview", "Course overview"],
  ["outcomes", "Learning outcomes"],
  ["topics", "Topics covered"],
  ["participants", "Who should attend"],
  ["practical", "Practical learning"],
] as const;

export function CoursePage({ course }: { course: CatalogueCourse }) {
  const { title, slug, details } = course;
  return (
    <main id="main-content">
      <section className="detail-hero">
        <div className="container">
          <Link className="breadcrumb" href="/training">← All Training Courses</Link>
          <div className="detail-hero-grid">
            <div>
              <Eyebrow>Specialist nurse-led clinical training</Eyebrow>
              <h1>{title}</h1>
              <div className={styles.heroAction}>
                <ButtonLink href="/contact">Enquire About Training</ButtonLink>
              </div>
            </div>
            <div className={styles.detailArt}>
              <CourseArt slug={slug} />
              <dl className={styles.facts}>
                <div>
                  <dt>Duration and delivery options</dt>
                  <dd>Contact us to discuss timing and delivery for your organisation.</dd>
                </div>
              </dl>
            </div>
          </div>
        </div>
      </section>
      <section className="section course-detail">
        <div className="container detail-layout">
          <aside className="course-sidebar">
            <Eyebrow>Inside this course</Eyebrow>
            <nav aria-label="Course contents">
              {contents.map(([id, label]) => (
                <a key={id} href={`#${id}`}>{label}<ArrowRight size={15} aria-hidden="true" /></a>
              ))}
              {details.assessment && <a href="#assessment">Assessment<ArrowRight size={15} aria-hidden="true" /></a>}
            </nav>
          </aside>
          <div className="detail-content">
            <section id="overview">
              <h2>Course <em>overview</em></h2>
              <p>{details.overview}</p>
            </section>
            <section id="outcomes">
              <h2>Learning <em>outcomes</em></h2>
              <ul className="outcome-list">
                {details.outcomes.map((outcome) => (
                  <li key={outcome}><Check size={19} aria-hidden="true" />{outcome}</li>
                ))}
              </ul>
            </section>
            <section id="topics">
              <h2>Topics <em>covered</em></h2>
              <ul className="participants-list">{details.topics.map((topic) => <li key={topic}>{topic}</li>)}</ul>
            </section>
            <section id="participants">
              <h2>Who should <em>attend</em></h2>
              <p>{details.audience}</p>
            </section>
            <section id="practical">
              <h2>Practical <em>learning</em></h2>
              <p>{details.practical}</p>
            </section>
            {details.assessment && (
              <section id="assessment">
                <h2>Assessment</h2>
                <p>{details.assessment}</p>
              </section>
            )}
            <div className="course-enquiry">
              <h2>Discuss your <em>training needs.</em></h2>
              <ButtonLink href="/contact">Enquire About Training</ButtonLink>
              <p>
                <a className="text-link" href={`https://www.paediatrictrainingsolutions.co.uk/${slug}`}>
                  View the original course information
                </a>
              </p>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
