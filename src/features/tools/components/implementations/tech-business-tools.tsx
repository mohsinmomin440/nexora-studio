"use client";

import { useEffect, useMemo, useState } from "react";
import QRCode from "qrcode";
import { Download, RefreshCw } from "lucide-react";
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
  calculateDiscount,
  calculatePricing,
} from "@/features/tools/lib/calculators";

type QrErrorLevel = "L" | "M" | "Q" | "H";

export function QrCodeGeneratorTool() {
  const [text, setText] = useState("https://nexora.app");
  const [ecLevel, setEcLevel] = useState<QrErrorLevel>("M");
  const [darkColor, setDarkColor] = useState("#0A1020");
  const [lightColor, setLightColor] = useState("#FFFFFF");

  const validationError =
    text.trim() === ""
      ? "Enter a URL, text, or payload to generate a QR code."
      : text.length > 1200
        ? "Input length cannot exceed 1,200 characters."
        : null;

  const qrMatrix = useMemo(() => {
    if (validationError) return null;
    try {
      const code = QRCode.create(text, { errorCorrectionLevel: ecLevel });
      const size = code.modules.size;
      const parts: string[] = [];
      for (let r = 0; r < size; r++) {
        for (let c = 0; c < size; c++) {
          if (code.modules.get(r, c)) {
            parts.push(`M${c},${r}h1v1h-1z`);
          }
        }
      }
      const margin = 2;
      const total = size + margin * 2;
      return {
        total,
        margin,
        pathData: parts.join(""),
        modulesCount: size,
      };
    } catch {
      return null;
    }
  }, [text, ecLevel, validationError]);

  const hexColorPattern = /^#[0-9a-fA-F]{6}$/;
  const safeDarkColor = hexColorPattern.test(darkColor) ? darkColor : "#000000";
  const safeLightColor = hexColorPattern.test(lightColor) ? lightColor : "#ffffff";
  const svgString = qrMatrix
    ? `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${qrMatrix.total} ${qrMatrix.total}" width="320" height="320" shape-rendering="crispEdges"><rect width="100%" height="100%" fill="${safeLightColor}"/><g transform="translate(${qrMatrix.margin}, ${qrMatrix.margin})"><path d="${qrMatrix.pathData}" fill="${safeDarkColor}"/></g></svg>`
    : "";

  const handleDownloadPng = async () => {
    if (!qrMatrix || validationError) return;
    try {
      const dataUrl = await QRCode.toDataURL(text, {
        errorCorrectionLevel: ecLevel,
        width: 512,
        margin: 2,
        color: { dark: darkColor, light: lightColor },
      });
      const link = document.createElement("a");
      link.href = dataUrl;
      link.download = "nexora-qr-code.png";
      link.click();
    } catch {
      // Safe no-op if canvas/dataURL fails in restricted browsers
    }
  };

  return (
    <div className="grid gap-6 lg:grid-cols-12">
      <GlassCard variant="strong" className="lg:col-span-7">
        <div className="flex flex-col gap-4">
          <ToolField
            id="qr-text"
            label="QR Payload (URL or Text)"
            hint={`${text.length}/1200`}
          >
            <ToolTextarea
              id="qr-text"
              rows={4}
              value={text}
              onChange={(e) => setText(e.target.value)}
              placeholder="https://example.com or any text snippet"
            />
          </ToolField>

          <div className="grid gap-4 sm:grid-cols-3">
            <ToolField id="qr-ec" label="Error Correction">
              <ToolSelect
                id="qr-ec"
                value={ecLevel}
                onChange={(e) => setEcLevel(e.target.value as QrErrorLevel)}
              >
                <option value="L" className="bg-[var(--nexora-bg-secondary)]">
                  Low (7%)
                </option>
                <option value="M" className="bg-[var(--nexora-bg-secondary)]">
                  Medium (15%)
                </option>
                <option value="Q" className="bg-[var(--nexora-bg-secondary)]">
                  Quartile (25%)
                </option>
                <option value="H" className="bg-[var(--nexora-bg-secondary)]">
                  High (30%)
                </option>
              </ToolSelect>
            </ToolField>

            <ToolField id="qr-dark" label="Module Color">
              <input
                id="qr-dark"
                type="color"
                value={darkColor}
                onChange={(e) => setDarkColor(e.target.value)}
                className="h-10 w-full cursor-pointer rounded-xl border border-[var(--nexora-border)] bg-transparent p-1"
              />
            </ToolField>

            <ToolField id="qr-light" label="Background Color">
              <input
                id="qr-light"
                type="color"
                value={lightColor}
                onChange={(e) => setLightColor(e.target.value)}
                className="h-10 w-full cursor-pointer rounded-xl border border-[var(--nexora-border)] bg-transparent p-1"
              />
            </ToolField>
          </div>

          <ToolActionRow
            onReset={() => {
              setText("https://nexora.app");
              setEcLevel("M");
              setDarkColor("#0A1020");
              setLightColor("#FFFFFF");
            }}
            copyText={svgString}
            copyLabel="Copy SVG"
            extra={
              <Button
                variant="secondary"
                size="sm"
                disabled={!qrMatrix}
                onClick={handleDownloadPng}
              >
                <Download className="h-3.5 w-3.5" aria-hidden="true" />
                Download PNG
              </Button>
            }
          />
        </div>
      </GlassCard>

      <GlassCard variant="default" className="flex flex-col items-center justify-center lg:col-span-5">
        <p className="self-start text-xs font-semibold tracking-wider text-[var(--nexora-cyan)] uppercase">
          Live QR Preview
        </p>

        <div className="mt-5 flex w-full flex-col items-center justify-center">
          {validationError ? (
            <ToolErrorBanner message={validationError} />
          ) : qrMatrix ? (
            <>
              <div className="glass-pill rounded-2xl p-4 shadow-[var(--nexora-shadow-glow)]">
                <svg
                  viewBox={`0 0 ${qrMatrix.total} ${qrMatrix.total}`}
                  className="h-56 w-56 rounded-xl sm:h-64 sm:w-64"
                  shapeRendering="crispEdges"
                  role="img"
                  aria-label="Generated QR Code"
                >
                  <rect width="100%" height="100%" fill={lightColor} />
                  <g transform={`translate(${qrMatrix.margin}, ${qrMatrix.margin})`}>
                    <path d={qrMatrix.pathData} fill={darkColor} />
                  </g>
                </svg>
              </div>
              <p className="mt-3 text-xs text-[var(--nexora-muted)]">
                Matrix: {qrMatrix.modulesCount}×{qrMatrix.modulesCount} modules · Level {ecLevel}
              </p>
            </>
          ) : (
            <ToolErrorBanner message="Could not encode this payload into a QR matrix." />
          )}
        </div>
      </GlassCard>
    </div>
  );
}

