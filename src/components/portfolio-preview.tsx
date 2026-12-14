import Image from "next/image";
import { Download } from "lucide-react";
import { portfolioCover, portfolioFile, portfolioFileDetails } from "@/data/portfolio";
import { Reveal } from "./reveal";
import { ButtonLink, Eyebrow } from "./ui";
import styles from "./portfolio.module.css";

export function PortfolioCover({ sizes = "(max-width: 620px) 180px, 270px" }: { sizes?: string }) {
  return <Image src={portfolioCover} alt="Cover of the Paediatric Training Solutions specialist clinical training and healthcare consultancy portfolio"
    width={703} height={994} sizes={sizes} className={styles.cover} />;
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
          <div className={styles.coverStage}><PortfolioCover sizes="(max-width: 460px) 58vw, (max-width: 800px) 245px, (max-width: 1200px) 32vw, 420px" /></div>
        </Reveal>
      </div>
    </section>
  );
}
