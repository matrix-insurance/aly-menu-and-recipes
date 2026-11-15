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
  { slug: "burger-king", name: "Burger King", cuisine: "Burgers", known: ["Whopper", "Chicken Fries", "Royal Crispy Chicken"], live: true },
  { slug: "five-guys", name: "Five Guys", cuisine: "Burgers and fries", known: ["Little Cheeseburger", "Cajun Fries", "Milkshakes"], live: true },
  { slug: "whataburger", name: "Whataburger", cuisine: "Texas burgers", known: ["Whataburger", "Honey Butter Chicken Biscuit", "Whatachick'n Strips"], live: true },
  { slug: "popeyes", name: "Popeyes", cuisine: "Louisiana fried chicken", known: ["Chicken Sandwich", "Tenders", "Biscuits"], live: true },
  { slug: "raising-canes", name: "Raising Cane's", cuisine: "Chicken fingers", known: ["Box Combo", "Caniac Combo", "Cane's Sauce"], live: true },
  { slug: "kfc", name: "KFC", cuisine: "Fried chicken", known: ["Famous Bowl", "Original Recipe Chicken", "Bucket Meals"], live: true },
];
