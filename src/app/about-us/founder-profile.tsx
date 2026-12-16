import Image from "next/image";
import { BadgeCheck } from "lucide-react";
import { Reveal } from "@/components/reveal";
import { biography } from "@/data/content";
import styles from "./founder-profile.module.css";

export function CarolineProfile() {
  return (
    <section id="caroline" className={`container ${styles.section}`} aria-labelledby="founder-heading">
      <h2 id="founder-heading">Meet Our <em>Founder</em></h2>
      <div className={styles.spread}>
        <div className={styles.visual}>
          <Reveal as="figure" className={styles.portrait}>
            <div className={styles.photo}>
              <Image
                src="/images/founder/caroline-mcknight.webp"
                alt="Caroline McKnight in her clinical uniform"
                fill
                sizes="(max-width: 460px) 94vw, 430px"
              />
            </div>
            <figcaption className={styles.experience}>
              <strong>28+ years</strong>
              <span>of nursing &amp; clinical leadership</span>
            </figcaption>
          </Reveal>
        </div>
        <Reveal className={styles.story} delay={0.06}>
          <h3>Caroline <em>McKnight</em></h3>
          <p className={styles.role}>Founder &amp; Clinical Director <span>Registered Nurse (Child)</span></p>
          <div className={styles.biography}>
            {biography.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
          </div>
          <div className={styles.credentials}>
            <h4>Qualifications &amp; accreditation</h4>
            <p>Caroline holds the Level 3 Award in Education and Training and is a Basic Life Support Instructor. Her experience spans acute paediatrics, community nursing, specialist schools and complex care.</p>
            <p className={styles.accreditation}>
              <BadgeCheck size={21} strokeWidth={1.5} aria-hidden="true" />
              Individually C-CAF accredited care consultant
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
