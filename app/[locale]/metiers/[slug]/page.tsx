import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ApplyForm } from "@/components/Forms";
import { Cta } from "@/components/Cta";
import { t } from "@/lib/copy";
import { isLocale, pathFor } from "@/lib/site";
import { serviceBySlug, serviceSlugs } from "@/lib/services";

export function generateStaticParams() {
  return ["fr", "en"].flatMap((locale) => serviceSlugs.map((slug) => ({ locale, slug })));
}

export async function generateMetadata({ params }: { params: Promise<{ locale: string; slug: string }> }): Promise<Metadata> {
  const { locale, slug } = await params;
  if (!isLocale(locale)) return {};
  const service = serviceBySlug(locale, slug);
  if (!service) return {};
  return { title: service.title, description: service.intro };
}

export default async function ServicePage({ params }: { params: Promise<{ locale: string; slug: string }> }) {
  const { locale, slug } = await params;
  if (!isLocale(locale)) notFound();
  const service = serviceBySlug(locale, slug);
  if (!service) notFound();
  const c = t(locale);

  return (
    <>
      <section className="page-intro">
        <div className="wrap">
          <p className="crumb">
            <Link href={pathFor(locale, "/metiers")}>{locale === "fr" ? "Métiers" : "Services"}</Link>
          </p>
          <h1>{service.title}</h1>
          <p className="lede">{service.intro}</p>
        </div>
      </section>
      <section className="section" style={{ paddingTop: 20 }}>
        <div className="wrap detail">
          <aside className="toc">
            {service.blocks.map((block) => (
              <a key={block.title} href={`#${anchor(block.title)}`}>
                {block.title}
              </a>
            ))}
          </aside>
          <div>
            {service.blocks.map((block) => (
              <article className="block" id={anchor(block.title)} key={block.title}>
                <h2>{block.title}</h2>
                {block.intro ? <p>{block.intro}</p> : null}
                {block.points ? (
                  <ul>
                    {block.points.map((point) => (
                      <li key={point}>{point}</li>
                    ))}
                  </ul>
                ) : null}
                {block.note ? <p className="note">{block.note}</p> : null}
                {block.quote ? <blockquote>{block.quote}</blockquote> : null}
              </article>
            ))}
            <p>
              <Link href={pathFor(locale, "/metiers")}>{c.backServices}</Link>
            </p>
          </div>
        </div>
      </section>
      {slug === "recrutement-formation" ? (
        <section className="section" style={{ paddingTop: 0 }}>
          <div className="wrap" style={{ maxWidth: 860 }}>
            <p className="kicker">{c.applyTitle}</p>
            <h2 className="serif" style={{ fontSize: "clamp(32px, 4vw, 48px)", marginTop: 0 }}>
              {c.applyTitle}
            </h2>
            <p className="lede">{c.applyLede}</p>
            <ApplyForm
              locale={locale}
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
                applyRole: c.applyRole,
                applyRoles: c.applyRoles,
                applyMotivation: c.applyMotivation,
                applyNote: c.applyNote,
                applySend: c.applySend,
              }}
            />
          </div>
        </section>
      ) : null}
      <Cta locale={locale} />
    </>
  );
}

function anchor(value: string) {
  return value
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}
