import { ViewTransition } from "react";

export default function LocaleTemplate({ children }: { children: React.ReactNode }) {
  return (
    <ViewTransition
      name="page"
      enter={{
        "nav-forward": "nav-forward",
        "nav-back": "nav-back",
        default: "page-fade",
      }}
      exit={{
        "nav-forward": "nav-forward",
        "nav-back": "nav-back",
        default: "page-fade",
      }}
      default="none"
    >
      {children}
    </ViewTransition>
  );
}
