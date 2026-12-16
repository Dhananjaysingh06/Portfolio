"use client";

import { useState, type FormEvent } from "react";
import { motion } from "framer-motion";
import {
  Check,
  Copy,
  ExternalLink,
  Github,
  Linkedin,
  Mail,
  Send,
} from "lucide-react";
import { PROFILE } from "@/data/profile";
import { SectionHeading } from "./SectionHeading";

interface FormErrors {
  name?: string;
  email?: string;
  subject?: string;
  message?: string;
}

export function ContactSection() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [errors, setErrors] = useState<FormErrors>({});
  const [copied, setCopied] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [statusNotice, setStatusNotice] = useState<{
    type: "mailto" | "sent" | "error";
    text: string;
  } | null>(null);

  const contactEndpoint = process.env.NEXT_PUBLIC_CONTACT_ENDPOINT;

  const validate = (): FormErrors => {
    const next: FormErrors = {};
    if (name.trim().length < 2) next.name = "Please enter your name.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      next.email = "Please enter a valid email address.";
    }
    if (subject.trim().length < 3) next.subject = "Please enter a subject.";
    if (message.trim().length < 10) {
      next.message = "Please enter a message (at least 10 characters).";
    }
    return next;
  };

  const buildMailtoHref = () => {
    const mailSubject = encodeURIComponent(
      subject.trim() || "Portfolio Inquiry"
    );
    const mailBody = encodeURIComponent(
      `Name: ${name.trim()}\nEmail: ${email.trim()}\n\n${message.trim()}`
    );
    return `mailto:${PROFILE.email}?subject=${mailSubject}&body=${mailBody}`;
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setStatusNotice(null);

    const validation = validate();
    setErrors(validation);
    if (Object.keys(validation).length > 0) return;

    if (!contactEndpoint) {
      const href = buildMailtoHref();
      window.location.href = href;
      setStatusNotice({
        type: "mailto",
        text: `No automated mail server is configured on this static deployment, so your default email client was triggered with a pre-filled draft to ${PROFILE.email}. You can also use the direct email link or Copy Email button.`,
      });
      return;
    }

    setSubmitting(true);
    try {
      const res = await fetch(contactEndpoint, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({ name, email, subject, message }),
      });

      if (!res.ok) {
        throw new Error("Delivery endpoint returned an error.");
      }

      setStatusNotice({
        type: "sent",
        text: "Your message has been delivered successfully. Thank you for reaching out!",
      });
      setName("");
      setEmail("");
      setSubject("");
      setMessage("");
    } catch {
      setStatusNotice({
        type: "error",
        text: `Could not reach the configured form service. Please email directly at ${PROFILE.email}.`,
      });
    } finally {
      setSubmitting(false);
    }
  };

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      // Clipboard blocked fallback
    }
  };

  return (
    <section id="contact" className="relative py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Get In Touch"
          title={PROFILE.contactHeading}
          subtitle={PROFILE.contactMessage}
        />

        <div className="grid gap-8 lg:grid-cols-12">
          {/* Left: Direct Channels */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            className="flex flex-col gap-4 lg:col-span-5"
          >
            <div className="glass-panel rounded-3xl p-6">
              <p className="font-mono text-xs uppercase tracking-wider text-cyan-600 dark:text-cyan-400">
                Direct Email
              </p>
              <a
                href={`mailto:${PROFILE.email}`}
                className="mt-2 block break-all font-display text-lg font-bold text-slate-900 transition-colors hover:text-cyan-500 dark:text-white"
              >
                {PROFILE.email}
              </a>
              <div className="mt-4 flex flex-wrap gap-2.5">
                <button
                  type="button"
                  onClick={copyEmail}
                  className="inline-flex items-center gap-1.5 rounded-xl border border-cyan-500/35 bg-cyan-500/10 px-3.5 py-2 font-mono text-xs font-semibold text-cyan-700 transition-colors hover:bg-cyan-500/20 dark:text-cyan-300"
                >
                  {copied ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-emerald-400" />
                      Copied!
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" />
                      Copy Email
                    </>
                  )}
                </button>
                <a
                  href={`mailto:${PROFILE.email}`}
                  className="inline-flex items-center gap-1.5 rounded-xl border border-slate-300/80 px-3.5 py-2 font-mono text-xs font-semibold text-slate-700 transition-colors hover:border-cyan-400 dark:border-slate-700 dark:text-slate-200"
                >
                  <Mail className="h-3.5 w-3.5" />
                  Open Mail App
                </a>
              </div>
            </div>

            <a
              href={PROFILE.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="glass-panel glass-panel-hover flex items-center justify-between rounded-3xl p-6"
            >
              <div className="flex items-center gap-3.5">
                <div className="flex h-11 w-11 items-center justify-center rounded-2xl border border-blue-500/30 bg-blue-500/10 text-blue-500">
                  <Linkedin className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="font-display text-base font-bold text-slate-900 dark:text-white">
                    LinkedIn
                  </h3>
                  <p className="font-mono text-xs text-slate-500 dark:text-slate-400">
                    Connect professionally
                  </p>
                </div>
              </div>
              <ExternalLink className="h-4 w-4 text-slate-400" />
            </a>

            <a
              href={PROFILE.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="glass-panel glass-panel-hover flex items-center justify-between rounded-3xl p-6"
            >
              <div className="flex items-center gap-3.5">
                <div className="flex h-11 w-11 items-center justify-center rounded-2xl border border-cyan-500/30 bg-cyan-500/10 text-cyan-500">
                  <Github className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="font-display text-base font-bold text-slate-900 dark:text-white">
                    GitHub
                  </h3>
                  <p className="font-mono text-xs text-slate-500 dark:text-slate-400">
                    @{PROFILE.githubUsername}
                  </p>
                </div>
              </div>
              <ExternalLink className="h-4 w-4 text-slate-400" />
            </a>
          </motion.div>

          {/* Right: Validated Contact Form */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ delay: 0.08 }}
            className="glass-panel rounded-3xl p-6 sm:p-8 lg:col-span-7"
          >
            <form onSubmit={handleSubmit} noValidate className="space-y-4">
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="mb-1.5 block font-mono text-xs text-slate-700 dark:text-slate-300"
                  >
                    Name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Your name"
                    className="w-full rounded-xl border border-slate-300/80 bg-white/80 px-4 py-2.5 text-sm text-slate-900 placeholder-slate-400 focus:border-cyan-400 focus:outline-none dark:border-slate-700 dark:bg-slate-900/70 dark:text-white"
                  />
                  {errors.name && (
                    <p className="mt-1 font-mono text-xs text-rose-500">
                      {errors.name}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="mb-1.5 block font-mono text-xs text-slate-700 dark:text-slate-300"
                  >
                    Email
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@company.com"
                    className="w-full rounded-xl border border-slate-300/80 bg-white/80 px-4 py-2.5 text-sm text-slate-900 placeholder-slate-400 focus:border-cyan-400 focus:outline-none dark:border-slate-700 dark:bg-slate-900/70 dark:text-white"
                  />
                  {errors.email && (
                    <p className="mt-1 font-mono text-xs text-rose-500">
                      {errors.email}
                    </p>
                  )}
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-subject"
                  className="mb-1.5 block font-mono text-xs text-slate-700 dark:text-slate-300"
                >
                  Subject
                </label>
                <input
                  id="contact-subject"
                  type="text"
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  placeholder="AI/ML Opportunity · Software Engineering · Collaboration"
                  className="w-full rounded-xl border border-slate-300/80 bg-white/80 px-4 py-2.5 text-sm text-slate-900 placeholder-slate-400 focus:border-cyan-400 focus:outline-none dark:border-slate-700 dark:bg-slate-900/70 dark:text-white"
                />
                {errors.subject && (
                  <p className="mt-1 font-mono text-xs text-rose-500">
                    {errors.subject}
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="mb-1.5 block font-mono text-xs text-slate-700 dark:text-slate-300"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  rows={5}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Tell me about the role, project, or collaboration..."
                  className="w-full rounded-xl border border-slate-300/80 bg-white/80 px-4 py-2.5 text-sm text-slate-900 placeholder-slate-400 focus:border-cyan-400 focus:outline-none dark:border-slate-700 dark:bg-slate-900/70 dark:text-white"
                />
                {errors.message && (
                  <p className="mt-1 font-mono text-xs text-rose-500">
                    {errors.message}
                  </p>
                )}
              </div>

              {statusNotice && (
                <div
                  role="status"
                  className={`rounded-2xl border p-4 text-xs leading-relaxed ${
                    statusNotice.type === "sent"
                      ? "border-emerald-500/40 bg-emerald-500/10 text-emerald-700 dark:text-emerald-300"
                      : statusNotice.type === "error"
                        ? "border-rose-500/40 bg-rose-500/10 text-rose-700 dark:text-rose-300"
                        : "border-cyan-500/40 bg-cyan-500/10 text-cyan-800 dark:text-cyan-200"
                  }`}
                >
                  <p>{statusNotice.text}</p>
                  {statusNotice.type !== "sent" && (
                    <a
                      href={buildMailtoHref()}
                      className="mt-2 inline-flex items-center gap-1.5 font-mono font-semibold underline"
                    >
                      <Mail className="h-3.5 w-3.5" />
                      Compose Email to {PROFILE.email}
                    </a>
                  )}
                </div>
              )}

              <button
                type="submit"
                disabled={submitting}
                className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 via-cyan-500 to-violet-600 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-blue-500/25 transition-all hover:brightness-110 disabled:opacity-60 sm:w-auto"
              >
                <Send className="h-4 w-4" />
                {submitting ? "Sending..." : "Send Message"}
              </button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
