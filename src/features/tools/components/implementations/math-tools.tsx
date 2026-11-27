"use client";

import { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowLeftRight } from "lucide-react";
import { Badge } from "@/components/ui/badge";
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
  calculateBmi,
  calculatePercentage,
  convertUnitValue,
  UNIT_CATEGORIES,
  type BmiUnitSystem,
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

const BMI_SCALE_MIN = 12;
const BMI_SCALE_MAX = 42;

const BMI_BAND_BADGE_CLASS = {
  amber: "border-amber-400/40 bg-amber-500/15 text-amber-500 dark:text-amber-300",
  cyan: "border-[var(--nexora-cyan)]/45 bg-[var(--nexora-cyan)]/15 text-[var(--nexora-cyan)]",
  orange: "border-orange-400/40 bg-orange-500/15 text-orange-500 dark:text-orange-300",
  rose: "border-rose-400/40 bg-rose-500/15 text-rose-500 dark:text-rose-300",
} as const;

export function BmiCalculatorTool() {
  const prefersReducedMotion = useReducedMotion();
  const [unitSystem, setUnitSystem] = useState<BmiUnitSystem>("metric");
  const [weightKg, setWeightKg] = useState("70");
  const [heightCm, setHeightCm] = useState("175");
  const [weightLbs, setWeightLbs] = useState("154");
  const [heightFeet, setHeightFeet] = useState("5");
  const [heightInches, setHeightInches] = useState("9");

  const missingError =
    unitSystem === "metric"
      ? weightKg.trim() === "" || heightCm.trim() === ""
        ? "Enter both weight and height to compute BMI."
        : null
      : weightLbs.trim() === "" ||
          heightFeet.trim() === "" ||
          heightInches.trim() === ""
        ? "Enter weight, feet, and inches to compute BMI."
        : null;

  const computed = missingError
    ? null
    : calculateBmi(
        unitSystem === "metric"
          ? {
              unitSystem: "metric",
              weightKg: Number(weightKg),
              heightCm: Number(heightCm),
            }
          : {
              unitSystem: "imperial",
              weightLbs: Number(weightLbs),
              heightFeet: Number(heightFeet),
              heightInches: Number(heightInches),
            }
      );

  const reset = () => {
    setUnitSystem("metric");
    setWeightKg("70");
    setHeightCm("175");
    setWeightLbs("154");
    setHeightFeet("5");
    setHeightInches("9");
  };

  const markerPercent =
    computed && computed.ok
      ? Math.min(
          100,
          Math.max(
            0,
            ((computed.data.bmi - BMI_SCALE_MIN) /
              (BMI_SCALE_MAX - BMI_SCALE_MIN)) *
              100
          )
        )
      : 0;

  const summary =
    computed && computed.ok
      ? unitSystem === "metric"
        ? `BMI: ${formatMetric(computed.data.bmi, 1)} (${computed.data.category}) | Healthy Range: ${formatMetric(computed.data.healthyWeightMinKg, 1)}–${formatMetric(computed.data.healthyWeightMaxKg, 1)} kg | BMI Prime: ${formatMetric(computed.data.bmiPrime, 2)}`
        : `BMI: ${formatMetric(computed.data.bmi, 1)} (${computed.data.category}) | Healthy Range: ${formatMetric(computed.data.healthyWeightMinLbs, 1)}–${formatMetric(computed.data.healthyWeightMaxLbs, 1)} lbs | BMI Prime: ${formatMetric(computed.data.bmiPrime, 2)}`
      : "";

  const healthyRangeDisplay =
    computed && computed.ok
      ? unitSystem === "metric"
        ? `${formatMetric(computed.data.healthyWeightMinKg, 1)} – ${formatMetric(computed.data.healthyWeightMaxKg, 1)} kg`
        : `${formatMetric(computed.data.healthyWeightMinLbs, 1)} – ${formatMetric(computed.data.healthyWeightMaxLbs, 1)} lbs`
      : "";

  const targetDeltaDisplay =
    computed && computed.ok
      ? computed.data.deltaToHealthyKg === 0
        ? "Within healthy range"
        : computed.data.deltaToHealthyKg > 0
          ? unitSystem === "metric"
            ? `Gain ~${formatMetric(computed.data.deltaToHealthyKg, 1)} kg`
            : `Gain ~${formatMetric(computed.data.deltaToHealthyLbs, 1)} lbs`
          : unitSystem === "metric"
            ? `Lose ~${formatMetric(Math.abs(computed.data.deltaToHealthyKg), 1)} kg`
            : `Lose ~${formatMetric(Math.abs(computed.data.deltaToHealthyLbs), 1)} lbs`
      : "";

  return (
    <div className="grid gap-6 lg:grid-cols-12">
      <GlassCard variant="strong" className="lg:col-span-5">
        <div className="flex flex-col gap-5">
          <ToolModeTabs
            ariaLabel="BMI unit system"
            value={unitSystem}
            onChange={setUnitSystem}
            options={[
              { id: "metric", label: "Metric (kg / cm)" },
              { id: "imperial", label: "Imperial (lbs / ft & in)" },
            ]}
          />

          {unitSystem === "metric" ? (
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-1">
              <ToolField id="bmi-weight-kg" label="Weight (kg)" hint="1 – 700 kg">
                <ToolInput
                  id="bmi-weight-kg"
                  type="number"
                  min="1"
                  max="700"
                  step="0.1"
                  value={weightKg}
                  onChange={(e) => setWeightKg(e.target.value)}
                />
              </ToolField>

              <ToolField id="bmi-height-cm" label="Height (cm)" hint="40 – 300 cm">
                <ToolInput
                  id="bmi-height-cm"
                  type="number"
                  min="40"
                  max="300"
                  step="0.5"
                  value={heightCm}
                  onChange={(e) => setHeightCm(e.target.value)}
                />
              </ToolField>
            </div>
          ) : (
            <div className="space-y-4">
              <ToolField id="bmi-weight-lbs" label="Weight (lbs)" hint="1 – 1,500 lbs">
                <ToolInput
                  id="bmi-weight-lbs"
                  type="number"
                  min="1"
                  max="1500"
                  step="0.5"
                  value={weightLbs}
                  onChange={(e) => setWeightLbs(e.target.value)}
                />
              </ToolField>

              <div className="grid grid-cols-2 gap-3">
                <ToolField id="bmi-height-ft" label="Height (ft)" hint="1 – 9">
                  <ToolInput
                    id="bmi-height-ft"
                    type="number"
                    min="1"
                    max="9"
                    step="1"
                    value={heightFeet}
                    onChange={(e) => setHeightFeet(e.target.value)}
                  />
                </ToolField>

                <ToolField id="bmi-height-in" label="Height (in)" hint="0 – 11.9">
                  <ToolInput
                    id="bmi-height-in"
                    type="number"
                    min="0"
                    max="11.9"
                    step="0.5"
                    value={heightInches}
                    onChange={(e) => setHeightInches(e.target.value)}
                  />
                </ToolField>
              </div>
            </div>
          )}

          <ToolActionRow
            onReset={reset}
            copyText={summary}
            copyLabel="Copy BMI Summary"
          />

          <p className="text-xs leading-relaxed text-[var(--nexora-muted)]">
            Note: WHO BMI thresholds are general adult screening benchmarks and do not account for muscle mass or clinical body composition.
          </p>
        </div>
      </GlassCard>

      <GlassCard variant="default" className="lg:col-span-7">
        <p className="text-xs font-semibold tracking-wider text-[var(--nexora-cyan)] uppercase">
          Body Mass Index Analysis
        </p>

        <div className="mt-4">
          {missingError ? (
            <ToolErrorBanner message={missingError} />
          ) : computed && !computed.ok ? (
            <ToolErrorBanner message={computed.error} />
          ) : computed && computed.ok ? (
            <div className="space-y-5">
              <div className="glass-pill flex flex-wrap items-center justify-between gap-4 rounded-2xl p-5">
                <div>
                  <p className="text-xs text-[var(--nexora-muted)]">
                    Calculated BMI Score
                  </p>
                  <p className="mt-1 font-display text-4xl font-bold tabular-nums text-[var(--nexora-text)] sm:text-5xl">
                    {formatMetric(computed.data.bmi, 1)}
                  </p>
                </div>

                <Badge
                  className={
                    BMI_BAND_BADGE_CLASS[computed.data.categoryAccent]
                  }
                >
                  {computed.data.category}
                </Badge>
              </div>

              {/* Interactive WHO BMI Spectrum Gauge */}
              <div className="space-y-2.5">
                <div className="flex items-center justify-between text-xs text-[var(--nexora-muted)]">
                  <span>WHO BMI Spectrum</span>
                  <span className="font-mono">
                    {formatMetric(BMI_SCALE_MIN, 0)} – {formatMetric(BMI_SCALE_MAX, 0)}+
                  </span>
                </div>

                <div className="relative pt-1 pb-2">
                  <div className="flex h-3 w-full overflow-hidden rounded-full border border-[var(--nexora-border)]">
                    <div
                      className="h-full bg-amber-400/75"
                      style={{ width: "21.67%" }}
                      title="Underweight (< 18.5)"
                    />
                    <div
                      className="h-full bg-[var(--nexora-cyan)]/85"
                      style={{ width: "21.67%" }}
                      title="Normal Weight (18.5 – 24.9)"
                    />
                    <div
                      className="h-full bg-orange-400/80"
                      style={{ width: "16.66%" }}
                      title="Overweight (25.0 – 29.9)"
                    />
                    <div
                      className="h-full bg-rose-500/80"
                      style={{ width: "40%" }}
                      title="Obesity (30.0+)"
                    />
                  </div>

                  <motion.div
                    initial={false}
                    animate={{ left: `${markerPercent}%` }}
                    transition={
                      prefersReducedMotion
                        ? { duration: 0 }
                        : { type: "spring", stiffness: 260, damping: 26 }
                    }
                    className="absolute top-0 -ml-2 flex flex-col items-center"
                  >
                    <span className="h-5 w-4 rounded-full border-2 border-white bg-[var(--nexora-text)] shadow-md dark:border-[#0A1020]" />
                  </motion.div>
                </div>

                <div className="grid grid-cols-4 gap-2 text-center text-[11px] text-[var(--nexora-muted)]">
                  <span>&lt;18.5 Under</span>
                  <span className="font-medium text-[var(--nexora-cyan)]">18.5–24.9 Normal</span>
                  <span>25–29.9 Over</span>
                  <span>30+ Obese</span>
                </div>
              </div>

              <ToolStatGrid
                items={[
                  {
                    label: "Healthy Weight Range",
                    value: healthyRangeDisplay,
                    accent: "cyan",
                  },
                  {
                    label: "Target Adjustment",
                    value: targetDeltaDisplay,
                    accent: "violet",
                  },
                  {
                    label: "BMI Prime (BMI / 25)",
                    value: formatMetric(computed.data.bmiPrime, 2),
                  },
                  {
                    label: "Ponderal Index",
                    value: `${formatMetric(computed.data.ponderalIndex, 2)} kg/m³`,
                  },
                ]}
              />
            </div>
          ) : null}
        </div>
      </GlassCard>
    </div>
  );
}
