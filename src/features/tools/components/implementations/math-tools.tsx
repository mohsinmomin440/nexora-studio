"use client";

import { useState } from "react";
import { ArrowLeftRight } from "lucide-react";
import { Button } from "@/components/ui/button";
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
  ToolTextarea,
} from "@/features/tools/components/tool-ui";
import {
  calculateAverageStats,
  calculatePercentage,
  convertUnitValue,
  UNIT_CATEGORIES,
  type PercentageMode,
  type UnitCategoryKey,
} from "@/features/tools/lib/calculators";

export function PercentageCalculatorTool() {
  const [mode, setMode] = useState<PercentageMode>("of");
  const [a, setA] = useState("15");
  const [b, setB] = useState("240");

  const numA = Number(a);
  const numB = Number(b);
  const emptyError =
    a.trim() === "" || b.trim() === ""
      ? "Enter both values to compute the result."
      : null;

  const computed = emptyError ? null : calculatePercentage(mode, numA, numB);

  const labels: Record<PercentageMode, { a: string; b: string }> = {
    of: { a: "Percentage (%)", b: "Base Value" },
    whatPercent: { a: "Part Value", b: "Total Whole" },
    change: { a: "Initial Value", b: "New Value" },
  };

  const reset = () => {
    setMode("of");
    setA("15");
    setB("240");
  };

  const resultString =
    computed && computed.ok
      ? `${formatMetric(computed.data.primaryValue, 4)}${mode === "of" ? "" : "%"}`
      : "";

  return (
    <div className="grid gap-6 lg:grid-cols-12">
      <GlassCard variant="strong" className="lg:col-span-6">
        <div className="flex flex-col gap-5">
          <ToolModeTabs
            ariaLabel="Percentage calculation mode"
            value={mode}
            onChange={setMode}
            options={[
              { id: "of", label: "X% of Y" },
              { id: "whatPercent", label: "X is what % of Y" },
              { id: "change", label: "% Change" },
            ]}
          />

          <div className="grid gap-4 sm:grid-cols-2">
            <ToolField id="pct-a" label={labels[mode].a}>
              <ToolInput
                id="pct-a"
                type="number"
                step="any"
                value={a}
                onChange={(e) => setA(e.target.value)}
              />
            </ToolField>

            <ToolField id="pct-b" label={labels[mode].b}>
              <ToolInput
                id="pct-b"
                type="number"
                step="any"
                value={b}
                onChange={(e) => setB(e.target.value)}
              />
            </ToolField>
          </div>

          <ToolActionRow
            onReset={reset}
            copyText={
              computed?.ok
                ? `${computed.data.label}: ${resultString}`
                : ""
            }
          />
        </div>
      </GlassCard>

      <GlassCard variant="default" className="lg:col-span-6">
        <p className="text-xs font-semibold tracking-wider text-[var(--nexora-cyan)] uppercase">
          Result
        </p>
        {emptyError ? (
          <div className="mt-4">
            <ToolErrorBanner message={emptyError} />
          </div>
        ) : computed && !computed.ok ? (
          <div className="mt-4">
            <ToolErrorBanner message={computed.error} />
          </div>
        ) : computed && computed.ok ? (
          <div className="mt-4 space-y-4">
            <div className="glass-pill rounded-2xl p-5">
              <p className="text-xs text-[var(--nexora-muted)]">
                {computed.data.label}
              </p>
              <p className="mt-1.5 font-display text-4xl font-bold text-[var(--nexora-text)]">
                {resultString}
              </p>
              {computed.data.secondaryText && (
                <p className="mt-2 text-xs text-[var(--nexora-cyan)]">
                  {computed.data.secondaryText}
                </p>
              )}
            </div>
          </div>
        ) : null}
      </GlassCard>
    </div>
  );
}

export function AverageCalculatorTool() {
  const [rawInput, setRawInput] = useState("12, 18, 24, 24, 30, 42");
  const result = calculateAverageStats(rawInput);

  const summary = result.ok
    ? `Mean: ${formatMetric(result.data.mean, 4)} | Median: ${formatMetric(result.data.median, 4)} | Count: ${result.data.count} | Sum: ${formatMetric(result.data.sum, 4)}`
    : "";

  return (
    <div className="grid gap-6 lg:grid-cols-12">
      <GlassCard variant="strong" className="lg:col-span-6">
        <div className="flex flex-col gap-4">
          <ToolField
            id="avg-numbers"
            label="Number Dataset"
            hint="Comma, space, or line separated"
          >
            <ToolTextarea
              id="avg-numbers"
              rows={6}
              value={rawInput}
              onChange={(e) => setRawInput(e.target.value)}
              placeholder="e.g. 10, 20, 30, 40"
            />
          </ToolField>

          <ToolActionRow
            onReset={() => setRawInput("12, 18, 24, 24, 30, 42")}
            copyText={summary}
            copyLabel="Copy Summary"
          />
        </div>
      </GlassCard>

      <GlassCard variant="default" className="lg:col-span-6">
        <p className="text-xs font-semibold tracking-wider text-[var(--nexora-cyan)] uppercase">
          Statistical Breakdown
        </p>
        <div className="mt-4">
          {!result.ok ? (
            <ToolErrorBanner message={result.error} />
          ) : (
            <ToolStatGrid
              items={[
                { label: "Mean (Average)", value: formatMetric(result.data.mean, 4), accent: "cyan" },
                { label: "Median", value: formatMetric(result.data.median, 4), accent: "violet" },
                {
                  label: "Mode",
                  value:
                    result.data.modes.length > 0
                      ? result.data.modes.map((m) => formatMetric(m, 4)).join(", ")
                      : "None (all unique)",
                },
                { label: "Count", value: String(result.data.count) },
                { label: "Total Sum", value: formatMetric(result.data.sum, 4) },
                { label: "Range (Max - Min)", value: formatMetric(result.data.range, 4) },
                { label: "Minimum", value: formatMetric(result.data.min, 4) },
                { label: "Maximum", value: formatMetric(result.data.max, 4) },
              ]}
            />
          )}
        </div>
      </GlassCard>
    </div>
  );
}

