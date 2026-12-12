import { PortfolioCover, PortfolioDownload } from "@/components/portfolio-preview";
import { ButtonLink, Eyebrow } from "@/components/ui";
import { portfolioFile, portfolioFileDetails } from "@/data/portfolio";
import { pageMetadata } from "@/data/site";
import styles from "@/components/portfolio.module.css";

export const metadata = pageMetadata("/portfolio", "Our Training Portfolio",
  "Read or download the Paediatric Training Solutions portfolio for specialist clinical training, competency assessments and healthcare consultancy.");

const contents = [
  ["Specialist clinical training", "Single-topic courses, combined programmes, refreshers and bespoke person-specific training."],
  ["Workforce development", "Flexible on-site and suitable online training, Train-the-Trainer programmes and practical, task-specific sign-off where commissioned."],
  ["Healthcare consultancy", "Clinical governance, regulatory readiness, care package reviews, service mobilisation and interim leadership."],
  ["Caroline’s professional experience", "Senior NHS and independent-sector roles and examples of work from those roles."],
  ["Working together", "Who we support and how we agree the scope, delivery and follow-up for each commission."],
];

export default function PortfolioPage() {
  return (
    <main id="main-content">
      <section className={`page-intro ${styles.intro}`}>
        <div className="container">
          <div className={styles.panel}>
            <div className={styles.copy}>
              <Eyebrow>Paediatric Training Solutions Ltd</Eyebrow>
              <h1>Our Portfolio</h1>
              <p>Our portfolio brings together Caroline’s clinical training, workforce development and consultancy services for teams across health, education and social care.</p>
              <div className={styles.actions}>
                <a href={portfolioFile} className="button button-secondary" target="_blank" rel="noopener">Open Portfolio PDF <span className="sr-only">(opens in a new tab)</span></a>
                <PortfolioDownload />
              </div>
              <p className={styles.fileDetails}>{portfolioFileDetails}</p>
            </div>
            <div className={styles.coverStage}><PortfolioCover /></div>
          </div>
        </div>
      </section>
      <section className={`section ${styles.contents}`} aria-labelledby="portfolio-contents">
        <div className="container">
          <h2 id="portfolio-contents">What’s inside</h2>
          <dl>{contents.map(([title, description]) => <div key={title}><dt>{title}</dt><dd>{description}</dd></div>)}</dl>
          <ButtonLink href="/contact">Discuss Your Requirements</ButtonLink>
        </div>
      </section>
    </main>
  );
}
