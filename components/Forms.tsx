"use client";

import { useState } from "react";
import { firm, type Locale } from "@/lib/site";

type Errors = Record<string, string>;

export type ContactFormCopy = {
  formName: string;
  formEmail: string;
  formPhone: string;
  formSubject: string;
  formMessage: string;
  formSend: string;
  formSent: string;
  formFallback: string;
  formRequired: string;
  formEmailInvalid: string;
};

export type ApplyFormCopy = ContactFormCopy & {
  applyRole: string;
  applyRoles: readonly string[];
  applyMotivation: string;
  applyNote: string;
  applySend: string;
};

function validEmail(value: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
}

export function ContactForm({ copy }: { copy: ContactFormCopy }) {
  const [errors, setErrors] = useState<Errors>({});
  const [sent, setSent] = useState(false);

  function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    if (String(data.get("company") || "")) return;
    const name = String(data.get("name") || "").trim();
    const email = String(data.get("email") || "").trim();
    const phone = String(data.get("phone") || "").trim();
    const subject = String(data.get("subject") || "").trim();
    const message = String(data.get("message") || "").trim();
    const next: Errors = {};
    if (!name) next.name = copy.formRequired;
    if (!email || !validEmail(email)) next.email = copy.formEmailInvalid;
    if (!phone) next.phone = copy.formRequired;
    if (!subject) next.subject = copy.formRequired;
    if (!message) next.message = copy.formRequired;
    setErrors(next);
    if (Object.keys(next).length) return;
    const body = [
      `${copy.formName}: ${name}`,
      `${copy.formEmail}: ${email}`,
      `${copy.formPhone}: ${phone}`,
      "",
      message,
    ].join("\n");
    window.location.href = `mailto:${firm.emails.general}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    setSent(true);
  }

  return (
    <form onSubmit={onSubmit} noValidate>
      <div className="hp" aria-hidden="true">
        <label>
          Company
          <input name="company" tabIndex={-1} autoComplete="off" />
        </label>
      </div>
      <div className="form-row">
        <Field label={copy.formName} name="name" error={errors.name} />
        <Field label={copy.formEmail} name="email" type="email" error={errors.email} />
      </div>
      <div className="form-row">
        <Field label={copy.formPhone} name="phone" type="tel" error={errors.phone} />
        <Field label={copy.formSubject} name="subject" error={errors.subject} />
      </div>
      <Field label={copy.formMessage} name="message" textarea error={errors.message} />
      <button className="btn btn-solid" type="submit">
        {copy.formSend}
      </button>
      {sent ? (
        <p className="success">
          {copy.formSent} {copy.formFallback} <a href={`mailto:${firm.emails.general}`}>{firm.emails.general}</a>.
        </p>
      ) : null}
    </form>
  );
}

export function ApplyForm({ locale, copy }: { locale: Locale; copy: ApplyFormCopy }) {
  const [errors, setErrors] = useState<Errors>({});
  const [sent, setSent] = useState(false);

  function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    if (String(data.get("company") || "")) return;
    const name = String(data.get("name") || "").trim();
    const email = String(data.get("email") || "").trim();
    const phone = String(data.get("phone") || "").trim();
    const role = String(data.get("role") || "").trim();
    const message = String(data.get("message") || "").trim();
    const next: Errors = {};
    if (!name) next.name = copy.formRequired;
    if (!email || !validEmail(email)) next.email = copy.formEmailInvalid;
    if (!phone) next.phone = copy.formRequired;
    if (!role) next.role = copy.formRequired;
    if (!message) next.message = copy.formRequired;
    setErrors(next);
    if (Object.keys(next).length) return;
    const subject = locale === "fr" ? `Candidature — ${role}` : `Application — ${role}`;
    const body = [
      `${copy.formName}: ${name}`,
      `${copy.formEmail}: ${email}`,
      `${copy.formPhone}: ${phone}`,
      `${copy.applyRole}: ${role}`,
      "",
      message,
      "",
      copy.applyNote,
    ].join("\n");
    window.location.href = `mailto:${firm.emails.general}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    setSent(true);
  }

  return (
    <form onSubmit={onSubmit} noValidate>
      <div className="hp" aria-hidden="true">
        <label>
          Company
          <input name="company" tabIndex={-1} autoComplete="off" />
        </label>
      </div>
      <div className="form-row">
        <Field label={copy.formName} name="name" error={errors.name} />
        <Field label={copy.formEmail} name="email" type="email" error={errors.email} />
      </div>
      <div className="form-row">
        <Field label={copy.formPhone} name="phone" type="tel" error={errors.phone} />
        <label>
          {copy.applyRole}
          <select name="role" defaultValue="">
            <option value="" disabled>
              —
            </option>
            {copy.applyRoles.map((role) => (
              <option key={role}>{role}</option>
            ))}
          </select>
          {errors.role ? <span className="error">{errors.role}</span> : null}
        </label>
      </div>
      <Field label={copy.applyMotivation} name="message" textarea error={errors.message} />
      <p className="note">{copy.applyNote}</p>
      <button className="btn btn-solid" type="submit">
        {copy.applySend}
      </button>
      {sent ? (
        <p className="success">
          {copy.formSent} {copy.formFallback} <a href={`mailto:${firm.emails.general}`}>{firm.emails.general}</a>.
        </p>
      ) : null}
    </form>
  );
}

function Field({
  label,
  name,
  type = "text",
  textarea,
  error,
}: {
  label: string;
  name: string;
  type?: string;
  textarea?: boolean;
  error?: string;
}) {
  return (
    <label>
      {label}
      {textarea ? <textarea name={name} /> : <input name={name} type={type} />}
      {error ? <span className="error">{error}</span> : null}
    </label>
  );
}
