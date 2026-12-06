"use client";

import { useMemo, useState } from "react";
import {
  apyFromApr,
  aprFromApy,
  cdLadder,
  cdMaturity,
  compoundInterest,
  emergencyFund,
  formatMoney,
  formatPct,
  inflationAdjustedValue,
  savingsGoal,
  yearsToDouble,
} from "../lib/calc";
import { Field, MoneyInput, NumberInput, ResultCard, ResultRow, Select, SplitBar } from "./ui";

function CalcGrid({ children }: { children: React.ReactNode }) {
  return <div className="calc-grid">{children}</div>;
}

function Inputs({ children }: { children: React.ReactNode }) {
  return <div className="calc-inputs">{children}</div>;
}

function Results({ children }: { children: React.ReactNode }) {
  return <div className="calc-results">{children}</div>;
}

const COMPOUND_OPTIONS = [
  { value: "1", label: "Annually" },
  { value: "2", label: "Semi-annually" },
  { value: "4", label: "Quarterly" },
  { value: "12", label: "Monthly" },
  { value: "365", label: "Daily" },
];

export function CompoundInterestCalculator() {
  const [principal, setPrincipal] = useState(10000);
  const [rate, setRate] = useState(5);
  const [compounds, setCompounds] = useState("12");
  const [years, setYears] = useState(10);
  const [deposit, setDeposit] = useState(100);
  const r = useMemo(
    () =>
      compoundInterest({
        principal,
        annualRatePct: rate,
        compoundsPerYear: parseInt(compounds, 10),
        years,
        monthlyDeposit: deposit,
      }),
    [principal, rate, compounds, years, deposit],
  );
  const yearly = useMemo(() => {
    const rows = [];
    for (let y = 1; y <= Math.min(years, 30); y++) {
      const v = compoundInterest({
        principal,
        annualRatePct: rate,
        compoundsPerYear: parseInt(compounds, 10),
        years: y,
        monthlyDeposit: deposit,
      });
      rows.push({ year: y, balance: v.futureValue });
    }
    return rows;
  }, [principal, rate, compounds, years, deposit]);
  return (
    <CalcGrid>
      <Inputs>
        <Field label="Starting balance">
          <MoneyInput value={principal} onChange={setPrincipal} />
        </Field>
        <Field label="Annual interest rate">
          <NumberInput value={rate} onChange={setRate} step={0.1} min={0} max={30} suffix="%" />
        </Field>
        <Field label="Compounds">
          <Select value={compounds} onChange={setCompounds} options={COMPOUND_OPTIONS} />
        </Field>
        <Field label="Years to save">
          <NumberInput value={years} onChange={setYears} min={1} max={50} suffix="years" />
        </Field>
        <Field label="Monthly deposit" hint="Added at the end of each month. Enter 0 for none.">
          <MoneyInput value={deposit} onChange={setDeposit} />
        </Field>
      </Inputs>
      <Results>
        <ResultCard title="Balance at the end">
          <div className="big-number">{formatMoney(r.futureValue)}</div>
          <ResultRow label="You deposited" value={formatMoney(r.totalDeposits)} />
          <ResultRow label="Interest earned" value={formatMoney(r.interestEarned)} strong />
          <SplitBar deposits={r.totalDeposits} interest={r.interestEarned} />
          <p className="result-note">
            At {formatPct(rate)} your money doubles roughly every {yearsToDouble(rate).toFixed(1)} years
            (Rule of 72).
          </p>
        </ResultCard>
        <ResultCard title="Balance year by year">
          <table className="mini-table">
            <thead>
              <tr>
                <th>Year</th>
                <th>Balance</th>
              </tr>
            </thead>
            <tbody>
              {yearly.map((row) => (
                <tr key={row.year}>
                  <td>{row.year}</td>
                  <td>{formatMoney(row.balance)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </ResultCard>
      </Results>
    </CalcGrid>
  );
}

export function CdCalculator() {
  const [principal, setPrincipal] = useState(10000);
  const [apr, setApr] = useState(5);
  const [compounds, setCompounds] = useState("12");
  const [termMonths, setTermMonths] = useState(12);
  const r = useMemo(
    () => cdMaturity({ principal, aprPct: apr, compoundsPerYear: parseInt(compounds, 10), termMonths }),
    [principal, apr, compounds, termMonths],
  );
  return (
    <CalcGrid>
      <Inputs>
        <Field label="Deposit amount">
          <MoneyInput value={principal} onChange={setPrincipal} />
        </Field>
        <Field label="APR">
          <NumberInput value={apr} onChange={setApr} step={0.05} min={0} max={20} suffix="%" />
        </Field>
        <Field label="Term">
          <NumberInput value={termMonths} onChange={setTermMonths} min={1} max={120} suffix="months" />
        </Field>
        <Field label="Compounds">
          <Select value={compounds} onChange={setCompounds} options={COMPOUND_OPTIONS} />
        </Field>
      </Inputs>
      <Results>
        <ResultCard title="At maturity">
          <div className="big-number">{formatMoney(r.maturityValue)}</div>
          <ResultRow label="Your deposit" value={formatMoney(principal)} />
          <ResultRow label="Interest earned" value={formatMoney(r.interestEarned)} strong />
          <ResultRow label="True APY" value={formatPct(r.apyPct, 4)} strong />
          <p className="result-note">
            Compare CDs by APY, not APR — APY includes compounding. A {formatPct(apr)} APR compounded{" "}
            {parseInt(compounds, 10) === 365 ? "daily" : parseInt(compounds, 10) === 12 ? "monthly" : "annually"}{" "}
            is a {formatPct(r.apyPct, 4)} APY.
          </p>
        </ResultCard>
      </Results>
    </CalcGrid>
  );
}

export function CdLadderCalculator() {
  const [total, setTotal] = useState(12000);
  const [rates, setRates] = useState<[number, number, number, number]>([4.0, 4.3, 4.6, 4.9]);
  const r = useMemo(
    () =>
      cdLadder(total, [
        { termYears: 1, aprPct: rates[0] },
        { termYears: 2, aprPct: rates[1] },
        { termYears: 3, aprPct: rates[2] },
        { termYears: 4, aprPct: rates[3] },
      ]),
    [total, rates],
  );
  const setRate = (i: number, v: number) => {
    const next = [...rates] as [number, number, number, number];
    next[i] = v;
    setRates(next);
  };
  return (
    <CalcGrid>
      <Inputs>
        <Field label="Total to invest">
          <MoneyInput value={total} onChange={setTotal} />
        </Field>
        {([1, 2, 3, 4] as const).map((term, i) => (
          <Field key={term} label={`${term}-year CD rate`}>
            <NumberInput value={rates[i]} onChange={(v) => setRate(i, v)} step={0.05} min={0} max={20} suffix="%" />
          </Field>
        ))}
        <p className="field-hint">The deposit is split evenly — {formatMoney(total / 4)} per rung.</p>
      </Inputs>
      <Results>
        <ResultCard title="Whole ladder at full maturity">
          <div className="big-number">{formatMoney(r.totalMaturityValue)}</div>
          <ResultRow label="Total deposited" value={formatMoney(r.totalDeposit)} />
          <ResultRow label="Total interest" value={formatMoney(r.totalInterest)} strong />
          <ResultRow label="First cash frees up in" value={`${r.firstMaturityMonths} months`} />
        </ResultCard>
        <ResultCard title="Each rung">
          <table className="mini-table">
            <thead>
              <tr>
                <th>Term</th>
                <th>Rate</th>
                <th>Matures at</th>
              </tr>
            </thead>
            <tbody>
              {r.rungs.map((rung) => (
                <tr key={rung.termYears}>
                  <td>
                    {rung.termYears} year{rung.termYears > 1 ? "s" : ""}
                  </td>
                  <td>{formatPct(rung.aprPct, 1)}</td>
                  <td>{formatMoney(rung.maturityValue)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </ResultCard>
      </Results>
    </CalcGrid>
  );
}

export function SavingsGoalCalculator() {
  const [goal, setGoal] = useState(10000);
  const [current, setCurrent] = useState(0);
  const [rate, setRate] = useState(4);
  const [years, setYears] = useState(2);
  const r = useMemo(
    () =>
      savingsGoal({
        goalAmount: goal,
        currentSavings: current,
        annualRatePct: rate,
        compoundsPerYear: 12,
        years,
      }),
    [goal, current, rate, years],
  );
  return (
    <CalcGrid>
      <Inputs>
        <Field label="Goal amount">
          <MoneyInput value={goal} onChange={setGoal} />
        </Field>
        <Field label="Already saved">
          <MoneyInput value={current} onChange={setCurrent} />
        </Field>
        <Field label="Interest rate your savings earn">
          <NumberInput value={rate} onChange={setRate} step={0.1} min={0} max={20} suffix="%" />
        </Field>
        <Field label="Years until you need it">
          <NumberInput value={years} onChange={setYears} min={0.25} max={30} step={0.25} suffix="years" />
        </Field>
      </Inputs>
      <Results>
        <ResultCard title="Save this much each month">
          <div className="big-number">{formatMoney(r.monthlyDeposit)}</div>
          <ResultRow label="Total you will deposit" value={formatMoney(r.totalDeposits)} />
          <ResultRow label="Interest covers" value={formatMoney(r.interestEarned)} />
          <ResultRow label="Your current savings grow to" value={formatMoney(r.futureValueOfCurrentSavings)} />
          <p className="result-note">
            That is about {formatMoney(r.monthlyDeposit * 12)} a year. Set up an automatic transfer on payday and
            the goal takes care of itself.
          </p>
        </ResultCard>
      </Results>
    </CalcGrid>
  );
}

export function ApyAprConverter() {
  const [direction, setDirection] = useState("apr-to-apy");
  const [rate, setRate] = useState(5);
  const [compounds, setCompounds] = useState("12");
  const n = parseInt(compounds, 10);
  const result = direction === "apr-to-apy" ? apyFromApr(rate, n) : aprFromApy(rate, n);
  return (
    <CalcGrid>
      <Inputs>
        <Field label="Convert">
          <Select
            value={direction}
            onChange={setDirection}
            options={[
              { value: "apr-to-apy", label: "APR → APY" },
              { value: "apy-to-apr", label: "APY → APR" },
            ]}
          />
        </Field>
        <Field label={direction === "apr-to-apy" ? "APR" : "APY"}>
          <NumberInput value={rate} onChange={setRate} step={0.05} min={0} max={30} suffix="%" />
        </Field>
        <Field label="Compounds">
          <Select value={compounds} onChange={setCompounds} options={COMPOUND_OPTIONS} />
        </Field>
      </Inputs>
      <Results>
        <ResultCard title={direction === "apr-to-apy" ? "APY (what you actually earn)" : "APR (before compounding)"}>
          <div className="big-number">{formatPct(result, 4)}</div>
          <ResultRow
            label={direction === "apr-to-apy" ? "APR entered" : "APY entered"}
            value={formatPct(rate, 2)}
          />
          <ResultRow
            label="Compounding"
            value={n === 365 ? "Daily" : n === 12 ? "Monthly" : n === 4 ? "Quarterly" : n === 2 ? "Semi-annually" : "Annually"}
          />
          <p className="result-note">
            On $10,000 for one year, {formatPct(result, 4)}{" "}
            {direction === "apr-to-apy" ? "APY" : "APR"} means{" "}
            {formatMoney(10000 * (result / 100))} of interest.
          </p>
        </ResultCard>
      </Results>
    </CalcGrid>
  );
}

export function EmergencyFundCalculator() {
  const [expenses, setExpenses] = useState(3200);
  const [months, setMonths] = useState(6);
  const [savings, setSavings] = useState(0);
  const r = useMemo(
    () => emergencyFund({ monthlyExpenses: expenses, monthsToCover: months, currentSavings: savings }),
    [expenses, months, savings],
  );
  return (
    <CalcGrid>
      <Inputs>
        <Field label="Monthly essential expenses" hint="Rent, food, utilities, transport, insurance — not fun money.">
          <MoneyInput value={expenses} onChange={setExpenses} />
        </Field>
        <Field label="Months to cover">
          <Select
            value={String(months)}
            onChange={(v) => setMonths(parseInt(v, 10))}
            options={[
              { value: "3", label: "3 months — stable income" },
              { value: "6", label: "6 months — standard advice" },
              { value: "9", label: "9 months — variable income" },
              { value: "12", label: "12 months — maximum safety" },
            ]}
          />
        </Field>
        <Field label="Already saved for emergencies">
          <MoneyInput value={savings} onChange={setSavings} />
        </Field>
      </Inputs>
      <Results>
        <ResultCard title="Your emergency fund target">
          <div className="big-number">{formatMoney(r.target)}</div>
          <ResultRow label="Months your savings cover now" value={`${r.monthsCovered.toFixed(1)} months`} strong />
          <ResultRow label="Still to save" value={formatMoney(r.shortfall)} />
          <ResultRow
            label="Monthly deposit to get there in 12 months"
            value={formatMoney(r.monthlyDepositToReachIn12Months)}
            strong
          />
          <p className="result-note">
            {r.shortfall === 0
              ? "You are fully funded. Keep the money in a high-yield savings account so it stays available and earns interest."
              : "Start with a $1,000 starter fund if the full target feels far away — it stops the next emergency going on a credit card."}
          </p>
        </ResultCard>
      </Results>
    </CalcGrid>
  );
}

export function InflationCalculator() {
  const [amount, setAmount] = useState(10000);
  const [inflation, setInflation] = useState(3);
  const [years, setYears] = useState(10);
  const r = useMemo(
    () => inflationAdjustedValue({ presentValue: amount, annualInflationPct: inflation, years }),
    [amount, inflation, years],
  );
  return (
    <CalcGrid>
      <Inputs>
        <Field label="Amount today">
          <MoneyInput value={amount} onChange={setAmount} />
        </Field>
        <Field label="Average annual inflation">
          <NumberInput value={inflation} onChange={setInflation} step={0.1} min={0} max={20} suffix="%" />
        </Field>
        <Field label="Years from now">
          <NumberInput value={years} onChange={setYears} min={1} max={50} suffix="years" />
        </Field>
      </Inputs>
      <Results>
        <ResultCard title="What it will buy, in today's dollars">
          <div className="big-number">{formatMoney(r.realValue)}</div>
          <ResultRow label="Purchasing power lost" value={formatMoney(r.purchasingPowerLost)} strong />
          <ResultRow label="Lost" value={formatPct(r.purchasingPowerLostPct, 1)} />
          <p className="result-note">
            Cash earning 0% loses about {formatPct(r.purchasingPowerLostPct, 1)} of its buying power over {years}{" "}
            years at {formatPct(inflation, 1)} inflation. That is why the interest rate on savings matters — it has
            to beat inflation just to stand still.
          </p>
        </ResultCard>
      </Results>
    </CalcGrid>
  );
}

/* The seven components above are exported individually (export function …)
   and imported by name in app/calculators/[slug]/page.tsx. */
