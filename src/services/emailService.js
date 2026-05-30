import emailjs from "@emailjs/browser";
import { personalInfo } from "../data/portfolioData";

const SERVICE_ID = import.meta.env.VITE_EMAILJS_SERVICE_ID;
const TEMPLATE_ID = import.meta.env.VITE_EMAILJS_TEMPLATE_ID;
const PUBLIC_KEY = import.meta.env.VITE_EMAILJS_PUBLIC_KEY;

export function isEmailJsConfigured() {
  return Boolean(SERVICE_ID && TEMPLATE_ID && PUBLIC_KEY);
}

/**
 * Sends contact form via EmailJS.
 * Template should include: from_name, reply_to, subject, message, to_email
 */
export async function sendContactEmail({ name, email, subject, message }) {
  if (!isEmailJsConfigured()) {
    throw new Error(
      "EmailJS is not configured. Add VITE_EMAILJS_* variables to your .env file.",
    );
  }

  const templateParams = {
    from_name: name.trim(),
    reply_to: email.trim(),
    user_email: email.trim(),
    subject: subject.trim(),
    message: message.trim(),
    to_email: personalInfo.email,
  };

  return emailjs.send(SERVICE_ID, TEMPLATE_ID, templateParams, {
    publicKey: PUBLIC_KEY,
  });
}
