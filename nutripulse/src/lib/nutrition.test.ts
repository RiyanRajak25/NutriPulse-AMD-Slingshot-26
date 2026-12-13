import { describe, expect, it } from "vitest";
import { calculateMacros, getScanResult } from "./nutrition";

describe("calculateMacros", () => {
  it("sums calories and all macro values", () => {
    const result = calculateMacros([
      { id: "chicken", name: "Chicken", protein: 31, carbs: 0, fat: 3.6 },
      { id: "rice", name: "Rice", protein: 5, carbs: 45, fat: 1.6 },
    ]);

    expect(result.calories).toBeCloseTo(370.8);
    expect(result.protein).toBe(36);
    expect(result.carbs).toBe(45);
    expect(result.fat).toBeCloseTo(5.2);
  });

  it("returns zero totals for an empty plate", () => {
    expect(calculateMacros([])).toEqual({
      calories: 0,
      protein: 0,
      carbs: 0,
      fat: 0,
    });
  });
});

describe("getScanResult", () => {
  it("returns a complete typed demo scan", () => {
    expect(getScanResult()).toMatchObject({
      label: "CHICKEN TIKKA KEBAB",
      confidence: 98.5,
      calories: 450,
    });
  });
});
