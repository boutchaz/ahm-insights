"use client";

import { useEffect, useState } from "react";

export function CookieBar({
  text,
  accept,
  essential,
}: {
  text: string;
  accept: string;
  essential: string;
}) {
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
      <p>{text}</p>
      <div className="cookie-actions">
        <button className="btn btn-amber" type="button" onClick={() => choose("all")}>
          {accept}
        </button>
        <button
          className="btn btn-line"
          type="button"
          onClick={() => choose("essential")}
          style={{ color: "#faf6f0", borderColor: "rgba(250,246,240,.3)" }}
        >
          {essential}
        </button>
      </div>
    </div>
  );
}
