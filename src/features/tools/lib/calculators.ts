export type PercentageMode = "of" | "whatPercent" | "change";

export interface PercentageResult {
  primaryValue: number;
  label: string;
  secondaryText?: string;
}

export function calculatePercentage(
  mode: PercentageMode,
  a: number,
  b: number
): { ok: true; data: PercentageResult } | { ok: false; error: string } {
  if (!Number.isFinite(a) || !Number.isFinite(b)) {
    return { ok: false, error: "Please enter valid numeric values." };
  }

  if (mode === "of") {
    const result = (a / 100) * b;
    return {
      ok: true,
      data: {
        primaryValue: result,
        label: `${a}% of ${b}`,
      },
    };
  }

  if (mode === "whatPercent") {
    if (b === 0) {
      return { ok: false, error: "Total base value cannot be zero when computing a percentage share." };
    }
    const result = (a / b) * 100;
    return {
      ok: true,
      data: {
        primaryValue: result,
        label: `${a} is ${result.toFixed(2)}% of ${b}`,
      },
    };
  }

  if (a === 0) {
    return { ok: false, error: "Starting value cannot be zero for percentage change." };
  }
  const delta = b - a;
  const pctChange = (delta / Math.abs(a)) * 100;
  const direction = delta > 0 ? "increase" : delta < 0 ? "decrease" : "no change";

  return {
    ok: true,
    data: {
      primaryValue: pctChange,
      label: `Percentage ${direction}`,
      secondaryText: `Absolute difference: ${delta >= 0 ? "+" : ""}${delta.toFixed(4).replace(/\.?0+$/, "")}`,
    },
  };
}

export interface AverageResult {
  count: number;
  sum: number;
  mean: number;
  median: number;
  modes: number[];
  min: number;
  max: number;
  range: number;
}

export function calculateAverageStats(
  rawInput: string
): { ok: true; data: AverageResult } | { ok: false; error: string } {
  const trimmed = rawInput.trim();
  if (!trimmed) {
    return { ok: false, error: "Enter at least one number separated by commas, spaces, or new lines." };
  }

  const tokens = trimmed.split(/[\s,;]+/).filter(Boolean);
  const numbers: number[] = [];

  for (const token of tokens) {
    const parsed = Number(token);
    if (!Number.isFinite(parsed)) {
      return { ok: false, error: `Invalid numeric value "${token}". Only numbers are allowed.` };
    }
    numbers.push(parsed);
  }

  if (numbers.length === 0) {
    return { ok: false, error: "Please enter at least one valid number." };
  }

  const sorted = [...numbers].sort((x, y) => x - y);
  const count = sorted.length;
  const sum = sorted.reduce((acc, val) => acc + val, 0);
  const mean = sum / count;
  const mid = Math.floor(count / 2);
  const median =
    count % 2 === 0 ? (sorted[mid - 1] + sorted[mid]) / 2 : sorted[mid];

  const freqMap = new Map<number, number>();
  let maxFreq = 0;
  for (const num of sorted) {
    const nextFreq = (freqMap.get(num) ?? 0) + 1;
    freqMap.set(num, nextFreq);
    if (nextFreq > maxFreq) maxFreq = nextFreq;
  }

  const modes =
    maxFreq > 1
      ? Array.from(freqMap.entries())
          .filter(([, freq]) => freq === maxFreq)
          .map(([val]) => val)
      : [];

  const min = sorted[0];
  const max = sorted[count - 1];

  return {
    ok: true,
    data: {
      count,
      sum,
      mean,
      median,
      modes,
      min,
      max,
      range: max - min,
    },
  };
}

export type UnitCategoryKey =
  | "length"
  | "weight"
  | "temperature"
  | "storage"
  | "speed"
  | "time";

export interface UnitOption {
  id: string;
  label: string;
  factorToBase?: number;
}

export const UNIT_CATEGORIES: Record<
  UnitCategoryKey,
  { label: string; units: UnitOption[] }
