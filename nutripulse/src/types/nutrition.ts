export type MacroResult = {
  label: string;
  confidence: number;
  calories: number;
  protein: number;
  carbs: number;
  fat: number;
};

export type FoodItem = {
  id: string;
  name: string;
  protein: number;
  carbs: number;
  fat: number;
};
