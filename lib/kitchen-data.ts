/**
 * Grams per 1 US cup, from King Arthur Baking's ingredient weight chart
 * (https://www.kingarthurbaking.com/learn/ingredient-weight-chart).
 * Entries the chart lists by tablespoon or half cup are scaled to 1 cup.
 */
export type ConvIngredient = { id: string; name: string; group: string; gPerCup: number; note?: string };

export const ingredients: ConvIngredient[] = [
  { id: "ap-flour", name: "All-purpose flour", group: "Flour and dry", gPerCup: 120, note: "Spooned into the cup and leveled, not scooped." },
  { id: "bread-flour", name: "Bread flour", group: "Flour and dry", gPerCup: 120 },
  { id: "cake-flour", name: "Cake flour", group: "Flour and dry", gPerCup: 120 },
  { id: "ww-flour", name: "Whole wheat flour", group: "Flour and dry", gPerCup: 113 },
  { id: "cornstarch", name: "Cornstarch", group: "Flour and dry", gPerCup: 112 },
  { id: "cocoa", name: "Cocoa powder, unsweetened", group: "Flour and dry", gPerCup: 84 },
  { id: "oats", name: "Rolled oats", group: "Flour and dry", gPerCup: 113 },
  { id: "rice", name: "White rice, long grain, uncooked", group: "Flour and dry", gPerCup: 198 },
  { id: "baking-powder", name: "Baking powder", group: "Flour and dry", gPerCup: 192, note: "1 teaspoon = 4 g." },
  { id: "baking-soda", name: "Baking soda", group: "Flour and dry", gPerCup: 288, note: "1/2 teaspoon = 3 g." },
  { id: "salt", name: "Table salt", group: "Flour and dry", gPerCup: 288, note: "1 tablespoon = 18 g. Kosher salt weighs much less by volume." },
  { id: "sugar", name: "Granulated sugar", group: "Sugar and sweeteners", gPerCup: 198 },
  { id: "brown-sugar", name: "Brown sugar, packed", group: "Sugar and sweeteners", gPerCup: 213 },
  { id: "powdered-sugar", name: "Powdered (confectioners') sugar", group: "Sugar and sweeteners", gPerCup: 113, note: "Unsifted." },
  { id: "honey", name: "Honey", group: "Sugar and sweeteners", gPerCup: 336 },
  { id: "maple", name: "Maple syrup", group: "Sugar and sweeteners", gPerCup: 312 },
  { id: "butter", name: "Butter", group: "Fats and dairy", gPerCup: 226, note: "1 stick (1/2 cup, 8 tablespoons) = 113 g." },
  { id: "oil", name: "Vegetable oil", group: "Fats and dairy", gPerCup: 198 },
  { id: "peanut-butter", name: "Peanut butter", group: "Fats and dairy", gPerCup: 270 },
  { id: "milk", name: "Milk", group: "Fats and dairy", gPerCup: 227 },
  { id: "buttermilk", name: "Buttermilk", group: "Fats and dairy", gPerCup: 227 },
  { id: "cream", name: "Heavy cream", group: "Fats and dairy", gPerCup: 227 },
  { id: "sour-cream", name: "Sour cream", group: "Fats and dairy", gPerCup: 227 },
  { id: "yogurt", name: "Yogurt", group: "Fats and dairy", gPerCup: 227 },
  { id: "cream-cheese", name: "Cream cheese", group: "Fats and dairy", gPerCup: 227 },
  { id: "cheddar", name: "Shredded cheddar, jack or mozzarella", group: "Fats and dairy", gPerCup: 113 },
  { id: "parmesan", name: "Grated Parmesan", group: "Fats and dairy", gPerCup: 100 },
  { id: "water", name: "Water", group: "Liquids", gPerCup: 227 },
  { id: "choc-chips", name: "Chocolate chips", group: "Add-ins", gPerCup: 170 },
  { id: "walnuts", name: "Walnuts, chopped", group: "Add-ins", gPerCup: 113 },
  { id: "raisins", name: "Raisins, loose", group: "Add-ins", gPerCup: 149 },
];

/** Volume units expressed in US cups. */
export const volumeUnits = [
  { id: "cup", label: "cups", perCup: 1 },
  { id: "tbsp", label: "tablespoons", perCup: 16 },
  { id: "tsp", label: "teaspoons", perCup: 48 },
  { id: "ml", label: "milliliters", perCup: 236.588 },
  { id: "floz", label: "fluid ounces", perCup: 8 },
] as const;

export const weightUnits = [
  { id: "g", label: "grams", perGram: 1 },
  { id: "oz", label: "ounces", perGram: 1 / 28.3495 },
] as const;