> = {
  length: {
    label: "Length",
    units: [
      { id: "m", label: "Meters (m)", factorToBase: 1 },
      { id: "km", label: "Kilometers (km)", factorToBase: 1000 },
      { id: "cm", label: "Centimeters (cm)", factorToBase: 0.01 },
      { id: "mm", label: "Millimeters (mm)", factorToBase: 0.001 },
      { id: "mi", label: "Miles (mi)", factorToBase: 1609.344 },
      { id: "yd", label: "Yards (yd)", factorToBase: 0.9144 },
      { id: "ft", label: "Feet (ft)", factorToBase: 0.3048 },
      { id: "in", label: "Inches (in)", factorToBase: 0.0254 },
    ],
  },
  weight: {
    label: "Weight / Mass",
    units: [
      { id: "kg", label: "Kilograms (kg)", factorToBase: 1000 },
      { id: "g", label: "Grams (g)", factorToBase: 1 },
      { id: "mg", label: "Milligrams (mg)", factorToBase: 0.001 },
      { id: "t", label: "Metric Tons (t)", factorToBase: 1_000_000 },
      { id: "lb", label: "Pounds (lb)", factorToBase: 453.59237 },
      { id: "oz", label: "Ounces (oz)", factorToBase: 28.349523125 },
    ],
  },
  temperature: {
    label: "Temperature",
    units: [
      { id: "C", label: "Celsius (°C)" },
      { id: "F", label: "Fahrenheit (°F)" },
      { id: "K", label: "Kelvin (K)" },
    ],
  },
  storage: {
    label: "Digital Storage (Binary)",
    units: [
      { id: "B", label: "Bytes (B)", factorToBase: 1 },
      { id: "KB", label: "Kilobytes (KB = 1,024 B)", factorToBase: 1024 },
      { id: "MB", label: "Megabytes (MB)", factorToBase: 1024 ** 2 },
      { id: "GB", label: "Gigabytes (GB)", factorToBase: 1024 ** 3 },
      { id: "TB", label: "Terabytes (TB)", factorToBase: 1024 ** 4 },
    ],
  },
  speed: {
    label: "Speed",
    units: [
      { id: "mps", label: "Meters/sec (m/s)", factorToBase: 1 },
      { id: "kmh", label: "Kilometers/hr (km/h)", factorToBase: 1 / 3.6 },
      { id: "mph", label: "Miles/hr (mph)", factorToBase: 0.44704 },
      { id: "kn", label: "Knots (kn)", factorToBase: 1852 / 3600 },
    ],
  },
  time: {
    label: "Time",
    units: [
      { id: "ms", label: "Milliseconds (ms)", factorToBase: 0.001 },
      { id: "s", label: "Seconds (s)", factorToBase: 1 },
      { id: "min", label: "Minutes (min)", factorToBase: 60 },
      { id: "hr", label: "Hours (hr)", factorToBase: 3600 },
      { id: "day", label: "Days", factorToBase: 86400 },
      { id: "wk", label: "Weeks", factorToBase: 604800 },
    ],
  },
};

export function convertUnitValue(
  category: UnitCategoryKey,
  value: number,
  fromUnit: string,
  toUnit: string
): { ok: true; value: number } | { ok: false; error: string } {
  if (!Number.isFinite(value)) {
    return { ok: false, error: "Please enter a valid number." };
  }

  if (category === "temperature") {
    let celsius: number;
    if (fromUnit === "C") {
      celsius = value;
    } else if (fromUnit === "F") {
      celsius = ((value - 32) * 5) / 9;
    } else {
      celsius = value - 273.15;
    }

    if (celsius < -273.15) {
      return {
        ok: false,
        error: "Temperature cannot fall below absolute zero (-273.15 °C / 0 K).",
      };
    }

    if (toUnit === "C") return { ok: true, value: celsius };
    if (toUnit === "F") return { ok: true, value: (celsius * 9) / 5 + 32 };
    return { ok: true, value: celsius + 273.15 };
  }

  if (value < 0 && (category === "length" || category === "weight" || category === "storage" || category === "time")) {
    return { ok: false, error: `${UNIT_CATEGORIES[category].label} values cannot be negative.` };
  }

  const units = UNIT_CATEGORIES[category].units;
  const fromDef = units.find((u) => u.id === fromUnit);
  const toDef = units.find((u) => u.id === toUnit);

  if (!fromDef?.factorToBase || !toDef?.factorToBase) {
    return { ok: false, error: "Unsupported unit selection." };
  }

  const inBase = value * fromDef.factorToBase;
  return { ok: true, value: inBase / toDef.factorToBase };
}

