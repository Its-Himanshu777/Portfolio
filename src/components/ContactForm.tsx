"use client";

import { useEffect, useRef, useState } from "react";
import { AlertCircle, Loader2, MailPlus } from "lucide-react";
import { LottiePlayer } from "@/components/LottiePlayer";
import { successCheckAnimation } from "@/data/animations/lottieAnimations";
import { getApiErrorMessage, sendContactMessage } from "@/lib/apiClient";
import { validateContactPayload, type ContactPayload } from "@/lib/validation";

const initialFormState: ContactPayload = {
  name: "",
  email: "",
  subject: "",
  message: "",
  website: "",
};

export function ContactForm() {
  const [form, setForm] = useState<ContactPayload>(initialFormState);
  const [fieldErrors, setFieldErrors] = useState<
    Partial<Record<keyof ContactPayload, string>>
  >({});
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [feedback, setFeedback] = useState<string>("");
  const [deliveryMode, setDeliveryMode] = useState<"smtp" | "preview" | null>(null);

  const abortRef = useRef<AbortController | null>(null);

  useEffect(() => {
    return () => {
      abortRef.current?.abort();
    };
  }, []);

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const validation = validateContactPayload(form);
    if (!validation.valid) {
      setFieldErrors(validation.errors);
      setStatus("error");
      setFeedback("Please fix the highlighted fields before sending.");
      return;
    }

    setFieldErrors({});
    setStatus("submitting");
    setFeedback("");

    abortRef.current?.abort();
    const controller = new AbortController();
    abortRef.current = controller;

    try {
      const response = await sendContactMessage(
        {
          ...validation.sanitized,
          website: form.website,
        },
        controller.signal
      );

      setStatus("success");
      setDeliveryMode(response.mode);
      setFeedback(response.message);
      setForm(initialFormState);
    } catch (error) {
      setStatus("error");
      setFeedback(getApiErrorMessage(error));
    }
  }

  function updateField<K extends keyof ContactPayload>(key: K, value: ContactPayload[K]) {
    setForm((prev) => ({ ...prev, [key]: value }));
    if (fieldErrors[key]) {
      setFieldErrors((prev) => ({ ...prev, [key]: undefined }));
    }
  }

  if (status === "success") {
    return (
      <div className="flex flex-col items-center justify-center rounded-lg border border-[#464c6a] bg-[#0d1224] p-8 text-center">
        <LottiePlayer
          animationData={successCheckAnimation}
          loop={false}
          className="h-28 w-28"
          ariaLabel="Message sent confirmation animation"
        />
        <h3 className="mt-2 font-display text-2xl font-bold text-white">
          Message Delivered
        </h3>
        <p className="mt-2 max-w-md text-sm leading-relaxed text-[#d3d8e8]">
          {feedback}
        </p>
        {deliveryMode && (
          <span className="mt-3 rounded-md border border-[#16f2b3]/40 bg-[#16f2b3]/10 px-3 py-1 font-mono text-xs text-[#16f2b3]">
            Nodemailer Mode: {deliveryMode.toUpperCase()}
          </span>
        )}
        <button
          type="button"
          onClick={() => {
            setStatus("idle");
            setFeedback("");
            setDeliveryMode(null);
          }}
          className="sass-gradient-cta mt-6 rounded-full px-6 py-2.5 text-xs font-semibold uppercase tracking-wider text-white"
        >
          Send Another Message
        </button>
      </div>
    );
  }

  return (
    <div className="rounded-lg border border-[#464c6a] bg-[#0d1224] p-4 text-white lg:p-6">
      <p className="text-sm leading-relaxed text-[#d3d8e8]">
        If you have any questions or concerns, please don&apos;t hesitate to contact me.
        I am open to any work opportunities that align with my skills and interests.
      </p>

      <form onSubmit={handleSubmit} noValidate className="mt-6 flex flex-col gap-4">
        {/* Honeypot field hidden from human users */}
        <div className="hidden" aria-hidden="true">
          <label htmlFor="website">Website</label>
          <input
            id="website"
            name="website"
            type="text"
            tabIndex={-1}
            autoComplete="off"
            value={form.website}
            onChange={(e) => updateField("website", e.target.value)}
          />
        </div>

        <div className="flex flex-col gap-1.5">
          <label htmlFor="contact-name" className="text-sm text-slate-200">
            Your Name:
          </label>
          <input
            id="contact-name"
            name="name"
            type="text"
            required
            placeholder="Alex Rivera"
            value={form.name}
            onChange={(e) => updateField("name", e.target.value)}
            className="w-full rounded-md border border-[#353a52] bg-[#10172d] px-3 py-2 text-sm text-white outline-none transition-all duration-300 focus:border-[#16f2b3]"
          />
          {fieldErrors.name && (
            <p className="text-xs text-pink-400">{fieldErrors.name}</p>
          )}
        </div>

        <div className="flex flex-col gap-1.5">
          <label htmlFor="contact-email" className="text-sm text-slate-200">
            Your Email:
          </label>
          <input
            id="contact-email"
            name="email"
            type="email"
            required
            placeholder="alex@company.com"
            value={form.email}
            onChange={(e) => updateField("email", e.target.value)}
            className="w-full rounded-md border border-[#353a52] bg-[#10172d] px-3 py-2 text-sm text-white outline-none transition-all duration-300 focus:border-[#16f2b3]"
          />
          {fieldErrors.email && (
            <p className="text-xs text-pink-400">{fieldErrors.email}</p>
          )}
        </div>

        <div className="flex flex-col gap-1.5">
          <label htmlFor="contact-subject" className="text-sm text-slate-200">
            Subject:
          </label>
          <input
            id="contact-subject"
            name="subject"
            type="text"
            required
            placeholder="Full-Stack Project / Opportunity"
            value={form.subject}
            onChange={(e) => updateField("subject", e.target.value)}
            className="w-full rounded-md border border-[#353a52] bg-[#10172d] px-3 py-2 text-sm text-white outline-none transition-all duration-300 focus:border-[#16f2b3]"
          />
          {fieldErrors.subject && (
            <p className="text-xs text-pink-400">{fieldErrors.subject}</p>
          )}
        </div>

        <div className="flex flex-col gap-1.5">
          <label htmlFor="contact-message" className="text-sm text-slate-200">
            Your Message:
          </label>
          <textarea
            id="contact-message"
            name="message"
            rows={4}
            required
            placeholder="Tell me about your project or role..."
            value={form.message}
            onChange={(e) => updateField("message", e.target.value)}
            className="w-full rounded-md border border-[#353a52] bg-[#10172d] px-3 py-2 text-sm text-white outline-none transition-all duration-300 focus:border-[#16f2b3]"
          />
          {fieldErrors.message && (
            <p className="text-xs text-pink-400">{fieldErrors.message}</p>
          )}
        </div>

        {status === "error" && feedback && (
          <div
            role="alert"
            className="flex items-start gap-2 rounded-md border border-pink-500/40 bg-pink-500/10 p-3 text-xs text-pink-200"
          >
            <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-pink-400" aria-hidden="true" />
            <span>{feedback}</span>
          </div>
        )}

        <div className="mt-2 flex flex-col items-center gap-3">
          <button
            type="submit"
            disabled={status === "submitting"}
            className="sass-gradient-cta flex items-center gap-2 rounded-full px-8 py-3 text-xs font-semibold uppercase tracking-wider text-white transition-all duration-200 hover:gap-3 disabled:cursor-not-allowed disabled:opacity-60 md:px-10 md:py-3.5 md:text-sm"
          >
            {status === "submitting" ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                <span>Sending...</span>
              </>
            ) : (
              <>
                <span>Send Message</span>
                <MailPlus className="h-4 w-4" aria-hidden="true" />
              </>
            )}
          </button>
          <span className="font-mono text-[11px] text-slate-400">
            Axios → /api/contact → Nodemailer
          </span>
        </div>
      </form>
    </div>
  );
}
