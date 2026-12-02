import Link from "next/link";

export default function NotFound() {
  return (
    <main className="wrap not-found">
      <div>
        <p className="kicker">AHM Insights</p>
        <h1>404</h1>
        <p className="lede">Cette page n’existe pas. This page does not exist.</p>
        <div className="hero-actions">
          <Link className="btn btn-solid" href="/fr">
            Accueil
          </Link>
          <Link className="btn btn-line" href="/en">
            Home
          </Link>
        </div>
      </div>
    </main>
  );
}
