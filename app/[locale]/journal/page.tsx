import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { articleFor } from "@/lib/article";
import { t } from "@/lib/copy";
import { isLocale, pathFor } from "@/lib/site";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const article = articleFor(locale);
  return {
    title: locale === "fr" ? "Journal" : "Journal",
    description: article.excerpt,
  };
}

export default async function JournalPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const c = t(locale);
  const article = articleFor(locale);
  return (
    <>
      <section className="page-intro">
        <div className="wrap">
          <h1>{locale === "fr" ? "Actualités et notes du cabinet." : "Notes from the firm."}</h1>
          <p className="lede">
            {locale === "fr"
              ? "Comptabilité, audit, fiscalité et conseil : des textes pour éclairer une décision, pas pour occuper une page."
              : "Accounting, audit, tax and advisory: writing meant to clarify a decision."}
          </p>
        </div>
      </section>
      <section className="section" style={{ paddingTop: 12 }}>
        <div className="wrap">
          <Link className="journal-card" href={pathFor(locale, `/journal/${article.slug}`)}>
            <Image src={article.image} alt="" width={525} height={350} sizes="(max-width: 980px) 92vw, 280px" />
            <div>
              <p className="meta">
                <span>{article.category}</span>
                <span>·</span>
                <time dateTime={article.dateIso}>{article.date}</time>
              </p>
              <h2>{article.title}</h2>
              <p>{article.excerpt}</p>
              <span className="mail">{c.read} →</span>
            </div>
          </Link>
        </div>
      </section>
    </>
  );
}
