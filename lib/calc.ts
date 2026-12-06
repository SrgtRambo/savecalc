// Pure calculation functions for SaveCalc.
// Every function here is covered by scripts/verify-math.ts, which asserts
// against values computed independently with Python's Decimal module.
// Keep this file free of React/Next imports so it can be tested with plain Node.

export interface CompoundInterestInput {
  principal: number; // starting balance, $
  annualRatePct: number; // nominal annual rate, e.g. 5 for 5%
  compoundsPerYear: number; // 12 = monthly, 365 = daily, 1 = annually
  years: number;
  monthlyDeposit: number; // end-of-period deposits, $/month (0 = none)
}

export interface CompoundInterestResult {
  futureValue: number;
  totalDeposits: number;
  interestEarned: number;
}

export function compoundInterest(i: CompoundInterestInput): CompoundInterestResult {
  const r = i.annualRatePct / 100;
  const n = i.compoundsPerYear;
  const periods = n * i.years;
  const ratePerPeriod = r / n;
  const growth = Math.pow(1 + ratePerPeriod, periods);
  const principalValue = i.principal * growth;
  // Deposits are monthly; if compounding is not monthly, convert the
  // monthly deposit into an equivalent per-period deposit.
  const periodsPerMonth = n / 12;
  const depositPerPeriod = i.monthlyDeposit / periodsPerMonth;
  const depositsValue =
    ratePerPeriod === 0
      ? depositPerPeriod * periods
      : depositPerPeriod * ((growth - 1) / ratePerPeriod);
  const totalDeposits = i.principal + i.monthlyDeposit * 12 * i.years;
  const futureValue = principalValue + depositsValue;
  return {
    futureValue,
    totalDeposits,
    interestEarned: futureValue - totalDeposits,
  };
}

export interface CdInput {
  principal: number;
  aprPct: number; // nominal APR, e.g. 5 for 5%
  compoundsPerYear: number;
  termMonths: number;
}

export interface CdResult {
  maturityValue: number;
  interestEarned: number;
  apyPct: number;
}

/** APY from a nominal APR compounded n times per year. */
export function apyFromApr(aprPct: number, compoundsPerYear: number): number {
  const r = aprPct / 100;
  return (Math.pow(1 + r / compoundsPerYear, compoundsPerYear) - 1) * 100;
}

/** Nominal APR from an APY compounded n times per year. */
export function aprFromApy(apyPct: number, compoundsPerYear: number): number {
  const apy = apyPct / 100;
  return compoundsPerYear * (Math.pow(1 + apy, 1 / compoundsPerYear) - 1) * 100;
}

export function cdMaturity(i: CdInput): CdResult {
  const r = i.aprPct / 100;
  const years = i.termMonths / 12;
  const maturityValue = i.principal * Math.pow(1 + r / i.compoundsPerYear, i.compoundsPerYear * years);
  return {
    maturityValue,
    interestEarned: maturityValue - i.principal,
    apyPct: apyFromApr(i.aprPct, i.compoundsPerYear),
  };
}

export interface SavingsGoalInput {
  goalAmount: number;
  currentSavings: number;
  annualRatePct: number;
  compoundsPerYear: number;
  years: number;
}

export interface SavingsGoalResult {
  monthlyDeposit: number;
  totalDeposits: number;
  interestEarned: number;
  futureValueOfCurrentSavings: number;
}

/** Monthly deposit (end of month) needed to reach a goal. */
export function savingsGoal(i: SavingsGoalInput): SavingsGoalResult {
  const r = i.annualRatePct / 100;
  const n = i.compoundsPerYear;
  const periods = n * i.years;
  const ratePerPeriod = r / n;
  const growth = Math.pow(1 + ratePerPeriod, periods);
  const futureValueOfCurrentSavings = i.currentSavings * growth;
  const shortfall = Math.max(0, i.goalAmount - futureValueOfCurrentSavings);
  const periodsPerMonth = n / 12;
  const depositPerPeriod =
    ratePerPeriod === 0 ? shortfall / periods : shortfall * (ratePerPeriod / (growth - 1));
  const monthlyDeposit = depositPerPeriod * periodsPerMonth;
  const totalDeposits = monthlyDeposit * 12 * i.years;
  return {
    monthlyDeposit,
    totalDeposits,
    interestEarned: shortfall - totalDeposits,
    futureValueOfCurrentSavings,
  };
}

export interface LadderRungInput {
  termYears: number;
  aprPct: number;
}

export interface LadderRungResult extends LadderRungInput {
  deposit: number;
  maturityValue: number;
  interestEarned: number;
  apyPct: number;
}

export interface LadderResult {
  rungs: LadderRungResult[];
  totalDeposit: number;
  totalMaturityValue: number;
  totalInterest: number;
  firstMaturityMonths: number;
}

/** CD ladder: total split evenly across rungs, each rung annual compounding. */
export function cdLadder(totalDeposit: number, rungs: LadderRungInput[]): LadderResult {
  const deposit = totalDeposit / rungs.length;
  const out: LadderRungResult[] = rungs.map((rung) => {
    const maturityValue = deposit * Math.pow(1 + rung.aprPct / 100, rung.termYears);
    return {
      ...rung,
      deposit,
      maturityValue,
      interestEarned: maturityValue - deposit,
      apyPct: apyFromApr(rung.aprPct, 1),
    };
  });
  return {
    rungs: out,
    totalDeposit,
    totalMaturityValue: out.reduce((s, r) => s + r.maturityValue, 0),
    totalInterest: out.reduce((s, r) => s + r.interestEarned, 0),
    firstMaturityMonths: Math.min(...rungs.map((r) => r.termYears)) * 12,
  };
}

export interface EmergencyFundInput {
  monthlyExpenses: number;
  monthsToCover: number; // target, e.g. 3 or 6
  currentSavings: number;
}

export interface EmergencyFundResult {
  target: number;
  monthsCovered: number;
  shortfall: number;
  monthlyDepositToReachIn12Months: number;
}

export function emergencyFund(i: EmergencyFundInput): EmergencyFundResult {
  const target = i.monthlyExpenses * i.monthsToCover;
  const monthsCovered = i.monthlyExpenses > 0 ? i.currentSavings / i.monthlyExpenses : 0;
  const shortfall = Math.max(0, target - i.currentSavings);
  return {
    target,
    monthsCovered,
    shortfall,
    monthlyDepositToReachIn12Months: shortfall / 12,
  };
}

export interface InflationInput {
  presentValue: number;
  annualInflationPct: number;
  years: number;
}

export interface InflationResult {
  realValue: number;
  purchasingPowerLost: number;
  purchasingPowerLostPct: number;
}

/** What today's dollars will be worth in future dollars' purchasing power. */
export function inflationAdjustedValue(i: InflationInput): InflationResult {
  const realValue = i.presentValue / Math.pow(1 + i.annualInflationPct / 100, i.years);
  return {
    realValue,
    purchasingPowerLost: i.presentValue - realValue,
    purchasingPowerLostPct: ((i.presentValue - realValue) / i.presentValue) * 100,
  };
}

/** Rule of 72: years for money to double at a given annual rate. */
export function yearsToDouble(annualRatePct: number): number {
  if (annualRatePct <= 0) return Infinity;
  return 72 / annualRatePct;
}

export function formatMoney(n: number): string {
  return n.toLocaleString("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 2 });
}

export function formatPct(n: number, digits = 2): string {
  return `${n.toFixed(digits)}%`;
}
