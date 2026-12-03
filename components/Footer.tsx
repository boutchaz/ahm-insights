import Image from "next/image";
import Link from "next/link";
import { TransitionLink } from "@/components/TransitionLink";
import { t } from "@/lib/copy";
import { firm, offices, pathFor, type Locale } from "@/lib/site";
import { servicesFor } from "@/lib/services";

export function Footer({ locale }: { locale: Locale }) {
  const c = t(locale);
  const year = new Date().getFullYear();
  return (
    <footer className="site-footer">
      <div className="wrap footer-grid">
        <div>
          <Image src="/media/logo-white.webp" alt="AHM Insights" width={180} height={53} sizes="180px" loading="lazy" />
          <p className="tagline" style={{ color: "#f3eee6" }}>
            {firm.tagline}
          </p>
          <p>{c.footerBlurb}</p>
          <p>{firm.oec[locale]}</p>
        </div>
        <div>
          <h3>{c.servicesLabel}</h3>
          <ul>
            {servicesFor(locale).map((service) => (
              <li key={service.slug}>
                <TransitionLink href={pathFor(locale, `/metiers/${service.slug}`)}>{service.title}</TransitionLink>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h3>{c.contactLabel}</h3>
          <ul>
            {offices.slice(0, 2).map((office) => (
              <li key={office.city.en}>
                <strong>{office.city[locale]}</strong>
                <br />
                {office.lines[locale].join(", ")}
              </li>
            ))}
            {firm.phones.map((phone) => (
              <li key={phone}>
                <a href={`tel:${phone.replace(/\s/g, "")}`}>{phone}</a>
              </li>
            ))}
            <li>
              <a href={`mailto:${firm.emails.general}`}>{firm.emails.general}</a>
            </li>
            <li>
              <a href={`mailto:${firm.emails.advisory}`}>{firm.emails.advisory}</a>
            </li>
          </ul>
          <div className="socials">
            {firm.socials.map((social) => (
              <a key={social.label} href={social.href} target="_blank" rel="noreferrer">
                {social.label}
              </a>
            ))}
          </div>
        </div>
      </div>
      <div className="wrap fine">
        <span>
          © {year} {c.rights}
        </span>
        <TransitionLink href={pathFor(locale, "/cookies")}>{c.cookiesLink}</TransitionLink>
      </div>
    </footer>
  );
}
