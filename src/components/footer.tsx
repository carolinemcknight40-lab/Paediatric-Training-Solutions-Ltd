import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { email, navigation } from "@/data/content";
import { FooterArt } from "./footer-art";
import styles from "./footer.module.css";

const providerBadges = [
  { file: "htn-quality", label: "Healthcare Trainers Network — Quality Assured Provider" },
  { file: "cpd-assessed", label: "CPD Assessed — Accredited Provider" },
  { file: "htn-ethical", label: "Healthcare Trainers Network — Ethical Training Provider" },
  { file: "aoht", label: "Association of Healthcare Trainers — Member" },
];

function EnquiryBanner() {
  return (
    <section className="container" aria-labelledby="training-enquiry-heading">
      <div className={styles.enquiry}>
        <div className={styles.enquiryCopy}>
          <h2 id="training-enquiry-heading">Let’s talk about<br />your <em>training needs.</em></h2>
          <Link href="/contact" className={styles.enquiryLink}>
            Make an enquiry <ArrowRight size={18} aria-hidden="true" />
          </Link>
        </div>
        <FooterArt />
      </div>
    </section>
  );
}

export function Footer() {
  return (
    <footer className={styles.footer}>
      <EnquiryBanner />
      <div className={`container ${styles.main}`}>
        <div>
          <Link href="/" aria-label="Paediatric Training Solutions home">
            <Image
              className={styles.logo}
              sizes="148px"
              src="/images/branding/company-logo.webp"
              width={960}
              height={416}
              alt="Paediatric Training Solutions Ltd"
            />
          </Link>
          <p>Clinical training. Confident practice.</p>
          <a className={styles.email} href={`mailto:${email}`}>
            {email}
          </a>
        </div>
        <nav aria-label="Footer navigation">
          {navigation.map((item) => (
            <Link key={item.label} href={item.href}>
              {item.label}
            </Link>
          ))}
        </nav>
        <div className={styles.accreditation}>
          <Image
            src="/images/branding/c-caf-accredited-consultant.webp"
            alt="C-CAF Accredited Consultant — Membership #100173"
            width={990}
            height={227}
            sizes="165px"
          />
          <p>
            Individual consultant accreditation
            <br />
            Caroline McKnight
          </p>
        </div>
      </div>
      <div className={`container ${styles.providerBadges}`} role="group" aria-label="Provider accreditation and membership badges">
        {providerBadges.map(({ file, label }) => (
          <Image key={file} src={`/images/branding/${file}.webp`} width={108} height={66} alt={label} />
        ))}
      </div>
      <div className={`container ${styles.bottom}`}>
        <p>© 2026 Paediatric Training Solutions Ltd. All rights reserved.</p>
        <Link href="/#google-reviews-privacy">Google Reviews Privacy & Terms</Link>
        <p>Private review prototype</p>
      </div>
    </footer>
  );
}
