import { useState } from "react";
import { motion } from "framer-motion";
import {
  FaGithub,
  FaLinkedinIn,
  FaEnvelope,
  FaPhone,
} from "react-icons/fa";
import { HiPaperAirplane } from "react-icons/hi";
import { personalInfo } from "../../data/portfolioData";
import { sendContactEmail, isEmailJsConfigured } from "../../services/emailService";
import { validateContactForm } from "../../utils/formValidation";
import SectionHeading from "../ui/SectionHeading";
import GlassCard from "../ui/GlassCard";
import Button from "../ui/Button";
import FormNotification from "../ui/FormNotification";
import ExternalLink from "../ui/ExternalLink";

const initialForm = {
  name: "",
  email: "",
  subject: "",
  message: "",
};

export default function Contact() {
  const [formState, setFormState] = useState(initialForm);
  const [fieldErrors, setFieldErrors] = useState({});
  const [status, setStatus] = useState("idle");
  const [notification, setNotification] = useState({ type: "info", message: "" });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormState((prev) => ({ ...prev, [name]: value }));
    if (fieldErrors[name]) {
      setFieldErrors((prev) => {
        const next = { ...prev };
        delete next[name];
        return next;
      });
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setNotification({ type: "info", message: "" });

    const validation = validateContactForm(formState);
    if (!validation.isValid) {
      setFieldErrors(validation.errors);
      setNotification({
        type: "error",
        message: "Please fix the highlighted fields and try again.",
      });
      return;
    }

    if (!isEmailJsConfigured()) {
      setNotification({
        type: "error",
        message:
          "Email service is not configured yet. See EMAILJS_SETUP.md in the project root to connect your inbox.",
      });
      return;
    }

    setStatus("loading");
    try {
      await sendContactEmail(formState);
      setFormState(initialForm);
      setFieldErrors({});
      setNotification({
        type: "success",
        message: "Message sent successfully! I will get back to you soon.",
      });
    } catch (err) {
      console.error("Contact form error:", err);
      setNotification({
        type: "error",
        message:
          "Failed to send your message. Please try again or email me at " +
          personalInfo.email,
      });
    } finally {
      setStatus("idle");
    }
  };

  const contactLinks = [
    {
      icon: FaEnvelope,
      label: "Email",
      value: personalInfo.email,
      href: `mailto:${personalInfo.email}`,
      external: false,
    },
    {
      icon: FaPhone,
      label: "Phone",
      value: personalInfo.phone,
      href: `tel:+91${personalInfo.phone}`,
      external: false,
    },
    {
      icon: FaLinkedinIn,
      label: "LinkedIn",
      value: personalInfo.linkedinDisplay,
      href: personalInfo.linkedin,
      external: true,
    },
    {
      icon: FaGithub,
      label: "GitHub",
      value: personalInfo.githubDisplay,
      href: personalInfo.github,
      external: true,
    },
  ];

  const inputClass = (field) =>
    `w-full rounded-xl border bg-slate-900/50 px-4 py-3 text-sm text-white placeholder-slate-600 outline-none transition-colors focus:ring-1 ${
      fieldErrors[field]
        ? "border-red-500/50 focus:border-red-500/50 focus:ring-red-500/30"
        : "border-slate-700/50 focus:border-blue-500/50 focus:ring-blue-500/30"
    }`;

  return (
    <section id="contact" className="relative py-24 sm:py-32">
      <div className="section-container">
        <SectionHeading
          label="Contact"
          title="Let's Connect"
          subtitle="Open to software engineering and full-stack development internship opportunities"
        />

        <div className="grid gap-8 lg:grid-cols-5">
          <motion.div
            className="lg:col-span-2"
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <GlassCard className="h-full p-6 sm:p-8" hover={false}>
              <h3 className="text-lg font-semibold text-white">Get in Touch</h3>
              <p className="mt-3 text-sm leading-relaxed text-slate-400">
                Whether you&apos;re a recruiter, mentor, or collaborator—I&apos;d
                love to hear from you. Reach out for internships, projects, or
                technical discussions.
              </p>
              <ul className="mt-8 space-y-4">
                {contactLinks.map((link) => (
                  <li key={link.label}>
                    <ExternalLink
                      href={link.href}
                      openExternalInNewTab={link.external}
                      className="group flex items-center gap-4 rounded-xl border border-transparent p-3 transition-colors hover:border-blue-500/20 hover:bg-white/5"
                    >
                      <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-blue-500/10 text-blue-400 transition-colors group-hover:bg-blue-500/20">
                        <link.icon size={18} />
                      </span>
                      <div>
                        <p className="text-xs text-slate-500">{link.label}</p>
                        <p className="text-sm font-medium text-slate-200">
                          {link.value}
                        </p>
                      </div>
                    </ExternalLink>
                  </li>
                ))}
              </ul>
            </GlassCard>
          </motion.div>

          <motion.div
            className="lg:col-span-3"
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <GlassCard className="p-6 sm:p-8" hover={false}>
              {!isEmailJsConfigured() && (
                <div className="mb-5">
                  <FormNotification
                    type="info"
                    message="Contact form delivery requires EmailJS setup. Follow EMAILJS_SETUP.md to receive messages in your inbox."
                  />
                </div>
              )}

              <form onSubmit={handleSubmit} className="space-y-5" noValidate>
                {notification.message && (
                  <FormNotification
                    type={notification.type}
                    message={notification.message}
                    onDismiss={() =>
                      setNotification({ type: "info", message: "" })
                    }
                  />
                )}

                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="name"
                      className="mb-2 block text-xs font-medium text-slate-400"
                    >
                      Your Name <span className="text-red-400">*</span>
                    </label>
                    <input
                      id="name"
                      name="name"
                      type="text"
                      autoComplete="name"
                      required
                      value={formState.name}
                      onChange={handleChange}
                      className={inputClass("name")}
                      placeholder="Your name"
                      aria-invalid={Boolean(fieldErrors.name)}
                      aria-describedby={fieldErrors.name ? "name-error" : undefined}
                    />
                    {fieldErrors.name && (
                      <p id="name-error" className="mt-1 text-xs text-red-400">
                        {fieldErrors.name}
                      </p>
                    )}
                  </div>
                  <div>
                    <label
                      htmlFor="email"
                      className="mb-2 block text-xs font-medium text-slate-400"
                    >
                      Your Email <span className="text-red-400">*</span>
                    </label>
                    <input
                      id="email"
                      name="email"
                      type="email"
                      autoComplete="email"
                      required
                      value={formState.email}
                      onChange={handleChange}
                      className={inputClass("email")}
                      placeholder="you@email.com"
                      aria-invalid={Boolean(fieldErrors.email)}
                      aria-describedby={
                        fieldErrors.email ? "email-error" : undefined
                      }
                    />
                    {fieldErrors.email && (
                      <p id="email-error" className="mt-1 text-xs text-red-400">
                        {fieldErrors.email}
                      </p>
                    )}
                  </div>
                </div>
                <div>
                  <label
                    htmlFor="subject"
                    className="mb-2 block text-xs font-medium text-slate-400"
                  >
                    Subject <span className="text-red-400">*</span>
                  </label>
                  <input
                    id="subject"
                    name="subject"
                    type="text"
                    required
                    value={formState.subject}
                    onChange={handleChange}
                    className={inputClass("subject")}
                    placeholder="Internship inquiry"
                    aria-invalid={Boolean(fieldErrors.subject)}
                    aria-describedby={
                      fieldErrors.subject ? "subject-error" : undefined
                    }
                  />
                  {fieldErrors.subject && (
                    <p id="subject-error" className="mt-1 text-xs text-red-400">
                      {fieldErrors.subject}
                    </p>
                  )}
                </div>
                <div>
                  <label
                    htmlFor="message"
                    className="mb-2 block text-xs font-medium text-slate-400"
                  >
                    Message <span className="text-red-400">*</span>
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    required
                    rows={5}
                    value={formState.message}
                    onChange={handleChange}
                    className={inputClass("message")}
                    placeholder="Tell me about the opportunity..."
                    aria-invalid={Boolean(fieldErrors.message)}
                    aria-describedby={
                      fieldErrors.message ? "message-error" : undefined
                    }
                  />
                  {fieldErrors.message && (
                    <p id="message-error" className="mt-1 text-xs text-red-400">
                      {fieldErrors.message}
                    </p>
                  )}
                </div>
                <Button
                  type="submit"
                  variant="primary"
                  className="w-full sm:w-auto"
                  disabled={status === "loading"}
                >
                  <HiPaperAirplane size={18} />
                  {status === "loading" ? "Sending…" : "Send Message"}
                </Button>
              </form>
            </GlassCard>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
