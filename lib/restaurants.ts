export type Restaurant = {
  slug: string;
  name: string;
  cuisine: string;
  known: string[];
  /** Set to true once the full menu page is published. */
  live?: boolean;
};

// Restaurant names are shown in text only (no logos).
export const restaurants: Restaurant[] = [
  { slug: "mcdonalds", name: "McDonald's", cuisine: "Burgers and breakfast", known: ["Big Mac", "Chicken McNuggets", "World Famous Fries"], live: true },
  { slug: "chick-fil-a", name: "Chick-fil-A", cuisine: "Chicken sandwiches", known: ["Chicken Sandwich", "Nuggets", "Waffle Potato Fries"], live: true },
  { slug: "taco-bell", name: "Taco Bell", cuisine: "Tex-Mex", known: ["Crunchwrap Supreme", "Chalupa Supreme", "Nachos BellGrande"], live: true },
  { slug: "starbucks", name: "Starbucks", cuisine: "Coffee and bakery", known: ["Caramel Macchiato", "Pike Place Roast", "Cake Pops"], live: true },
  { slug: "chipotle", name: "Chipotle", cuisine: "Burritos and bowls", known: ["Burrito Bowl", "Chicken Burrito", "Chips and Guacamole"], live: true },
  { slug: "olive-garden", name: "Olive Garden", cuisine: "Italian-American", known: ["Breadsticks", "Fettuccine Alfredo", "Chicken Parmigiana"], live: true },
  { slug: "panda-express", name: "Panda Express", cuisine: "American Chinese", known: ["Orange Chicken", "Chow Mein", "Beijing Beef"], live: true },
  { slug: "wendys", name: "Wendy's", cuisine: "Burgers and Frosty", known: ["Dave's Single", "Spicy Chicken Sandwich", "Frosty"], live: true },
];
