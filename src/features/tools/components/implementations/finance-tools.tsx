"use client";

import { useState } from "react";
import { GlassCard } from "@/components/ui/glass-card";
import {
  formatMetric,
  ToolActionRow,
  ToolErrorBanner,
  ToolField,
  ToolInput,
  ToolModeTabs,
  ToolSelect,
  ToolStatGrid,
} from "@/features/tools/components/tool-ui";
import {
  calculateCompoundInterest,
  calculateEmi,
  calculateGst,
  calculateProfitMargin,
  calculateSimpleInterest,
  type CompoundFrequency,
} from "@/features/tools/lib/calculators";

export function EmiCalculatorTool() {
  const [principal, setPrincipal] = useState("500000");
  const [rate, setRate] = useState("8.5");
  const [tenureValue, setTenureValue] = useState("60");
  const [tenureUnit, setTenureUnit] = useState<"months" | "years">("months");

  const parsedPrincipal = Number(principal);
  const parsedRate = Number(rate);
  const rawTenure = Number(tenureValue);
  const months =
    tenureUnit === "years" ? Math.round(rawTenure * 12) : rawTenure;

  const emptyError =
    principal.trim() === "" || rate.trim() === "" || tenureValue.trim() === ""
      ? "Fill in loan amount, annual rate, and tenure."
      : null;

  const result = emptyError
    ? null
    : calculateEmi(parsedPrincipal, parsedRate, months);

  return (
    <div className="grid gap-6 lg:grid-cols-12">
      <GlassCard variant="strong" className="lg:col-span-6">
        <div className="flex flex-col gap-4">
          <ToolField id="emi-principal" label="Loan Principal">
            <ToolInput
              id="emi-principal"
              type="number"
              min="1"
              step="any"
              value={principal}
              onChange={(e) => setPrincipal(e.target.value)}
            />
          </ToolField>

          <ToolField id="emi-rate" label="Annual Interest Rate (%)">
            <ToolInput
              id="emi-rate"
              type="number"
              min="0"
              max="100"
              step="0.01"
              value={rate}
              onChange={(e) => setRate(e.target.value)}
            />
          </ToolField>

          <div className="grid gap-3 sm:grid-cols-[1fr_140px]">
            <ToolField id="emi-tenure" label="Loan Tenure">
              <ToolInput
                id="emi-tenure"
                type="number"
                min="1"
                step="1"
                value={tenureValue}
                onChange={(e) => setTenureValue(e.target.value)}
              />
            </ToolField>
            <ToolField id="emi-unit" label="Unit">
              <ToolSelect
                id="emi-unit"
                value={tenureUnit}
                onChange={(e) =>
                  setTenureUnit(e.target.value as "months" | "years")
                }
              >
                <option value="months" className="bg-[var(--nexora-bg-secondary)]">
                  Months
                </option>
                <option value="years" className="bg-[var(--nexora-bg-secondary)]">
                  Years
                </option>
              </ToolSelect>
            </ToolField>
          </div>

          <ToolActionRow
            onReset={() => {
              setPrincipal("500000");
              setRate("8.5");
              setTenureValue("60");
              setTenureUnit("months");
            }}
            copyText={
              result?.ok
                ? `Monthly EMI: ${formatMetric(result.data.monthlyEmi)} | Total Interest: ${formatMetric(result.data.totalInterest)} | Total Payment: ${formatMetric(result.data.totalPayment)}`
                : ""
            }
          />
        </div>
      </GlassCard>

      <GlassCard variant="default" className="lg:col-span-6">
        <p className="text-xs font-semibold tracking-wider text-[var(--nexora-cyan)] uppercase">
          Amortization Summary
        </p>
        <div className="mt-4">
          {emptyError ? (
            <ToolErrorBanner message={emptyError} />
          ) : result && !result.ok ? (
            <ToolErrorBanner message={result.error} />
          ) : result && result.ok ? (
            <div className="space-y-4">
              <div className="glass-pill rounded-2xl p-5">
                <p className="text-xs text-[var(--nexora-muted)]">
                  Monthly Installment ({result.data.totalMonths} months)
                </p>
                <p className="mt-1 font-display text-4xl font-bold text-[var(--nexora-text)]">
                  {formatMetric(result.data.monthlyEmi)}
                </p>
              </div>

              <ToolStatGrid
                items={[
                  { label: "Principal Amount", value: formatMetric(parsedPrincipal), accent: "violet" },
                  { label: "Total Interest", value: formatMetric(result.data.totalInterest), accent: "cyan" },
                  { label: "Total Repayment", value: formatMetric(result.data.totalPayment) },
                  {
                    label: "Principal / Interest Split",
                    value: `${result.data.principalSharePercent.toFixed(1)}% / ${result.data.interestSharePercent.toFixed(1)}%`,
                  },
                ]}
              />

              <div className="space-y-1.5">
                <div className="flex h-2.5 overflow-hidden rounded-full bg-white/15">
                  <div
                    className="bg-[var(--nexora-accent)]"
                    style={{ width: `${result.data.principalSharePercent}%` }}
                  />
                  <div
                    className="bg-[var(--nexora-cyan)]"
                    style={{ width: `${result.data.interestSharePercent}%` }}
                  />
                </div>
                <div className="flex justify-between text-[11px] text-[var(--nexora-muted)]">
                  <span>Principal ({result.data.principalSharePercent.toFixed(1)}%)</span>
                  <span>Interest ({result.data.interestSharePercent.toFixed(1)}%)</span>
                </div>
              </div>
            </div>
          ) : null}
        </div>
      </GlassCard>
    </div>
  );
}

