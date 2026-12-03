import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ContactForm } from "@/components/Forms";
import { t } from "@/lib/copy";
import { firm, isLocale, offices } from "@/lib/site";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  return { title: t(locale).contactKicker, description: t(locale).talkText };
}

export default async function ContactPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const c = t(locale);
  return (
    <>
      <section className="page-intro">
        <div className="wrap">
          <h1>{c.contactTitle}</h1>
          <p className="lede">{c.talkText}</p>
        </div>
      </section>
      <section className="section" style={{ paddingTop: 10 }}>
        <div className="wrap contact-grid">
          <div className="contact-side">
            <div>
              <p className="kicker">{c.phone}</p>
              {firm.phones.map((phone) => (
                <p key={phone} style={{ margin: "0 0 6px" }}>
                  <a href={`tel:${phone.replace(/\s/g, "")}`}>{phone}</a>
                </p>
              ))}
            </div>
            <div>
              <p className="kicker">{c.email}</p>
              <p style={{ margin: "0 0 6px" }}>
                <a href={`mailto:${firm.emails.general}`}>{firm.emails.general}</a>
              </p>
              <p style={{ margin: 0 }}>
                <a href={`mailto:${firm.emails.advisory}`}>{firm.emails.advisory}</a>
              </p>
            </div>
            <p className="note">{firm.hours[locale]}</p>
            <p className="note">{firm.oec[locale]}</p>
          </div>
          <div>
            <p className="note" style={{ marginTop: 0, marginBottom: 14 }}>
              {c.formHint}
            </p>
            <ContactForm
              copy={{
                formName: c.formName,
                formEmail: c.formEmail,
                formPhone: c.formPhone,
                formSubject: c.formSubject,
                formMessage: c.formMessage,
                formSend: c.formSend,
                formSent: c.formSent,
                formFallback: c.formFallback,
                formRequired: c.formRequired,
                formEmailInvalid: c.formEmailInvalid,
              }}
            />
          </div>
        </div>
      </section>
      <section className="section" style={{ paddingTop: 0 }}>
        <div className="wrap offices">
          {offices.map((office) => (
            <article className="office" key={office.city.en}>
              <p className="kicker">{office.role[locale]}</p>
              <h2>{office.city[locale]}</h2>
              {office.lines[locale].map((line) => (
                <p key={line}>{line}</p>
              ))}
              <a href={office.map} target="_blank" rel="noreferrer">
                {c.map}
              </a>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}
