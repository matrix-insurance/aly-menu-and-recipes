// Restaurant ordering guides. Different from a price directory: items are
// organized by budget and value. Halal rule: pork items are never listed.
// Nutrition: the chain's published nutrition information. Prices: checked
// November 2026; they vary by location.

export type MenuItem = {
  name: string;
  section: string;
  price: number;
  cal?: number;
  protein?: number;
  veg?: boolean;
  note?: string;
};

export type Combo = { name: string; price: number; note?: string };

export type ChainMenu = {
  slug: string;
  name: string;
  tagline: string;
  checked: string; // when prices were checked
  nutritionSource: { label: string; url: string };
  intro: string[];
  sections: string[];
  items: MenuItem[];
  combos: Combo[];
  comboNote: string;
  budget: { title: string; spend: string; picks: { items: string[]; why: string }[] }[];
  alyPicks: { item: string; reason: string }[];
  makeAtHome: { recipe: string; for: string }[];
  hours: string[];
  faqs: { q: string; a: string }[];
};

export const menus: ChainMenu[] = [
  {
    slug: "chick-fil-a",
    name: "Chick-fil-A",
    tagline: "What to order at Chick-fil-A for your money, your appetite and your macros.",
    checked: "November 2026",
    nutritionSource: { label: "Chick-fil-A nutrition and allergens", url: "https://www.chick-fil-a.com/nutrition-allergens" },
    intro: [
      "Chick-fil-A's menu is short, but the price gap between a smart order and an expensive one is bigger than it looks. A 4 count of Chick-n-Strips gives you more protein per dollar than any salad, and a meal deal only saves you money if you were going to buy the drink anyway.",
      "Below you will find picks by budget, the items with the most protein for the price, lighter orders under 400 calories and the full menu with prices and nutrition you can filter.",
    ],
    sections: ["Sandwiches and wraps", "Nuggets and strips", "Salads", "Sides", "Breakfast", "Treats", "Drinks"],
    items: [
      { section: "Sandwiches and wraps", name: "Chick-fil-A Chicken Sandwich", price: 5.49, cal: 420, protein: 29 },
      { section: "Sandwiches and wraps", name: "Spicy Chicken Sandwich", price: 5.79, cal: 450, protein: 28 },
      { section: "Sandwiches and wraps", name: "Chick-fil-A Deluxe Sandwich", price: 6.19, cal: 490, protein: 32 },
      { section: "Sandwiches and wraps", name: "Grilled Chicken Sandwich", price: 6.49, cal: 390, protein: 28 },
      { section: "Sandwiches and wraps", name: "Spicy Deluxe Sandwich", price: 6.59, cal: 540, protein: 34 },
      { section: "Sandwiches and wraps", name: "Chick-fil-A Cool Wrap", price: 8.29, cal: 660, protein: 43 },

      { section: "Nuggets and strips", name: "Nuggets, 5 count", price: 3.85, cal: 160, protein: 17 },
      { section: "Nuggets and strips", name: "Nuggets, 8 count", price: 5.25, cal: 250, protein: 27 },
      { section: "Nuggets and strips", name: "Spicy Nuggets, 8 count", price: 5.55, cal: 280 },
      { section: "Nuggets and strips", name: "Grilled Nuggets, 8 count", price: 5.99, cal: 130, protein: 25 },
      { section: "Nuggets and strips", name: "Nuggets, 12 count", price: 7.55, cal: 380, protein: 40 },
      { section: "Nuggets and strips", name: "Grilled Nuggets, 12 count", price: 8.39, cal: 200, protein: 38 },
      { section: "Nuggets and strips", name: "Nuggets, 30 count", price: 18.59, cal: 950, protein: 100 },
      { section: "Nuggets and strips", name: "Chick-n-Strips, 3 count", price: 5.49, cal: 310, protein: 29 },
      { section: "Nuggets and strips", name: "Chick-n-Strips, 4 count", price: 6.29, cal: 410, protein: 39 },

      { section: "Salads", name: "Market Salad", price: 11.29, cal: 550, protein: 28 },
      { section: "Salads", name: "Spicy Southwest Salad", price: 11.39, cal: 680, protein: 33 },

      { section: "Sides", name: "Waffle Potato Chips", price: 2.15, cal: 220, protein: 3, veg: true },
      { section: "Sides", name: "Waffle Potato Fries, small", price: 2.19, cal: 320, protein: 4, veg: true },
      { section: "Sides", name: "Waffle Potato Fries, medium", price: 2.95, cal: 420, protein: 5, veg: true },
      { section: "Sides", name: "Waffle Potato Fries, large", price: 3.29, cal: 600, protein: 7, veg: true },
      { section: "Sides", name: "Kale Crunch Side", price: 2.35, cal: 170, protein: 4, veg: true },
      { section: "Sides", name: "Fruit Cup, small", price: 3.25, cal: 60, protein: 1, veg: true },
      { section: "Sides", name: "Fruit Cup, large", price: 4.85, cal: 120, protein: 1, veg: true },
      { section: "Sides", name: "Chicken Noodle Soup, cup", price: 4.55, cal: 190, protein: 11 },

      { section: "Breakfast", name: "Hash Browns", price: 2.19, cal: 270, protein: 3, veg: true },
      { section: "Breakfast", name: "Chick-fil-A Chicken Biscuit", price: 5.09, cal: 460, protein: 19 },
      { section: "Breakfast", name: "Spicy Chicken Biscuit", price: 5.29, cal: 450, protein: 19 },
      { section: "Breakfast", name: "Chick-n-Minis, 4 count", price: 6.39, cal: 360, protein: 20 },
      { section: "Breakfast", name: "Chicken, Egg and Cheese Biscuit", price: 6.39, cal: 550, protein: 27 },
      { section: "Breakfast", name: "Hash Brown Scramble Bowl", price: 6.59, cal: 470, protein: 29, note: "with nuggets" },
      { section: "Breakfast", name: "Chicken, Egg and Cheese Muffin", price: 6.65, cal: 410, protein: 27 },
      { section: "Breakfast", name: "Egg White Grill", price: 6.69, cal: 300, protein: 27 },
      { section: "Breakfast", name: "Hash Brown Scramble Burrito", price: 6.69, cal: 700, protein: 34, note: "with nuggets" },

      { section: "Treats", name: "Icedream Cone", price: 1.39, cal: 180, veg: true },
      { section: "Treats", name: "Icedream Cup", price: 1.59, cal: 240, veg: true },
      { section: "Treats", name: "Chocolate Chunk Cookie", price: 1.85, cal: 370, veg: true },
      { section: "Treats", name: "Chocolate Fudge Brownie", price: 2.29, cal: 380, veg: true },
      { section: "Treats", name: "Frosted Coffee", price: 4.39, cal: 240, veg: true },
      { section: "Treats", name: "Frosted Lemonade", price: 4.39, cal: 320, veg: true },
      { section: "Treats", name: "Chocolate Milkshake", price: 4.55, cal: 590, veg: true },
      { section: "Treats", name: "Vanilla Milkshake", price: 4.65, cal: 580, veg: true },
      { section: "Treats", name: "Strawberry Milkshake", price: 4.65, cal: 570, veg: true },
      { section: "Treats", name: "Cookies and Cream Milkshake", price: 4.85, cal: 660, veg: true },

      { section: "Drinks", name: "Coffee", price: 2.15, cal: 5, veg: true },
      { section: "Drinks", name: "Unsweetened Iced Tea", price: 2.29, cal: 0, veg: true },
      { section: "Drinks", name: "Sweet Tea, small", price: 2.29, cal: 180, veg: true },
      { section: "Drinks", name: "Diet Lemonade", price: 2.79, cal: 25, veg: true },
      { section: "Drinks", name: "Sunjoy (half tea, half lemonade)", price: 2.79, cal: 110, veg: true },
      { section: "Drinks", name: "Lemonade, small", price: 2.79, cal: 220, veg: true },
      { section: "Drinks", name: "Iced Coffee", price: 3.19, cal: 180, veg: true },
      { section: "Drinks", name: "Lemonade, large", price: 3.55, cal: 330, veg: true },
    ],
    combos: [
      { name: "8 count Nuggets Meal", price: 9.45 },
      { name: "Chicken Sandwich Meal", price: 9.75 },
      { name: "3 count Chick-n-Strips Meal", price: 9.79 },
      { name: "Spicy Chicken Sandwich Meal", price: 10.05 },
      { name: "Deluxe Sandwich Meal", price: 10.45 },
      { name: "Spicy Deluxe Meal", price: 10.65 },
      { name: "Grilled Chicken Sandwich Meal", price: 10.69 },
    ],
    comboNote: "Meals come with medium Waffle Potato Fries and a medium drink.",
    budget: [
      {
        title: "Around $6",
        spend: "One filling item",
        picks: [
          { items: ["Chick-n-Strips, 4 count"], why: "39 g of protein for $6.29, the best protein value on the menu." },
          { items: ["Chick-fil-A Chicken Sandwich"], why: "The classic, 29 g of protein for $5.49." },
          { items: ["Nuggets, 8 count"], why: "27 g of protein for $5.25, with dipping sauce included." },
        ],
      },
      {
        title: "Around $10",
        spend: "A full meal",
        picks: [
          { items: ["Chicken Sandwich Meal"], why: "$9.75. Bought separately with a small drink, the same order costs $10.73, so the meal saves about $1." },
          { items: ["Chick-n-Strips, 4 count", "Waffle Potato Fries, small", "Unsweetened Iced Tea"], why: "$10.77 and 43 g of protein in total, more than any sandwich meal at a similar price." },
          { items: ["Grilled Nuggets, 12 count", "Fruit Cup, small"], why: "$11.64 for 39 g of protein and only 260 calories." },
        ],
      },
      {
        title: "About $32",
        spend: "Feed a family of four",
        picks: [
          { items: ["Nuggets, 30 count", "Waffle Potato Fries, large", "Waffle Potato Fries, large", "Lemonade, large", "Lemonade, large"], why: "100 g of nuggets protein to share, two large fries and two large lemonades. Ask for a few sauces per person." },
        ],
      },
    ],
    alyPicks: [
      { item: "Chick-n-Strips, 4 count", reason: "The best protein for the money on the whole menu: 39 g for $6.29." },
      { item: "Grilled Nuggets, 12 count", reason: "The lightest way to get a lot of protein: 38 g for just 200 calories." },
      { item: "Chicken Sandwich Meal", reason: "If you want fries and a drink anyway, the meal is about $1 cheaper than ordering them separately." },
      { item: "Icedream Cone", reason: "The cheapest treat on the menu at about $1.39, and only 180 calories." },
    ],
    makeAtHome: [
      { recipe: "copycat-chick-fil-a-sauce", for: "Chick-fil-A Sauce" },
      { recipe: "copycat-chick-fil-a-lemonade", for: "Lemonade and Frosted Lemonade" },
      { recipe: "air-fryer-chicken-wings", for: "Crispy chicken at home" },
    ],
    hours: [
      "Most restaurants open around 6:30 AM, Monday to Saturday, and close between 9 and 10 PM.",
      "Breakfast is usually served until 10:30 AM.",
      "Chick-fil-A restaurants are closed on Sundays.",
      "Hours vary by location, so check your local restaurant before you go.",
    ],
    faqs: [
      { q: "What is the cheapest thing at Chick-fil-A?", a: "The Icedream Cone at about $1.39. The cheapest savory item is the 5 count Nuggets at about $3.85." },
      { q: "What gives the most protein for the money at Chick-fil-A?", a: "By our numbers, the 4 count Chick-n-Strips: 39 g of protein for about $6.29, or roughly 6.2 g per dollar. The 30 count and 12 count Nuggets are close behind." },
      { q: "What is the healthiest high-protein order?", a: "The 12 count Grilled Nuggets have 38 g of protein for 200 calories. The Egg White Grill (27 g protein, 300 calories) is the lightest high-protein breakfast." },
      { q: "Is a Chick-fil-A meal worth it?", a: "Usually yes, if you want fries and a drink. The Chicken Sandwich Meal is about $1 cheaper than buying the sandwich, medium fries and a small drink separately. If you only want water, order the items on their own." },
      { q: "Is Chick-fil-A open on Sunday?", a: "No. Chick-fil-A restaurants are closed on Sundays." },
    ],
  },
];

export const getMenu = (slug: string) => menus.find((m) => m.slug === slug);

export const priceOf = (m: ChainMenu, names: string[]) =>
  names.reduce((sum, n) => sum + (m.items.find((i) => i.name === n)?.price ?? m.combos.find((c) => c.name === n)?.price ?? 0), 0);

export function proteinValue(m: ChainMenu, limit = 6) {
  const mains = new Set(["Sandwiches and wraps", "Nuggets and strips", "Salads", "Breakfast"]);
  return m.items
    .filter((i) => i.protein && mains.has(i.section))
    .map((i) => ({ ...i, perDollar: (i.protein as number) / i.price }))
    .sort((a, b) => b.perDollar - a.perDollar)
    .slice(0, limit);
}

export function lighterPicks(m: ChainMenu, limit = 5) {
  return m.items
    .filter((i) => i.cal !== undefined && i.cal <= 400 && (i.protein ?? 0) >= 25)
    .sort((a, b) => (a.cal as number) - (b.cal as number))
    .slice(0, limit);
}

export const money = (n: number) => `$${n.toFixed(2)}`;
