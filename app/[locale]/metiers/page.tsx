import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Cta } from "@/components/Cta";
import { t } from "@/lib/copy";
import { isLocale, pathFor } from "@/lib/site";
import { servicesFor } from "@/lib/services";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const c = t(locale);
  return { title: c.servicesKicker, description: c.servicesLede };
}

export default async function ServicesPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const c = t(locale);
  return (
    <>
      <section className="page-intro">
        <div className="wrap">
          <h1>{c.servicesTitle}</h1>
          <p className="lede">{c.servicesLede}</p>
        </div>
      </section>
      <section className="section" style={{ paddingTop: 24 }}>
        <div className="wrap service-index">
          {servicesFor(locale).map((service) => (
            <Link className="service-row" key={service.slug} href={pathFor(locale, `/metiers/${service.slug}`)}>
              <span className="num">{service.num}</span>
              <h3>{service.title}</h3>
              <p className="summary">{service.summary}</p>
              <span className="arrow" aria-hidden="true">
                →
              </span>
            </Link>
          ))}
        </div>
      </section>
      <Cta locale={locale} />
    </>
  );
}
