"use client";

import { useState, type FormEvent } from "react";
import {
  ArrowUpRight,
  Check,
  Copy,
  Github,
  Linkedin,
  Mail,
  Send,
} from "lucide-react";
import { contactData } from "@/data/portfolio";
import { InkButton } from "@/components/ui/InkButton";
import { MangaPanel } from "@/components/ui/MangaPanel";
import { SectionHeading } from "@/components/ui/SectionHeading";

interface FormValues {
  name: string;
  email: string;
  message: string;
}

interface FormErrors {
  name?: string;
  email?: string;
  message?: string;
}

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function Contact() {
  const { sectionNumber, sectionTitle, intro, links } = contactData;

  const [copied, setCopied] = useState(false);
  const [values, setValues] = useState<FormValues>({
    name: "",
    email: "",
    message: "",
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [statusMessage, setStatusMessage] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(links.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  };

  const validate = (form: FormValues): FormErrors => {
    const nextErrors: FormErrors = {};
    if (form.name.trim().length < 2) {
      nextErrors.name = "Please enter your name (at least 2 characters).";
    }
    if (!EMAIL_PATTERN.test(form.email.trim())) {
      nextErrors.email = "Please enter a valid email address.";
    }
    if (form.message.trim().length < 10) {
      nextErrors.message = "Please enter a message (at least 10 characters).";
    }
    return nextErrors;
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setStatusMessage(null);

    const validationErrors = validate(values);
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) {
      return;
    }

    setSubmitting(true);

    // Structured submission handler: swap this block with a POST to /api/contact (e.g., Resend) later.
    const subject = encodeURIComponent(`Portfolio Inquiry from ${values.name.trim()}`);
    const body = encodeURIComponent(
      `Name: ${values.name.trim()}\nEmail: ${values.email.trim()}\n\n${values.message.trim()}`
    );
    const mailtoHref = `mailto:${links.email}?subject=${subject}&body=${body}`;

    window.location.href = mailtoHref;

    setSubmitting(false);
    setStatusMessage(
      `Opening your email client to send a message to ${links.email}.`
    );
    setValues({ name: "", email: "", message: "" });
  };

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="py-14 md:py-16 max-md:py-10 max-md:scroll-mt-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          number={sectionNumber}
          title={sectionTitle}
          subtitle={intro}
          id="contact-heading"
        />

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Left Column — Direct Links */}
          <div className="lg:col-span-5 space-y-5">
            <MangaPanel className="bg-halftone p-6 max-md:p-4">
              <h3 className="font-mono text-xs font-bold uppercase tracking-widest text-[#68665E]">
                DIRECT CHANNELS
              </h3>

              <div className="mt-5 space-y-4">
                {/* GitHub */}
                <a
                  href={links.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center justify-between gap-3 border-2 border-[#111111] bg-white bg-halftone p-4 max-md:p-3 shadow-ink-sm transition-[transform,box-shadow,background-color] duration-150 hover:-translate-x-0.5 hover:-translate-y-0.5 hover:bg-[#EFECE4] hover:shadow-ink motion-reduce:hover:translate-x-0 motion-reduce:hover:translate-y-0"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center border-2 border-[#111111] bg-[#111111] text-white">
                      <Github className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <div className="min-w-0">
                      <p className="font-mono text-[11px] max-md:text-xs font-bold uppercase tracking-widest text-[#68665E]">
                        GITHUB
                      </p>
                      <p className="truncate max-md:overflow-visible max-md:whitespace-normal max-md:break-all text-sm font-bold text-[#111111]">
                        {links.githubLabel}
                      </p>
                    </div>
                  </div>
                  <ArrowUpRight
                    className="h-4 w-4 shrink-0 text-[#111111] transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 motion-reduce:group-hover:translate-x-0 motion-reduce:group-hover:translate-y-0"
                    aria-hidden="true"
                  />
                </a>

                {/* LinkedIn */}
                <a
                  href={links.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center justify-between gap-3 border-2 border-[#111111] bg-white bg-halftone p-4 max-md:p-3 shadow-ink-sm transition-[transform,box-shadow,background-color] duration-150 hover:-translate-x-0.5 hover:-translate-y-0.5 hover:bg-[#EFECE4] hover:shadow-ink motion-reduce:hover:translate-x-0 motion-reduce:hover:translate-y-0"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center border-2 border-[#111111] bg-[#0077B6] text-white">
                      <Linkedin className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <div className="min-w-0">
                      <p className="font-mono text-[11px] max-md:text-xs font-bold uppercase tracking-widest text-[#68665E]">
                        LINKEDIN
                      </p>
                      <p className="truncate max-md:overflow-visible max-md:whitespace-normal max-md:break-all text-sm font-bold text-[#111111]">
                        {links.linkedinLabel}
                      </p>
                    </div>
                  </div>
                  <ArrowUpRight
                    className="h-4 w-4 shrink-0 text-[#111111] transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 motion-reduce:group-hover:translate-x-0 motion-reduce:group-hover:translate-y-0"
                    aria-hidden="true"
                  />
                </a>

                {/* Email with Copy Button */}
                <div className="border-2 border-[#111111] bg-white bg-halftone p-4 max-md:p-3 shadow-ink-sm">
                  <div className="flex items-center gap-3 min-w-0">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center border-2 border-[#111111] bg-[#E60039] text-white">
                      <Mail className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <div className="min-w-0 flex-1">
                      <p className="font-mono text-[11px] max-md:text-xs font-bold uppercase tracking-widest text-[#68665E]">
                        EMAIL
                      </p>
                      <a
                        href={`mailto:${links.email}`}
                        className="block truncate max-md:overflow-visible max-md:whitespace-normal max-md:break-all text-sm font-bold text-[#111111] hover:text-[#E60039]"
                      >
                        {links.email}
                      </a>
                    </div>
                  </div>

                  <div className="mt-3 flex flex-wrap items-center justify-between gap-3 border-t border-[#111111]/15 pt-3">
                    <button
                      type="button"
                      onClick={handleCopyEmail}
                      className="inline-flex shrink-0 max-md:min-h-11 items-center gap-1.5 border-2 border-[#111111] bg-[#EFECE4] px-3 py-1.5 font-mono text-xs font-bold uppercase tracking-wider text-[#111111] shadow-[3px_3px_0_#111111] transition-[transform,box-shadow,background-color] duration-150 hover:bg-white active:translate-x-0.5 active:translate-y-0.5 active:shadow-none cursor-pointer motion-reduce:active:translate-x-0 motion-reduce:active:translate-y-0"
                    >
                      {copied ? (
                        <>
                          <Check
                            className="h-3.5 w-3.5 text-[#16A34A]"
                            aria-hidden="true"
                          />
                          <span>Copied</span>
                        </>
                      ) : (
                        <>
                          <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>Copy Email</span>
                        </>
                      )}
                    </button>

                    <span
                      role="status"
                      aria-live="polite"
                      className="font-mono text-xs font-bold text-[#16A34A]"
                    >
                      {copied ? "Copied to clipboard" : ""}
                    </span>
                  </div>
                </div>
              </div>
            </MangaPanel>
          </div>

          {/* Right Column — Contact Form */}
          <div className="lg:col-span-7">
            <MangaPanel className="p-6 sm:p-8 max-md:p-4!">
              <h3 className="font-mono text-xs font-bold uppercase tracking-widest text-[#68665E]">
                SEND A MESSAGE
              </h3>

              <form onSubmit={handleSubmit} noValidate className="mt-5 space-y-5">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block font-mono text-xs font-bold uppercase tracking-wider text-[#111111]"
                  >
                    Name
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    autoComplete="name"
                    required
                    value={values.name}
                    onChange={(e) => {
                      setValues((prev) => ({ ...prev, name: e.target.value }));
                      if (errors.name) {
                        setErrors((prev) => ({ ...prev, name: undefined }));
                      }
                    }}
                    aria-invalid={Boolean(errors.name)}
                    aria-describedby={errors.name ? "contact-name-error" : undefined}
                    placeholder="Your name"
                    className="mt-2 w-full border-2 border-[#111111] bg-[#F6F4EE] px-4 py-3 text-base text-[#111111] placeholder:text-[#68665E] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#E60039]"
                  />
                  {errors.name && (
                    <p
                      id="contact-name-error"
                      className="mt-1.5 font-mono text-xs font-semibold text-[#E60039]"
                    >
                      {errors.name}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="block font-mono text-xs font-bold uppercase tracking-wider text-[#111111]"
                  >
                    Email
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    required
                    value={values.email}
                    onChange={(e) => {
                      setValues((prev) => ({ ...prev, email: e.target.value }));
                      if (errors.email) {
                        setErrors((prev) => ({ ...prev, email: undefined }));
                      }
                    }}
                    aria-invalid={Boolean(errors.email)}
                    aria-describedby={
                      errors.email ? "contact-email-error" : undefined
                    }
                    placeholder="you@example.com"
                    className="mt-2 w-full border-2 border-[#111111] bg-[#F6F4EE] px-4 py-3 text-base text-[#111111] placeholder:text-[#68665E] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#E60039]"
                  />
                  {errors.email && (
                    <p
                      id="contact-email-error"
                      className="mt-1.5 font-mono text-xs font-semibold text-[#E60039]"
                    >
                      {errors.email}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="block font-mono text-xs font-bold uppercase tracking-wider text-[#111111]"
                  >
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    name="message"
                    rows={2}
                    required
                    value={values.message}
                    onChange={(e) => {
                      setValues((prev) => ({ ...prev, message: e.target.value }));
                      if (errors.message) {
                        setErrors((prev) => ({ ...prev, message: undefined }));
                      }
                    }}
                    aria-invalid={Boolean(errors.message)}
                    aria-describedby={
                      errors.message ? "contact-message-error" : undefined
                    }
                    placeholder="Tell me about your project or opportunity..."
                    className="mt-2 w-full resize-y border-2 border-[#111111] bg-[#F6F4EE] px-4 py-2 max-md:py-3 max-md:min-h-32 text-base text-[#111111] placeholder:text-[#68665E] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#E60039]"
                  />
                  {errors.message && (
                    <p
                      id="contact-message-error"
                      className="mt-1.5 font-mono text-xs font-semibold text-[#E60039]"
                    >
                      {errors.message}
                    </p>
                  )}
                </div>

                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 pt-1 max-md:flex-col! max-md:items-stretch!">
                  <InkButton
                    type="submit"
                    variant="primary"
                    disabled={submitting}
                    className="max-md:w-full max-md:min-h-12"
                  >
                    <Send className="h-4 w-4" aria-hidden="true" />
                    <span>{submitting ? "Sending..." : "Send Message"}</span>
                  </InkButton>

                  <span className="font-mono text-[11px] max-md:text-xs uppercase tracking-wider text-[#68665E] max-md:block max-md:text-center">
                    Opens default email client
                  </span>
                </div>

                {statusMessage && (
                  <div
                    role="status"
                    aria-live="polite"
                    className="border-2 border-[#111111] bg-[#EFECE4] px-4 py-3 font-mono text-xs font-semibold text-[#16A34A]"
                  >
                    {statusMessage}
                  </div>
                )}
              </form>
            </MangaPanel>
          </div>
        </div>
      </div>
    </section>
  );
}
