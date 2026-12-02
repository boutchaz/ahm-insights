import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { t } from "@/lib/copy";
import { resourcesFor } from "@/lib/resources";
import { isLocale } from "@/lib/site";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const page = resourcesFor(locale);
  return { title: page.kicker, description: page.lede };
}

export default async function ResourcesPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const c = t(locale);
  const page = resourcesFor(locale);
  return (
    <>
      <section className="page-intro">
        <div className="wrap">
          <h1>{page.title}</h1>
          <p className="lede">{page.lede}</p>
        </div>
      </section>
      <section className="section" style={{ paddingTop: 20 }}>
        <div className="wrap" style={{ display: "grid", gap: 16 }}>
          {page.items.map((item) => (
            <article className="resource" key={item.title}>
              <div className="file-mark">{c.pdf}</div>
              <div>
                <p className="kicker">{item.theme}</p>
                <h2 className="serif" style={{ margin: "0 0 8px", fontSize: 36 }}>
                  {item.title}
                </h2>
                <p style={{ margin: 0, color: "var(--muted)" }}>{item.text}</p>
              </div>
              <a className="btn btn-solid" href={item.href} target="_blank" rel="noreferrer">
                {c.download}
              </a>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}
