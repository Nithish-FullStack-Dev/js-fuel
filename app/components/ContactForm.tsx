"use client";

import { useRef, useState, type FormEvent } from "react";
import { button, eyebrow } from "./ui";

const API_URL =
  "https://script.google.com/macros/s/AKfycbwldKST3nW7ilInlIs5YlO__avawIsLqTnwqetT_snnz50h8-HLychp_YB30eOWi1uG3w/exec";

const SOURCE = "js-fuels";

const INTERESTS = [
  "Petrol",
  "Diesel",
  "CNG",
  "Auto LPG",
  "Station experience",
  "General enquiry",
] as const;

type Fields = {
  name: string;
  email: string;
  phone: string;
  company: string;
  interest: string;
  subject: string;
  message: string;
};

type Errors = Partial<Record<keyof Fields, string>>;

interface ApiResponse {
  success: boolean;
  message?: string;
  enquiryId?: string;
  errors?: Errors & {
    category?: string;
    division?: string;
  };
}

const empty: Fields = {
  name: "",
  email: "",
  phone: "",
  company: "",
  interest: "",
  subject: "",
  message: "",
};

function normalizePhone(value: string): string {
  let phone = value.trim().replace(/[\s().-]/g, "");

  if (phone.startsWith("00")) {
    phone = "+" + phone.slice(2);
  }

  if (/^0[6-9]\d{9}$/.test(phone)) {
    phone = phone.slice(1);
  }

  if (/^[6-9]\d{9}$/.test(phone)) {
    phone = "+91" + phone;
  }

  return phone;
}

function isValidPhone(value: string): boolean {
  const phone = normalizePhone(value);

  if (phone.startsWith("+91")) {
    return (
      /^\+91[6-9]\d{9}$/.test(phone) && !/^(\d)\1{9}$/.test(phone.slice(3))
    );
  }

  if (phone.startsWith("+971")) {
    return /^\+9715[024568]\d{7}$/.test(phone);
  }

  return /^\+[1-9]\d{7,14}$/.test(phone);
}

function cleanFields(data: Fields): Fields {
  return {
    name: data.name.trim(),
    email: data.email.trim().toLowerCase(),
    phone: normalizePhone(data.phone),
    company: data.company.trim(),
    interest: data.interest.trim(),
    subject: data.subject.trim(),
    message: data.message.trim(),
  };
}

