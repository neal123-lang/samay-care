
"use client";

import { useRef, useState } from "react";
import type { FormEvent } from "react";
import {
  ArrowRight,
  CheckCircle2,
  Loader2,
  Mail,
  Phone,
  ShieldCheck,
  User,
} from "lucide-react";

import { Input } from "@/components/ui/Input";
import { track } from "@/lib/analytics";
import {
  CONTACT_MESSAGE_MAX,
  validateContactMessage,
  type ContactFieldErrors,
} from "@/lib/contact-validation";

type FormState = {
  name: string;
  email: string;
  phone: string;
  message: string;
};

const initialState: FormState = {
  name: "",
  email: "",
  phone: "",
  message: "",
};

export function ContactForm() {
  const [form, setForm] = useState<FormState>(initialState);
  const [honeypot, setHoneypot] = useState("");
  const [errors, setErrors] = useState<ContactFieldErrors>({});
  const [status, setStatus] = useState<
    "idle" | "submitting" | "success" | "error"
  >("idle");
  const [submitError, setSubmitError] = useState<string | null>(null);

  const hasStartedRef = useRef(false);
  const isSubmittingRef = useRef(false);

  function updateField<K extends keyof FormState>(
    key: K,
    value: FormState[K]
  ) {
    if (!hasStartedRef.current) {
      hasStartedRef.current = true;
      track("contact_form_start");
    }

    setForm((prev) => ({ ...prev, [key]: value }));

    if (errors[key]) {
      setErrors((prev) => ({ ...prev, [key]: undefined }));
    }
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (isSubmittingRef.current) return;

    const fieldErrors = validateContactMessage(form);

    if (Object.keys(fieldErrors).length > 0) {
      setErrors(fieldErrors);
      track("contact_form_error", { reason: "validation" });
      return;
    }

    isSubmittingRef.current = true;
    setStatus("submitting");
    setSubmitError(null);

    track("contact_form_submit");

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          ...form,
          website: honeypot,
          landingPage: window.location.pathname,
          referrer: document.referrer || undefined,
        }),
      });

      if (response.ok) {
        setStatus("success");
        track("contact_form_success");
      } else {
        const data = await response.json().catch(() => null);

        if (data?.errors) {
          setErrors(data.errors);
        }

        setSubmitError(
          data?.error ?? "Something went wrong. Please try again."
        );

        setStatus("error");
        track("contact_form_error", { reason: "submit" });
      }
    } catch {
      setSubmitError(
        "We couldn't reach our servers. Please check your connection and try again."
      );

      setStatus("error");
      track("contact_form_error", { reason: "network" });
    } finally {
      isSubmittingRef.current = false;
    }
  }

  if (status === "success") {
    return (
      <div
        className="flex flex-col items-center rounded-[24px] border border-[#e3ece9] bg-white px-7 py-12 text-center shadow-[0_20px_60px_rgba(8,39,71,0.06)] md:px-12"
        role="status"
      >
        <span className="flex h-16 w-16 items-center justify-center rounded-full bg-[#eaf5f3]">
          <CheckCircle2
            className="h-8 w-8 text-[#079f9d]"
            aria-hidden="true"
          />
        </span>

        <p className="mt-7 text-[10px] font-bold uppercase tracking-[0.22em] text-[#079f9d]">
          MESSAGE RECEIVED
        </p>

        <h2 className="mt-3 text-2xl font-semibold tracking-tight text-[#082747]">
          Thank you for reaching out.
        </h2>

        <p className="mt-3 max-w-sm text-sm leading-7 text-[#647482]">
          Your message has been received. Our team will get back to you soon.
          We have also sent a confirmation to your email.
        </p>

        <button
          type="button"
          className="mt-8 text-xs font-bold uppercase tracking-[0.15em] text-[#087f7e] transition hover:text-[#082747] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#079f9d]"
          onClick={() => {
            setForm(initialState);
            setStatus("idle");
            setSubmitError(null);
            setErrors({});
            hasStartedRef.current = false;
          }}
        >
          Send another message
        </button>
      </div>
    );
  }

  const messageErrorId = errors.message
    ? "contact-message-error"
    : undefined;

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      aria-labelledby="contact-form-heading"
      className="relative space-y-6"
    >
      {/* Form introduction */}
      {/* <div className="border-b border-[#e9efed] pb-6">
        <p className="text-[9px] font-bold uppercase tracking-[0.22em] text-[#079f9d]">
          YOUR ENQUIRY
        </p>

        <h2
          id="contact-form-heading"
          className="mt-3 text-2xl font-semibold tracking-[-0.035em] text-[#082747] md:text-[30px]"
        >
          Send us a message
        </h2>

        <p className="mt-2 text-sm leading-6 text-[#7a8992]">
          Complete the details below and our team will be happy to assist.
        </p>
      </div> */}

      {/* Error message */}
      {status === "error" && submitError && (
        <p
          role="alert"
          className="rounded-xl border border-red-100 bg-red-50 px-4 py-3 text-sm leading-6 text-red-700"
        >
          {submitError}
        </p>
      )}

      {/* Input fields */}
      <div className="space-y-5">
        <Input
          id="contact-name"
          hideLabel
          label="Full Name"
          icon={User}
          required
          autoComplete="name"
          maxLength={100}
          value={form.name}
          onChange={(e) => updateField("name", e.target.value)}
          error={errors.name}
        />

        <Input
          id="contact-email"
          hideLabel
          label="Email Address"
          icon={Mail}
          required
          type="email"
          autoComplete="email"
          value={form.email}
          onChange={(e) => updateField("email", e.target.value)}
          error={errors.email}
        />

        <Input
          id="contact-phone"
          hideLabel
          label="Mobile Number"
          icon={Phone}
          required
          type="tel"
          inputMode="tel"
          autoComplete="tel"
          hint="10-digit Indian mobile number"
          value={form.phone}
          onChange={(e) => updateField("phone", e.target.value)}
          error={errors.phone}
        />

        <div className="flex flex-col gap-2">
          <label
            htmlFor="contact-message"
            className="text-[10px] font-bold uppercase tracking-[0.13em] text-[#526675]"
          >
            How can we help you?
            <span className="ml-1 text-[#079f9d]">*</span>
          </label>

          <textarea
            id="contact-message"
            required
            rows={5}
            placeholder="Tell us a little about the assistance you are looking for..."
            maxLength={CONTACT_MESSAGE_MAX}
            value={form.message}
            onChange={(e) => updateField("message", e.target.value)}
            aria-invalid={errors.message ? true : undefined}
            aria-describedby={messageErrorId}
            className={`w-full resize-y rounded-xl border bg-[#fbfcfb] px-5 py-4 text-sm leading-7 text-[#203244] placeholder:text-[#a0abb1] transition-all duration-200 focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#079f9d]/20 ${
              errors.message
                ? "border-red-400 focus:border-red-400"
                : "border-[#e1e9e6] focus:border-[#079f9d]"
            }`}
          />

          {errors.message && (
            <p
              id={messageErrorId}
              role="alert"
              className="text-xs font-medium text-red-600"
            >
              {errors.message}
            </p>
          )}
        </div>
      </div>

      {/* Honeypot spam protection */}
      <div
        aria-hidden="true"
        className="absolute -left-[9999px] h-0 w-0 overflow-hidden"
      >
        <label htmlFor="contact-website">Website</label>
        <input
          id="contact-website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={honeypot}
          onChange={(e) => setHoneypot(e.target.value)}
        />
      </div>

      {/* Premium submit button */}
      <button
        type="submit"
        disabled={status === "submitting"}
        className="group flex w-full items-center justify-between rounded-full bg-[#082747] py-3 pl-7 pr-3 text-white shadow-[0_12px_28px_rgba(8,39,71,0.16)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#079f9d] hover:shadow-[0_16px_32px_rgba(7,159,157,0.18)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#079f9d] focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-65"
      >
        <span className="text-[10px] font-bold uppercase tracking-[0.2em]">
          {status === "submitting" ? "Sending your message" : "Send Message"}
        </span>

        <span className="flex h-11 w-11 items-center justify-center rounded-full bg-white/15 transition-all duration-300 group-hover:translate-x-0.5 group-hover:bg-white/25">
          {status === "submitting" ? (
            <Loader2
              className="h-5 w-5 animate-spin"
              aria-hidden="true"
            />
          ) : (
            <ArrowRight
              className="h-5 w-5 transition-transform duration-300 group-hover:translate-x-1"
              aria-hidden="true"
            />
          )}
        </span>
      </button>

      {/* Privacy reassurance */}
      <div className="flex items-center justify-center gap-2 border-t border-[#edf1ef] pt-5">
        <ShieldCheck
          className="h-4 w-4 shrink-0 text-[#079f9d]"
          aria-hidden="true"
        />
        <p className="text-center text-[11px] leading-5 text-[#82909a]">
          Your information is treated with care and handled securely.
        </p>
      </div>
    </form>
  );
}
