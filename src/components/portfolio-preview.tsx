import Image from "next/image";
import { Download } from "lucide-react";
import { portfolioCover, portfolioFile, portfolioFileDetails } from "@/data/portfolio";
import { Reveal } from "./reveal";
import { ButtonLink, Eyebrow } from "./ui";
import styles from "./portfolio.module.css";

export function PortfolioCover() {
  return <Image src={portfolioCover} alt="Cover of the Paediatric Training Solutions specialist clinical training and healthcare consultancy portfolio"
    width={703} height={994} sizes="(max-width: 620px) 180px, 270px" className={styles.cover} />;
}

export function PortfolioDownload({ secondary = false }: { secondary?: boolean }) {
  return (
    <a className={`button ${secondary ? "button-secondary" : "button-primary"}`} href={portfolioFile} download>
      Download Training Portfolio <Download size={17} aria-hidden="true" />
    </a>
  );
}

export function PortfolioPreview() {
  return (
    <section className={styles.preview} aria-labelledby="portfolio-preview-heading">
      <div className="container">
        <Reveal className={styles.panel}>
          <div className={styles.copy}>
            <Eyebrow>Our training and consultancy portfolio</Eyebrow>
            <h2 id="portfolio-preview-heading">Discover how we can support your organisation</h2>
            <p>See how we tailor training, practical competency assessment and consultancy to teams supporting children, young people and adults with complex health needs.</p>
            <div className={styles.actions}>
              <ButtonLink href="/portfolio">View Training Portfolio</ButtonLink>
              <PortfolioDownload secondary />
            </div>
            <p className={styles.fileDetails}>{portfolioFileDetails}</p>
          </div>
          <div className={styles.coverStage}><PortfolioCover /></div>
        </Reveal>
      </div>
    </section>
  );
}
