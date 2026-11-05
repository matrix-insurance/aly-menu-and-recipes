export type KitchenTool = { slug: string; name: string; does: string; icon: "scale" | "cup" | "fan" | "calendar"; live?: boolean };

export const tools: KitchenTool[] = [
  { slug: "recipe-scaler", name: "Recipe scaler", does: "Double or halve any recipe and get exact amounts.", icon: "scale", live: true },
  { slug: "cups-to-grams", name: "Cups to grams", does: "Convert flour, sugar and butter by ingredient, not guesswork.", icon: "cup", live: true },
  { slug: "air-fryer-converter", name: "Oven to air fryer", does: "Turn any oven time and temperature into air fryer settings.", icon: "fan", live: true },
  { slug: "meal-planner", name: "Weekly meal planner", does: "Plan dinners and get one shopping list for the week.", icon: "calendar", live: true },
];
