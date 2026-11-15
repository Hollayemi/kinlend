"use client";

import { useState, type FormEvent } from "react";
import { Check, Mail, MessageCircle } from "lucide-react";
import { contactTopics } from "@/config/pages";
import { siteConfig, whatsappHref } from "@/config/site";
import { submitLead } from "@/lib/leads";
import { track } from "@/lib/analytics";
import { buttonClasses } from "@/components/ui/button-styles";
import { PrivacyLink } from "@/components/legal/PrivacyLink";
import { CheckField, Honeypot, SelectField, TextAreaField, TextField } from "./fields";

type V = { name: string; phone: string; email: string; topic: string; message: string; consent: boolean; website: string };
const empty: V = { name: "", phone: "", email: "", topic: "", message: "", consent: false, website: "" };
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const PHONE = /^(?:\+?234|0)[789][01]\d{8}$/;
const URGENT = "Report a problem or suspected fraud";

/**
 * General contact form. Needs at least one way to reply (phone or email).
 * Posts to /api/leads; on failure it offers WhatsApp / email with the message
 * written for the visitor. Never says "sent" unless the server accepted it.
 */
export function ContactForm() {
  const [v, setV] = useState<V>(empty);
  const [errors, setErrors] = useState<Partial<Record<keyof V | "reach", string>>>({});
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "failed">("idle");
  const set = <K extends keyof V>(k: K) => (val: V[K]) => {
    setV((p) => ({ ...p, [k]: val }));
    setErrors((p) => ({ ...p, [k]: undefined, ...(k === "phone" || k === "email" ? { reach: undefined } : {}) }));
  };

  const summary = [
    "Hello KINLEND,",
    `Topic: ${v.topic}`,
    `Name: ${v.name}`,
    v.phone && `Phone: ${v.phone}`,
    v.email && `Email: ${v.email}`,
    `Message: ${v.message}`,
  ].filter(Boolean).join("\n");

  const onSubmit = async (e: FormEvent) => {
    e.preventDefault();
    const next: typeof errors = {};
    if (!v.name.trim()) next.name = "Please tell us your name.";
    if (!v.phone.trim() && !v.email.trim()) next.reach = "Give us a phone number or an email so we can reply.";
    if (v.phone.trim() && !PHONE.test(v.phone.replace(/[\s-]/g, ""))) next.phone = "Enter a Nigerian mobile number, like 0803 123 4567.";
    if (v.email.trim() && !EMAIL.test(v.email.trim())) next.email = "That email does not look right.";
    if (!v.topic) next.topic = "Choose what this is about.";
    if (v.message.trim().length < 10) next.message = "Please write a little more, so we can help.";
    if (!v.consent) next.consent = "We need your agreement to contact you.";
    setErrors(next);
    if (Object.keys(next).length) return;

    setStatus("sending");
    track("contact_click", { topic: v.topic });
    const result = await submitLead("contact", { ...v, consent: true });
    setStatus(result === "sent" ? "sent" : "failed");
  };

  if (status === "sent") {
    return (
      <div role="status" className="rounded-2xl border border-neu-200 bg-neu-50 p-8">
        <span className="grid h-10 w-10 place-items-center rounded-full bg-pri-600 text-white"><Check className="h-5 w-5" strokeWidth={3} /></span>
        <h3 className="mt-5 text-2xl font-bold text-neu-900">Thank you. We have your message.</h3>
        <p className="mt-2 max-w-md text-[1rem] leading-relaxed text-neu-600">We will reply using the details you gave us. For anything urgent, message us on WhatsApp as well.</p>
      </div>
    );
  }

  const mail = siteConfig.contact.email;
  return (
    <form onSubmit={onSubmit} noValidate className="relative rounded-2xl border border-neu-200 bg-neu-50 p-6 sm:p-8">
      <Honeypot value={v.website} onChange={set("website")} />
      <div className="grid gap-6 sm:grid-cols-2">
        <TextField className="sm:col-span-2" label="Your name" name="name" value={v.name} onChange={set("name")} autoComplete="name" error={errors.name} />
        <TextField label="Mobile number" name="phone" type="tel" inputMode="tel" value={v.phone} onChange={set("phone")} autoComplete="tel" placeholder="0803 123 4567" error={errors.phone} />
        <TextField label="Email" name="email" type="email" inputMode="email" value={v.email} onChange={set("email")} autoComplete="email" error={errors.email} />
        {errors.reach && <p role="alert" className="-mt-2 text-sm font-medium text-neu-900 sm:col-span-2">{errors.reach}</p>}
        <SelectField className="sm:col-span-2" label="What is this about?" name="topic" value={v.topic} onChange={set("topic")} options={contactTopics} error={errors.topic} />
        {v.topic === URGENT && (
          <p role="note" className="rounded-lg bg-acc-50 px-4 py-3 text-sm leading-relaxed text-acc-900 sm:col-span-2">
            For anything urgent, message us on WhatsApp as well. It is the fastest way to reach us.
          </p>
        )}
        <TextAreaField
          className="sm:col-span-2" label="Your message" name="message" value={v.message} onChange={set("message")} rows={5}
          hint="Please do not include your PIN, loan reference or BVN/NIN." error={errors.message}
        />
      </div>

      <div className="mt-6">
        <CheckField name="consent" checked={v.consent} onChange={set("consent")} error={errors.consent}>
          I agree that KINLEND may contact me about this message. {siteConfig.compliance.ndpa} See our <PrivacyLink />.
        </CheckField>
      </div>

      <div className="mt-7">
        <button type="submit" disabled={status === "sending"} className={buttonClasses({ variant: "primary", size: "lg" })}>
          {status === "sending" ? "Sending…" : "Send message"}
        </button>
      </div>

      {status === "failed" && (
        <div role="alert" className="mt-6 rounded-xl border border-neu-300 bg-white p-5">
          <p className="font-semibold text-neu-900">We could not send this just now.</p>
          <p className="mt-1 text-[0.9375rem] leading-relaxed text-neu-600">Your message is still here. Send it another way and we will pick it up.</p>
          <div className="mt-4 flex flex-col gap-2 sm:flex-row">
            <a href={whatsappHref(summary)} target="_blank" rel="noopener noreferrer" className={buttonClasses({ variant: "secondary", size: "md" })}>
              <MessageCircle className="h-4 w-4" /> Send on WhatsApp
            </a>
            {mail && (
              <a href={`mailto:${mail}?subject=${encodeURIComponent(v.topic || "Message from the website")}&body=${encodeURIComponent(summary)}`} className={buttonClasses({ variant: "secondary", size: "md" })}>
                <Mail className="h-4 w-4" /> Send by email
              </a>
            )}
          </div>
        </div>
      )}
    </form>
  );
}
