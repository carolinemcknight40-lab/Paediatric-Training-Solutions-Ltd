"use client";
import { useRef, useState, useSyncExternalStore } from "react";
import { ArrowRight, CheckCircle2, Info } from "lucide-react";

type Errors = Record<string, string>;
const subscribe = () => () => {};
export function ContactForm() {
  // A disabled server-rendered submit button also prevents implicit submission
  // when JavaScript is unavailable. This demo must never fall back to a GET.
  const ready = useSyncExternalStore(subscribe, () => true, () => false);
  const [errors, setErrors] = useState<Errors>({});
  const [submitted, setSubmitted] = useState(false);
  const formRef = useRef<HTMLFormElement>(null);
  function submit(event: React.SubmitEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const fields = new FormData(form);
    const next: Errors = {};
    for (const [name, label] of [
      ["firstName", "your first name"],
      ["lastName", "your last name"],
      ["email", "your email address"],
      ["message", "how we can help you"],
    ]) {
      if (!String(fields.get(name) || "").trim())
        next[name] = `Please enter ${label}.`;
    }
    if (
      fields.get("email") &&
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(String(fields.get("email")))
    )
      next.email = "Please enter a valid email address.";
    if (!fields.get("callback")) next.callback = "Please choose Yes or No.";
    setErrors(next);
    if (Object.keys(next).length) {
      requestAnimationFrame(() =>
        (
          form.querySelector(
            '[aria-invalid="true"], fieldset[data-invalid="true"] input',
          ) as HTMLElement
        )?.focus(),
      );
      return;
    }
    form.reset();
    setSubmitted(true);
  }
  if (submitted)
    return (
      <div className="form-success" role="status">
        <CheckCircle2 size={36} aria-hidden="true" />
        <h3>Demonstration complete</h3>
        <p>
          Your enquiry has not been sent. No personal information has been
          stored or transmitted, and the form has been cleared.
        </p>
        <button
          className="button button-primary"
          onClick={() => {
            setSubmitted(false);
            setErrors({});
          }}
        >
          Try the form again
          <ArrowRight size={16} aria-hidden="true" />
        </button>
      </div>
    );
  const input = (
    name: string,
    label: string,
    type = "text",
    required = true,
    autoComplete = "",
  ) => (
    <div className="form-field">
      <label htmlFor={name}>
        {label}
        {required && <span aria-hidden="true"> *</span>}
      </label>
      <input
        id={name}
        name={name}
        type={type}
        required={required}
        autoComplete={autoComplete}
        aria-invalid={errors[name] ? true : undefined}
        aria-describedby={errors[name] ? `${name}-error` : undefined}
      />
      {errors[name] && (
        <p className="field-error" id={`${name}-error`}>
          {errors[name]}
        </p>
      )}
    </div>
  );
  return (
    <form ref={formRef} noValidate onSubmit={submit} className="contact-form">
      <div className="prototype-notice">
        <Info size={19} aria-hidden="true" />
        <p>
          <strong>Demonstration form</strong> · Enquiries are not delivered.
          Please use sample details. Nothing is stored or transmitted.
        </p>
      </div>
      <p className="required-note">Fields marked * are required.</p>
      <div className="form-grid">
        {input("firstName", "First name", "text", true, "given-name")}
        {input("lastName", "Last name", "text", true, "family-name")}
        {input("email", "Email address", "email", true, "email")}
        {input("telephone", "Telephone number", "tel", false, "tel")}
      </div>
      <fieldset
        className="callback"
        data-invalid={errors.callback ? "true" : undefined}
        aria-describedby={errors.callback ? "callback-error" : undefined}
      >
        <legend>
          Would you like us to call you? <span aria-hidden="true">*</span>
        </legend>
        <div className="radio-row">
          {["Yes", "No"].map((value) => (
            <label key={value}>
              <input
                type="radio"
                name="callback"
                value={value}
                required
                aria-describedby={
                  errors.callback ? "callback-error" : undefined
                }
              />
              {value}
            </label>
          ))}
        </div>
        {errors.callback && (
          <p className="field-error" id="callback-error">
            {errors.callback}
          </p>
        )}
      </fieldset>
      <div className="form-field">
        <label htmlFor="message">
          How can we help you? <span aria-hidden="true">*</span>
        </label>
        <textarea
          id="message"
          name="message"
          rows={3}
          required
          aria-invalid={errors.message ? true : undefined}
          aria-describedby={errors.message ? "message-error" : undefined}
        />
        {errors.message && (
          <p className="field-error" id="message-error">
            {errors.message}
          </p>
        )}
      </div>
      <noscript><p className="prototype-notice">JavaScript is required to try this demonstration. Enquiries cannot be submitted from this prototype.</p></noscript>
      <button type="submit" className="button button-primary" disabled={!ready}>
        Send Enquiry
        <ArrowRight size={17} aria-hidden="true" />
      </button>
    </form>
  );
}
