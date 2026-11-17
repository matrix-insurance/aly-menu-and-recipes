export type KitchenTool = { slug: string; name: string; does: string; icon: "scale" | "cup" | "fan" | "calendar" | "turkey" | "swap" | "pan" | "thermo" | "receipt" | "roast" | "tip"; live?: boolean };

export const tools: KitchenTool[] = [
  { slug: "turkey-calculator", name: "Turkey calculator", does: "Turkey size, thawing time, roasting time and a dinner timeline.", icon: "turkey", live: true },
  { slug: "ingredient-substitutes", name: "Ingredient substitutes", does: "Out of buttermilk or eggs? Find a swap with exact amounts.", icon: "swap", live: true },
  { slug: "recipe-scaler", name: "Recipe scaler", does: "Double or halve any recipe and get exact amounts.", icon: "scale", live: true },
  { slug: "cups-to-grams", name: "Cups to grams", does: "Convert flour, sugar and butter by ingredient, not guesswork.", icon: "cup", live: true },
  { slug: "air-fryer-converter", name: "Oven to air fryer", does: "Turn any oven time and temperature into air fryer settings.", icon: "fan", live: true },
  { slug: "baking-pan-converter", name: "Baking pan converter", does: "Switch between 9x13, 8x8, round and loaf pans without guessing.", icon: "pan", live: true },
  { slug: "oven-temperature-converter", name: "Oven temperature converter", does: "Fahrenheit, Celsius, fan oven and gas mark in one place.", icon: "thermo", live: true },
  { slug: "fast-food-calculator", name: "Fast food order calculator", does: "Add up any fast food order with tax, per person cost and calories.", icon: "receipt", live: true },
  { slug: "meat-cooking-calculator", name: "Meat cooking times", does: "Roast time, oven temperature and pull temperature by cut and weight.", icon: "roast", live: true },
  { slug: "tip-calculator", name: "Tip calculator", does: "Work out the tip and split the bill between friends.", icon: "tip", live: true },
  { slug: "meal-planner", name: "Weekly meal planner", does: "Plan dinners and get one shopping list for the week.", icon: "calendar", live: true },
];
