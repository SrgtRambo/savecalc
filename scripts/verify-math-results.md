# Math verification — SaveCalc

**Last run:** 2026-12-05 (after final build) — `npm test` (`node scripts/verify-math.ts`)
**Result: 31 passed, 0 failed.**

## Method

Expected values were computed **independently** with Python 3.12's `Decimal`
module (28-digit precision) from the formulas, before the TypeScript
implementation was tested against them. The test script asserts each
TypeScript result against the Python value within a $0.01 / 0.0001 tolerance.

## Cases covered

| # | Case | Expected | Actual |
|---|---|---|---|
| 1 | Compound interest $10,000 @ 5%, monthly, 10y, no deposits | $16,470.09 | $16,470.0950 |
| 2 | Same + $100/mo deposits | $31,998.32 | $31,998.3229 |
| 3 | CD $10,000 @ 5% APR, 12mo, monthly | $10,511.62 | $10,511.6190 |
| 4 | CD $5,000 @ 4.5% APR, 18mo, daily | $5,349.13 | $5,349.1290 |
| 5 | APY from 5% APR monthly | 5.1162% | 5.1162% |
| 6 | APR from 5.1162% APY monthly | 5.0000% | 5.0000% |
| 7 | APY from 6% APR quarterly | 6.1364% | 6.1364% |
| 8 | Savings goal $10,000 in 2y @ 4% | $400.92/mo | $400.9159 |
| 9 | Savings goal $5,000 in 1y @ 0% | $416.67/mo | $416.6667 |
| 10 | CD ladder $12,000, 1/2/3/4y @ 4.0/4.3/4.6/4.9% — rung maturities | $3,120.00 / $3,263.55 / $3,433.34 / $3,632.65 | matched to $0.01 |
| 11 | CD ladder total maturity / interest | $13,449.53 / $1,449.53 | matched to $0.01 |
| 12 | Emergency fund $3,200/mo × 6mo | $19,200 target; $1,600/mo to fund in 12mo | matched |
| 13 | Months covered by $9,500 @ $2,800/mo | 3.39 months | 3.3929 |
| 14 | Inflation $10,000, 3%, 10y | $7,440.94 real value | $7,440.9391 |
| 15 | Inflation $50,000, 2.5%, 20y | $30,513.55 real value | $30,513.5471 |
| 16 | Rule of 72 @ 6% / 8% | 12y / 9y | 12 / 9 |

## Live-render check (2026-12-05)

The production static export (`out/`) was served locally and each of the 7
calculator pages was fetched. Every page returned HTTP 200 with its correct
SEO title, its FAQPage JSON-LD schema, and its default computed value already
rendered in the HTML — matching the verified values above
(e.g. compound interest page shows $31,998.32, CD page shows $10,511.62).

## Known limits of the verification

- Formulas assume end-of-month deposits and constant rates; real bank
  products vary (fees, tiered rates, early-withdrawal penalties are not
  modelled and the pages say so).
- The 0% interest edge case (division by zero in the annuity formula) is
  handled with a separate branch and tested (case 9).
