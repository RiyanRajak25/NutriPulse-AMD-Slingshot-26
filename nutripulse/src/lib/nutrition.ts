import type { FoodItem, MacroResult } from "@/types/nutrition";

export function calculateMacros(items: FoodItem[]) {
  return items.reduce(
    (totals, item) => ({
      calories: totals.calories + item.protein * 4 + item.carbs * 4 + item.fat * 9,
      protein: totals.protein + item.protein,
      carbs: totals.carbs + item.carbs,
      fat: totals.fat + item.fat,
    }),
    { calories: 0, protein: 0, carbs: 0, fat: 0 },
  );
}

export function getScanResult(): MacroResult {
  return {
    label: "CHICKEN TIKKA KEBAB",
    confidence: 98.5,
    calories: 450,
    protein: 42,
    carbs: 8,
    fat: 16,
  };
}
