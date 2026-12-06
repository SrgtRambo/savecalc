import Link from "next/link";
import type { Metadata } from "next";
import { CALCULATORS } from "../../lib/calculators";

export const metadata: Metadata = {
  title: "All Calculators — SaveCalc",
  description:
    "Every free savings calculator on SaveCalc: compound interest, CD, CD ladder, savings goal, APY to APR, emergency fund, and inflation-adjusted savings.",
};

export default function AllCalculators() {
  return (
    <section className="section">
      <div className="wrap">
        <h2>All calculators</h2>
        <p className="section-sub">Seven free tools, one niche: making savings decisions with numbers you can trust.</p>
        <div className="tool-grid">
          {CALCULATORS.map((c) => (
            <article key={c.slug} className="tool-card">
              <h3>
                <Link href={`/calculators/${c.slug}/`}>{c.name}</Link>
              </h3>
              <p>{c.shortBlurb}</p>
              <Link className="cta" href={`/calculators/${c.slug}/`}>
                Use the calculator →
              </Link>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
