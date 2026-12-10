"use client";
import { useState, type FormEvent } from "react";
import { button, eyebrow } from "./ui";

type Fields = {
  name: string;
  email: string;
  phone: string;
  company: string;
  interest: string;
  subject: string;
  message: string;
};
const empty: Fields = {
  name: "",
  email: "",
  phone: "",
  company: "",
  interest: "",
  subject: "",
  message: "",
};
type Errors = Partial<Record<keyof Fields, string>>;
function validate(data: Fields): Errors {
  const errors: Errors = {};
  if (data.name.trim().length < 2) errors.name = "Enter your full name.";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email.trim()))
    errors.email = "Enter a valid email address.";
  if (data.phone && !/^[+\d\s().-]{7,24}$/.test(data.phone.trim()))
    errors.phone = "Enter a valid phone number.";
  if (!data.interest) errors.interest = "Select an area of interest.";
  if (data.subject.trim().length < 3) errors.subject = "Enter a short subject.";
  if (data.message.trim().length < 15)
    errors.message = "Tell us a little more (at least 15 characters).";
  return errors;
}
const input =
  "mt-2 w-full border border-border bg-background px-4 py-3 text-description text-foreground outline-none transition-[border-color,box-shadow] focus:border-primary focus:ring-2 focus:ring-primary/20 placeholder:text-muted-foreground/70";
export function ContactForm() {
  const [data, setData] = useState<Fields>(empty);
  const [errors, setErrors] = useState<Errors>({});
  const [pending, setPending] = useState(false);
  const [status, setStatus] = useState<{ ok: boolean; text: string } | null>(
    null,
  );
  const update = (field: keyof Fields, value: string) => {
    setData((previous) => ({ ...previous, [field]: value }));
    setErrors((previous) => ({ ...previous, [field]: undefined }));
    setStatus(null);
  };
  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (pending) return;
    const found = validate(data);
    setErrors(found);
    if (Object.keys(found).length) return;
    setPending(true);
    setStatus(null);
    try {
      const response = await fetch("/api/enquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      const result = await response.json();
      if (!response.ok) {
        if (result.errors) setErrors(result.errors);
        setStatus({
          ok: false,
          text:
            result.message ||
            "Your enquiry could not be sent. Please try again.",
        });
        return;
      }
      setStatus({
        ok: true,
        text: "Your enquiry has been sent. Thank you for getting in touch.",
      });
      setData(empty);
    } catch {
      setStatus({
        ok: false,
        text: "Connection failed. Please try again later.",
      });
    } finally {
      setPending(false);
    }
  }
  const field = (
    key: keyof Fields,
    label: string,
    required = false,
    type = "text",
    placeholder = "",
  ) => (
    <label className="block min-w-0 text-label font-semibold" key={key}>
      {label}
      {required && <span className="text-primary"> *</span>}
      <input
        className={input}
        name={key}
        value={data[key]}
        onChange={(e) => update(key, e.target.value)}
        type={type}
        placeholder={placeholder}
        required={required}
        aria-invalid={!!errors[key]}
        aria-describedby={errors[key] ? key + "-error" : undefined}
      />
      {errors[key] && (
        <span id={key + "-error"} className="mt-1 block text-meta text-primary">
          {errors[key]}
        </span>
      )}
    </label>
  );
  return (
    <form
      onSubmit={submit}
      noValidate
      className="min-w-0 border-t border-primary pt-6"
    >
      <span className={eyebrow}>Business enquiry</span>
      <h3 className="mt-3 font-heading text-heading-h3 font-semibold tracking-tight">
        Tell us what you need.
      </h3>
      <p className="mt-3 text-description leading-relaxed text-muted-foreground">
        Fields marked * are required. Enquiry delivery requires configuration
        before launch.
      </p>
      <div className="mt-8 grid gap-6 sm:grid-cols-2">
        {field("name", "Full name", true, "text", "Your name")}
        {field("email", "Email address", true, "email", "you@company.com")}
        {field("phone", "Phone number", false, "tel", "Optional")}
        {field("company", "Company", false, "text", "Optional")}
        <label className="block text-label font-semibold">
          Product or service <span className="text-primary">*</span>
          <select
            className={input}
            value={data.interest}
            onChange={(e) => update("interest", e.target.value)}
            required
            aria-invalid={!!errors.interest}
            aria-describedby={errors.interest ? "interest-error" : undefined}
          >
            <option value="">Select an option</option>
            <option>Petrol</option>
            <option>Diesel</option>
            <option>CNG</option>
            <option>Auto LPG</option>
            <option>Station experience</option>
            <option>General enquiry</option>
          </select>
          {errors.interest && (
            <span
              id="interest-error"
              className="mt-1 block text-meta text-primary"
            >
              {errors.interest}
            </span>
          )}
        </label>
        {field("subject", "Subject", true, "text", "How can we help?")}
      </div>
      <label className="mt-6 block text-label font-semibold">
        Message <span className="text-primary">*</span>
        <textarea
          className={input + " min-h-36 resize-y"}
          name="message"
          value={data.message}
          onChange={(e) => update("message", e.target.value)}
          placeholder="Tell us about your enquiry"
          required
          aria-invalid={!!errors.message}
          aria-describedby={errors.message ? "message-error" : undefined}
        />
        {errors.message && (
          <span id="message-error" className="mt-1 block text-meta text-primary">
            {errors.message}
          </span>
        )}
      </label>
      <div className="mt-7 flex flex-wrap items-center gap-5">
        <button
          disabled={pending}
          type="submit"
          className={button + " disabled:cursor-wait disabled:opacity-60"}
        >
          {pending ? "Sending…" : "Send enquiry"}{" "}
          <span aria-hidden="true">↗</span>
        </button>
        <p
          role="status"
          aria-live="polite"
          className={
            "max-w-md text-description " +
            (status?.ok ? "text-foreground" : "text-primary")
          }
        >
          {status?.text}
        </p>
      </div>
    </form>
  );
}