export interface EmiResult {
  monthlyEmi: number;
  totalInterest: number;
  totalPayment: number;
  principalSharePercent: number;
  interestSharePercent: number;
  totalMonths: number;
}

export function calculateEmi(
  principal: number,
  annualRatePercent: number,
  months: number
): { ok: true; data: EmiResult } | { ok: false; error: string } {
  if (!Number.isFinite(principal) || principal <= 0) {
    return { ok: false, error: "Loan principal must be greater than zero." };
  }
  if (!Number.isFinite(annualRatePercent) || annualRatePercent < 0 || annualRatePercent > 100) {
    return { ok: false, error: "Annual interest rate must be between 0% and 100%." };
  }
  if (!Number.isFinite(months) || months < 1 || months > 600 || !Number.isInteger(months)) {
    return { ok: false, error: "Tenure must be a whole number between 1 and 600 months." };
  }

  const monthlyRate = annualRatePercent / 12 / 100;
  let monthlyEmi: number;

  if (monthlyRate === 0) {
    monthlyEmi = principal / months;
  } else {
    const factor = Math.pow(1 + monthlyRate, months);
    monthlyEmi = (principal * monthlyRate * factor) / (factor - 1);
  }

  const totalPayment = monthlyEmi * months;
  const totalInterest = Math.max(0, totalPayment - principal);
  const principalSharePercent = (principal / totalPayment) * 100;
  const interestSharePercent = 100 - principalSharePercent;

  return {
    ok: true,
    data: {
      monthlyEmi,
      totalInterest,
      totalPayment,
      principalSharePercent,
      interestSharePercent,
      totalMonths: months,
    },
  };
}

export interface GstResult {
  baseAmount: number;
  gstAmount: number;
  cgst: number;
  sgst: number;
  totalAmount: number;
}

export function calculateGst(
  amount: number,
  ratePercent: number,
  mode: "exclusive" | "inclusive"
): { ok: true; data: GstResult } | { ok: false; error: string } {
  if (!Number.isFinite(amount) || amount < 0) {
    return { ok: false, error: "Amount must be zero or positive." };
  }
  if (!Number.isFinite(ratePercent) || ratePercent < 0 || ratePercent > 100) {
    return { ok: false, error: "GST rate must be between 0% and 100%." };
  }

  let baseAmount: number;
  let gstAmount: number;
  let totalAmount: number;

  if (mode === "exclusive") {
    baseAmount = amount;
    gstAmount = (amount * ratePercent) / 100;
    totalAmount = baseAmount + gstAmount;
  } else {
    totalAmount = amount;
    baseAmount = (amount * 100) / (100 + ratePercent);
    gstAmount = totalAmount - baseAmount;
  }

  return {
    ok: true,
    data: {
      baseAmount,
      gstAmount,
      cgst: gstAmount / 2,
      sgst: gstAmount / 2,
      totalAmount,
    },
  };
}

export interface SimpleInterestResult {
  principal: number;
  interest: number;
  totalAmount: number;
  years: number;
}

export function calculateSimpleInterest(
  principal: number,
  annualRatePercent: number,
  years: number
): { ok: true; data: SimpleInterestResult } | { ok: false; error: string } {
  if (!Number.isFinite(principal) || principal <= 0) {
    return { ok: false, error: "Principal must be greater than zero." };
  }
  if (!Number.isFinite(annualRatePercent) || annualRatePercent < 0 || annualRatePercent > 200) {
    return { ok: false, error: "Interest rate must be between 0% and 200%." };
  }
  if (!Number.isFinite(years) || years <= 0 || years > 100) {
    return { ok: false, error: "Time period must be between 0 and 100 years." };
  }

  const interest = (principal * annualRatePercent * years) / 100;
  return {
    ok: true,
    data: {
      principal,
      interest,
      totalAmount: principal + interest,
      years,
    },
  };
}

