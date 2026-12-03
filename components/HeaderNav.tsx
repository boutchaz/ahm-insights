"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { TransitionLink } from "@/components/TransitionLink";
import { pathFor, type Locale } from "@/lib/site";

type NavItem = { href: string; label: string };

export function HeaderNav({
  locale,
  nav,
  cta,
}: {
  locale: Locale;
  nav: readonly NavItem[];
  cta: string;
}) {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const rest = pathname.replace(/^\/(fr|en)/, "") || "";

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className={`site-header${scrolled ? " is-scrolled" : ""}`} style={{ viewTransitionName: "site-header" }}>
      <div className="header-inner">
        <TransitionLink className="brand" href={pathFor(locale)} aria-label="AHM Insights" direction="back">
          <Image
            src="/media/logo.webp"
            alt="AHM Insights — Audit, Tax, Advisory"
            width={168}
            height={38}
            priority
            sizes="168px"
          />
        </TransitionLink>
        <nav className="nav" aria-label={locale === "fr" ? "Navigation principale" : "Primary"}>
          {nav.map((item, index) => {
            const href = pathFor(locale, item.href);
            const current = pathname === href || pathname.startsWith(`${href}/`);
            return (
              <span className="nav-item" key={item.href}>
                {index > 0 ? (
                  <span className="sep" aria-hidden="true">
                    /
                  </span>
                ) : null}
                <TransitionLink href={href} aria-current={current ? "page" : undefined}>
                  {item.label}
                </TransitionLink>
              </span>
            );
          })}
        </nav>
        <div className="header-tools">
          <div className="langs" aria-label={locale === "fr" ? "Langue" : "Language"}>
            <Link href={`/fr${rest}`} hrefLang="fr" aria-current={locale === "fr" ? "true" : undefined}>
              FR
            </Link>
            <Link href={`/en${rest}`} hrefLang="en" aria-current={locale === "en" ? "true" : undefined}>
              EN
            </Link>
          </div>
          <TransitionLink className="btn btn-solid" href={pathFor(locale, "/contact")}>
            {cta}
          </TransitionLink>
        </div>
      </div>
    </header>
  );
}
