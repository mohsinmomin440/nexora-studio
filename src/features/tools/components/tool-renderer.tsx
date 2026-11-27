"use client";

import type { ComponentType } from "react";
import {
  EmiCalculatorTool,
  GstCalculatorTool,
  SimpleInterestTool,
  CompoundInterestTool,
  ProfitMarginTool,
} from "@/features/tools/components/implementations/finance-tools";
import {
  AverageCalculatorTool,
  BmiCalculatorTool,
  PercentageCalculatorTool,
  UnitConverterTool,
} from "@/features/tools/components/implementations/math-tools";
import {
  PomodoroTimerTool,
  WordCounterTool,
  CaseConverterTool,
} from "@/features/tools/components/implementations/productivity-tools";
import {
  QrCodeGeneratorTool,
  PasswordGeneratorTool,
  DiscountCalculatorTool,
  PricingCalculatorTool,
} from "@/features/tools/components/implementations/tech-business-tools";

const TOOL_COMPONENTS: Record<string, ComponentType> = {
  "percentage-calculator": PercentageCalculatorTool,
  "average-calculator": AverageCalculatorTool,
  "unit-converter": UnitConverterTool,
  "bmi-calculator": BmiCalculatorTool,
  "emi-calculator": EmiCalculatorTool,
  "gst-calculator": GstCalculatorTool,
  "simple-interest-calculator": SimpleInterestTool,
  "compound-interest-calculator": CompoundInterestTool,
  "profit-margin-calculator": ProfitMarginTool,
  "pomodoro-timer": PomodoroTimerTool,
  "word-counter": WordCounterTool,
  "case-converter": CaseConverterTool,
  "qr-code-generator": QrCodeGeneratorTool,
  "password-generator": PasswordGeneratorTool,
  "discount-calculator": DiscountCalculatorTool,
  "pricing-calculator": PricingCalculatorTool,
};

export function ToolRenderer({ slug }: { slug: string }) {
  const ToolComponent = TOOL_COMPONENTS[slug];
  if (!ToolComponent) return null;
  return <ToolComponent />;
}
