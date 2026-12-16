import {
  ArrowRight,
  Award,
  Heart,
  Mail,
  ShieldCheck,
  Stethoscope,
} from "lucide-react";
import {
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

