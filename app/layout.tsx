import type { Metadata } from "next";
import { Newsreader, Outfit } from "next/font/google";
import "./globals.css";

const display = Newsreader({
  subsets: ["latin"],
  style: ["normal", "italic"],
  weight: ["400", "500"],
  variable: "--font-display",
  display: "swap",
  preload: true,
});

const sans = Outfit({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-sans",
  display: "swap",
  preload: true,
});

export const metadata: Metadata = {
  metadataBase: new URL("https://ahm-insights.vercel.app"),
  title: {
    default: "AHM Insights — Audit, expertise comptable, conseil",
    template: "%s · AHM Insights",
  },
  description:
    "Cabinet d’expertise comptable, d’audit et de conseil, membre de l’OEC Maroc. Fès, Casablanca, Rabat.",
  openGraph: {
    title: "AHM Insights",
    description: "Giving way to your success. Audit, tax and advisory from Fes, Casablanca and Rabat.",
    images: ["/media/cabinet.webp"],
    locale: "fr_MA",
    type: "website",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fr" className={`${display.variable} ${sans.variable}`}>
      <body>{children}</body>
    </html>
  );
}
