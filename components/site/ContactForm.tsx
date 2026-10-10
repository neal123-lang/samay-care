"use client";

import { useRef, useState } from "react";
import type { FormEvent } from "react";
import { CheckCircle2, Loader2, Mail, Phone, User } from "lucide-react";
import { Input } from "@/components/ui/Input";
import { Button } from "@/components/ui/Button";
import { track } from "@/lib/analytics";
import {
  CONTACT_MESSAGE_MAX,
  validateContactMessage,
  type ContactFieldErrors,
} from "@/lib/contact-validation";

type FormState = { name: string; email: string; phone: string; message: string };

const initialState: FormState = { name: "", email: "", phone: "", message: "" };

export function ContactForm() {
  const [form, setForm] = useState<FormState>(initialState);
  const [honeypot, setHoneypot] = useState("");
  const [errors, setErrors] = useState<ContactFieldErrors>({});
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [submitError, setSubmitError] = useState<string | null>(null);
  const hasStartedRef = useRef(false);
  const isSubmittingRef = useRef(false);

  function updateField<K extends keyof FormState>(key: K, value: FormState[K]) {
    if (!hasStartedRef.current) {
      hasStartedRef.current = true;
      track("contact_form_start");
    }
    setForm((prev) => ({ ...prev, [key]: value }));
    if (errors[key]) setErrors((prev) => ({ ...prev, [key]: undefined }));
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
        headers: { "Content-Type": "application/json" },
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
        if (data?.errors) setErrors(data.errors);
        setSubmitError(data?.error ?? "Something went wrong. Please try again.");
        setStatus("error");
        track("contact_form_error", { reason: "submit" });
      }
    } catch {
      setSubmitError("We couldn't reach our servers. Please check your connection and try again.");
      setStatus("error");
      track("contact_form_error", { reason: "network" });
    } finally {
      isSubmittingRef.current = false;
    }
  }

  if (status === "success") {
    return (
      <div className="flex flex-col items-center rounded-3xl border border-border bg-white p-8 text-center shadow-[0_20px_60px_rgba(16,43,58,0.08)]" role="status">
        <span className="inline-flex h-14 w-14 items-center justify-center rounded-full bg-teal-light">
          <CheckCircle2 className="h-7 w-7 text-teal" aria-hidden="true" />
        </span>
        <h2 className="mt-5 text-xl font-semibold text-navy">Thank you — we&rsquo;ve received your message.</h2>
        <p className="mt-2 max-w-sm text-sm leading-6 text-text-muted">
          Our team will get back to you soon. We&rsquo;ve also sent a confirmation to your email.
        </p>
        <button
          type="button"
          className="mt-6 rounded text-sm font-medium text-teal hover:text-teal-dark focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal"
          onClick={() => {
            setForm(initialState);
            setStatus("idle");
            hasStartedRef.current = false;
          }}
        >
          Send another message
        </button>
      </div>
    );
  }

  const messageErrorId = errors.message ? "contact-message-error" : undefined;

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="relative space-y-3 rounded-3xl border border-border bg-white p-6 shadow-[0_20px_60px_rgba(16,43,58,0.08)]"
      aria-labelledby="contact-form-heading"
    >
      <div>
        <h2 id="contact-form-heading" className="text-xl font-semibold text-navy">
          Send us a message
        </h2>
        <p className="mt-1.5 text-sm text-text-muted">All fields are required.</p>
      </div>

      {status === "error" && submitError ? (
        <p role="alert" className="rounded-xl bg-red-50 px-4 py-3 text-sm font-medium text-red-700">
          {submitError}
        </p>
      ) : null}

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

      <div className="flex flex-col gap-1.5">
        <label htmlFor="contact-message" className="sr-only">
          Message
        </label>
        <textarea
          id="contact-message"
          required
          rows={3}
          placeholder="Message"
          maxLength={CONTACT_MESSAGE_MAX}
          value={form.message}
          onChange={(e) => updateField("message", e.target.value)}
          aria-invalid={errors.message ? true : undefined}
          aria-describedby={messageErrorId}
          className={`w-full rounded-xl border bg-white px-4 py-3 text-base text-navy placeholder:text-text-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal ${
            errors.message ? "border-red-400" : "border-border"
          }`}
        />
        {errors.message ? (
          <p id={messageErrorId} role="alert" className="text-xs font-medium text-red-600">
            {errors.message}
          </p>
        ) : null}
      </div>

      {/* Honeypot: hidden from people and assistive tech; bots fill it in. */}
      <div aria-hidden="true" className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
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

      <Button type="submit" size="lg" className="w-full" disabled={status === "submitting"}>
        {status === "submitting" ? (
          <>
            <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
            Sending&hellip;
          </>
        ) : (
          "Send Message"
        )}
      </Button>

      <p className="text-center text-xs text-text-muted">We respect your privacy. No spam, ever.</p>
    </form>
  );
}
