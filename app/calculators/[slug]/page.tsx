import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CALCULATORS, getCalculator } from "../../../lib/calculators";
import {
  ApyAprConverter,
  CdCalculator,
  CdLadderCalculator,
  CompoundInterestCalculator,
  EmergencyFundCalculator,
  InflationCalculator,
  SavingsGoalCalculator,
} from "../../../components/calculators";

// The map lives in this server module (not in the "use client" file):
// a plain object exported from a client module is not readable on the server.
const CALCULATOR_COMPONENTS: Record<string, React.ComponentType> = {
  "compound-interest-calculator": CompoundInterestCalculator,
  "cd-calculator": CdCalculator,
  "cd-ladder-calculator": CdLadderCalculator,
  "savings-goal-calculator": SavingsGoalCalculator,
  "apy-to-apr-converter": ApyAprConverter,
  "emergency-fund-calculator": EmergencyFundCalculator,
  "inflation-adjusted-savings-calculator": InflationCalculator,
};

export function generateStaticParams() {
  return CALCULATORS.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const calc = getCalculator(slug);
  if (!calc) return {};
  return {
    title: calc.title,
    description: calc.description,
    keywords: [calc.keyword, calc.name, "free calculator", "savings calculator"],
    openGraph: {
      title: calc.title,
      description: calc.description,
      type: "website",
    },
  };
}

export default async function CalculatorPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const calc = getCalculator(slug);
  if (!calc) notFound();
  const Calculator = CALCULATOR_COMPONENTS[slug];
  if (!Calculator) notFound();

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: calc.faqs.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };
  const appSchema = {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    name: calc.name,
    applicationCategory: "FinanceApplication",
    operatingSystem: "Any",
    offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
    description: calc.description,
  };

  return (
    <div className="wrap calc-page">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(appSchema) }} />

      <div className="breadcrumb">
        <Link href="/">Home</Link> / <Link href="/calculators/">Calculators</Link> / {calc.name}
      </div>
      <h1>{calc.name}</h1>
      <p className="calc-intro">{calc.intro}</p>

      <Calculator />

      <div className="ad-slot">
        Ad space — reserved for a parent-owned Google AdSense unit. Not live yet; see README for the setup steps.
      </div>

      <div className="explainer">
        <h2>How this calculator works</h2>
        <p>{calc.howItWorks}</p>
        <div className="formula-box">{calc.formula}</div>

        <h2>Frequently asked questions</h2>
        {calc.faqs.map((f) => (
          <div key={f.q} className="faq-item">
            <h3>{f.q}</h3>
            <p>{f.a}</p>
          </div>
        ))}

        <h2>Related calculators</h2>
        <div className="related-links">
          {calc.related.map((r) => {
            const rel = getCalculator(r);
            return rel ? (
              <Link key={r} href={`/calculators/${r}/`}>
                {rel.name}
              </Link>
            ) : null;
          })}
        </div>
      </div>
    </div>
  );
}
