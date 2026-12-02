import { t } from "@/lib/copy";
import type { Locale } from "@/lib/site";
import { HeaderNav } from "./HeaderNav";

export function Header({ locale }: { locale: Locale }) {
  const c = t(locale);
  return <HeaderNav locale={locale} nav={c.nav} cta={c.cta} />;
}