function validate(data: Fields): Errors {
  const errors: Errors = {};

  if (
    data.name.length < 2 ||
    data.name.length > 100 ||
    !/^[\p{L}\p{M}][\p{L}\p{M}\s.'’\-]*$/u.test(data.name)
  ) {
    errors.name = "Please enter a valid full name.";
  }

  if (
    data.email.length > 254 ||
    !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(data.email)
  ) {
    errors.email = "Please enter a valid email address.";
  }

  if (!data.phone) {
    errors.phone = "Mobile number is required.";
  } else if (!isValidPhone(data.phone)) {
    errors.phone =
      "Enter a valid 10-digit Indian mobile number or international number with country code.";
  }

  if (
    data.company.length > 160 ||
    (data.company && !/\p{L}/u.test(data.company))
  ) {
    errors.company = "Please enter a valid company name.";
  }

  if (!INTERESTS.some((interest) => interest === data.interest)) {
    errors.interest = "Select a valid product or service.";
  }

  if (
    data.subject.length < 3 ||
    data.subject.length > 150 ||
    !/\p{L}/u.test(data.subject)
  ) {
    errors.subject = "Enter a valid subject using 3–150 characters.";
  }

  if (
    data.message.length < 15 ||
    data.message.length > 1500 ||
    !/\p{L}/u.test(data.message)
  ) {
    errors.message = "Describe your enquiry using 15–1,500 characters.";
  }

  return errors;
}

const input = "apex-glass-input mt-2 block min-h-12 w-full rounded-xl border border-page-divider px-4 py-3 text-base text-page-primary outline-none placeholder:text-page-muted focus:outline-none aria-invalid:border-red-600 disabled:cursor-not-allowed disabled:opacity-60";
const errorClass = "mt-1 block text-xs text-red-700 dark:text-red-400";

export function ContactForm() {
  const [data, setData] = useState<Fields>(empty);

  const [errors, setErrors] = useState<Errors>({});

  const [pending, setPending] = useState(false);

  const [status, setStatus] = useState<{
    ok: boolean;
    text: string;
  } | null>(null);

  const formRef = useRef<HTMLFormElement>(null);

  const honeypotRef = useRef<HTMLInputElement>(null);

  const submittingRef = useRef(false);

  const requestIdRef = useRef<string | null>(null);

  const update = (field: keyof Fields, value: string) => {
    let sanitized = value;

    if (field === "name") {
      sanitized = value.replace(/[^\p{L}\p{M}\s.'’\-]/gu, "").slice(0, 100);
    }

    if (field === "phone") {
      sanitized = value
        .replace(/[^\d+\s().-]/g, "")
        .replace(/(?!^)\+/g, "")
        .slice(0, 24);
    }

    setData((previous) => ({
      ...previous,
      [field]: sanitized,
    }));

    setErrors((previous) => ({
      ...previous,
      [field]: undefined,
    }));

    setStatus(null);

    requestIdRef.current = null;
  };

  const handleBlur = (field: keyof Fields) => {
    const found = validate(cleanFields(data));

    setErrors((previous) => ({
      ...previous,
      [field]: found[field],
    }));
  };

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (submittingRef.current) return;

    const cleaned = cleanFields(data);

    const found = validate(cleaned);

    setErrors(found);

    const firstError = Object.keys(found)[0];

    if (firstError) {
      setStatus({
        ok: false,
        text: "Please correct the highlighted fields.",
      });

      const element = formRef.current?.elements.namedItem(firstError);

      if (element instanceof HTMLElement) {
        element.focus();
      }

      return;
    }

    submittingRef.current = true;
    setPending(true);
    setStatus(null);

    const controller = new AbortController();

    const timeout = window.setTimeout(() => {
      controller.abort();
    }, 45000);

    try {
      if (!requestIdRef.current) {
        requestIdRef.current = crypto.randomUUID();
      }

      const payload = {
        source: SOURCE,
        division: "JS FUELS",

        name: cleaned.name,
        email: cleaned.email,
        phone: cleaned.phone,
        company: cleaned.company,

        category: cleaned.interest,
        subject: cleaned.subject,
        message: cleaned.message,

        requestId: requestIdRef.current,
        website: honeypotRef.current?.value || "",
      };

      const response = await fetch(API_URL, {
        method: "POST",
        headers: {
          "Content-Type": "text/plain;charset=utf-8",
        },
        body: JSON.stringify(payload),
        redirect: "follow",
        signal: controller.signal,
      });

      if (!response.ok) {
        throw new Error("The enquiry service is temporarily unavailable.");
      }

      const result: ApiResponse = await response.json();

      if (result.success !== true) {
        if (result.errors) {
          const { category, division, ...fieldErrors } = result.errors;

          setErrors({
            ...fieldErrors,
            interest: fieldErrors.interest || category || division,
          });
        }

        throw new Error(result.message || "Your enquiry could not be sent.");
      }

      setStatus({
        ok: true,
        text: result.enquiryId
          ? `Your enquiry has been sent successfully. Reference: ${result.enquiryId}.`
          : "Your enquiry has been sent. Thank you for getting in touch.",
      });

      setData({ ...empty });
      setErrors({});

      requestIdRef.current = null;

      if (honeypotRef.current) {
        honeypotRef.current.value = "";
      }
    } catch (error) {
      let message = "Unable to confirm submission. Please try again.";

      if (error instanceof Error) {
        if (error.name === "AbortError") {
          message = "The request timed out. Please try again.";
        } else if (error instanceof TypeError) {
          message = "Connection failed. Please check your internet connection.";
        } else {
          message = error.message;
        }
      }

      setStatus({
        ok: false,
        text: message,
      });
    } finally {
      window.clearTimeout(timeout);

      submittingRef.current = false;
      setPending(false);
    }
  }

  const field = (
    key: keyof Fields,
    label: string,
    required = false,
    type = "text",
    placeholder = "",
    maxLength = 160,
    autoComplete = "off",
  ) => (
    <label className="block min-w-0 text-sm font-semibold text-page-primary" key={key}>
      {label}

      {required && <span className="text-apex-accent-accessible dark:text-apex-accent"> *</span>}

      <input
        className={input}
        name={key}
        value={data[key]}
        onChange={(e) => update(key, e.target.value)}
        onBlur={() => handleBlur(key)}
        type={type}
        placeholder={placeholder}
        required={required}
        maxLength={maxLength}
        autoComplete={autoComplete}
        disabled={pending}
        inputMode={type === "tel" ? "tel" : type === "email" ? "email" : "text"}
        aria-invalid={!!errors[key]}
        aria-describedby={errors[key] ? key + "-error" : undefined}
      />

      {errors[key] && (
        <span id={key + "-error"} className={errorClass}>
          {errors[key]}
        </span>
      )}
    </label>
  );

  return (
    <form
      ref={formRef}
      onSubmit={submit}
      noValidate
      aria-busy={pending}
      className="apex-glass-surface apex-glass-elevated rounded-3xl p-5 text-page-primary md:p-8 lg:p-10"
    >
      {/* Spam protection */}
      <div className="hidden" aria-hidden="true">
        <input
          ref={honeypotRef}
          type="text"
          name="website"
          tabIndex={-1}
          autoComplete="off"
        />
      </div>

      <span className={eyebrow}>Business enquiry</span>

      <h3 className="mt-3 font-display text-[clamp(1.5rem,2vw,2rem)] font-bold leading-tight">
        Tell us what you need.
      </h3>

      <p className="mt-3 text-page-muted">
        Fields marked * are required. Submit your enquiry and our team will get
        in touch with you.
      </p>

      <div className="mt-8 grid gap-5 sm:grid-cols-2">
        {field("name", "Full name", true, "text", "Your name", 100, "name")}

        {field(
          "email",
          "Email address",
          true,
          "email",
          "you@company.com",
          254,
          "email",
        )}

        {field(
          "phone",
          "Phone number",
          true,
          "tel",
          "Enter mobile number",
          24,
          "tel",
        )}

        {field(
          "company",
          "Company",
          false,
          "text",
          "Optional",
          160,
          "organization",
        )}

        <label className="block min-w-0 text-sm font-semibold text-page-primary">
          Product or service <span className="text-apex-accent-accessible dark:text-apex-accent">*</span>
          <select
            name="interest"
            className={input}
            value={data.interest}
            onChange={(e) => update("interest", e.target.value)}
            onBlur={() => handleBlur("interest")}
            required
            disabled={pending}
            aria-invalid={!!errors.interest}
            aria-describedby={errors.interest ? "interest-error" : undefined}
          >
            <option value="" className="bg-page text-page-primary">
              Select an option
            </option>

            {INTERESTS.map((interest) => (
              <option
                key={interest}
                value={interest}
                className="bg-page text-page-primary"
              >
                {interest}
              </option>
            ))}
          </select>
          {errors.interest && (
            <span id="interest-error" className={errorClass}>
              {errors.interest}
            </span>
          )}
        </label>

        {field("subject", "Subject", true, "text", "How can we help?", 150)}
      </div>

      <label className="mt-6 block text-sm font-semibold text-page-primary">
        Message <span className="text-apex-accent-accessible dark:text-apex-accent">*</span>
        <textarea
          className={input + " min-h-36 resize-y"}
          name="message"
          value={data.message}
          onChange={(e) => update("message", e.target.value)}
          onBlur={() => handleBlur("message")}
          placeholder="Tell us about your enquiry"
          required
          maxLength={1500}
          disabled={pending}
          aria-invalid={!!errors.message}
          aria-describedby={errors.message ? "message-error" : undefined}
        />
        {errors.message && (
          <span id="message-error" className={errorClass}>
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
          className={"max-w-md break-words text-sm " + (status?.ok ? "text-green-800 dark:text-green-300" : "text-red-700 dark:text-red-400")}
        >
          {status?.text}
        </p>
      </div>
    </form>
  );
}
