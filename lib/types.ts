export type RecipeImage = {
  /** Path inside the R2 bucket (e.g. "recipes/air-fryer-wings/hero.webp") or a full URL. */
  src: string;
  alt: string;
  width?: number;
  height?: number;
  credit?: string;
  creditUrl?: string;
};

export type Ingredient = {
  amount?: number;
  /** Upper bound for ranges like "2 to 3 cloves". */
  amountMax?: number;
  unit?: string;
  item: string;
  note?: string;
};

export type IngredientGroup = {
  title?: string;
  items: Ingredient[];
};

export type Step = {
  title?: string;
  text: string;
  image?: RecipeImage;
};

export type Equipment = {
  name: string;
  /** Amazon search phrase or ASIN. */
  amazon: string;
  why: string;
};

export type Nutrition = {
  calories: number;
  protein?: number;
  carbs?: number;
  fat?: number;
  saturatedFat?: number;
  fiber?: number;
  sugar?: number;
  sodium?: number;
};

export type Recipe = {
  slug: string;
  title: string;
  seoTitle?: string;
  description: string;
  category: string;
  extraCategories?: string[];
  cuisine: string;
  course: string;
  keywords: string[];
  datePublished: string;
  dateModified?: string;
  image: RecipeImage;
  pinImage?: RecipeImage;
  prepTime: number;
  cookTime: number;
  restTime?: number;
  servings: number;
  servingLabel?: string;
  difficulty: "Easy" | "Medium" | "Advanced";
  intro: string[];
  whyYoullLove: string[];
  ingredientNotes?: { title: string; text: string }[];
  ingredients: IngredientGroup[];
  steps: Step[];
  tips: string[];
  substitutions?: { swap: string; with: string }[];
  mistakes?: { mistake: string; fix: string }[];
  serveWith?: string[];
  storage: { fridge: string; freezer?: string; reheat: string };
  equipment: Equipment[];
  nutrition: Nutrition;
  faqs: { q: string; a: string }[];
};