export function GstCalculatorTool() {
  const [mode, setMode] = useState<"exclusive" | "inclusive">("exclusive");
  const [amount, setAmount] = useState("10000");
  const [rate, setRate] = useState("18");

  const emptyError =
    amount.trim() === "" || rate.trim() === ""
      ? "Enter both amount and GST rate."
      : null;

  const result = emptyError
    ? null
    : calculateGst(Number(amount), Number(rate), mode);

  return (
    <div className="grid gap-6 lg:grid-cols-12">
      <GlassCard variant="strong" className="lg:col-span-6">
        <div className="flex flex-col gap-4">
          <ToolModeTabs
            ariaLabel="GST Calculation Mode"
            value={mode}
            onChange={setMode}
            options={[
              { id: "exclusive", label: "Add GST (Exclusive)" },
              { id: "inclusive", label: "Extract GST (Inclusive)" },
            ]}
          />

          <ToolField
            id="gst-amount"
            label={mode === "exclusive" ? "Net Base Amount" : "Gross Total Amount"}
          >
            <ToolInput
              id="gst-amount"
              type="number"
              min="0"
              step="any"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
            />
          </ToolField>

          <ToolField id="gst-rate" label="GST Rate (%)" hint="Quick slabs below">
            <ToolInput
              id="gst-rate"
              type="number"
              min="0"
              max="100"
              step="0.1"
              value={rate}
              onChange={(e) => setRate(e.target.value)}
            />
          </ToolField>

          <div className="flex flex-wrap gap-2">
            {["5", "12", "18", "28"].map((slab) => (
              <button
                key={slab}
                type="button"
                onClick={() => setRate(slab)}
                className={`glass-pill rounded-lg px-3 py-1 text-xs font-medium cursor-pointer ${
                  rate === slab
                    ? "border-[var(--nexora-cyan)] text-[var(--nexora-cyan)]"
                    : "text-[var(--nexora-muted)]"
                }`}
              >
                {slab}%
              </button>
            ))}
          </div>

          <ToolActionRow
            onReset={() => {
              setMode("exclusive");
              setAmount("10000");
              setRate("18");
            }}
            copyText={
              result?.ok
                ? `Base: ${formatMetric(result.data.baseAmount)} | GST (${rate}%): ${formatMetric(result.data.gstAmount)} | Total: ${formatMetric(result.data.totalAmount)}`
                : ""
            }
          />
        </div>
      </GlassCard>

      <GlassCard variant="default" className="lg:col-span-6">
        <p className="text-xs font-semibold tracking-wider text-[var(--nexora-cyan)] uppercase">
          Tax Breakdown
        </p>
        <div className="mt-4">
          {emptyError ? (
            <ToolErrorBanner message={emptyError} />
          ) : result && !result.ok ? (
            <ToolErrorBanner message={result.error} />
          ) : result && result.ok ? (
            <ToolStatGrid
              items={[
                { label: "Base Amount", value: formatMetric(result.data.baseAmount), accent: "violet" },
                { label: "Total GST", value: formatMetric(result.data.gstAmount), accent: "cyan" },
                { label: "CGST (50%)", value: formatMetric(result.data.cgst) },
                { label: "SGST (50%)", value: formatMetric(result.data.sgst) },
                { label: "Gross Total", value: formatMetric(result.data.totalAmount), accent: "cyan" },
              ]}
            />
          ) : null}
        </div>
      </GlassCard>
    </div>
  );
}

