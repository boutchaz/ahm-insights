import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { Cta } from "@/components/Cta";
import { LogoRail } from "@/components/LogoRail";
import { TransitionLink } from "@/components/TransitionLink";
import { t } from "@/lib/copy";
import { isLocale, pathFor, team } from "@/lib/site";
import { servicesFor } from "@/lib/services";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const c = t(locale);
  return {
    title: locale === "fr" ? "Expertise comptable, audit et conseil" : "Accounting, audit and advisory",
    description: c.heroLede,
  };
}

export default async function HomePage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const c = t(locale);
  const services = servicesFor(locale);

  return (
    <>
      <section className="hero">
        <div className="wrap hero-grid">
          <div>
            <p className="kicker">{c.heroKicker}</p>
            <h1>
              {locale === "fr" ? (
                <>
                  Expertise comptable, audit et <em>conseil</em> pour les entreprises au Maroc.
                </>
              ) : (
                <>
                  Accounting, audit and <em>advisory</em> for companies in Morocco.
                </>
              )}
            </h1>
            <p className="lede">{c.heroLede}</p>
            <p className="hero-note">{c.heroNote}</p>
            <div className="hero-actions">
              <TransitionLink className="btn btn-solid" href={pathFor(locale, "/contact")}>
                {c.cta}
              </TransitionLink>
              <TransitionLink className="btn btn-line" href={pathFor(locale, "/metiers")}>
                {c.servicesKicker}
              </TransitionLink>
            </div>
          </div>
          <div className="hero-visual">
            <figure className="hero-frame">
              <Image
                src="/media/cabinet.webp"
                alt={c.congress}
                width={960}
                height={1280}
                priority
                sizes="(max-width: 980px) 92vw, 42vw"
              />
            </figure>
            <p className="hero-places">Fès · Casablanca · Rabat</p>
          </div>
        </div>
      </section>

      <section className="ledger" aria-label={c.stats.map((item) => item.label).join(", ")}>
        <div className="wrap ledger-grid">
          {c.stats.map((item) => (
            <article key={item.label}>
              <strong>{item.value}</strong>
              <span>{item.label}</span>
            </article>
          ))}
        </div>
      </section>

      <section className="section" style={{ paddingTop: 56 }}>
        <div className="wrap">
          <div className="section-head">
            <p className="kicker">{c.servicesKicker}</p>
            <h2>{c.servicesTitle}</h2>
            <p className="lede">{c.servicesLede}</p>
          </div>
          <div className="service-index">
            {services.map((service) => (
              <TransitionLink className="service-row" key={service.slug} href={pathFor(locale, `/metiers/${service.slug}`)}>
                <span className="num">{service.num}</span>
                <h3>{service.title}</h3>
                <p className="summary">{service.summary}</p>
                <span className="arrow" aria-hidden="true">
                  →
                </span>
              </TransitionLink>
            ))}
          </div>
        </div>
      </section>

      <section className="section trust" style={{ paddingTop: 20 }}>
        <div className="wrap section-head">
          <p className="kicker">{c.trustKicker}</p>
          <h2>{c.trustTitle}</h2>
        </div>
        <LogoRail />
      </section>

      <section className="section">
        <div className="wrap split">
          <figure className="portrait">
            <Image
              src="/media/hero.webp"
              alt={
                locale === "fr"
                  ? "Réunion de travail dans un bureau contemporain à Casablanca"
                  : "A working session in a contemporary Casablanca office"
              }
              width={1200}
              height={669}
              sizes="(max-width: 980px) 92vw, 44vw"
            />
          </figure>
          <div>
            <p className="kicker">{c.aboutKicker}</p>
            <h2 className="serif" style={{ fontSize: "clamp(36px, 4vw, 58px)", lineHeight: 0.98, margin: "0 0 18px" }}>
              {c.aboutTitle}
            </h2>
            <div className="prose">
              {c.aboutBody.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
            <TransitionLink className="btn btn-line" href={pathFor(locale, "/cabinet")}>
              {c.discover}
            </TransitionLink>
          </div>
        </div>
      </section>

      <section className="section pillars">
        <div className="wrap">
          <div className="section-head">
            <p className="kicker">{c.valuesKicker}</p>
            <h2>{c.valuesTitle}</h2>
            <p>{c.valuesLede}</p>
          </div>
          <div className="pillar-grid">
            {c.values.map((value, index) => (
              <article key={value.title}>
                <span className="num">0{index + 1}</span>
                <h3>{value.title}</h3>
                <p>{value.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section" style={{ paddingTop: 20 }}>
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
                    {c.write} — {person.email}
                  </a>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
      <Cta locale={locale} />
    </>
  );
}
