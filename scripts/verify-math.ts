// Math verification for SaveCalc.
// Expected values were computed INDEPENDENTLY with Python's Decimal module
// (28-digit precision) on 2026-12-05 — see verify-math-results.md.
// Run:  node scripts/verify-math.ts        (Node 24 runs .ts directly)
// Exit code 0 = all pass, 1 = any failure.

import {
  apyFromApr,
  aprFromApy,
  cdLadder,
  cdMaturity,
  compoundInterest,
  emergencyFund,
  inflationAdjustedValue,
  savingsGoal,
  yearsToDouble,
} from "../lib/calc.ts";

let passed = 0;
let failed = 0;
const failures: string[] = [];

function check(name: string, actual: number, expected: number, tol = 0.01) {
  const ok = Math.abs(actual - expected) <= tol;
  if (ok) {
    passed++;
    console.log(`  PASS  ${name}: ${actual.toFixed(4)} (expected ${expected})`);
  } else {
    failed++;
    failures.push(`${name}: got ${actual}, expected ${expected}`);
    console.log(`  FAIL  ${name}: got ${actual.toFixed(4)}, expected ${expected}`);
  }
}

console.log("1. Compound interest — $10,000 at 5%, monthly compounding, 10 years");
const ci1 = compoundInterest({ principal: 10000, annualRatePct: 5, compoundsPerYear: 12, years: 10, monthlyDeposit: 0 });
check("future value, no deposits", ci1.futureValue, 16470.09);
check("interest earned, no deposits", ci1.interestEarned, 6470.09);

console.log("2. Compound interest — same, plus $100/month deposits");
const ci2 = compoundInterest({ principal: 10000, annualRatePct: 5, compoundsPerYear: 12, years: 10, monthlyDeposit: 100 });
check("future value, $100/mo", ci2.futureValue, 31998.32);
check("interest earned, $100/mo", ci2.interestEarned, 9998.32);
check("total deposits, $100/mo", ci2.totalDeposits, 22000);

console.log("3. CD — $10,000 at 5% APR, 12 months, monthly compounding");
const cd1 = cdMaturity({ principal: 10000, aprPct: 5, compoundsPerYear: 12, termMonths: 12 });
check("maturity value", cd1.maturityValue, 10511.62);
check("interest earned", cd1.interestEarned, 511.62);
check("APY", cd1.apyPct, 5.1162, 0.0001);

console.log("4. CD — $5,000 at 4.5% APR, 18 months, daily compounding");
const cd2 = cdMaturity({ principal: 5000, aprPct: 4.5, compoundsPerYear: 365, termMonths: 18 });
check("maturity value", cd2.maturityValue, 5349.13);

console.log("5. APY <-> APR conversions");
check("APY from 5% APR monthly", apyFromApr(5, 12), 5.1162, 0.0001);
check("APR from 5.1162% APY monthly", aprFromApy(5.1162, 12), 5.0, 0.0001);
check("APY from 6% APR quarterly", apyFromApr(6, 4), 6.1364, 0.0001);
check("APR from 0% APY", aprFromApy(0, 12), 0, 0.0001);

console.log("6. Savings goal — $10,000 in 2 years at 4%, monthly compounding");
const sg1 = savingsGoal({ goalAmount: 10000, currentSavings: 0, annualRatePct: 4, compoundsPerYear: 12, years: 2 });
check("monthly deposit needed", sg1.monthlyDeposit, 400.92);
console.log("7. Savings goal — $5,000 in 1 year at 0%");
const sg2 = savingsGoal({ goalAmount: 5000, currentSavings: 0, annualRatePct: 0, compoundsPerYear: 12, years: 1 });
check("monthly deposit at 0%", sg2.monthlyDeposit, 416.67);

console.log("8. CD ladder — $12,000 across 1/2/3/4-year rungs at 4.0/4.3/4.6/4.9%");
const lad = cdLadder(12000, [
  { termYears: 1, aprPct: 4.0 },
  { termYears: 2, aprPct: 4.3 },
  { termYears: 3, aprPct: 4.6 },
  { termYears: 4, aprPct: 4.9 },
]);
check("rung 1 maturity", lad.rungs[0].maturityValue, 3120.0);
check("rung 2 maturity", lad.rungs[1].maturityValue, 3263.55);
check("rung 3 maturity", lad.rungs[2].maturityValue, 3433.34);
check("rung 4 maturity", lad.rungs[3].maturityValue, 3632.65);
check("total maturity value", lad.totalMaturityValue, 13449.53);
check("total interest", lad.totalInterest, 1449.53);
check("first maturity (months)", lad.firstMaturityMonths, 12);

console.log("9. Emergency fund — $3,200/mo expenses, 6-month target");
const ef1 = emergencyFund({ monthlyExpenses: 3200, monthsToCover: 6, currentSavings: 0 });
check("6-month target", ef1.target, 19200);
check("shortfall from $0", ef1.shortfall, 19200);
check("monthly deposit to reach in 12 mo", ef1.monthlyDepositToReachIn12Months, 1600);
const ef2 = emergencyFund({ monthlyExpenses: 2800, monthsToCover: 6, currentSavings: 9500 });
check("months covered by $9,500", ef2.monthsCovered, 3.39);

console.log("10. Inflation — purchasing power");
const inf1 = inflationAdjustedValue({ presentValue: 10000, annualInflationPct: 3, years: 10 });
check("real value of $10,000 in 10y at 3%", inf1.realValue, 7440.94);
const inf2 = inflationAdjustedValue({ presentValue: 50000, annualInflationPct: 2.5, years: 20 });
check("real value of $50,000 in 20y at 2.5%", inf2.realValue, 30513.55);
check("purchasing power lost %", inf1.purchasingPowerLostPct, 25.59, 0.01);

console.log("11. Rule of 72");
check("years to double at 6%", yearsToDouble(6), 12);
check("years to double at 8%", yearsToDouble(8), 9);

console.log(`\n${passed} passed, ${failed} failed.`);
if (failed > 0) {
  console.log("Failures:", failures.join(" | "));
  process.exit(1);
}
