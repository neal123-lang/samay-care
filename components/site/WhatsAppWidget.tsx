"use client";

import { useEffect, useRef, useState } from "react";
import type { FormEvent } from "react";
import { Mail, Phone, User, X } from "lucide-react";
import { Input } from "@/components/ui/Input";
import { track } from "@/lib/analytics";
import { EMAIL_REGEX, INDIAN_MOBILE_REGEX, normalizePhone } from "@/lib/validation";

/** Samay Care's WhatsApp number, international format without "+". */
const WHATSAPP_NUMBER = "917065000703";

type Fields = { name: string; email: string; phone: string };
type Errors = Partial<Record<keyof Fields, string>>;

function validate({ name, email, phone }: Fields): Errors {
  const errors: Errors = {};
  const n = name.trim();
  if (!n) errors.name = "Please enter your name.";
  else if (n.length < 2 || n.length > 100) errors.name = "Please enter a valid name.";

  const e = email.trim();
  if (!e) errors.email = "Please enter your email address.";
  else if (!EMAIL_REGEX.test(e) || e.length > 254) errors.email = "Please enter a valid email address.";

  const p = normalizePhone(phone);
  if (!p) errors.phone = "Please enter your mobile number.";
  else if (!INDIAN_MOBILE_REGEX.test(p)) errors.phone = "Please enter a valid 10-digit Indian mobile number.";
  return errors;
}

/** Opening message the visitor sends; they can edit it inside WhatsApp. */
function buildMessage({ name, email, phone }: Fields): string {
  return [
    "Hi Samay Care, I would like to talk to your team.",
    "",
    `Name: ${name.trim()}`,
    `Email: ${email.trim()}`,
    `Phone: +91 ${normalizePhone(phone)}`,
    `Page: ${window.location.href}`,
  ].join("\n");
}

function WhatsAppIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden="true">
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.890-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" />
    </svg>
  );
}

export function WhatsAppWidget() {
  const [open, setOpen] = useState(false);
  const [form, setForm] = useState<Fields>({ name: "", email: "", phone: "" });
  const [errors, setErrors] = useState<Errors>({});
  const buttonRef = useRef<HTMLButtonElement>(null);
  const nameRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (!open) return;
    nameRef.current?.focus();
    function onKey(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setOpen(false);
        buttonRef.current?.focus();
      }
    }
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);

  function update(key: keyof Fields, value: string) {
    setForm((prev) => ({ ...prev, [key]: value }));
    if (errors[key]) setErrors((prev) => ({ ...prev, [key]: undefined }));
  }

  function toggle() {
    setOpen((v) => {
      if (!v) track("whatsapp_widget_open");
      return !v;
    });
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const found = validate(form);
    if (Object.keys(found).length > 0) {
      setErrors(found);
      return;
    }
    const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(buildMessage(form))}`;
    // Analytics carries no contact details: the event name only.
    track("whatsapp_chat_start");
    window.open(url, "_blank", "noopener,noreferrer");
    setOpen(false);
  }

  return (
    <div className="fixed bottom-4 right-4 z-40 flex flex-col items-end gap-3 sm:bottom-6 sm:right-6">
      {open ? (
        <div
          role="dialog"
          aria-labelledby="wa-title"
          className="w-[min(22rem,calc(100vw-2rem))] overflow-hidden rounded-2xl border border-border bg-white shadow-[0_20px_60px_rgba(16,43,58,0.22)]"
        >
          <div className="flex items-start gap-3 bg-[#075E54] px-4 py-3.5 text-white">
            <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#25D366]">
              <WhatsAppIcon className="h-5 w-5 text-white" />
            </span>
            <div className="min-w-0 flex-1">
              <h2 id="wa-title" className="text-base font-semibold leading-tight">
                Talk to our team
              </h2>
              <p className="mt-0.5 text-sm text-white/90">Typically replies within minutes</p>
            </div>
            <button
              type="button"
              onClick={() => {
                setOpen(false);
                buttonRef.current?.focus();
              }}
              aria-label="Close chat form"
              className="-mr-1 flex h-9 w-9 shrink-0 items-center justify-center rounded-full hover:bg-white/15 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
            >
              <X className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>

          <form onSubmit={handleSubmit} noValidate className="max-h-[70vh] space-y-3 overflow-y-auto p-4">
            <Input
              ref={nameRef}
              id="wa-name"
              hideLabel
              label="Your name"
              icon={User}
              required
              autoComplete="name"
              maxLength={100}
              value={form.name}
              onChange={(e) => update("name", e.target.value)}
              error={errors.name}
            />
            <Input
              id="wa-email"
              hideLabel
              label="Email address"
              icon={Mail}
              required
              type="email"
              autoComplete="email"
              value={form.email}
              onChange={(e) => update("email", e.target.value)}
              error={errors.email}
            />
            <Input
              id="wa-phone"
              hideLabel
              label="Phone number"
              icon={Phone}
              required
              type="tel"
              inputMode="tel"
              autoComplete="tel"
              value={form.phone}
              onChange={(e) => update("phone", e.target.value)}
              error={errors.phone}
            />
            <button
              type="submit"
              className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#075E54] px-4 py-3 text-base font-semibold text-white hover:bg-[#064c44] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#25D366] focus-visible:ring-offset-2"
            >
              <WhatsAppIcon className="h-5 w-5" />
              Start WhatsApp chat
            </button>
            <p className="text-xs leading-5 text-text-muted">
              This opens WhatsApp with your details filled in. Nothing is sent until you press send there.
            </p>
          </form>
        </div>
      ) : null}

      <button
        ref={buttonRef}
        type="button"
        onClick={toggle}
        aria-expanded={open}
        aria-label={open ? "Close WhatsApp chat form" : "Chat with us on WhatsApp"}
        className="flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-[0_8px_24px_rgba(7,94,84,0.35)] transition-transform hover:scale-105 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#075E54] focus-visible:ring-offset-2"
      >
        <WhatsAppIcon className="h-8 w-8" />
      </button>
    </div>
  );
}
