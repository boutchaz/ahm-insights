"use client";

import { useState } from "react";
import { t } from "@/lib/copy";
import { firm, type Locale } from "@/lib/site";

type Errors = Record<string, string>;

function validEmail(value: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
}

export function ContactForm({ locale }: { locale: Locale }) {
  const c = t(locale);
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
    if (!name) next.name = c.formRequired;
    if (!email || !validEmail(email)) next.email = c.formEmailInvalid;
    if (!phone) next.phone = c.formRequired;
    if (!subject) next.subject = c.formRequired;
    if (!message) next.message = c.formRequired;
    setErrors(next);
    if (Object.keys(next).length) return;
    const body = [`${c.formName}: ${name}`, `${c.formEmail}: ${email}`, `${c.formPhone}: ${phone}`, "", message].join("\n");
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
        <Field label={c.formName} name="name" error={errors.name} />
        <Field label={c.formEmail} name="email" type="email" error={errors.email} />
      </div>
      <div className="form-row">
        <Field label={c.formPhone} name="phone" type="tel" error={errors.phone} />
        <Field label={c.formSubject} name="subject" error={errors.subject} />
      </div>
      <Field label={c.formMessage} name="message" textarea error={errors.message} />
      <button className="btn btn-solid" type="submit">
        {c.formSend}
      </button>
      {sent ? (
        <p className="success">
          {c.formSent} {c.formFallback} <a href={`mailto:${firm.emails.general}`}>{firm.emails.general}</a>.
        </p>
      ) : null}
    </form>
  );
}

export function ApplyForm({ locale }: { locale: Locale }) {
  const c = t(locale);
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
    if (!name) next.name = c.formRequired;
    if (!email || !validEmail(email)) next.email = c.formEmailInvalid;
    if (!phone) next.phone = c.formRequired;
    if (!role) next.role = c.formRequired;
    if (!message) next.message = c.formRequired;
    setErrors(next);
    if (Object.keys(next).length) return;
    const subject = locale === "fr" ? `Candidature — ${role}` : `Application — ${role}`;
    const body = [`${c.formName}: ${name}`, `${c.formEmail}: ${email}`, `${c.formPhone}: ${phone}`, `${c.applyRole}: ${role}`, "", message, "", c.applyNote].join("\n");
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
        <Field label={c.formName} name="name" error={errors.name} />
        <Field label={c.formEmail} name="email" type="email" error={errors.email} />
      </div>
      <div className="form-row">
        <Field label={c.formPhone} name="phone" type="tel" error={errors.phone} />
        <label>
          {c.applyRole}
          <select name="role" defaultValue="">
            <option value="" disabled>
              —
            </option>
            {c.applyRoles.map((role) => (
              <option key={role}>{role}</option>
            ))}
          </select>
          {errors.role ? <span className="error">{errors.role}</span> : null}
        </label>
      </div>
      <Field label={c.applyMotivation} name="message" textarea error={errors.message} />
      <p className="note">{c.applyNote}</p>
      <button className="btn btn-solid" type="submit">
        {c.applySend}
      </button>
      {sent ? (
        <p className="success">
          {c.formSent} {c.formFallback} <a href={`mailto:${firm.emails.general}`}>{firm.emails.general}</a>.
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
