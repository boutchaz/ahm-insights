import { notFound } from "next/navigation";
import { CookieBar } from "@/components/CookieBar";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { t } from "@/lib/copy";
import { isLocale, type Locale } from "@/lib/site";

export function generateStaticParams() {
  return [{ locale: "fr" }, { locale: "en" }];
}

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const c = t(locale);
  return (
    <>
      <LocaleLang locale={locale} />
      <a className="skip" href="#content">
        {locale === "fr" ? "Aller au contenu" : "Skip to content"}
      </a>
      <Header locale={locale} />
      <main id="content">{children}</main>
      <Footer locale={locale} />
      <CookieBar text={c.cookieText} accept={c.cookieAccept} essential={c.cookieEssential} />
    </>
  );
}

function LocaleLang({ locale }: { locale: Locale }) {
  return <script dangerouslySetInnerHTML={{ __html: `document.documentElement.lang="${locale}"` }} />;
}
