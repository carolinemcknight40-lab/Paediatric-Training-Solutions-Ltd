"use client";
import { useRef, useState, useSyncExternalStore } from "react";
import { ArrowRight, CheckCircle2, Info } from "lucide-react";

type Errors = Record<string, string>;
const subscribe = () => () => {};
export function ContactForm() {
  // A disabled server-rendered submit button also prevents implicit submission
  // when JavaScript is unavailable. Never put enquiry details into a URL.
  const ready = useSyncExternalStore(subscribe, () => true, () => false);
  const [errors, setErrors] = useState<Errors>({});
  const [submitted, setSubmitted] = useState(false);
  const formRef = useRef<HTMLFormElement>(null);
  const sending = useRef(false);
  const [pending, setPending] = useState(false);
  const [failure, setFailure] = useState("");
  async function submit(event: React.SubmitEvent<HTMLFormElement>) {
    event.preventDefault();
    if (sending.current) return;
    setFailure("");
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
    const telephone = String(fields.get("telephone") || "").trim();
    if (telephone && (!/^\+?[\d ().-]+$/.test(telephone) || !/^\d{6,15}$/.test(telephone.replace(/\D/g, ""))))
      next.telephone = "Please enter a valid telephone number.";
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
    sending.current = true;
    setPending(true);
    try {
      const response = await fetch("/api/enquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(Object.fromEntries(fields)),
        signal: AbortSignal.timeout(20000),
      });
      if (response.status === 429) {
        setFailure("Too many attempts. Please wait a minute before trying again.");
      } else if (response.status === 400) {
        setFailure("Please check your name, email address, telephone number and message.");
      } else if (response.status === 202 && (await response.json()).accepted === true) {
        form.reset();
        setSubmitted(true);
      } else {
        throw new Error();
      }
    } catch {
      setFailure("We couldn’t confirm your enquiry. Please try again or email us directly.");
    } finally {
      sending.current = false;
      setPending(false);
    }
  }
  if (submitted)
    return (
      <div className="form-success" role="status">
        <CheckCircle2 size={36} aria-hidden="true" />
        <h3>Enquiry sent</h3>
        <p>Thank you for your enquiry.</p>
        <button
          className="button button-primary"
          onClick={() => {
            setSubmitted(false);
            setErrors({});
          }}
        >
          Send another enquiry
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
        maxLength={type === "email" ? 254 : type === "tel" ? 32 : 80}
        readOnly={pending}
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
    <form ref={formRef} method="post" aria-busy={pending} noValidate onSubmit={submit} className="contact-form">
      <div className="prototype-notice">
        <Info size={19} aria-hidden="true" />
        <p>
          <strong>Privacy</strong> · Please do not include patient information or sensitive medical details.
        </p>
      </div>
      <input name="website" hidden tabIndex={-1} autoComplete="off" />
      <p className="required-note">Fields marked * are required.</p>
      <div className="form-grid">
        {input("firstName", "First name", "text", true, "given-name")}
        {input("lastName", "Last name", "text", true, "family-name")}
        {input("email", "Email address", "email", true, "email")}
        {input("telephone", "Telephone number", "tel", false, "tel")}
      </div>
      <fieldset
        className="callback"
        disabled={pending}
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
          maxLength={3000}
          readOnly={pending}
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
      <noscript><p className="prototype-notice">JavaScript is required to send an enquiry. You can also email us directly.</p></noscript>
      {failure && <p role="alert" className="field-error">{failure}</p>}
      <button type="submit" className="button button-primary" disabled={!ready || pending}>
        {pending ? "Sending…" : "Send Enquiry"}
        <ArrowRight size={17} aria-hidden="true" />
      </button>
    </form>
  );
}
