import type { ContactMessage } from "./types";
import { EMAIL_REGEX, INDIAN_MOBILE_REGEX, normalizePhone } from "./validation";

export type ContactFieldErrors = Partial<Record<"name" | "email" | "phone" | "message", string>>;

export const CONTACT_MESSAGE_MIN = 10;
export const CONTACT_MESSAGE_MAX = 2000;

/** All four fields are mandatory. */
export function validateContactMessage(
  input: Pick<ContactMessage, "name" | "email" | "phone" | "message">
): ContactFieldErrors {
  const errors: ContactFieldErrors = {};

  const name = input.name.trim();
  if (!name) {
    errors.name = "Please enter your full name.";
  } else if (name.length < 2 || name.length > 100) {
    errors.name = "Please enter a valid name.";
  }

  const email = input.email.trim();
  if (!email) {
    errors.email = "Please enter your email address.";
  } else if (!EMAIL_REGEX.test(email) || email.length > 254) {
    errors.email = "Please enter a valid email address.";
  }

  const phone = normalizePhone(input.phone);
  if (!phone) {
    errors.phone = "Please enter your mobile number.";
  } else if (!INDIAN_MOBILE_REGEX.test(phone)) {
    errors.phone = "Please enter a valid 10-digit Indian mobile number.";
  }

  const message = input.message.trim();
  if (!message) {
    errors.message = "Please tell us how we can help.";
  } else if (message.length < CONTACT_MESSAGE_MIN) {
    errors.message = `Please write at least ${CONTACT_MESSAGE_MIN} characters.`;
  } else if (message.length > CONTACT_MESSAGE_MAX) {
    errors.message = `Please keep your message under ${CONTACT_MESSAGE_MAX} characters.`;
  }

  return errors;
}