export type CompoundFrequency = 1 | 2 | 4 | 12 | 365;

export interface CompoundInterestRow {
  year: number;
  balance: number;
  interestEarned: number;
}

export interface CompoundInterestResult {
  principal: number;
  finalAmount: number;
  totalInterest: number;
  effectiveAnnualRate: number;
  schedule: CompoundInterestRow[];
}

export function calculateCompoundInterest(
  principal: number,
  annualRatePercent: number,
  years: number,
  frequency: CompoundFrequency
): { ok: true; data: CompoundInterestResult } | { ok: false; error: string } {
  if (!Number.isFinite(principal) || principal <= 0) {
    return { ok: false, error: "Principal must be greater than zero." };
  }
  if (!Number.isFinite(annualRatePercent) || annualRatePercent < 0 || annualRatePercent > 200) {
    return { ok: false, error: "Annual rate must be between 0% and 200%." };
  }
  if (!Number.isFinite(years) || years <= 0 || years > 100) {
    return { ok: false, error: "Duration must be greater than 0 and up to 100 years." };
  }

  const r = annualRatePercent / 100;
  const finalAmount = principal * Math.pow(1 + r / frequency, frequency * years);
  const totalInterest = finalAmount - principal;
  const effectiveAnnualRate = (Math.pow(1 + r / frequency, frequency) - 1) * 100;

  const maxYears = Math.min(Math.ceil(years), 30);
  const schedule: CompoundInterestRow[] = [];
  for (let yr = 1; yr <= maxYears; yr++) {
    const t = yr === maxYears ? years : yr;
    const balance = principal * Math.pow(1 + r / frequency, frequency * t);
    schedule.push({
      year: yr,
      balance,
      interestEarned: balance - principal,
    });
  }

  return {
    ok: true,
    data: {
      principal,
      finalAmount,
      totalInterest,
      effectiveAnnualRate,
      schedule,
    },
  };
}

export interface ProfitMarginResult {
  profit: number;
  marginPercent: number;
  markupPercent: number;
  isLoss: boolean;
}

export function calculateProfitMargin(
  cost: number,
  revenue: number
): { ok: true; data: ProfitMarginResult } | { ok: false; error: string } {
  if (!Number.isFinite(cost) || cost <= 0) {
    return { ok: false, error: "Cost must be greater than zero." };
  }
  if (!Number.isFinite(revenue) || revenue < 0) {
    return { ok: false, error: "Selling price / revenue cannot be negative." };
  }

  const profit = revenue - cost;
  const marginPercent = revenue > 0 ? (profit / revenue) * 100 : -100;
  const markupPercent = (profit / cost) * 100;

  return {
    ok: true,
    data: {
      profit,
      marginPercent,
      markupPercent,
      isLoss: profit < 0,
    },
  };
}

export interface DiscountResult {
  originalPrice: number;
  discountSavings: number;
  effectiveDiscountPercent: number;
  taxAmount: number;
  finalPrice: number;
}

export function calculateDiscount(
  originalPrice: number,
  discountPercent: number,
  extraDiscountPercent = 0,
  taxPercent = 0
): { ok: true; data: DiscountResult } | { ok: false; error: string } {
  if (!Number.isFinite(originalPrice) || originalPrice < 0) {
    return { ok: false, error: "Original price cannot be negative." };
  }
  if (!Number.isFinite(discountPercent) || discountPercent < 0 || discountPercent > 100) {
    return { ok: false, error: "Discount percentage must be between 0% and 100%." };
  }
  if (!Number.isFinite(extraDiscountPercent) || extraDiscountPercent < 0 || extraDiscountPercent > 100) {
    return { ok: false, error: "Extra discount percentage must be between 0% and 100%." };
  }
  if (!Number.isFinite(taxPercent) || taxPercent < 0 || taxPercent > 100) {
    return { ok: false, error: "Tax percentage must be between 0% and 100%." };
  }

  const afterPrimary = originalPrice * (1 - discountPercent / 100);
  const discountedPrice = afterPrimary * (1 - extraDiscountPercent / 100);
  const discountSavings = originalPrice - discountedPrice;
  const effectiveDiscountPercent =
    originalPrice > 0 ? (discountSavings / originalPrice) * 100 : 0;
  const taxAmount = discountedPrice * (taxPercent / 100);
  const finalPrice = discountedPrice + taxAmount;

  return {
    ok: true,
    data: {
      originalPrice,
      discountSavings,
      effectiveDiscountPercent,
      taxAmount,
      finalPrice,
    },
  };
}