export function UnitConverterTool() {
  const [category, setCategory] = useState<UnitCategoryKey>("length");
  const [value, setValue] = useState("10");
  const [fromUnit, setFromUnit] = useState("km");
  const [toUnit, setToUnit] = useState("mi");

  const units = UNIT_CATEGORIES[category].units;

  const handleCategoryChange = (next: UnitCategoryKey) => {
    setCategory(next);
    const list = UNIT_CATEGORIES[next].units;
    setFromUnit(list[0].id);
    setToUnit(list[1]?.id ?? list[0].id);
  };

  const handleSwap = () => {
    setFromUnit(toUnit);
    setToUnit(fromUnit);
  };

  const parsed = Number(value);
  const emptyError =
    value.trim() === "" ? "Enter a numeric value to convert." : null;
  const converted = emptyError
    ? null
    : convertUnitValue(category, parsed, fromUnit, toUnit);

  const fromLabel = units.find((u) => u.id === fromUnit)?.label ?? fromUnit;
  const toLabel = units.find((u) => u.id === toUnit)?.label ?? toUnit;
  const formattedOut =
    converted && converted.ok ? formatMetric(converted.value, 6) : "";

  return (
    <div className="grid gap-6 lg:grid-cols-12">
      <GlassCard variant="strong" className="lg:col-span-7">
        <div className="flex flex-col gap-5">
          <ToolModeTabs
            ariaLabel="Unit conversion category"
            value={category}
            onChange={handleCategoryChange}
            options={[
              { id: "length", label: "Length" },
              { id: "weight", label: "Weight" },
              { id: "temperature", label: "Temperature" },
              { id: "storage", label: "Storage" },
              { id: "speed", label: "Speed" },
              { id: "time", label: "Time" },
            ]}
          />

          <ToolField id="unit-val" label="Input Value">
            <ToolInput
              id="unit-val"
              type="number"
              step="any"
              value={value}
              onChange={(e) => setValue(e.target.value)}
            />
          </ToolField>

          <div className="grid items-end gap-3 sm:grid-cols-[1fr_auto_1fr]">
            <ToolField id="unit-from" label="From Unit">
              <ToolSelect
                id="unit-from"
                value={fromUnit}
                onChange={(e) => setFromUnit(e.target.value)}
              >
                {units.map((u) => (
                  <option key={u.id} value={u.id} className="bg-[var(--nexora-bg-secondary)]">
                    {u.label}
                  </option>
                ))}
              </ToolSelect>
            </ToolField>

            <Button
              variant="glass"
              size="md"
              onClick={handleSwap}
              aria-label="Swap units"
              className="mb-0.5"
            >
              <ArrowLeftRight className="h-4 w-4" aria-hidden="true" />
            </Button>

            <ToolField id="unit-to" label="To Unit">
              <ToolSelect
                id="unit-to"
                value={toUnit}
                onChange={(e) => setToUnit(e.target.value)}
              >
                {units.map((u) => (
                  <option key={u.id} value={u.id} className="bg-[var(--nexora-bg-secondary)]">
                    {u.label}
                  </option>
                ))}
              </ToolSelect>
            </ToolField>
          </div>

          <ToolActionRow
            onReset={() => {
              setCategory("length");
              setValue("10");
              setFromUnit("km");
              setToUnit("mi");
            }}
            copyText={
              converted?.ok
                ? `${value} ${fromLabel} = ${formattedOut} ${toLabel}`
                : ""
            }
          />
        </div>
      </GlassCard>

      <GlassCard variant="default" className="lg:col-span-5">
        <p className="text-xs font-semibold tracking-wider text-[var(--nexora-cyan)] uppercase">
          Converted Value
        </p>
        <div className="mt-4">
          {emptyError ? (
            <ToolErrorBanner message={emptyError} />
          ) : converted && !converted.ok ? (
            <ToolErrorBanner message={converted.error} />
          ) : converted && converted.ok ? (
            <div className="glass-pill rounded-2xl p-5">
              <p className="text-xs text-[var(--nexora-muted)]">
                {value} {fromLabel} equals
              </p>
              <p className="mt-2 font-display text-3xl font-bold break-all text-[var(--nexora-text)] sm:text-4xl">
                {formattedOut}
              </p>
              <p className="mt-2 text-sm font-medium text-[var(--nexora-cyan)]">
                {toLabel}
              </p>
            </div>
          ) : null}
        </div>
      </GlassCard>
    </div>
  );
}