interface PasswordConfig {
  length: number;
  upper: boolean;
  lower: boolean;
  numbers: boolean;
  symbols: boolean;
  excludeAmbiguous: boolean;
}

const DEFAULT_PW_CONFIG: PasswordConfig = {
  length: 18,
  upper: true,
  lower: true,
  numbers: true,
  symbols: true,
  excludeAmbiguous: false,
};

function buildPool(config: PasswordConfig): string {
  let chars = "";
  if (config.upper) chars += "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
  if (config.lower) chars += "abcdefghijklmnopqrstuvwxyz";
  if (config.numbers) chars += "0123456789";
  if (config.symbols) chars += "!@#$%^&*()-_=+[]{};:,.?";
  if (config.excludeAmbiguous) {
    chars = chars.replace(/[0O1lI]/g, "");
  }
  return chars;
}

function generateCryptoPassword(config: PasswordConfig): string {
  const pool = buildPool(config);
  if (!pool || typeof window === "undefined" || !window.crypto) return "";

  const rawLength = Number.isFinite(config.length) ? config.length : 8;
  const length = Math.min(64, Math.max(8, Math.round(rawLength)));
  const result: string[] = [];
  const maxValid = 0x100000000 - (0x100000000 % pool.length);
  const buf = new Uint32Array(1);

  while (result.length < length) {
    window.crypto.getRandomValues(buf);
    if (buf[0] < maxValid) {
      result.push(pool[buf[0] % pool.length]);
    }
  }
  return result.join("");
}

