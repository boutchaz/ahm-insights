import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { cookiesFor } from "@/lib/resources";
import { isLocale } from "@/lib/site";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  return { title: "Cookies", description: cookiesFor(locale).lede };
}

export default async function CookiesPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const page = cookiesFor(locale);
  return (
    <section className="section">
      <div className="wrap article">
        <h1>{page.title}</h1>
        <p className="lede">{page.lede}</p>
        {page.sections.map((section) => (
          <section key={section.heading}>
            <h2>{section.heading}</h2>
            <p>{section.text}</p>
          </section>
        ))}
      </div>
    </section>
  );
}
