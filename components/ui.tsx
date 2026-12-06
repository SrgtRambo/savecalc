"use client";

import type { ReactNode } from "react";
import { formatMoney } from "../lib/calc";

export function Field({ label, children, hint }: { label: string; children: ReactNode; hint?: string }) {
  return (
    <label className="field">
      <span className="field-label">{label}</span>
      {children}
      {hint ? <span className="field-hint">{hint}</span> : null}
    </label>
  );
}

export function MoneyInput({
  value,
  onChange,
  min = 0,
  step = 100,
}: {
  value: number;
  onChange: (v: number) => void;
  min?: number;
  step?: number;
}) {
  return (
    <span className="money-wrap">
      <span className="money-symbol">$</span>
      <input
        className="input money-input"
        type="number"
        min={min}
        step={step}
        value={Number.isFinite(value) ? value : ""}
        onChange={(e) => onChange(parseFloat(e.target.value) || 0)}
        inputMode="decimal"
      />
    </span>
  );
}

export function NumberInput({
  value,
  onChange,
  min = 0,
  max,
  step = 1,
  suffix,
}: {
  value: number;
  onChange: (v: number) => void;
  min?: number;
  max?: number;
  step?: number;
  suffix?: string;
}) {
  return (
    <span className="number-wrap">
      <input
        className="input"
        type="number"
        min={min}
        max={max}
        step={step}
        value={Number.isFinite(value) ? value : ""}
        onChange={(e) => onChange(parseFloat(e.target.value) || 0)}
        inputMode="decimal"
      />
      {suffix ? <span className="number-suffix">{suffix}</span> : null}
    </span>
  );
}

export function Select({
  value,
  onChange,
  options,
}: {
  value: string;
  onChange: (v: string) => void;
  options: { value: string; label: string }[];
}) {
  return (
    <select className="input select" value={value} onChange={(e) => onChange(e.target.value)}>
      {options.map((o) => (
        <option key={o.value} value={o.value}>
          {o.label}
        </option>
      ))}
    </select>
  );
}

export function ResultCard({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div className="result-card">
      <div className="result-card-title">{title}</div>
      {children}
    </div>
  );
}

export function ResultRow({ label, value, strong }: { label: string; value: string; strong?: boolean }) {
  return (
    <div className={`result-row${strong ? " strong" : ""}`}>
      <span>{label}</span>
      <span>{value}</span>
    </div>
  );
}

/** Simple horizontal breakdown bar: deposits vs interest. */
export function SplitBar({ deposits, interest }: { deposits: number; interest: number }) {
  const total = deposits + interest;
  const depPct = total > 0 ? (deposits / total) * 100 : 0;
  const intPct = total > 0 ? (interest / total) * 100 : 0;
  return (
    <div>
      <div className="split-bar">
        <div className="split-deposits" style={{ width: `${depPct}%` }} />
        <div className="split-interest" style={{ width: `${intPct}%` }} />
      </div>
      <div className="split-legend">
        <span>
          <i className="dot dot-deposits" /> Your deposits {formatMoney(deposits)} ({depPct.toFixed(1)}%)
        </span>
        <span>
          <i className="dot dot-interest" /> Interest {formatMoney(interest)} ({intPct.toFixed(1)}%)
        </span>
      </div>
    </div>
  );
}
