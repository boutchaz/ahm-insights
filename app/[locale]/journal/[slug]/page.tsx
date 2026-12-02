import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { articleFor } from "@/lib/article";
import { t } from "@/lib/copy";
import { firm, isLocale, pathFor } from "@/lib/site";

export function generateStaticParams() {
  return ["fr", "en"].map((locale) => ({ locale, slug: articleFor(locale as "fr").slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ locale: string; slug: string }> }): Promise<Metadata> {
  const { locale, slug } = await params;
  if (!isLocale(locale)) return {};
  const article = articleFor(locale);
  if (article.slug !== slug) return {};
  return { title: article.title, description: article.excerpt, openGraph: { images: [article.image] } };
}

export default async function ArticlePage({ params }: { params: Promise<{ locale: string; slug: string }> }) {
  const { locale, slug } = await params;
  if (!isLocale(locale)) notFound();
  const article = articleFor(locale);
  if (article.slug !== slug) notFound();
  const c = t(locale);

  return (
    <article className="section article-page">
      <div className="wrap article">
        <p className="crumb">
          <Link href={pathFor(locale, "/journal")}>Journal</Link>
        </p>
        <p className="kicker">{article.category}</p>
        <h1>{article.title}</h1>
        <p className="meta">
          <time dateTime={article.dateIso}>{article.date}</time>
          <span aria-hidden="true">·</span>
          <span>
            {c.by} {firm.name}
          </span>
        </p>
        <Image
          className="article-hero"
          src={article.image}
          alt={article.imageAlt}
          width={1200}
          height={800}
          priority
          sizes="(max-width: 760px) 92vw, 760px"
        />
        <div className="prose drop">
          {article.intro.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
          {article.sections.map((section) => (
            <section key={section.heading}>
              <h2>{section.heading}</h2>
              {section.paragraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
              {section.points ? (
                <ul>
                  {section.points.map((point) => (
                    <li key={point}>{point}</li>
                  ))}
                </ul>
              ) : null}
            </section>
          ))}
          <p className="kicker article-close">{article.close}</p>
        </div>
        <div className="hero-actions">
          <Link className="btn btn-solid" href={pathFor(locale, "/contact")}>
            {c.related}
          </Link>
        </div>
      </div>
    </article>
  );
}
