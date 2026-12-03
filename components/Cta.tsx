import { TransitionLink } from "@/components/TransitionLink";
import { t } from "@/lib/copy";
import { pathFor, type Locale } from "@/lib/site";

export function Cta({ locale }: { locale: Locale }) {
  const c = t(locale);
  return (
    <div className="wrap" style={{ paddingBottom: 28 }}>
      <section className="cta">
        <svg className="star" viewBox="0 0 80 80" aria-hidden="true">
          <path
            d="M40 4 L48 26 L70 18 L54 40 L70 62 L48 54 L40 76 L32 54 L10 62 L26 40 L10 18 L32 26 Z"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.2"
          />
        </svg>
        <div>
          <p className="kicker">{c.talkKicker}</p>
          <h2>{c.talkTitle}</h2>
          <p>{c.talkText}</p>
        </div>
        <TransitionLink className="btn btn-amber" href={pathFor(locale, "/contact")}>
          {c.cta}
        </TransitionLink>
      </section>
    </div>
  );
}