export interface PricingResult {
  sellingPrice: number;
  profitPerUnit: number;
  marginPercent: number;
  markupPercent: number;
  breakEvenUnits: number | null;
}

export function calculatePricing(
  unitCost: number,
  targetPercent: number,
  mode: "margin" | "markup",
  fixedOverhead = 0
): { ok: true; data: PricingResult } | { ok: false; error: string } {
  if (!Number.isFinite(unitCost) || unitCost <= 0) {
    return { ok: false, error: "Unit cost must be greater than zero." };
  }
  if (!Number.isFinite(fixedOverhead) || fixedOverhead < 0) {
    return { ok: false, error: "Fixed overhead cannot be negative." };
  }

  if (mode === "margin") {
    if (!Number.isFinite(targetPercent) || targetPercent < 0 || targetPercent >= 100) {
      return { ok: false, error: "Target gross margin must be between 0% and 99.99%." };
    }
    const sellingPrice = unitCost / (1 - targetPercent / 100);
    const profitPerUnit = sellingPrice - unitCost;
    const markupPercent = (profitPerUnit / unitCost) * 100;
    const breakEvenUnits =
      fixedOverhead > 0 && profitPerUnit > 0
        ? Math.ceil(fixedOverhead / profitPerUnit)
        : null;

    return {
      ok: true,
      data: {
        sellingPrice,
        profitPerUnit,
        marginPercent: targetPercent,
        markupPercent,
        breakEvenUnits,
      },
    };
  }

  if (!Number.isFinite(targetPercent) || targetPercent < 0 || targetPercent > 10000) {
    return { ok: false, error: "Target markup must be between 0% and 10,000%." };
  }

  const sellingPrice = unitCost * (1 + targetPercent / 100);
  const profitPerUnit = sellingPrice - unitCost;
  const marginPercent = sellingPrice > 0 ? (profitPerUnit / sellingPrice) * 100 : 0;
  const breakEvenUnits =
    fixedOverhead > 0 && profitPerUnit > 0
      ? Math.ceil(fixedOverhead / profitPerUnit)
      : null;

  return {
    ok: true,
    data: {
      sellingPrice,
      profitPerUnit,
      marginPercent,
      markupPercent: targetPercent,
      breakEvenUnits,
    },
  };
}

export type BmiUnitSystem = "metric" | "imperial";

export type BmiCategory =
  | "Underweight"
  | "Normal Weight"
  | "Overweight"
  | "Obesity Class I"
  | "Obesity Class II"
  | "Obesity Class III";

export interface BmiResult {
  bmi: number;
  category: BmiCategory;
  categoryAccent: "amber" | "cyan" | "orange" | "rose";
  bmiPrime: number;
  ponderalIndex: number;
  healthyWeightMinKg: number;
  healthyWeightMaxKg: number;
  healthyWeightMinLbs: number;
  healthyWeightMaxLbs: number;
  weightKg: number;
  heightCm: number;
  deltaToHealthyKg: number;
  deltaToHealthyLbs: number;
}

const LB_TO_KG = 0.45359237;
const IN_TO_CM = 2.54;

