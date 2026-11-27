import { describe, expect, it } from "vitest";
import {
  calculateBmi,
  calculateEmi,
  calculateGst,
  calculatePercentage,
  calculatePricing,
} from "./calculators";

describe("calculateBmi", () => {
  it("calculates metric BMI and WHO Normal Weight classification accurately", () => {
    const res = calculateBmi({
      unitSystem: "metric",
      weightKg: 70,
      heightCm: 175,
    });

    expect(res.ok).toBe(true);
    if (res.ok) {
      expect(res.data.bmi).toBeCloseTo(22.86, 2);
      expect(res.data.category).toBe("Normal Weight");
      expect(res.data.deltaToHealthyKg).toBe(0);
      expect(res.data.bmiPrime).toBeCloseTo(22.857 / 25, 3);
      expect(res.data.healthyWeightMinKg).toBeCloseTo(56.656, 2);
      expect(res.data.healthyWeightMaxKg).toBeCloseTo(76.256, 2);
    }
  });

  it("calculates imperial BMI and weight-loss delta accurately", () => {
    const res = calculateBmi({
      unitSystem: "imperial",
      weightLbs: 220,
      heightFeet: 5,
      heightInches: 10,
    });

    expect(res.ok).toBe(true);
    if (res.ok) {
      expect(res.data.bmi).toBeCloseTo(31.56, 2);
      expect(res.data.category).toBe("Obesity Class I");
      expect(res.data.deltaToHealthyKg).toBeLessThan(0);
    }
  });

  it("handles underweight threshold and positive weight-gain delta", () => {
    const res = calculateBmi({
      unitSystem: "metric",
      weightKg: 48,
      heightCm: 175,
    });

    expect(res.ok).toBe(true);
    if (res.ok) {
      expect(res.data.category).toBe("Underweight");
      expect(res.data.deltaToHealthyKg).toBeGreaterThan(0);
    }
  });

  it("classifies Overweight, Obesity Class II, and Obesity Class III bounds", () => {
    const overweight = calculateBmi({ unitSystem: "metric", weightKg: 82, heightCm: 175 });
    const class2 = calculateBmi({ unitSystem: "metric", weightKg: 112, heightCm: 175 });
    const class3 = calculateBmi({ unitSystem: "metric", weightKg: 130, heightCm: 175 });

    expect(overweight.ok && overweight.data.category).toBe("Overweight");
    expect(class2.ok && class2.data.category).toBe("Obesity Class II");
    expect(class3.ok && class3.data.category).toBe("Obesity Class III");
  });

  it("rejects out-of-range and invalid inputs cleanly", () => {
    expect(
      calculateBmi({ unitSystem: "metric", weightKg: 0, heightCm: 175 }).ok
    ).toBe(false);
    expect(
      calculateBmi({ unitSystem: "metric", weightKg: 70, heightCm: 10 }).ok
    ).toBe(false);
    expect(
      calculateBmi({
        unitSystem: "imperial",
        weightLbs: 150,
        heightFeet: 5,
        heightInches: 12,
      }).ok
    ).toBe(false);
  });
});

describe("core financial & math calculators", () => {
  it("computes percentages safely", () => {
    const res = calculatePercentage("of", 15, 200);
    expect(res.ok && res.data.primaryValue).toBe(30);
    expect(calculatePercentage("whatPercent", 10, 0).ok).toBe(false);
  });

  it("handles zero-interest EMI and GST extraction", () => {
    const emi = calculateEmi(12000, 0, 12);
    expect(emi.ok && emi.data.monthlyEmi).toBe(1000);

    const gst = calculateGst(118, 18, "inclusive");
    expect(gst.ok).toBe(true);
    if (gst.ok) {
      expect(gst.data.baseAmount).toBeCloseTo(100, 4);
      expect(gst.data.gstAmount).toBeCloseTo(18, 4);
    }
  });

  it("computes margin pricing accurately", () => {
    const pricing = calculatePricing(75, 25, "margin", 500);
    expect(pricing.ok).toBe(true);
    if (pricing.ok) {
      expect(pricing.data.sellingPrice).toBeCloseTo(100, 4);
      expect(pricing.data.breakEvenUnits).toBe(20);
    }
  });
});
