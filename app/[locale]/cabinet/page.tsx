import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { Cta } from "@/components/Cta";
import { LogoRail } from "@/components/LogoRail";
import { t } from "@/lib/copy";
import { isLocale, team, type Locale } from "@/lib/site";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  return { title: locale === "fr" ? "Le cabinet" : "The firm", description: t(locale).aboutBody[0] };
}

export default async function CabinetPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale: raw } = await params;
  if (!isLocale(raw)) notFound();
  const locale: Locale = raw;
  const c = t(locale);

  return (
    <>
      <section className="page-intro">
        <div className="wrap">
          <h1>{c.aboutTitle}</h1>
          <p className="lede">{locale === "fr" ? "Fès · Casablanca · Rabat — membre de l’OEC Maroc." : "Fes · Casablanca · Rabat — member of the OEC Morocco."}</p>
        </div>
      </section>
      <section className="section">
        <div className="wrap split">
          <figure className="portrait is-tall">
            <Image
              src="/media/cabinet.webp"
              alt={c.congress}
              width={960}
              height={1280}
              sizes="(max-width: 980px) 92vw, 44vw"
            />
            <figcaption>{c.congress}</figcaption>
          </figure>
          <div className="prose">
            <p className="kicker">{locale === "fr" ? "Présentation" : "Presentation"}</p>
            {c.aboutBody.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
            <p>
              {locale === "fr"
                ? "En juillet 2025, un second associé rejoint le cabinet. Expert-comptable mémorialiste, fort d’une expérience en AMOA des systèmes d’information et ancien directeur financier d’un groupe de filiales de multinationales, il pilote le pôle conseil."
                : "In July 2025 a second partner joined the firm. An advanced chartered-accountancy candidate, with deep experience in information-systems project ownership and a former CFO of a group of multinational subsidiaries, he leads the advisory practice."}
            </p>
            <p>
              {locale === "fr"
                ? "Le cabinet opère sur l’ensemble du territoire national. L’offre couvre l’expertise comptable, le conseil juridique et fiscal, l’audit et le commissariat aux comptes, le corporate finance, et le conseil en organisation et gestion des risques."
                : "The firm works across the country. The offer covers accounting, legal and tax advisory, audit and statutory auditing, corporate finance, and organisational consulting and risk management."}
            </p>
            <h2 className="serif" style={{ fontSize: 36, marginTop: 28 }}>
              {c.approachTitle}
            </h2>
            <div className="approach">
              {c.approach.map((item) => (
                <article key={item.title}>
                  <h3>{item.title}</h3>
                  <p>{item.text}</p>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>
      <section className="section pillars">
        <div className="wrap">
          <div className="section-head">
            <p className="kicker">{c.valuesKicker}</p>
            <h2>{c.valuesTitle}</h2>
          </div>
          <div className="pillar-grid">
            {c.values.map((value) => (
              <article key={value.title}>
                <h3>{value.title}</h3>
                <p>{value.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
      <section className="section">
        <div className="wrap">
          <div className="section-head">
            <p className="kicker">{c.teamKicker}</p>
            <h2>{c.teamTitle}</h2>
            <p className="lede">{c.teamLede}</p>
          </div>
          <div className="partner-grid">
            {team.map((person) => (
              <article className="partner" key={person.name}>
                <Image
                  src={person.image}
                  alt={person.name}
                  width={320}
                  height={320}
                  sizes="(max-width: 980px) 120px, 160px"
                />
                <div>
                  <p className="role">{person.role[locale]}</p>
                  <h3>{person.name}</h3>
                  <p>{person.credential[locale]}</p>
                  <a className="mail" href={`mailto:${person.email}`}>
                    {person.email}
                  </a>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
      <section className="section trust" style={{ paddingTop: 0 }}>
        <div className="wrap section-head">
          <p className="kicker">{c.trustKicker}</p>
          <h2>{c.trustTitle}</h2>
        </div>
        <LogoRail />
      </section>
      <Cta locale={locale} />
    </>
  );
}
