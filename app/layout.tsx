import type { Metadata } from "next";
import Link from "next/link";
import { CALCULATORS, SITE_DESCRIPTION, SITE_NAME, SITE_TAGLINE } from "../lib/calculators";
import "./globals.css";

export const metadata: Metadata = {
  title: `${SITE_NAME} — ${SITE_TAGLINE}`,
  description: SITE_DESCRIPTION,
  metadataBase: new URL("https://savecalc.example.com"),
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <header className="site-header">
          <div className="wrap header-inner">
            <Link href="/" className="brand">
              <span className="brand-mark">$</span>
              <span className="brand-name">{SITE_NAME}</span>
            </Link>
            <nav className="site-nav">
              {CALCULATORS.slice(0, 4).map((c) => (
                <Link key={c.slug} href={`/calculators/${c.slug}/`}>
                  {c.name.replace(" Calculator", "").replace(" Converter", "")}
                </Link>
              ))}
              <Link href="/calculators/">All tools</Link>
            </nav>
          </div>
        </header>
        <main>{children}</main>
        <footer className="site-footer">
          <div className="wrap">
            <p>
              <strong>{SITE_NAME}</strong> — free savings &amp; CD calculators. No sign-up, no account, your numbers
              never leave your browser.
            </p>
            <p className="footer-disclaimer">
              These calculators are for education and planning only — not financial advice. Rates change constantly;
              check your bank&apos;s current APY before making a decision. Figures are rounded to the nearest cent.
            </p>
            <p className="footer-links">
              {CALCULATORS.map((c) => (
                <Link key={c.slug} href={`/calculators/${c.slug}/`}>
                  {c.name}
                </Link>
              ))}
            </p>
          </div>
        </footer>
      </body>
    </html>
  );
}
