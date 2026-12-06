// Registry for every calculator on the site.
// Adding a new calculator = add one entry here + one component in
// components/calculators/. The [slug] page, sitemap, nav and homepage
// all render from this list automatically.

export interface Faq {
  q: string;
  a: string;
}

export interface CalculatorMeta {
  slug: string;
  name: string;
  shortBlurb: string;
  /** <title> */
  title: string;
  /** meta description */
  description: string;
  /** target keyword phrase */
  keyword: string;
  intro: string;
  howItWorks: string;
  formula: string;
  faqs: Faq[];
  related: string[]; // slugs
}

export const CALCULATORS: CalculatorMeta[] = [
  {
    slug: "compound-interest-calculator",
    name: "Compound Interest Calculator",
    shortBlurb: "See how savings grow with interest on interest, with or without monthly deposits.",
    title: "Compound Interest Calculator — With Monthly Deposits | SaveCalc",
    description:
      "Free compound interest calculator. Enter your starting balance, interest rate, and monthly deposits to see exactly how your savings grow year by year.",
    keyword: "compound interest calculator with monthly deposits",
    intro:
      "Compound interest is interest earned on interest. Leave your money alone and the balance grows a little faster every year, because each year's interest is calculated on a bigger balance than the year before.",
    howItWorks:
      "Enter your starting balance, the annual interest rate, how often interest compounds, how many years you'll save, and any monthly deposit. The calculator applies A = P(1 + r/n)^(nt) to your starting balance and adds the future value of your monthly deposits, then shows the split between what you put in and what interest earned.",
    formula: "A = P(1 + r/n)^(nt) + monthly deposits grown at the same rate",
    faqs: [
      {
        q: "What is compound interest?",
        a: "Compound interest is interest calculated on both your original deposit and the interest you've already earned. Over long periods it does most of the work: on a $10,000 deposit at 5% compounded monthly, interest earns $6,470 over 10 years without you adding a cent.",
      },
      {
        q: "How often should interest compound?",
        a: "More frequent compounding earns slightly more. At 5% on $10,000 over 10 years, annual compounding gives $16,288.95, monthly gives $16,470.09, and daily gives $16,486.65. The difference is real but small — the rate and the time matter far more than the compounding frequency.",
      },
      {
        q: "Is the monthly deposit added at the start or end of the month?",
        a: "This calculator assumes deposits are made at the end of each month, which is how most automatic transfers work. Deposits made at the start of the month would earn a tiny bit more interest.",
      },
      {
        q: "Does this include taxes or inflation?",
        a: "No. The result is the balance before any tax on interest and before inflation. Use the inflation-adjusted savings calculator on this site to see what the balance is worth in today's dollars.",
      },
    ],
    related: ["cd-calculator", "savings-goal-calculator", "inflation-adjusted-savings-calculator"],
  },
  {
    slug: "cd-calculator",
    name: "CD Calculator",
    shortBlurb: "Certificate of deposit maturity value, interest earned, and true APY.",
    title: "CD Calculator — Certificate of Deposit Maturity Value & APY | SaveCalc",
    description:
      "Free CD calculator. Find the maturity value, interest earned, and APY of a certificate of deposit from the APR, term, and compounding frequency.",
    keyword: "certificate of deposit calculator",
    intro:
      "A certificate of deposit (CD) locks your money away for a fixed term in exchange for a guaranteed rate. This calculator shows exactly what you'll have when the term ends — and the APY, so you can compare CDs that compound differently.",
    howItWorks:
      "Enter the deposit, the CD's APR, the term in months, and how often interest compounds (most CDs compound daily or monthly). Maturity value is P(1 + r/n)^(nt), and APY is (1 + r/n)^n − 1, which is the number to compare across banks.",
    formula: "Maturity = P(1 + r/n)^(n × years) · APY = (1 + r/n)^n − 1",
    faqs: [
      {
        q: "What is the difference between APR and APY on a CD?",
        a: "APR is the simple annual rate before compounding; APY includes compounding, so it is the rate you actually earn. A 5% APR compounded monthly is a 5.1162% APY. Always compare CDs by APY, not APR.",
      },
      {
        q: "What happens if I withdraw a CD early?",
        a: "Banks charge an early-withdrawal penalty, usually several months of interest. This calculator assumes you hold the CD to maturity. No-penalty CDs exist but usually pay a lower rate.",
      },
      {
        q: "Are CDs FDIC insured?",
        a: "CDs from FDIC-insured banks are insured up to $250,000 per depositor, per bank. Credit-union share certificates carry the same protection through the NCUA.",
      },
      {
        q: "How long should my CD term be?",
        a: "Longer terms usually pay more, but your money is locked up. A common approach is a CD ladder — splitting money across 1-, 2-, 3- and 4-year CDs so some cash frees up every year. Try the CD ladder calculator on this site.",
      },
    ],
    related: ["cd-ladder-calculator", "compound-interest-calculator", "apy-to-apr-converter"],
  },
  {
    slug: "cd-ladder-calculator",
    name: "CD Ladder Calculator",
    shortBlurb: "Split savings across staggered CDs so cash frees up every year.",
    title: "CD Ladder Calculator — Stagger Terms & Earn More | SaveCalc",
    description:
      "Free CD ladder calculator. Split a deposit across 1-, 2-, 3- and 4-year CDs and see each rung's maturity value and total interest.",
    keyword: "CD ladder calculator",
    intro:
      "A CD ladder splits your savings across several CDs with staggered maturity dates. You earn the higher rates of longer terms, but some money frees up every year — so you are never locked out of all of it at once.",
    howItWorks:
      "Enter your total deposit and the rate for each rung of the ladder. The deposit is split evenly across the rungs, each rung compounds annually at its own rate, and the calculator totals the maturity values so you can see what the whole ladder is worth.",
    formula: "Each rung: maturity = (total ÷ rungs) × (1 + rate)^(term in years)",
    faqs: [
      {
        q: "How does a CD ladder work?",
        a: "You divide your money into equal parts and buy CDs with different terms — for example $3,000 each in 1-, 2-, 3- and 4-year CDs. After one year the first CD matures; you can spend it or roll it into a new 4-year CD, keeping the ladder going.",
      },
      {
        q: "What is the best CD ladder length?",
        a: "Four or five rungs is the common setup: it captures most of the extra yield of long terms while keeping money accessible every year. Longer ladders earn slightly more but tie money up further out.",
      },
      {
        q: "Should I use equal amounts in each rung?",
        a: "Equal amounts are the simplest and what this calculator assumes. Some savers weight the short rungs heavier if they expect to need cash soon, or the long rungs heavier if they want maximum yield.",
      },
      {
        q: "What happens when a rung matures?",
        a: "Most banks give you a short grace period (often 7–10 days) to withdraw or change the term. If you do nothing, the CD usually renews automatically at the same term and the current rate.",
      },
    ],
    related: ["cd-calculator", "compound-interest-calculator", "savings-goal-calculator"],
  },
  {
    slug: "savings-goal-calculator",
    name: "Savings Goal Calculator",
    shortBlurb: "How much to save each month to hit a target by a date.",
    title: "Savings Goal Calculator — Monthly Deposit to Reach Your Target | SaveCalc",
    description:
      "Free savings goal calculator. Enter your target amount, deadline, and interest rate to find the exact monthly deposit needed to reach it.",
    keyword: "how much to save each month to reach a goal",
    intro:
      "Saving for a car, a trip, or a house deposit is easier when the target is a monthly number instead of a lump sum. This calculator turns any goal and deadline into the deposit you need to make each month.",
    howItWorks:
      "Enter your goal amount, what you already have saved, the interest rate your savings earn, and how many years until you need the money. The calculator grows your current savings with compound interest, then solves for the monthly deposit that covers the remaining gap.",
    formula: "Monthly deposit = shortfall × (r/n) ÷ ((1 + r/n)^(nt) − 1)",
    faqs: [
      {
        q: "How much should I save each month?",
        a: "It depends on the goal and the deadline. For a $10,000 goal in 2 years at 4% interest, you need about $400.92 a month. Double the time to 4 years and the same goal needs only about $193 a month — time is the biggest lever you have.",
      },
      {
        q: "What if my savings earn 0% interest?",
        a: "Then the math is simple division: goal divided by months. A $5,000 goal in 12 months with no interest needs $416.67 a month. Any interest you do earn just lowers that number.",
      },
      {
        q: "Should I count money I already have saved?",
        a: "Yes — enter it as current savings. It grows with interest too, so $2,000 already saved toward a $10,000 goal in 2 years at 4% is worth about $2,166 by the deadline, and your monthly deposit drops accordingly.",
      },
      {
        q: "What interest rate should I use?",
        a: "Use the APY of the account you'll actually save in — a high-yield savings account pays around 4–5% APY as of late 2026, while a regular bank savings account pays well under 1%. Check your bank's current APY before relying on the number.",
      },
    ],
    related: ["compound-interest-calculator", "emergency-fund-calculator", "cd-ladder-calculator"],
  },
  {
    slug: "apy-to-apr-converter",
    name: "APY to APR Converter",
    shortBlurb: "Convert between APY and APR for any compounding frequency.",
    title: "APY to APR Converter — Convert APY to APR and Back | SaveCalc",
    description:
      "Free APY to APR converter. Convert between annual percentage yield and annual percentage rate for monthly, quarterly, daily, or annual compounding.",
    keyword: "APY to APR calculator",
    intro:
      "Banks quote savings accounts in APY and loans in APR, which makes them hard to compare directly. This converter translates between the two for any compounding frequency, so you can compare any two rates apples-to-apples.",
    howItWorks:
      "Pick the direction, enter the rate, and pick the compounding frequency. APY = (1 + APR/n)^n − 1, and APR = n × ((1 + APY)^(1/n) − 1). For example, a 5% APR compounded monthly is a 5.1162% APY.",
    formula: "APY = (1 + APR/n)^n − 1 · APR = n × ((1 + APY)^(1/n) − 1)",
    faqs: [
      {
        q: "What is APY?",
        a: "APY (annual percentage yield) is the rate you actually earn in a year once compounding is included. A savings account advertised at 5.00% APY will turn $10,000 into $10,500 in exactly one year.",
      },
      {
        q: "What is APR?",
        a: "APR (annual percentage rate) is the simple yearly rate before compounding. It is the number loans are usually quoted in. A 5% APR loan compounded monthly actually costs a little more than 5% a year — 5.1162%, to be exact.",
      },
      {
        q: "Which is higher, APY or APR?",
        a: "For the same underlying rate, APY is always equal to or higher than APR, because APY includes the effect of compounding. The gap grows with more frequent compounding: at 6% APR, APY is 6.00% annually, 6.09% semi-annually, 6.14% quarterly, and 6.18% daily.",
      },
      {
        q: "Why do banks quote savings in APY and loans in APR?",
        a: "It is the convention — and it flatters both sides. Quoting savings in APY shows the bigger number, while quoting loans in APR shows the smaller number. Converting between them is the only way to compare honestly.",
      },
    ],
    related: ["cd-calculator", "compound-interest-calculator"],
  },
  {
    slug: "emergency-fund-calculator",
    name: "Emergency Fund Calculator",
    shortBlurb: "How big your safety net should be, and how far your savings go.",
    title: "Emergency Fund Calculator — How Much Should You Save? | SaveCalc",
    description:
      "Free emergency fund calculator. Find your target fund size from monthly expenses, see how many months your current savings cover, and the monthly deposit to get fully funded in a year.",
    keyword: "emergency fund calculator",
    intro:
      "An emergency fund is cash set aside for the things you can't plan for — a car repair, a medical bill, a lost job. The standard advice is 3–6 months of essential expenses, and this calculator turns that rule into your exact dollar number.",
    howItWorks:
      "Enter your monthly essential expenses, how many months you want covered, and what you already have saved. The calculator gives your target, how many months your current savings actually cover, the shortfall, and the monthly deposit that closes the gap in 12 months.",
    formula: "Target = monthly expenses × months to cover",
    faqs: [
      {
        q: "How much should be in an emergency fund?",
        a: "The usual guidance is 3 months of expenses if you have a stable income and 6 months if your income is variable or you are the only earner in the household. For $3,200 a month in expenses, that is $9,600 to $19,200.",
      },
      {
        q: "Where should I keep my emergency fund?",
        a: "In a high-yield savings account: it earns interest, it is FDIC insured, and you can withdraw it in a day or two. Don't invest it — the point is that the money is there, in full, the day you need it.",
      },
      {
        q: "What counts as an emergency?",
        a: "Unexpected, necessary, and urgent: a broken furnace, a car repair you need for work, a medical bill, or covering rent after a job loss. A sale, a holiday, or a new phone does not count.",
      },
      {
        q: "Should I pay off debt or build an emergency fund first?",
        a: "Most financial planners say: save a small starter fund first (about $1,000), then attack high-interest debt, then build the full 3–6 month fund. The starter fund stops the next emergency from going straight back onto a credit card.",
      },
    ],
    related: ["savings-goal-calculator", "compound-interest-calculator"],
  },
  {
    slug: "inflation-adjusted-savings-calculator",
    name: "Inflation-Adjusted Savings Calculator",
    shortBlurb: "What your savings will actually buy in the future.",
    title: "Inflation-Adjusted Savings Calculator — Real Value of Your Money | SaveCalc",
    description:
      "Free inflation calculator for savings. See what your money will be worth in today's dollars after years of inflation, and how much purchasing power you lose.",
    keyword: "inflation calculator for savings",
    intro:
      "A savings account that earns 1% while prices rise 3% is losing value every year, even though the balance goes up. This calculator shows what a lump sum will actually buy in the future, in today's dollars.",
    howItWorks:
      "Enter an amount, an average annual inflation rate, and a number of years. Real value = present value ÷ (1 + inflation)^years. At 3% inflation, $10,000 is worth only $7,440.94 in purchasing power after 10 years.",
    formula: "Real value = present value ÷ (1 + inflation)^years",
    faqs: [
      {
        q: "What is the real value of money?",
        a: "Real value is what money can buy after inflation. $10,000 today buys $10,000 worth of goods; in 10 years at 3% annual inflation, the same $10,000 buys what $7,440.94 buys today.",
      },
      {
        q: "What inflation rate should I use?",
        a: "The US Federal Reserve targets 2% a year, and the long-run average is roughly 3%. Use 2% for an optimistic case and 3% for a realistic one. You can also try your own guess — the calculator accepts any rate.",
      },
      {
        q: "Does this mean saving is pointless?",
        a: "No — it means the interest rate matters. Savings earning 5% while inflation runs 3% grow about 2% a year in real terms. The danger is cash earning near 0% while prices rise: that is a guaranteed loss of purchasing power.",
      },
      {
        q: "How do I protect savings from inflation?",
        a: "Keep emergency cash in a high-yield savings account so the rate stays near or above inflation, and put money you won't need for years into investments that historically outpace inflation, such as a diversified stock index fund.",
      },
    ],
    related: ["compound-interest-calculator", "cd-calculator", "savings-goal-calculator"],
  },
];

export function getCalculator(slug: string): CalculatorMeta | undefined {
  return CALCULATORS.find((c) => c.slug === slug);
}

export const SITE_NAME = "SaveCalc";
export const SITE_TAGLINE = "Free savings & CD calculators";
export const SITE_DESCRIPTION =
  "Free, accurate savings calculators: compound interest, CDs, CD ladders, savings goals, APY/APR conversion, emergency funds, and inflation. No sign-up, no ads on the math.";