export function calculateBmi(params: {
  unitSystem: BmiUnitSystem;
  weightKg?: number;
  heightCm?: number;
  weightLbs?: number;
  heightFeet?: number;
  heightInches?: number;
}): { ok: true; data: BmiResult } | { ok: false; error: string } {
  let effectiveWeightKg: number;
  let effectiveHeightCm: number;
  let bmi: number;

  if (params.unitSystem === "metric") {
    const weightKg = params.weightKg ?? Number.NaN;
    const heightCm = params.heightCm ?? Number.NaN;

    if (!Number.isFinite(weightKg) || weightKg <= 0 || weightKg > 700) {
      return {
        ok: false,
        error: "Weight must be greater than 0 and up to 700 kg.",
      };
    }
    if (!Number.isFinite(heightCm) || heightCm < 40 || heightCm > 300) {
      return {
        ok: false,
        error: "Height must be between 40 and 300 cm.",
      };
    }

    effectiveWeightKg = weightKg;
    effectiveHeightCm = heightCm;
    const heightMeters = heightCm / 100;
    bmi = effectiveWeightKg / (heightMeters * heightMeters);
  } else {
    const weightLbs = params.weightLbs ?? Number.NaN;
    const heightFeet = params.heightFeet ?? Number.NaN;
    const heightInches = params.heightInches ?? Number.NaN;

    if (!Number.isFinite(weightLbs) || weightLbs <= 0 || weightLbs > 1500) {
      return {
        ok: false,
        error: "Weight must be greater than 0 and up to 1,500 lbs.",
      };
    }
    if (!Number.isFinite(heightFeet) || heightFeet < 1 || heightFeet > 9) {
      return {
        ok: false,
        error: "Height feet must be between 1 and 9 ft.",
      };
    }
    if (!Number.isFinite(heightInches) || heightInches < 0 || heightInches >= 12) {
      return {
        ok: false,
        error: "Height inches must be between 0 and 11.9.",
      };
    }

    const totalInches = heightFeet * 12 + heightInches;
    if (totalInches < 16 || totalInches > 118) {
      return {
        ok: false,
        error: "Total height must be between 16 and 118 inches.",
      };
    }

    effectiveWeightKg = weightLbs * LB_TO_KG;
    effectiveHeightCm = totalInches * IN_TO_CM;
    bmi = (weightLbs / (totalInches * totalInches)) * 703;
  }

  let category: BmiCategory;
  let categoryAccent: BmiResult["categoryAccent"];

  if (bmi < 18.5) {
    category = "Underweight";
    categoryAccent = "amber";
  } else if (bmi < 25) {
    category = "Normal Weight";
    categoryAccent = "cyan";
  } else if (bmi < 30) {
    category = "Overweight";
    categoryAccent = "orange";
  } else if (bmi < 35) {
    category = "Obesity Class I";
    categoryAccent = "rose";
  } else if (bmi < 40) {
    category = "Obesity Class II";
    categoryAccent = "rose";
  } else {
    category = "Obesity Class III";
    categoryAccent = "rose";
  }

  const heightMeters = effectiveHeightCm / 100;
  const healthyWeightMinKg = 18.5 * heightMeters * heightMeters;
  const healthyWeightMaxKg = 24.9 * heightMeters * heightMeters;
  const healthyWeightMinLbs = healthyWeightMinKg / LB_TO_KG;
  const healthyWeightMaxLbs = healthyWeightMaxKg / LB_TO_KG;

  let deltaToHealthyKg = 0;
  if (effectiveWeightKg < healthyWeightMinKg) {
    deltaToHealthyKg = healthyWeightMinKg - effectiveWeightKg;
  } else if (effectiveWeightKg > healthyWeightMaxKg) {
    deltaToHealthyKg = healthyWeightMaxKg - effectiveWeightKg;
  }

  const deltaToHealthyLbs = deltaToHealthyKg / LB_TO_KG;
  const bmiPrime = bmi / 25;
  const ponderalIndex = effectiveWeightKg / Math.pow(heightMeters, 3);

  return {
    ok: true,
    data: {
      bmi,
      category,
      categoryAccent,
      bmiPrime,
      ponderalIndex,
      healthyWeightMinKg,
      healthyWeightMaxKg,
      healthyWeightMinLbs,
      healthyWeightMaxLbs,
      weightKg: effectiveWeightKg,
      heightCm: effectiveHeightCm,
      deltaToHealthyKg,
      deltaToHealthyLbs,
    },
  };
}