export function SimpleInterestTool() {
  const [principal, setPrincipal] = useState("25000");
  const [rate, setRate] = useState("7.5");
  const [duration, setDuration] = useState("4");
  const [unit, setUnit] = useState<"years" | "months">("years");

  const years = unit === "months" ? Number(duration) / 12 : Number(duration);
  const emptyError =
    principal.trim() === "" || rate.trim() === "" || duration.trim() === ""
      ? "Enter principal, rate, and time period."
      : null;

  const result = emptyError
    ? null
    : calculateSimpleInterest(Number(principal), Number(rate), years);

  return (
    <div className="grid gap-6 lg:grid-cols-12">
      <GlassCard variant="strong" className="lg:col-span-6">
        <div className="flex flex-col gap-4">
          <ToolField id="si-principal" label="Principal Amount">
            <ToolInput
              id="si-principal"
              type="number"
              min="1"
              step="any"
              value={principal}
              onChange={(e) => setPrincipal(e.target.value)}
            />
          </ToolField>

          <ToolField id="si-rate" label="Annual Rate (%)">
            <ToolInput
              id="si-rate"
              type="number"
              min="0"
              max="200"
              step="0.01"
              value={rate}
              onChange={(e) => setRate(e.target.value)}
            />
          </ToolField>

          <div className="grid gap-3 sm:grid-cols-[1fr_140px]">
            <ToolField id="si-time" label="Duration">
              <ToolInput
                id="si-time"
                type="number"
                min="0.01"
                step="any"
                value={duration}
                onChange={(e) => setDuration(e.target.value)}
              />
            </ToolField>
            <ToolField id="si-unit" label="Unit">
              <ToolSelect
                id="si-unit"
                value={unit}
                onChange={(e) => setUnit(e.target.value as "years" | "months")}
              >
                <option value="years" className="bg-[var(--nexora-bg-secondary)]">
                  Years
                </option>
                <option value="months" className="bg-[var(--nexora-bg-secondary)]">
                  Months
                </option>
              </ToolSelect>
            </ToolField>
          </div>

          <ToolActionRow
            onReset={() => {
              setPrincipal("25000");
              setRate("7.5");
              setDuration("4");
              setUnit("years");
            }}
            copyText={
              result?.ok
                ? `Principal: ${formatMetric(result.data.principal)} | Simple Interest: ${formatMetric(result.data.interest)} | Maturity Total: ${formatMetric(result.data.totalAmount)}`
                : ""
            }
          />
        </div>
      </GlassCard>

      <GlassCard variant="default" className="lg:col-span-6">
        <p className="text-xs font-semibold tracking-wider text-[var(--nexora-cyan)] uppercase">
          Interest Summary
        </p>
        <div className="mt-4">
          {emptyError ? (
            <ToolErrorBanner message={emptyError} />
          ) : result && !result.ok ? (
            <ToolErrorBanner message={result.error} />
          ) : result && result.ok ? (
            <ToolStatGrid
              items={[
                { label: "Principal", value: formatMetric(result.data.principal), accent: "violet" },
                { label: "Simple Interest", value: formatMetric(result.data.interest), accent: "cyan" },
                { label: "Total Maturity", value: formatMetric(result.data.totalAmount), accent: "cyan" },
                { label: "Effective Term", value: `${formatMetric(result.data.years, 2)} years` },
              ]}
            />
          ) : null}
        </div>
      </GlassCard>
    </div>
  );
}

