"use client";

import { useEffect, useState } from "react";
import { t } from "@/lib/copy";
import type { Locale } from "@/lib/site";

export function CookieBar({ locale }: { locale: Locale }) {
  const c = t(locale);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    setVisible(!window.localStorage.getItem("ahm-cookie"));
  }, []);

  if (!visible) return null;

  function choose(value: string) {
    window.localStorage.setItem("ahm-cookie", value);
    setVisible(false);
  }

  return (
    <div className="cookie" role="dialog" aria-label="Cookies">
      <p>{c.cookieText}</p>
      <div className="cookie-actions">
        <button className="btn btn-amber" type="button" onClick={() => choose("all")}>
          {c.cookieAccept}
        </button>
        <button className="btn btn-line" type="button" onClick={() => choose("essential")} style={{ color: "#faf6f0", borderColor: "rgba(250,246,240,.3)" }}>
          {c.cookieEssential}
        </button>
      </div>
    </div>
  );
}
