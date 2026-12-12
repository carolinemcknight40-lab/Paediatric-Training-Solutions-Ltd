import Image from "next/image";
import {
  ArrowRight,
  Award,
  BadgeCheck,
  Heart,
  Mail,
  ShieldCheck,
  Stethoscope,
} from "lucide-react";
import {
  biography,
  email,
  values,
} from "@/data/content";
import { Eyebrow } from "./ui";
import { ContactForm } from "./contact-form";
import { GoogleReviewCarousel } from "./google-review-carousel";

export function ValuesSection() {
  const icons = [Award, ShieldCheck, Heart];
  return (
    <section className="section values-section">
      <div className="container">
        <div className="values-heading">
          <Eyebrow>The principles behind our practice</Eyebrow>
          <h2>
            Our <em>Values</em>
          </h2>
        </div>
        <div className="values-grid">
          {values.map((value, i) => {
            const Icon = icons[i];
            return (
              <article key={value.title}>
                <Icon size={32} strokeWidth={1.2} aria-hidden="true" />
                <h3>{value.title}</h3>
                <p>{value.description}</p>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export function CarolineProfile() {
  return (
    <section
      id="caroline"
      className="section caroline-section"
    >
      <div className="container caroline-grid">
        <div className="portrait-wrap editorial-photo">
          <Image
            src="/assets/about-us-1.png"
            alt="Caroline McKnight — profile image from the existing About Us page"
            fill
            sizes="(max-width: 767px) 100vw, 40vw"
          />
        </div>
        <div className="caroline-copy">
          <Eyebrow>Meet our founder</Eyebrow>
          <h2>Caroline <em>McKnight</em></h2>
          <p className="profile-role">
            Founder & Clinical Director
            <br />
            <span>Registered Nurse (Child)</span>
          </p>
          <div className="founder-biography">
            {biography.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
            <p>Caroline holds the Level 3 Award in Education and Training and is a Basic Life Support Instructor. Her experience spans acute paediatrics, community nursing, specialist schools and complex care.</p>
          </div>
          <div className="profile-credential">
            <BadgeCheck size={23} strokeWidth={1.5} aria-hidden="true" />
            <span>Individually C-CAF accredited care consultant</span>
          </div>
        </div>
      </div>
    </section>
  );
}

export function Testimonials() {
  return (
    <section className="section testimonials-section">
      <div className="container">
        <div className="testimonial-heading">
          <div>
            <Eyebrow>Real experiences. Meaningful impact.</Eyebrow>
            <h2>Trusted by <em>Professionals</em></h2>
          </div>
          <p>Google reviews</p>
        </div>
        <GoogleReviewCarousel />
      </div>
    </section>
  );
}

export function ContactSection({ dedicated = false }: { dedicated?: boolean }) {
  const Heading = dedicated ? "h1" : "h2";
  return (
    <section id="contact" className="section contact-section">
      <div className="container contact-grid">
        <div className="contact-copy">
          <Eyebrow>Let’s talk about your organisation</Eyebrow>
          <Heading>
            Contact <em>Us</em>
          </Heading>
          <p>
            Please tell us about your clinical training or clinical consultancy
            enquiry, and how we can support your organisation. We can also discuss practical competency assessment and sign-off where appropriate.
          </p>
          <a className="contact-email" href={`mailto:${email}`}>
            <Mail size={22} strokeWidth={1.4} aria-hidden="true" />
            <span>
              <small>Email us</small>
              {email}
            </span>
            <ArrowRight size={17} aria-hidden="true" />
          </a>
          <div className="contact-aside">
            <Stethoscope size={31} strokeWidth={1.2} aria-hidden="true" />
            <p>
              Face-to-face, online and out-of-hours training.
              <br />
              Tailored to the needs of your organisation.
            </p>
          </div>
        </div>
        <ContactForm />
      </div>
    </section>
  );
}