export function CompoundInterestTool() {
  const [principal, setPrincipal] = useState("10000");
  const [rate, setRate] = useState("9");
  const [years, setYears] = useState("8");
  const [frequency, setFrequency] = useState<CompoundFrequency>(12);

  const emptyError =
    principal.trim() === "" || rate.trim() === "" || years.trim() === ""
      ? "Enter principal, annual rate, and years."
      : null;

  const result = emptyError
    ? null
    : calculateCompoundInterest(
        Number(principal),
        Number(rate),
        Number(years),
        frequency
      );

  return (
    <div className="grid gap-6 lg:grid-cols-12">
      <GlassCard variant="strong" className="lg:col-span-5">
        <div className="flex flex-col gap-4">
          <ToolField id="ci-principal" label="Initial Principal">
            <ToolInput
              id="ci-principal"
              type="number"
              min="1"
              step="any"
              value={principal}
              onChange={(e) => setPrincipal(e.target.value)}
            />
          </ToolField>

          <ToolField id="ci-rate" label="Annual Interest Rate (%)">
            <ToolInput
              id="ci-rate"
              type="number"
              min="0"
              max="200"
              step="0.01"
              value={rate}
              onChange={(e) => setRate(e.target.value)}
            />
          </ToolField>

          <ToolField id="ci-years" label="Investment Horizon (Years)">
            <ToolInput
              id="ci-years"
              type="number"
              min="0.1"
              max="100"
              step="any"
              value={years}
              onChange={(e) => setYears(e.target.value)}
            />
          </ToolField>

          <ToolField id="ci-freq" label="Compounding Frequency">
            <ToolSelect
              id="ci-freq"
              value={String(frequency)}
              onChange={(e) =>
                setFrequency(Number(e.target.value) as CompoundFrequency)
              }
            >
              <option value="1" className="bg-[var(--nexora-bg-secondary)]">
                Annually (1×/year)
              </option>
              <option value="2" className="bg-[var(--nexora-bg-secondary)]">
                Half-Yearly (2×/year)
              </option>
              <option value="4" className="bg-[var(--nexora-bg-secondary)]">
                Quarterly (4×/year)
              </option>
              <option value="12" className="bg-[var(--nexora-bg-secondary)]">
                Monthly (12×/year)
              </option>
              <option value="365" className="bg-[var(--nexora-bg-secondary)]">
                Daily (365×/year)
              </option>
            </ToolSelect>
          </ToolField>

          <ToolActionRow
            onReset={() => {
              setPrincipal("10000");
              setRate("9");
              setYears("8");
              setFrequency(12);
            }}
            copyText={
              result?.ok
                ? `Final Amount: ${formatMetric(result.data.finalAmount)} | Interest Earned: ${formatMetric(result.data.totalInterest)} | EAR: ${result.data.effectiveAnnualRate.toFixed(2)}%`
                : ""
            }
          />
        </div>
      </GlassCard>

      <GlassCard variant="default" className="lg:col-span-7">
        <p className="text-xs font-semibold tracking-wider text-[var(--nexora-cyan)] uppercase">
          Compounding Projection
        </p>
        <div className="mt-4">
          {emptyError ? (
            <ToolErrorBanner message={emptyError} />
          ) : result && !result.ok ? (
            <ToolErrorBanner message={result.error} />
          ) : result && result.ok ? (
            <div className="space-y-4">
              <ToolStatGrid
                items={[
                  { label: "Final Balance", value: formatMetric(result.data.finalAmount), accent: "cyan" },
                  { label: "Total Interest Earned", value: formatMetric(result.data.totalInterest), accent: "violet" },
                  { label: "Principal Deposited", value: formatMetric(result.data.principal) },
                  {
                    label: "Effective Annual Rate",
                    value: `${result.data.effectiveAnnualRate.toFixed(2)}%`,
                  },
                ]}
              />

              {result.data.schedule.length > 0 && (
                <div className="glass-pill max-h-56 overflow-y-auto rounded-xl p-3">
                  <table className="w-full text-left text-xs">
                    <thead className="border-b border-[var(--nexora-border)] text-[var(--nexora-muted)]">
                      <tr>
                        <th className="py-1.5 font-medium">Year</th>
                        <th className="py-1.5 font-medium">Interest Accrued</th>
                        <th className="py-1.5 text-right font-medium">Balance</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[var(--nexora-border)]/50">
                      {result.data.schedule.map((row) => (
                        <tr key={row.year}>
                          <td className="py-1.5 font-mono text-[var(--nexora-muted)]">
                            Y{row.year}
                          </td>
                          <td className="py-1.5 text-[var(--nexora-cyan)]">
                            {formatMetric(row.interestEarned)}
                          </td>
                          <td className="py-1.5 text-right font-semibold text-[var(--nexora-text)]">
                            {formatMetric(row.balance)}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          ) : null}
        </div>
      </GlassCard>
    </div>
  );
}

export function ProfitMarginTool() {
  const [cost, setCost] = useState("65");
  const [revenue, setRevenue] = useState("100");

  const emptyError =
    cost.trim() === "" || revenue.trim() === ""
      ? "Enter both cost price and selling revenue."
      : null;

  const result = emptyError
    ? null
    : calculateProfitMargin(Number(cost), Number(revenue));

  return (
    <div className="grid gap-6 lg:grid-cols-12">
      <GlassCard variant="strong" className="lg:col-span-6">
        <div className="flex flex-col gap-4">
          <ToolField id="pm-cost" label="Unit / Total Cost">
            <ToolInput
              id="pm-cost"
              type="number"
              min="0.01"
              step="any"
              value={cost}
              onChange={(e) => setCost(e.target.value)}
            />
          </ToolField>

          <ToolField id="pm-rev" label="Selling Price / Revenue">
            <ToolInput
              id="pm-rev"
              type="number"
              min="0"
              step="any"
              value={revenue}
              onChange={(e) => setRevenue(e.target.value)}
            />
          </ToolField>

          <ToolActionRow
            onReset={() => {
              setCost("65");
              setRevenue("100");
            }}
            copyText={
              result?.ok
                ? `Profit: ${formatMetric(result.data.profit)} | Margin: ${result.data.marginPercent.toFixed(2)}% | Markup: ${result.data.markupPercent.toFixed(2)}%`
                : ""
            }
          />
        </div>
      </GlassCard>

      <GlassCard variant="default" className="lg:col-span-6">
        <p className="text-xs font-semibold tracking-wider text-[var(--nexora-cyan)] uppercase">
          Margin Analysis
        </p>
        <div className="mt-4">
          {emptyError ? (
            <ToolErrorBanner message={emptyError} />
          ) : result && !result.ok ? (
            <ToolErrorBanner message={result.error} />
          ) : result && result.ok ? (
            <ToolStatGrid
              items={[
                {
                  label: result.data.isLoss ? "Net Loss" : "Gross Profit",
                  value: formatMetric(result.data.profit),
                  accent: result.data.isLoss ? "default" : "cyan",
                },
                {
                  label: "Profit Margin",
                  value: `${result.data.marginPercent.toFixed(2)}%`,
                  accent: "violet",
                },
                {
                  label: "Cost Markup",
                  value: `${result.data.markupPercent.toFixed(2)}%`,
                },
                {
                  label: "Status",
                  value:
                    result.data.profit > 0
                      ? "Profitable"
                      : result.data.profit === 0
                        ? "Break-Even"
                        : "Below Cost",
                },
              ]}
            />
          ) : null}
        </div>
      </GlassCard>
    </div>
  );
}