export function PasswordGeneratorTool() {
  const [config, setConfig] = useState<PasswordConfig>(DEFAULT_PW_CONFIG);
  const [password, setPassword] = useState("");

  const pool = buildPool(config);
  const poolError =
    pool.length === 0
      ? "Select at least one character set to generate a password."
      : null;

  useEffect(() => {
    const timer = setTimeout(() => {
      setPassword(generateCryptoPassword(config));
    }, 0);
    return () => clearTimeout(timer);
  }, [config]);

  const rawLength = Number.isFinite(config.length) ? config.length : 8;
  const clampedLength = Math.min(64, Math.max(8, Math.round(rawLength)));
  const entropyBits =
    pool.length > 0 ? Math.round(clampedLength * Math.log2(pool.length)) : 0;

  const strengthLabel =
    entropyBits >= 90
      ? "Very Strong"
      : entropyBits >= 64
        ? "Strong"
        : entropyBits >= 45
          ? "Moderate"
          : "Weak";

  const toggleOption = (key: keyof Omit<PasswordConfig, "length">) => {
    setConfig((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  return (
    <div className="grid gap-6 lg:grid-cols-12">
      <GlassCard variant="strong" className="lg:col-span-6">
        <div className="flex flex-col gap-5">
          <div>
            <div className="mb-2 flex items-center justify-between">
              <label
                htmlFor="pw-length"
                className="text-xs font-semibold tracking-wide text-[var(--nexora-text)] uppercase"
              >
                Password Length
              </label>
              <span className="font-mono text-sm font-bold text-[var(--nexora-cyan)]">
                {config.length} chars
              </span>
            </div>
            <input
              id="pw-length"
              type="range"
              min={8}
              max={64}
              value={config.length}
              onChange={(e) =>
                setConfig((prev) => ({
                  ...prev,
                  length: Number(e.target.value),
                }))
              }
              className="w-full accent-[var(--nexora-cyan)] cursor-pointer"
            />
          </div>

          <div className="grid gap-2.5 sm:grid-cols-2">
            {(
              [
                { key: "upper", label: "Uppercase (A–Z)" },
                { key: "lower", label: "Lowercase (a–z)" },
                { key: "numbers", label: "Numbers (0–9)" },
                { key: "symbols", label: "Symbols (!@#$...)" },
                { key: "excludeAmbiguous", label: "Exclude Ambiguous (0O1lI)" },
              ] as const
            ).map((opt) => (
              <label
                key={opt.key}
                className="glass-pill flex cursor-pointer items-center gap-2.5 rounded-xl px-3.5 py-2.5 text-xs font-medium text-[var(--nexora-text)]"
              >
                <input
                  type="checkbox"
                  checked={config[opt.key]}
                  onChange={() => toggleOption(opt.key)}
                  className="h-4 w-4 accent-[var(--nexora-accent)] cursor-pointer"
                />
                <span>{opt.label}</span>
              </label>
            ))}
          </div>

          <ToolActionRow
            onReset={() => setConfig(DEFAULT_PW_CONFIG)}
            copyText={poolError ? "" : password}
            copyLabel="Copy Password"
            extra={
              <Button
                variant="secondary"
                size="sm"
                disabled={Boolean(poolError)}
                onClick={() => setPassword(generateCryptoPassword(config))}
              >
                <RefreshCw className="h-3.5 w-3.5" aria-hidden="true" />
                Regenerate
              </Button>
            }
          />
        </div>
      </GlassCard>

      <GlassCard variant="default" className="lg:col-span-6">
        <p className="text-xs font-semibold tracking-wider text-[var(--nexora-cyan)] uppercase">
          Generated Credential
        </p>

        <div className="mt-4 space-y-4">
          {poolError ? (
            <ToolErrorBanner message={poolError} />
          ) : (
            <>
              <div className="glass-pill rounded-2xl p-5">
                <p className="font-mono text-lg font-semibold break-all text-[var(--nexora-text)] sm:text-xl">
                  {password || "Generating..."}
                </p>
              </div>

              <ToolStatGrid
                items={[
                  { label: "Strength Rating", value: strengthLabel, accent: "cyan" },
                  { label: "Estimated Entropy", value: `${entropyBits} bits`, accent: "violet" },
                  { label: "Character Pool Size", value: `${pool.length} chars` },
                  { label: "CSPRNG Source", value: "Web Crypto API" },
                ]}
              />
            </>
          )}
        </div>
      </GlassCard>
    </div>
  );
}

export function DiscountCalculatorTool() {
  const [originalPrice, setOriginalPrice] = useState("199");
  const [discountPct, setDiscountPct] = useState("25");
  const [extraPct, setExtraPct] = useState("10");
  const [taxPct, setTaxPct] = useState("0");

  const emptyError =
    originalPrice.trim() === "" || discountPct.trim() === ""
      ? "Enter original price and primary discount percentage."
      : null;

  const result = emptyError
    ? null
    : calculateDiscount(
        Number(originalPrice),
        Number(discountPct),
        extraPct.trim() === "" ? 0 : Number(extraPct),
        taxPct.trim() === "" ? 0 : Number(taxPct)
      );

  return (
    <div className="grid gap-6 lg:grid-cols-12">
      <GlassCard variant="strong" className="lg:col-span-6">
        <div className="flex flex-col gap-4">
          <ToolField id="disc-price" label="Original Price">
            <ToolInput
              id="disc-price"
              type="number"
              min="0"
              step="any"
              value={originalPrice}
              onChange={(e) => setOriginalPrice(e.target.value)}
            />
          </ToolField>

          <div className="grid gap-4 sm:grid-cols-3">
            <ToolField id="disc-primary" label="Discount (%)">
              <ToolInput
                id="disc-primary"
                type="number"
                min="0"
                max="100"
                step="0.1"
                value={discountPct}
                onChange={(e) => setDiscountPct(e.target.value)}
              />
            </ToolField>

            <ToolField id="disc-extra" label="Extra Off (%)">
              <ToolInput
                id="disc-extra"
                type="number"
                min="0"
                max="100"
                step="0.1"
                value={extraPct}
                onChange={(e) => setExtraPct(e.target.value)}
              />
            </ToolField>

            <ToolField id="disc-tax" label="Sales Tax (%)">
              <ToolInput
                id="disc-tax"
                type="number"
                min="0"
                max="100"
                step="0.1"
                value={taxPct}
                onChange={(e) => setTaxPct(e.target.value)}
              />
            </ToolField>
          </div>

          <ToolActionRow
            onReset={() => {
              setOriginalPrice("199");
              setDiscountPct("25");
              setExtraPct("10");
              setTaxPct("0");
            }}
            copyText={
              result?.ok
                ? `Final Price: ${formatMetric(result.data.finalPrice)} | Total Saved: ${formatMetric(result.data.discountSavings)} (${result.data.effectiveDiscountPercent.toFixed(2)}% off)`
                : ""
            }
          />
        </div>
      </GlassCard>

      <GlassCard variant="default" className="lg:col-span-6">
        <p className="text-xs font-semibold tracking-wider text-[var(--nexora-cyan)] uppercase">
          Price Breakdown
        </p>
        <div className="mt-4">
          {emptyError ? (
            <ToolErrorBanner message={emptyError} />
          ) : result && !result.ok ? (
            <ToolErrorBanner message={result.error} />
          ) : result && result.ok ? (
            <ToolStatGrid
              items={[
                { label: "Final Price", value: formatMetric(result.data.finalPrice), accent: "cyan" },
                { label: "Total Savings", value: formatMetric(result.data.discountSavings), accent: "violet" },
                {
                  label: "Effective Discount",
                  value: `${result.data.effectiveDiscountPercent.toFixed(2)}%`,
                },
                { label: "Tax Included", value: formatMetric(result.data.taxAmount) },
              ]}
            />
          ) : null}
        </div>
      </GlassCard>
    </div>
  );
}

export function PricingCalculatorTool() {
  const [mode, setMode] = useState<"margin" | "markup">("margin");
  const [unitCost, setUnitCost] = useState("42");
  const [targetPercent, setTargetPercent] = useState("40");
  const [fixedOverhead, setFixedOverhead] = useState("1500");

  const emptyError =
    unitCost.trim() === "" || targetPercent.trim() === ""
      ? "Enter unit cost and target percentage."
      : null;

  const result = emptyError
    ? null
    : calculatePricing(
        Number(unitCost),
        Number(targetPercent),
        mode,
        fixedOverhead.trim() === "" ? 0 : Number(fixedOverhead)
      );

  return (
    <div className="grid gap-6 lg:grid-cols-12">
      <GlassCard variant="strong" className="lg:col-span-6">
        <div className="flex flex-col gap-4">
          <ToolModeTabs
            ariaLabel="Pricing Strategy Mode"
            value={mode}
            onChange={setMode}
            options={[
              { id: "margin", label: "Target Gross Margin (%)" },
              { id: "markup", label: "Target Cost Markup (%)" },
            ]}
          />

          <ToolField id="pricing-cost" label="Unit Cost">
            <ToolInput
              id="pricing-cost"
              type="number"
              min="0.01"
              step="any"
              value={unitCost}
              onChange={(e) => setUnitCost(e.target.value)}
            />
          </ToolField>

          <div className="grid gap-4 sm:grid-cols-2">
            <ToolField
              id="pricing-target"
              label={mode === "margin" ? "Target Margin (%)" : "Target Markup (%)"}
            >
              <ToolInput
                id="pricing-target"
                type="number"
                min="0"
                step="0.1"
                value={targetPercent}
                onChange={(e) => setTargetPercent(e.target.value)}
              />
            </ToolField>

            <ToolField
              id="pricing-overhead"
              label="Fixed Overhead (Optional)"
              hint="For break-even units"
            >
              <ToolInput
                id="pricing-overhead"
                type="number"
                min="0"
                step="any"
                value={fixedOverhead}
                onChange={(e) => setFixedOverhead(e.target.value)}
              />
            </ToolField>
          </div>

          <ToolActionRow
            onReset={() => {
              setMode("margin");
              setUnitCost("42");
              setTargetPercent("40");
              setFixedOverhead("1500");
            }}
            copyText={
              result?.ok
                ? `Selling Price: ${formatMetric(result.data.sellingPrice)} | Profit/Unit: ${formatMetric(result.data.profitPerUnit)} | Margin: ${result.data.marginPercent.toFixed(2)}% | Markup: ${result.data.markupPercent.toFixed(2)}%`
                : ""
            }
          />
        </div>
      </GlassCard>

      <GlassCard variant="default" className="lg:col-span-6">
        <p className="text-xs font-semibold tracking-wider text-[var(--nexora-cyan)] uppercase">
          Recommended Pricing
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
                  label: "Recommended Selling Price",
                  value: formatMetric(result.data.sellingPrice),
                  accent: "cyan",
                },
                {
                  label: "Profit per Unit",
                  value: formatMetric(result.data.profitPerUnit),
                  accent: "violet",
                },
                {
                  label: "Gross Margin",
                  value: `${result.data.marginPercent.toFixed(2)}%`,
                },
                {
                  label: "Cost Markup",
                  value: `${result.data.markupPercent.toFixed(2)}%`,
                },
                {
                  label: "Break-Even Volume",
                  value:
                    result.data.breakEvenUnits !== null
                      ? `${result.data.breakEvenUnits} units`
                      : "Enter fixed overhead > 0",
                },
              ]}
            />
          ) : null}
        </div>
      </GlassCard>
    </div>
  );
}
