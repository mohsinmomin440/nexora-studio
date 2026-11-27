import { describe, expect, it } from "vitest";
import { parsePageParam } from "./pagination";

describe("parsePageParam", () => {
  it("returns 1 for missing, invalid, or non-positive values", () => {
    expect(parsePageParam(undefined)).toBe(1);
    expect(parsePageParam(null)).toBe(1);
    expect(parsePageParam("")).toBe(1);
    expect(parsePageParam("abc")).toBe(1);
    expect(parsePageParam("0")).toBe(1);
    expect(parsePageParam("-5")).toBe(1);
    expect(parsePageParam("NaN")).toBe(1);
  });

  it("parses valid integers and clamps to maxPage", () => {
    expect(parsePageParam("3")).toBe(3);
    expect(parsePageParam(["4", "9"])).toBe(4);
    expect(parsePageParam("999999")).toBe(10_000);
    expect(parsePageParam("50", 25)).toBe(25);
  });
});
