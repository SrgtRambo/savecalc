import Link from "next/link";
import { CALCULATORS, SITE_DESCRIPTION } from "../lib/calculators";

export default function Home() {
  return (
    <>
      <section className="hero">
        <div className="wrap">
          <div className="eyebrow">Free · No sign-up · Your numbers stay in your browser</div>
          <h1>Savings calculators that show the real answer.</h1>
          <p>
            Compound interest, CDs, CD ladders, savings goals, APY conversions, emergency funds and inflation — each
            one built on a verified formula, with the workings shown.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <h2>All calculators</h2>
          <p className="section-sub">
            Pick a tool, enter your numbers, get an answer in seconds. Every formula on this site is tested against
            independently computed values — see the verification report in the project README.
          </p>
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

      <section className="trust">
        <div className="wrap trust-grid">
          <div className="trust-item">
            <strong>Verified maths</strong>
            <span>Every formula is tested against values computed independently in Python — 31 checks, 0 failures.</span>
          </div>
          <div className="trust-item">
            <strong>Private by design</strong>
            <span>Calculations run entirely in your browser. Nothing you type is sent to a server.</span>
          </div>
          <div className="trust-item">
            <strong>Built for comparison</strong>
            <span>APY, not APR. Real dollars, not nominal ones. The number you can actually act on.</span>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <h2>Why these calculators exist</h2>
          <p className="section-sub">{SITE_DESCRIPTION}</p>
          <p style={{ maxWidth: 720, color: "#33403a" }}>
            Most savings calculators hide the formula and round the answer until it looks tidy. These show the
            breakdown — what you put in, what interest earned, and what inflation takes away — so you can trust the
            number enough to plan around it.
          </p>
        </div>
      </section>
    </>
  );
}
