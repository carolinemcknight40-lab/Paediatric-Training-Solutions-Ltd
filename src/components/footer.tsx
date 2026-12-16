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

// These are the social destinations published in the original business footer.
const socialLinks = [
  {
    label: "Instagram",
    href: "https://www.instagram.com/paediatric_training_solutions",
    icon: <>
      <rect x="3" y="3" width="18" height="18" rx="5" fill="none" stroke="currentColor" strokeWidth="2" />
      <circle cx="12" cy="12" r="4" fill="none" stroke="currentColor" strokeWidth="2" />
      <circle cx="17.5" cy="6.5" r="1.15" />
    </>,
  },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/caroline-mcknight-31a1abb1",
    icon: <path d="M5.4 8a2 2 0 1 0 0-4 2 2 0 0 0 0 4ZM3.7 9.7h3.4V21H3.7V9.7Zm5.7 0h3.3v1.5h.1a3.7 3.7 0 0 1 3.4-1.9c3.6 0 4.3 2.3 4.3 5.2V21H17v-5.8c0-1.4 0-2.9-1.9-2.9s-2.2 1.5-2.2 2.8V21H9.4V9.7Z" />,
  },
  {
    label: "Facebook",
    href: "https://www.facebook.com/share/1Fm8xXjccC/?mibextid=wwXIfr",
    icon: <path d="M14 22v-9h3l.5-3.5H14V7.3c0-1 .3-1.8 1.8-1.8H18V2.3a24 24 0 0 0-2.8-.3c-2.8 0-4.7 1.7-4.7 4.9v2.6H8V13h2.5v9H14Z" />,
  },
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
          <ul className={styles.socialLinks} aria-label="Social media">
            {socialLinks.map(({ label, href, icon }) => (
              <li key={label}>
                <a href={href} target="_blank" rel="noopener noreferrer" aria-label={`${label} (opens in a new tab)`}>
                  <svg viewBox="0 0 24 24" width="19" height="19" fill="currentColor" aria-hidden="true" focusable="false">
                    {icon}
                  </svg>
                </a>
              </li>
            ))}
          </ul>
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
          <p>Individual consultant accreditation</p>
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
