// Restaurant menus. Different from a price directory: items are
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
  /** "protein" when the chain's official protein data is available; otherwise rank by calories per dollar. */
  valueMode?: "protein" | "calories";
  /** Replaces the default nutrition source sentence at the bottom of the page. */
  nutritionNote?: string;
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
    comboNote: "Meals come with medium Waffle Potato Fries and a medium drink. For the holidays, Chick-fil-A has brought back the Peppermint Chip Milkshake and Chicken Tortilla Soup, along with seasonal peppermint coffees (Peppermint Chip Frosted Coffee, Peppermint Iced Coffee and Peppermint Hot Coffee) and the new limited-time Peppermint Cream Cold Brew. The peppermint treats and drinks are available at participating restaurants through January 2, 2027, while supplies last. Prices vary by restaurant.",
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
  {
    slug: "wendys",
    name: "Wendy's",
    tagline: "What to order at Wendy's when you want the most food for your money, a full meal around $10 or something lighter.",
    checked: "November 2026",
    valueMode: "calories",
    nutritionSource: { label: "Wendy's nutrition information", url: "https://www.wendys.com/" },
    nutritionNote: "Calories are approximate, compiled in November 2026 from published nutrition information. Use Wendy's nutrition calculator for exact figures, especially if you customize your order.",
    intro: [
      "Wendy's has one of the strongest value menus in fast food, and the cheapest way to eat there is usually not the combo you see first. The Biggie Bag deals and the Jr. menu fill you up for a fraction of the price of a Dave's Double meal.",
      "Below are picks by budget, the items that give you the most food per dollar, lighter orders under 400 calories and the full menu with prices you can filter.",
    ],
    sections: ["Burgers", "Chicken sandwiches and wraps", "Nuggets and tenders", "Salads", "Breakfast", "Sides", "Frosty and desserts", "Drinks"],
    items: [
      { section: "Burgers", name: "Jr. Hamburger", price: 1.59, cal: 230 },
      { section: "Burgers", name: "Jr. Cheeseburger", price: 1.99, cal: 280 },
      { section: "Burgers", name: "Jr. Cheeseburger Deluxe", price: 2.79, cal: 330 },
      { section: "Burgers", name: "Double Stack", price: 3.29, cal: 400 },
      { section: "Burgers", name: "Dave's Single", price: 5.49, cal: 560 },
      { section: "Burgers", name: "Dave's Double", price: 7.29, cal: 810 },
      { section: "Burgers", name: "Dave's Triple", price: 9.29, cal: 1090 },

      { section: "Chicken sandwiches and wraps", name: "Crispy Chicken Sandwich", price: 2.99, cal: 340 },
      { section: "Chicken sandwiches and wraps", name: "Grilled Chicken Wrap", price: 2.99, cal: 260 },
      { section: "Chicken sandwiches and wraps", name: "Spicy Chicken Wrap", price: 2.99, cal: 250 },
      { section: "Chicken sandwiches and wraps", name: "Classic Chicken Sandwich", price: 4.89, cal: 490 },
      { section: "Chicken sandwiches and wraps", name: "Homestyle Chicken Sandwich", price: 4.89, cal: 500 },
      { section: "Chicken sandwiches and wraps", name: "Spicy Chicken Sandwich", price: 4.89, cal: 560 },
      { section: "Chicken sandwiches and wraps", name: "Grilled Chicken Sandwich", price: 5.99, cal: 370 },

      { section: "Nuggets and tenders", name: "Nuggets, 4 piece", price: 2.19, cal: 170 },
      { section: "Nuggets and tenders", name: "Nuggets, 6 piece", price: 3.19, cal: 250 },
      { section: "Nuggets and tenders", name: "Nuggets, 10 piece", price: 4.89, cal: 430 },
      { section: "Nuggets and tenders", name: "Chicken Tenders, 3 piece", price: 4.99, cal: 380 },
      { section: "Nuggets and tenders", name: "Chicken Tenders, 4 piece", price: 6.29, cal: 500 },
      { section: "Nuggets and tenders", name: "Nuggets, 20 piece", price: 8.99, cal: 860 },

      { section: "Salads", name: "Parmesan Caesar Salad", price: 7.99, cal: 520 },
      { section: "Salads", name: "Taco Salad", price: 7.99, cal: 690 },
      { section: "Salads", name: "Apple Pecan Salad", price: 8.19, cal: 510 },

      { section: "Breakfast", name: "Honey Butter Biscuit", price: 1.19, cal: 270, veg: true },
      { section: "Breakfast", name: "Egg and Cheese Biscuit", price: 2.49, cal: 300, veg: true },
      { section: "Breakfast", name: "Egg and Cheese English Muffin", price: 2.99, cal: 280, veg: true },
      { section: "Breakfast", name: "French Toast Sticks, 4 piece", price: 2.99, cal: 360, veg: true },
      { section: "Breakfast", name: "French Toast Sticks, 6 piece", price: 3.49, cal: 540, veg: true },

      { section: "Sides", name: "Apple Bites", price: 1.49, cal: 35, veg: true },
      { section: "Sides", name: "French Fries, small", price: 2.19, cal: 210, veg: true },
      { section: "Sides", name: "Plain Baked Potato", price: 2.49, cal: 270, veg: true },
      { section: "Sides", name: "French Fries, medium", price: 2.79, cal: 320, veg: true },
      { section: "Sides", name: "Small Chili", price: 2.99, cal: 240 },
      { section: "Sides", name: "Sour Cream and Chive Baked Potato", price: 2.99, cal: 310, veg: true },
      { section: "Sides", name: "French Fries, large", price: 3.29, cal: 430, veg: true },
      { section: "Sides", name: "Cheese Fries", price: 3.49, cal: 460, veg: true },
      { section: "Sides", name: "Large Chili", price: 3.99, cal: 370 },
      { section: "Sides", name: "Chili Cheese Fries", price: 3.99, cal: 460 },
      { section: "Sides", name: "Chili and Cheese Baked Potato", price: 4.39, cal: 490 },

      { section: "Frosty and desserts", name: "Junior Frosty", price: 0.99, cal: 190, veg: true },
      { section: "Frosty and desserts", name: "Chocolate Chunk Cookie", price: 1.79, cal: 340, veg: true },
      { section: "Frosty and desserts", name: "Sugar Cookie", price: 1.79, cal: 330, veg: true },
      { section: "Frosty and desserts", name: "Small Frosty", price: 2.29, cal: 350, veg: true },
      { section: "Frosty and desserts", name: "Medium Frosty", price: 2.79, cal: 450, veg: true },
      { section: "Frosty and desserts", name: "Large Frosty", price: 3.19, cal: 510, veg: true },

      { section: "Drinks", name: "Hot Coffee", price: 1.99, cal: 5, veg: true },
      { section: "Drinks", name: "Soft Drink, small", price: 2.29, veg: true, note: "0 to 210 cal" },
      { section: "Drinks", name: "Soft Drink, medium", price: 2.79, veg: true, note: "0 to 290 cal" },
      { section: "Drinks", name: "Simply Orange Juice", price: 2.79, cal: 160, veg: true },
      { section: "Drinks", name: "Cold Brew Coffee", price: 2.99, cal: 10, veg: true },
      { section: "Drinks", name: "Strawberry Lemonade", price: 3.29, cal: 250, veg: true },
    ],
    combos: [
      { name: "$4 Biggie Bites", price: 4.0, note: "Crispy Chicken Sandwich, Jr. Cheeseburger, 4 pc nuggets or Jr. fry, plus a second small item" },
      { name: "$6 Biggie Bag", price: 6.0, note: "Crispy Chicken Sandwich, Jr. Cheeseburger or Double Stack, with 4 pc nuggets, Jr. fry and a small drink" },
      { name: "$8 Biggie Bundle", price: 8.0, note: "Two sandwiches from the Biggie list, a Jr. fry and a small drink" },
      { name: "10 pc Nuggets Combo", price: 8.49 },
      { name: "$7.99 Dave's Single Combo Meal", price: 7.99, note: "Dave's Single, small fries and a small drink, limited time" },
      { name: "Dave's Single Combo", price: 9.29 },
      { name: "3 pc Chicken Tenders Combo", price: 9.49 },
      { name: "Spicy Chicken Sandwich Combo", price: 9.69 },
      { name: "$9.99 Dave's Double Combo", price: 9.99, note: "Dave's Double, small fries and a small drink, limited time" },
      { name: "Dave's Double Combo", price: 11.09 },
      { name: "Holiday Box", price: 11.99, note: "starting price; Dave's Double or 10 pc Nuggets, small fries, a small drink and 1 of 4 retro knit hats, through January 11, 2027 or while supplies last" },
    ],
    comboNote: "Combos come with medium fries and a medium drink. The $7.99 Dave's Single Combo Meal, the $9.99 Dave's Double Combo (new on December 17, 2026) and the Holiday Box come with small fries and a small drink and are limited time offers; prices and participation vary. Biggie deals and their choices vary by restaurant. For the holidays, Wendy's also has the limited-time Peppermint Frosty Swirl and Peppermint Brownie Frosty Fusion. The $3 Frosty Key Tag is on sale through January 31, 2027 and gets you a free Jr. Classic Frosty with any in-restaurant purchase, once per visit, through December 31, 2027.",
    budget: [
      {
        title: "Around $6",
        spend: "Lunch on a budget",
        picks: [
          { items: ["$6 Biggie Bag"], why: "A sandwich, 4 nuggets, fries and a drink for $6. The most food for the money on the menu." },
          { items: ["Crispy Chicken Sandwich", "Nuggets, 4 piece"], why: "$5.18 for 510 calories if you do not need fries or a drink." },
          { items: ["Grilled Chicken Wrap", "Apple Bites", "Junior Frosty"], why: "$5.47 for a lighter lunch of about 485 calories, dessert included." },
        ],
      },
      {
        title: "Around $10",
        spend: "A full meal",
        picks: [
          { items: ["Dave's Single Combo"], why: "$9.29. Ordered separately with medium fries and a medium drink, it costs $11.07, so the combo saves about $1.78." },
          { items: ["10 pc Nuggets Combo"], why: "$8.49, the cheapest of the classic combos." },
        ],
      },
      {
        title: "About $26",
        spend: "Feed a family of four",
        picks: [
          { items: ["Nuggets, 20 piece", "Crispy Chicken Sandwich", "Crispy Chicken Sandwich", "French Fries, large", "French Fries, large", "Junior Frosty", "Junior Frosty", "Junior Frosty", "Junior Frosty"], why: "20 nuggets and two chicken sandwiches to share, two large fries and a Junior Frosty for everyone." },
        ],
      },
    ],
    alyPicks: [
      { item: "$6 Biggie Bag", reason: "Four items for $6. If you are hungry and on a budget, nothing else on the menu comes close." },
      { item: "Dave's Single Combo", reason: "If you want the classic burger meal, the combo saves about $1.78 over ordering everything separately." },
      { item: "Grilled Chicken Wrap", reason: "Only 260 calories for $2.99, an easy light lunch or add-on." },
      { item: "Junior Frosty", reason: "Under a dollar, the cheapest item on the whole menu." },
    ],
    makeAtHome: [
      { recipe: "copycat-wendys-taco-salad", for: "Taco Salad with chili" },
      { recipe: "classic-beef-chili", for: "A big pot of chili like Wendy's" },
      { recipe: "chicken-caesar-salad", for: "A bigger Caesar salad at home" },
      { recipe: "slow-cooker-vegetable-beef-soup", for: "A hearty bowl like Wendy's chili" },
    ],
    hours: [
      "Breakfast is served from about 6:30 to 10:30 AM at most restaurants.",
      "Dining rooms usually close between 10 and 11 PM.",
      "Many drive-thrus stay open later, some until midnight or 1 AM on weekends.",
      "Hours vary by location, so check your local restaurant before you go.",
    ],
    faqs: [
      { q: "What is the cheapest thing at Wendy's?", a: "The Junior Frosty at about $0.99. The cheapest savory item is the Jr. Hamburger at about $1.59." },
      { q: "Is the Wendy's Biggie Bag worth it?", a: "Yes, if you want a full meal on a budget. The $6 Biggie Bag gives you a sandwich, 4 nuggets, a Jr. fry and a small drink. Choices and prices vary by restaurant." },
      { q: "What is the lowest calorie meal at Wendy's?", a: "A Grilled Chicken Wrap (about 260 calories) with Apple Bites (35 calories) comes in under 300 calories." },
      { q: "What time does Wendy's stop serving breakfast?", a: "Most restaurants serve breakfast until 10:30 AM. Mobile app orders may end a little earlier." },
      { q: "Is a Wendy's combo cheaper than ordering separately?", a: "Usually. A Dave's Single Combo is about $1.78 cheaper than buying the burger, medium fries and a medium drink on their own." },
    ],
  },
  {
    slug: "taco-bell",
    name: "Taco Bell",
    tagline: "What to order at Taco Bell for the most food per dollar, a full meal around $10, vegetarian picks and lighter orders.",
    checked: "November 2026",
    valueMode: "calories",
    nutritionSource: { label: "Taco Bell nutrition information", url: "https://www.tacobell.com/nutrition/info" },
    nutritionNote: "Calories are approximate, compiled in November 2026 from published nutrition information. Use Taco Bell's nutrition calculator for exact figures, especially if you customize your order.",
    intro: [
      "Taco Bell is still the cheapest way to fill up at a big fast food chain. A Cheesy Bean and Rice Burrito costs about the same as a soda and gives you 400 calories, and the Luxe Value Menu, with items at $3 or less, covers a full meal for under $6. The $5 Classic Luxe Box is the cheapest full combo with a drink.",
      "It is also one of the easiest chains for vegetarians, since beans can replace the meat in almost anything. Below are picks by budget, the most food per dollar, lighter orders and the full menu with prices.",
    ],
    sections: ["Tacos", "Burritos", "Specialties", "Quesadillas", "Bowls", "Breakfast", "Nachos and sides", "Sweets", "Drinks"],
    items: [
      { section: "Tacos", name: "Spicy Potato Soft Taco", price: 1.39, cal: 240, veg: true },
      { section: "Tacos", name: "Crunchy Taco", price: 1.99, cal: 170 },
      { section: "Tacos", name: "Soft Taco", price: 1.99, cal: 180 },
      { section: "Tacos", name: "Crunchy Taco Supreme", price: 2.79, cal: 190 },
      { section: "Tacos", name: "Soft Taco Supreme", price: 2.79, cal: 210 },
      { section: "Tacos", name: "Nacho Cheese Doritos Locos Taco", price: 2.89, cal: 170 },
      { section: "Tacos", name: "Cantina Chicken Soft Taco", price: 3.19, cal: 300 },
      { section: "Tacos", name: "Cantina Chicken Crispy Taco", price: 3.19, cal: 360 },
      { section: "Tacos", name: "Chalupa Supreme", price: 5.69, cal: 350 },
      { section: "Tacos", name: "Cheesy Gordita Crunch", price: 5.69, cal: 480 },
      { section: "Tacos", name: "Butter Chicken Chalupa", price: 5.99, note: "new, limited time: grilled chicken in a mildly spiced tomato sauce with lettuce, cheddar, onions and cilantro" },

      { section: "Burritos", name: "Cheesy Bean and Rice Burrito", price: 1.49, cal: 400, veg: true },
      { section: "Burritos", name: "Bean Burrito", price: 1.99, cal: 360, veg: true },
      { section: "Burritos", name: "Chili Cheese Burrito", price: 2.99, cal: 380 },
      { section: "Burritos", name: "Cheesy Double Beef Burrito", price: 2.99, cal: 560 },
      { section: "Burritos", name: "Beefy 5-Layer Burrito", price: 4.19, cal: 490 },
      { section: "Burritos", name: "Quesarito", price: 4.99, note: "beef burrito wrapped in a cheese quesadilla, limited time" },
      { section: "Burritos", name: "Ghost Pepper Quesarito", price: 4.99, note: "with Ghost Pepper Sauce, limited time" },
      { section: "Burritos", name: "Burrito Supreme", price: 5.69, cal: 390 },
      { section: "Burritos", name: "Cantina Chicken Burrito", price: 6.29, cal: 620 },
      { section: "Burritos", name: "Grilled Cheese Burrito", price: 6.19, cal: 690 },

      { section: "Specialties", name: "Cheesy Roll Up", price: 1.39, cal: 170, veg: true },
      { section: "Specialties", name: "Beefy Potato Loaded Griller", price: 2.79, cal: 500 },
      { section: "Specialties", name: "Enchirito", price: 4.29, cal: 350 },
      { section: "Specialties", name: "Mexican Pizza", price: 5.69, cal: 530 },
      { section: "Specialties", name: "Black Bean Crunchwrap Supreme", price: 5.99, cal: 520, veg: true },
      { section: "Specialties", name: "Cantina Chicken Mexican Pizza", price: 6.49, cal: 520 },
      { section: "Specialties", name: "Crunchwrap Supreme", price: 6.89, cal: 530 },

      { section: "Quesadillas", name: "Cheese Quesadilla", price: 4.79, cal: 450, veg: true },
      { section: "Quesadillas", name: "Chicken Quesadilla", price: 6.49, cal: 490 },
      { section: "Quesadillas", name: "Steak Quesadilla", price: 6.79, cal: 520 },
      { section: "Quesadillas", name: "Cantina Chicken Rolled Quesadilla", price: 6.99, cal: 700 },
      { section: "Quesadillas", name: "Birria Dipping Quesadilla", price: 5.49, note: "new, limited time: rolled quesadilla with shredded beef and cheese and a beef dipping broth" },
      { section: "Quesadillas", name: "Butter Chicken Quesadilla", price: 5.99, note: "new, limited time" },

      { section: "Bowls", name: "Cantina Chicken Bowl", price: 8.39, cal: 530 },
      { section: "Bowls", name: "Veggie Bowl", price: 8.69, cal: 510, veg: true },

      { section: "Breakfast", name: "Hash Brown", price: 1.99, cal: 170, veg: true },
      { section: "Breakfast", name: "Cheesy Toasted Breakfast Burrito, Potato", price: 1.99, cal: 340, veg: true },
      { section: "Breakfast", name: "Breakfast Quesadilla, Steak", price: 4.79, cal: 500 },
      { section: "Breakfast", name: "Grande Toasted Breakfast Burrito, Steak", price: 4.99, cal: 560 },

      { section: "Nachos and sides", name: "Black Beans and Rice", price: 1.99, cal: 170, veg: true },
      { section: "Nachos and sides", name: "Cheesy Fiesta Potatoes", price: 2.79, cal: 240, veg: true },
      { section: "Nachos and sides", name: "Nacho Fries", price: 2.69, cal: 350, veg: true },
      { section: "Nachos and sides", name: "Chips and Nacho Cheese Sauce", price: 2.99, cal: 220, veg: true },
      { section: "Nachos and sides", name: "Large Nacho Fries", price: 3.69, cal: 500, veg: true },
      { section: "Nachos and sides", name: "Supreme Nacho Fries", price: 4.99, note: "new in December 2026" },
      { section: "Nachos and sides", name: "Nachos BellGrande", price: 6.99, cal: 730 },

      { section: "Sweets", name: "Cinnamon Twists", price: 1.69, cal: 170, veg: true },
      { section: "Sweets", name: "Cinnamon Sugar Churros, 3 pack", price: 1.99, cal: 190, veg: true },
      { section: "Sweets", name: "Cinnabon Delights, 2 pack", price: 2.89, cal: 170, veg: true },
      { section: "Sweets", name: "Cinnabon Delights, 12 pack", price: 7.39, cal: 1010, veg: true },

      { section: "Drinks", name: "Tropicana Orange Juice", price: 2.29, cal: 140, veg: true },
      { section: "Drinks", name: "Aquafina Bottled Water", price: 2.49, cal: 0, veg: true },
      { section: "Drinks", name: "Fountain drink, small", price: 2.99, veg: true, note: "0 to 280 cal" },
      { section: "Drinks", name: "Lipton Unsweetened Iced Tea, small", price: 2.99, cal: 0, veg: true },
      { section: "Drinks", name: "Baja Blast Freeze, regular", price: 3.99, cal: 150, veg: true },
      { section: "Drinks", name: "Mango Peach Agua Refresca", price: 3.99, cal: 170, veg: true },
      { section: "Drinks", name: "Mexican Mocha, hot", price: 3.99, cal: 160, veg: true },
    ],
    combos: [
      { name: "$3 Naked Chicken Chalupa Combo", price: 3.0, note: "Naked Chicken Chalupa (crispy chicken shell with lettuce, cheddar, tomatoes and avocado ranch) and a fountain drink, 430 to 710 cal, limited time" },
      { name: "$5 Classic Luxe Box", price: 5.0, note: "Beefy 5-Layer Burrito, Crunchy Taco, Cinnamon Twists and a medium fountain drink, limited time" },
      { name: "$7 Supreme Luxe Box", price: 7.0, note: "Chicken Chalupa Supreme, Beefy 5-Layer Burrito, Crunchy Taco, Cinnamon Twists and a medium fountain drink, limited time" },
      { name: "Burrito Supreme Combo", price: 8.49 },
      { name: "3 Crunchy Tacos Combo", price: 8.99 },
      { name: "$9 Discovery Luxe Box", price: 9.0, note: "Birria Dipping Quesadilla, Beef Chalupa Supreme, Chips and Nacho Cheese Sauce and a medium fountain drink, limited time" },
      { name: "Crunchwrap Supreme Combo", price: 9.49 },
      { name: "Chalupa Supreme Combo", price: 9.29 },
      { name: "Chicken Quesadilla Combo", price: 9.59 },
      { name: "Taco Party Pack, 12 tacos", price: 23.99 },
      { name: "Supreme Taco Party Pack, 12 tacos", price: 26.49 },
    ],
    comboNote: "Combos and Luxe Boxes include a drink. Luxe Boxes are a limited time offer at participating restaurants, and prices and combo items vary by restaurant. Holiday gift card deal: Taco Bell is taking 20% off when you spend $50 or more on eGift Cards at TacoBell.com this holiday season. eGift Cards can be used only in the Taco Bell app or on the website, not in the restaurant. Nacho Fries joined the permanent menu on December 10, 2026. The Quesarito also comes with two app offers at participating restaurants, while supplies last: from December 22 to January 6, new Taco Bell Rewards members can choose a free Quesarito as their Welcome Reward (use it before January 6, 2027), and until January 6, members who tap Start on the Venmo x Quesarito Challenge and pay for a qualifying app order with Venmo unlock a free Quesarito for a later app order of $5 or more.",
    budget: [
      {
        title: "Under $5",
        spend: "A cheap, filling meal",
        picks: [
          { items: ["Cheesy Double Beef Burrito", "Cinnamon Twists"], why: "$4.68 for about 730 calories, dessert included." },
          { items: ["Cheesy Bean and Rice Burrito", "Spicy Potato Soft Taco", "Cheesy Roll Up"], why: "$4.27 for about 810 calories, fully vegetarian." },
        ],
      },
      {
        title: "Around $10",
        spend: "A full meal",
        picks: [
          { items: ["Crunchwrap Supreme Combo"], why: "$9.49. That is less than a Crunchwrap Supreme and a small drink bought separately ($9.88)." },
          { items: ["Black Bean Crunchwrap Supreme", "Nacho Fries"], why: "$8.68 for a vegetarian meal of about 870 calories." },
        ],
      },
      {
        title: "About $31",
        spend: "Feed a family of four",
        picks: [
          { items: ["Taco Party Pack, 12 tacos", "Large Nacho Fries", "Large Nacho Fries"], why: "12 tacos to share plus two large Nacho Fries, three tacos and half an order of fries for each person." },
        ],
      },
    ],
    alyPicks: [
      { item: "Cheesy Bean and Rice Burrito", reason: "400 calories for $1.49, the most food per dollar on the whole menu, and vegetarian." },
      { item: "Crunchwrap Supreme Combo", reason: "The best value full meal: it costs less than the Crunchwrap and a drink bought on their own." },
      { item: "Black Bean Crunchwrap Supreme", reason: "The most filling vegetarian main, about 520 calories for $5.99." },
      { item: "Cantina Chicken Soft Taco", reason: "A lighter chicken option at about 300 calories for $3.19." },
    ],
    makeAtHome: [
      { recipe: "ground-beef-tacos", for: "Seasoned beef tacos at home" },
      { recipe: "easy-homemade-guacamole", for: "Fresh guacamole for tacos and nachos" },
      { recipe: "copycat-chipotle-chicken-burrito", for: "A big chicken burrito at home" },
      { recipe: "shrimp-tacos-pineapple-salsa", for: "Crunchy shrimp tacos at home" },
    ],
    hours: [
      "Breakfast is served from about 7 to 11 AM at participating restaurants.",
      "Lunch and dinner start at 11 AM.",
      "Many restaurants stay open late, and some are open 24 hours.",
      "Hours vary by location, so check your local restaurant before you go.",
    ],
    faqs: [
      { q: "What is the cheapest thing at Taco Bell?", a: "The Cheesy Roll Up and the Spicy Potato Soft Taco at about $1.39 each. The Cheesy Bean and Rice Burrito is about $1.49." },
      { q: "What is the most filling cheap item at Taco Bell?", a: "The Cheesy Bean and Rice Burrito: about 400 calories for $1.49. The Cheesy Double Beef Burrito gives about 560 calories for $2.99." },
      { q: "What is good at Taco Bell for vegetarians?", a: "The Bean Burrito, Cheesy Bean and Rice Burrito, Spicy Potato Soft Taco, Black Bean Crunchwrap Supreme, Veggie Bowl and Cheese Quesadilla are all meat-free. You can swap beans for meat in most items." },
      { q: "What time does Taco Bell stop serving breakfast?", a: "At most participating restaurants, breakfast ends at 11 AM." },
      { q: "Is the Crunchwrap Supreme Combo worth it?", a: "Yes, if you want a drink. At about $9.49 it costs less than the Crunchwrap and a small drink ordered separately." },
    ],
  },
  {
    slug: "mcdonalds",
    name: "McDonald's",
    tagline: "What to order at McDonald's for the most food per dollar, the best value meal, a cheap family dinner and lighter picks.",
    checked: "November 2026",
    valueMode: "calories",
    nutritionSource: { label: "McDonald's nutrition information", url: "https://www.mcdonalds.com/us/en-us/about-our-food/nutrition-calculator.html" },
    nutritionNote: "Calories are approximate, compiled in November 2026 from published nutrition information. Use McDonald's nutrition calculator for exact figures, especially if you customize your order.",
    intro: [
      "McDonald's prices have climbed, but the menu still has real bargains if you know where to look. The $5 McChicken Meal Deal and the plain Cheeseburger give you far more food per dollar than a Quarter Pounder, and Extra Value Meals save around $2 compared with buying the same items separately.",
      "Below are picks by budget, the items that fill you up for the least money, lighter orders under 400 calories and the full menu with prices you can filter.",
    ],
    sections: ["Burgers", "Chicken and fish", "McNuggets and wraps", "Breakfast", "Sides", "Desserts", "Drinks"],
    items: [
      { section: "Burgers", name: "Hamburger", price: 2.39, cal: 250 },
      { section: "Burgers", name: "Cheeseburger", price: 2.49, cal: 300 },
      { section: "Burgers", name: "Double Hamburger", price: 3.89, cal: 350 },
      { section: "Burgers", name: "McDouble", price: 3.99, cal: 400 },
      { section: "Burgers", name: "Double Cheeseburger", price: 4.29, cal: 450 },
      { section: "Burgers", name: "Daily Double", price: 4.69, cal: 430 },
      { section: "Burgers", name: "Triple Cheeseburger", price: 5.49, cal: 520 },
      { section: "Burgers", name: "Big Mac", price: 6.19, cal: 590 },
      { section: "Burgers", name: "Quarter Pounder with Cheese", price: 6.29, cal: 520 },
      { section: "Burgers", name: "Quarter Pounder with Cheese Deluxe", price: 7.29, cal: 610 },
      { section: "Burgers", name: "Double Quarter Pounder with Cheese", price: 9.19, cal: 740 },

      { section: "Chicken and fish", name: "McChicken", price: 3.49, cal: 400 },
      { section: "Chicken and fish", name: "McCrispy", price: 5.29, cal: 470 },
      { section: "Chicken and fish", name: "Spicy McCrispy", price: 5.59, cal: 530 },
      { section: "Chicken and fish", name: "Filet-O-Fish", price: 5.69, cal: 390 },
      { section: "Chicken and fish", name: "Deluxe McCrispy", price: 6.39, cal: 530 },
      { section: "Chicken and fish", name: "McCrispy Strips, 3 piece", price: 6.39, cal: 400 },
      { section: "Chicken and fish", name: "McCrispy Strips, 4 piece", price: 7.59, cal: 530 },
      { section: "Chicken and fish", name: "Double Filet-O-Fish", price: 7.59, cal: 620 },

      { section: "McNuggets and wraps", name: "McNuggets, 4 piece", price: 3.89, cal: 170 },
      { section: "McNuggets and wraps", name: "McNuggets, 6 piece", price: 4.69, cal: 250 },
      { section: "McNuggets and wraps", name: "McNuggets, 10 piece", price: 6.39, cal: 410 },
      { section: "McNuggets and wraps", name: "McNuggets, 20 piece", price: 10.29, cal: 830 },
      { section: "McNuggets and wraps", name: "McNuggets, 40 piece", price: 17.19, cal: 1670 },
      { section: "McNuggets and wraps", name: "Ranch Snack Wrap", price: 3.89, cal: 320 },
      { section: "McNuggets and wraps", name: "Spicy Snack Wrap", price: 3.89, cal: 330 },

      { section: "Breakfast", name: "Fruit and Maple Oatmeal", price: 3.29, cal: 320, veg: true },
      { section: "Breakfast", name: "Hotcakes", price: 3.99, cal: 590, veg: true },
      { section: "Breakfast", name: "Steak, Egg and Cheese McMuffin", price: 5.49, cal: 430 },
      { section: "Breakfast", name: "Steak, Egg and Cheese Bagel", price: 6.29, cal: 660 },

      { section: "Sides", name: "Apple Slices", price: 1.39, cal: 15, veg: true },
      { section: "Sides", name: "Hash Browns", price: 2.19, cal: 150, veg: true },
      { section: "Sides", name: "French Fries, small", price: 2.79, cal: 230, veg: true },
      { section: "Sides", name: "French Fries, medium", price: 3.99, cal: 320, veg: true },
      { section: "Sides", name: "French Fries, large", price: 4.49, cal: 480, veg: true },

      { section: "Desserts", name: "Cookie", price: 1.79, cal: 160, veg: true },
      { section: "Desserts", name: "Apple Pie", price: 2.79, cal: 230, veg: true },
      { section: "Desserts", name: "Plain Sundae", price: 3.59, cal: 280, veg: true },
      { section: "Desserts", name: "Hot Fudge Sundae", price: 4.29, cal: 330, veg: true },
      { section: "Desserts", name: "Shake, medium", price: 4.69, cal: 530, veg: true },
      { section: "Desserts", name: "Oreo McFlurry", price: 5.19, cal: 510, veg: true },

      { section: "Drinks", name: "Premium Roast Coffee, small", price: 1.89, cal: 0, veg: true },
      { section: "Drinks", name: "Soft drink, medium", price: 2.79, veg: true, note: "0 to 210 cal" },
      { section: "Drinks", name: "Unsweetened Iced Tea, medium", price: 2.79, cal: 0, veg: true },
      { section: "Drinks", name: "Iced Coffee, medium", price: 2.89, cal: 180, veg: true },
      { section: "Drinks", name: "Lemonade, medium", price: 2.99, cal: 190, veg: true },
      { section: "Drinks", name: "Iced Latte, medium", price: 3.79, cal: 140, veg: true },
      { section: "Drinks", name: "Strawberry Banana Smoothie, medium", price: 4.49, cal: 250, veg: true },
    ],
    combos: [
      { name: "$5 McChicken Meal Deal", price: 5.0, note: "McChicken, 4 piece McNuggets, small fries and a small drink; price and participation vary by restaurant" },
      { name: "$6 McDouble Meal Deal", price: 6.0, note: "McDouble, 4 piece McNuggets, small fries and a small drink; price and participation vary by restaurant" },
      { name: "6 Piece McNuggets Meal", price: 9.19 },
      { name: "McCrispy Meal", price: 9.99 },
      { name: "Triple Cheeseburger Meal", price: 9.99 },
      { name: "Filet-O-Fish Meal", price: 10.19 },
      { name: "Big Mac Meal", price: 10.49 },
      { name: "10 Piece McNuggets Meal", price: 10.49 },
      { name: "Quarter Pounder with Cheese Meal", price: 11.19 },
    ],
    comboNote: "Extra Value Meals come with medium fries and a medium drink. Deals and prices vary by restaurant. In the app, Rewards members can also get free medium fries once a week with a $1 or more purchase through March 31, 2027 (not valid on McDelivery). First-time app users who join Rewards can get free large fries with a $1 or more purchase, once, through the last day of the month. On a first Uber Eats order of $20 or more from McDonald's, the promo code mcds2026 takes $5 off through December 31, 2026, once per customer. From December 1, 2026, participating restaurants also sell the limited-time Home Alone Meal, while supplies last: your choice of entree, such as a Big Mac, with medium Little Nero's Pizza McShaker Fries, Lovely Cheese Pizza Dipping Sauce and a pair of collectible socks. Limited-time holiday drinks at participating restaurants include the Cookie Butter Latte, Cookie Butter Frappe and Frosted Cranberry Splash with Sprite. Prices vary by restaurant.",
    budget: [
      {
        title: "Around $5",
        spend: "A cheap, filling meal",
        picks: [
          { items: ["$5 McChicken Meal Deal"], why: "A McChicken, 4 McNuggets, small fries and a drink for $5, the best value on the menu." },
          { items: ["Hamburger", "Cheeseburger"], why: "$4.88 for 550 calories if you only want burgers." },
        ],
      },
      {
        title: "Around $10",
        spend: "A full meal",
        picks: [
          { items: ["Big Mac Meal"], why: "$10.49. Bought separately with medium fries and a medium soft drink, it costs $12.97, so the meal saves about $2.48." },
          { items: ["McCrispy Meal"], why: "$9.99, about $2.08 less than the sandwich, medium fries and a medium drink on their own." },
        ],
      },
      {
        title: "About $26",
        spend: "Feed a family of four",
        picks: [
          { items: ["McNuggets, 40 piece", "French Fries, large", "French Fries, large"], why: "40 McNuggets to share, ten per person, plus two large fries. Sauces are free with nuggets." },
        ],
      },
    ],
    alyPicks: [
      { item: "$5 McChicken Meal Deal", reason: "Four items for $5. On a budget, nothing else on the menu comes close." },
      { item: "Cheeseburger", reason: "The most food per dollar among the regular menu items, about 300 calories for $2.49." },
      { item: "Big Mac Meal", reason: "If you want the classic, the meal saves about $2.48 over ordering everything separately." },
      { item: "Ranch Snack Wrap", reason: "A lighter pick at about 320 calories for $3.89." },
    ],
    makeAtHome: [
      { recipe: "fluffy-buttermilk-pancakes", for: "Fluffy hotcakes at home" },
      { recipe: "chewy-chocolate-chip-cookies", for: "Warm chocolate chip cookies" },
      { recipe: "strawberry-banana-smoothie", for: "A fresh strawberry banana smoothie" },
    ],
    hours: [
      "Breakfast usually runs from 5 to 10:30 AM on weekdays and until 11 AM on weekends.",
      "The full menu starts when breakfast ends.",
      "Many drive-thrus stay open until midnight or later, and some restaurants are open 24 hours.",
      "Hours vary by location, so check your local restaurant before you go.",
    ],
    faqs: [
      { q: "What is the cheapest thing at McDonald's?", a: "Apple Slices at about $1.39. The cheapest hot item is the Hamburger at about $2.39." },
      { q: "What comes in the McDonald's $5 Meal Deal?", a: "The $5 McChicken Meal Deal includes a McChicken, a 4 piece McNuggets, small fries and a small drink. The $6 McDouble Meal Deal has the same sides with a McDouble instead. Prices and participation vary, so the price can be higher at some restaurants and for McDelivery." },
      { q: "Is a McDonald's meal cheaper than ordering separately?", a: "Yes. A Big Mac Meal is about $2.48 cheaper than buying the Big Mac, medium fries and a medium drink on their own." },
      { q: "Does McDonald's serve breakfast all day?", a: "No. Most restaurants serve breakfast until 10:30 AM on weekdays and 11 AM on weekends." },
      { q: "What is a lighter option at McDonald's?", a: "A Hamburger (about 250 calories) or a Ranch Snack Wrap (about 320 calories), with Apple Slices instead of fries." },
    ],
  },
  {
    slug: "panda-express",
    name: "Panda Express",
    tagline: "How to order at Panda Express for the best value, which entrees fill you up most, lighter Wok Smart picks and a family meal.",
    checked: "November 2026",
    valueMode: "calories",
    nutritionSource: { label: "Panda Express nutrition information", url: "https://www.pandaexpress.com/nutritioninformation" },
    nutritionNote: "Calories are approximate, compiled in November 2026 from published nutrition information, per standard entree or side serving. Use Panda Express's nutrition calculator for exact figures.",
    intro: [
      "At Panda Express the price depends on the format, not the entree. A Bowl, Plate or Bigger Plate costs the same whether you pick Orange Chicken or Broccoli Beef, so the smart move is choosing the right format and the entrees that suit you.",
      "The biggest value tip: a Plate adds a second entree for only $1.80 more than a Bowl. Below are picks by budget, the most filling entrees, lighter Wok Smart choices and the full menu.",
    ],
    sections: ["Chicken entrees", "Beef entrees", "Shrimp entrees", "Vegetarian entrees", "Sides", "Appetizers", "Drinks and desserts"],
    items: [
      { section: "Chicken entrees", name: "String Bean Chicken Breast", price: 5.4, cal: 210, note: "small a la carte" },
      { section: "Chicken entrees", name: "Mushroom Chicken", price: 5.4, cal: 220, note: "small a la carte" },
      { section: "Chicken entrees", name: "Black Pepper Chicken", price: 5.4, cal: 280, note: "small a la carte" },
      { section: "Chicken entrees", name: "Grilled Teriyaki Chicken", price: 5.4, cal: 300, note: "small a la carte" },
      { section: "Chicken entrees", name: "Kung Pao Chicken", price: 5.4, cal: 320, note: "small a la carte" },
      { section: "Chicken entrees", name: "Honey Sesame Chicken Breast", price: 5.4, cal: 340, note: "small a la carte" },
      { section: "Chicken entrees", name: "SweetFire Chicken Breast", price: 5.4, cal: 380, note: "small a la carte" },
      { section: "Chicken entrees", name: "The Original Orange Chicken", price: 5.4, cal: 510, note: "small a la carte" },
      { section: "Beef entrees", name: "Broccoli Beef", price: 5.4, cal: 150, note: "small a la carte" },
      { section: "Beef entrees", name: "Mongolian Beef", price: 5.4, cal: 260, note: "small a la carte" },
      { section: "Beef entrees", name: "Beijing Beef", price: 5.4, cal: 470, note: "small a la carte" },
      { section: "Beef entrees", name: "Black Pepper Angus Steak", price: 6.9, cal: 180, note: "premium, about $1.50 extra" },
      { section: "Shrimp entrees", name: "Firecracker Shrimp", price: 6.9, cal: 220, note: "premium, about $1.50 extra" },
      { section: "Shrimp entrees", name: "Honey Walnut Shrimp", price: 6.9, cal: 430, note: "premium, about $1.50 extra" },
      { section: "Vegetarian entrees", name: "Eggplant Tofu", price: 5.4, cal: 340, veg: true, note: "availability varies" },

      { section: "Sides", name: "Super Greens", price: 4.6, cal: 90, veg: true, note: "medium" },
      { section: "Sides", name: "White Steamed Rice", price: 4.6, cal: 380, veg: true, note: "medium" },
      { section: "Sides", name: "Brown Steamed Rice", price: 4.6, cal: 420, veg: true, note: "medium" },
      { section: "Sides", name: "Chow Mein", price: 4.6, cal: 510, veg: true, note: "medium" },
      { section: "Sides", name: "Fried Rice", price: 4.6, cal: 520, veg: true, note: "medium" },

      { section: "Appetizers", name: "Chicken Egg Roll, 1 piece", price: 2.3, cal: 200 },
      { section: "Appetizers", name: "Veggie Spring Rolls, 2 piece", price: 2.3, cal: 240, veg: true },
      { section: "Appetizers", name: "Cream Cheese Rangoon, 3 piece", price: 2.5, cal: 190, veg: true },
      { section: "Appetizers", name: "Chicken Potstickers, 3 piece", price: 2.5, cal: 160 },
      { section: "Appetizers", name: "Hot and Sour Soup", price: 2.5, cal: 90 },

      { section: "Drinks and desserts", name: "Apple Pie Roll", price: 1.9, cal: 150, veg: true },
      { section: "Drinks and desserts", name: "Bottled Water", price: 2.5, cal: 0, veg: true },
      { section: "Drinks and desserts", name: "Fountain drink, small", price: 2.5, veg: true, note: "0 to 200 cal" },
      { section: "Drinks and desserts", name: "Lemon Iced Tea, medium", price: 2.8, cal: 120, veg: true },
      { section: "Drinks and desserts", name: "Mango Guava Tea", price: 3.5, cal: 195, veg: true },
      { section: "Drinks and desserts", name: "Pomegranate Pineapple Lemonade", price: 3.6, cal: 230, veg: true },
    ],
    combos: [
      { name: "Panda Cub Meal", price: 7.3, note: "Junior entree, junior side, fruit side and a small drink" },
      { name: "Bowl", price: 9.4, note: "1 side and 1 entree" },
      { name: "Panda Bundle Bowl", price: 10.9, note: "Bowl with a drink; bundle extras vary by restaurant" },
      { name: "Plate", price: 11.2, note: "1 side and 2 entrees" },
      { name: "Bigger Plate", price: 12.8, note: "1 side and 3 entrees" },
      { name: "Panda Bundle Plate", price: 12.9, note: "Plate with a drink; bundle extras vary by restaurant" },
      { name: "Family Meal", price: 45.0, note: "3 large entrees and 2 large sides, feeds 4 to 5" },
    ],
    comboNote: "Premium entrees such as Honey Walnut Shrimp and Black Pepper Angus Steak cost about $1.50 extra in any format. Prices vary by restaurant. Holiday gift card bonus: buy $50 or more in Panda Express gift cards online at PandaExpress.com from December 7 to December 26, 2026 and get a $10 bonus card by email, while supplies last. The bonus card can be used once from January 1 to January 31, 2027.",
    budget: [
      {
        title: "Around $9",
        spend: "One person, one entree",
        picks: [
          { items: ["Bowl"], why: "$9.40 for a side and an entree. Choose Super Greens or half greens, half rice for a lighter bowl." },
          { items: ["Panda Cub Meal"], why: "$7.30 for a smaller appetite: junior entree and side, fruit and a drink." },
        ],
      },
      {
        title: "Around $11",
        spend: "The best value meal",
        picks: [
          { items: ["Plate"], why: "$11.20 for a side and two entrees. The second entree costs only $1.80 more than a Bowl, far less than a $5.40 a la carte entree." },
          { items: ["Bigger Plate"], why: "$12.80 with a third entree for just $1.60 more. Great for sharing or saving half for lunch." },
        ],
      },
      {
        title: "$45",
        spend: "Feed a family of four or five",
        picks: [
          { items: ["Family Meal"], why: "Three large entrees and two large sides, about $9 to $11.25 per person." },
        ],
      },
    ],
    alyPicks: [
      { item: "Plate", reason: "The best value at Panda: the second entree costs only $1.80 more than a Bowl." },
      { item: "Super Greens", reason: "Just 90 calories. Swap it in for rice or noodles, or go half and half." },
      { item: "Broccoli Beef", reason: "The lightest entree on the menu at about 150 calories." },
      { item: "The Original Orange Chicken", reason: "Panda's best-known entree, and our copycat recipe lets you make it at home." },
    ],
    makeAtHome: [
      { recipe: "copycat-panda-express-orange-chicken", for: "Orange Chicken at home" },
      { recipe: "copycat-panda-express-fried-rice", for: "Fried Rice" },
      { recipe: "shrimp-fried-rice", for: "Fried Rice with shrimp" },
      { recipe: "garlic-butter-shrimp-spaghetti", for: "A garlicky shrimp dinner" },
      { recipe: "beef-udon-stir-fry", for: "Beef and noodles like Broccoli Beef with Chow Mein" },
    ],
    hours: [
      "Most standalone restaurants open between 10 and 10:30 AM and close between 9:30 and 10 PM.",
      "Mall and campus locations follow the building's hours.",
      "Airport locations often open early and close late.",
      "Hours vary by location, so check your local restaurant before you go.",
    ],
    faqs: [
      { q: "What is the difference between a Bowl and a Plate at Panda Express?", a: "A Bowl is one side and one entree, about $9.40. A Plate is one side and two entrees, about $11.20. A Bigger Plate adds a third entree for about $12.80." },
      { q: "What is the best value at Panda Express?", a: "The Plate. The second entree costs only about $1.80 more than a Bowl, while a small a la carte entree costs about $5.40." },
      { q: "What is the lowest calorie meal at Panda Express?", a: "A Bowl with Super Greens (about 90 calories) and Broccoli Beef (about 150 calories) comes to roughly 240 calories." },
      { q: "Can I get half and half sides?", a: "Yes. You can ask for half of one side and half of another, such as half Super Greens and half rice." },
      { q: "How many people does a Panda Express Family Meal feed?", a: "About 4 to 5 people. It includes three large entrees and two large sides for about $45." },
    ],
  },
  {
    slug: "olive-garden",
    name: "Olive Garden",
    tagline: "How to get the most out of Olive Garden: unlimited soup, salad and breadsticks, the $6 take-home entree, lighter portions and family meals.",
    checked: "November 2026",
    valueMode: "calories",
    nutritionSource: { label: "Olive Garden nutrition information", url: "https://www.olivegarden.com/nutrition" },
    nutritionNote: "Calories are approximate, compiled in November 2026 from published nutrition information, and do not include soup, salad or breadsticks. Use Olive Garden's nutrition guide for exact figures.",
    intro: [
      "Olive Garden is a sit-down restaurant, so value works differently than at a drive-thru. Every dinner entree comes with unlimited soup or salad and breadsticks, and you can add a Take Home Entree for $6 to turn one visit into two meals.",
      "Below are picks by budget, the dishes with the most food for the price, lighter choices and the full menu with prices.",
    ],
    sections: ["Soups and salads", "Appetizers", "Pasta and classics", "Lighter portions", "Grill and seafood", "Kids", "Desserts", "Drinks"],
    items: [
      { section: "Soups and salads", name: "Unlimited Soup, Salad and Breadsticks", price: 10.99, note: "all you can eat" },
      { section: "Soups and salads", name: "Minestrone", price: 8.79, cal: 110, veg: true, note: "bowl" },
      { section: "Soups and salads", name: "Famous House Salad", price: 8.79, cal: 150, veg: true },
      { section: "Soups and salads", name: "Pasta e Fagioli", price: 8.79, cal: 170, note: "bowl" },
      { section: "Soups and salads", name: "Chicken Tortellini Soup", price: 8.79, cal: 220, note: "bowl" },
      { section: "Soups and salads", name: "Chicken and Gnocchi Soup", price: 8.79, cal: 250, note: "bowl" },

      { section: "Appetizers", name: "Tomato Dip with Breadsticks", price: 8.29, cal: 320, veg: true },
      { section: "Appetizers", name: "Bruschetta al Pomodoro", price: 9.29, cal: 580, veg: true },
      { section: "Appetizers", name: "Fried Mozzarella", price: 10.79, cal: 760, veg: true },
      { section: "Appetizers", name: "Smoked Mozzarella Fonduta", price: 11.29, cal: 900, veg: true },
      { section: "Appetizers", name: "Calamari", price: 12.79, cal: 570 },
      { section: "Appetizers", name: "Shrimp Fritto Misto", price: 13.29, cal: 590 },

      { section: "Pasta and classics", name: "Cheese Ravioli", price: 15.29, cal: 740, veg: true },
      { section: "Pasta and classics", name: "Four Cheese Manicotti", price: 15.79, cal: 880, veg: true },
      { section: "Pasta and classics", name: "Fettuccine Alfredo", price: 16.29, cal: 1310, veg: true },
      { section: "Pasta and classics", name: "Ravioli di Portobello", price: 16.29, cal: 830, veg: true },
      { section: "Pasta and classics", name: "Five Cheese Ziti al Forno", price: 16.79, cal: 1180, veg: true },
      { section: "Pasta and classics", name: "Eggplant Parmigiana", price: 16.79, cal: 890, veg: true },
      { section: "Pasta and classics", name: "Chicken Parmigiana", price: 18.79, cal: 1060 },
      { section: "Pasta and classics", name: "Grilled Chicken Parmigiana", price: 18.79, cal: 790 },
      { section: "Pasta and classics", name: "Chicken Alfredo", price: 18.79, cal: 1560 },
      { section: "Pasta and classics", name: "Chicken Tortelloni Alfredo", price: 18.79, cal: 1410 },
      { section: "Pasta and classics", name: "Shrimp Alfredo", price: 19.79, cal: 1380 },
      { section: "Pasta and classics", name: "Seafood Alfredo", price: 22.79, cal: 1440 },
      { section: "Pasta and classics", name: "Fettuccine Alfredo, large", price: 19.79, cal: 1660, veg: true },
      { section: "Pasta and classics", name: "Chicken Alfredo, large", price: 22.79, cal: 1980 },

      { section: "Lighter portions", name: "Fettuccine Alfredo, lighter portion", price: 11.79, cal: 530, veg: true },
      { section: "Lighter portions", name: "Five Cheese Ziti al Forno, lighter portion", price: 12.29, cal: 620, veg: true },
      { section: "Lighter portions", name: "Chicken Parmigiana, lighter portion", price: 13.79, cal: 580 },

      { section: "Grill and seafood", name: "6 oz Sirloin", price: 17.79, cal: 280 },
      { section: "Grill and seafood", name: "Herb-Grilled Salmon", price: 20.79, cal: 460 },
      { section: "Grill and seafood", name: "Sicilian Scallops", price: 22.79, cal: 380 },

      { section: "Kids", name: "Kids Spaghetti with Marinara", price: 7.29, cal: 300, veg: true },
      { section: "Kids", name: "Kids Macaroni and Cheese", price: 7.49, cal: 390, veg: true },
      { section: "Kids", name: "Kids Cheese Ravioli", price: 7.49, cal: 340, veg: true },
      { section: "Kids", name: "Kids Fettuccine Alfredo", price: 7.99, cal: 560, veg: true },
      { section: "Kids", name: "Kids Cheese Pizza", price: 8.29, cal: 510, veg: true },
      { section: "Kids", name: "Kids Chicken Fingers", price: 8.49, cal: 480 },
      { section: "Kids", name: "Kids Grilled Chicken", price: 8.79, cal: 250 },

      { section: "Desserts", name: "Warm Italian Doughnuts (Zeppoli)", price: 7.29, cal: 580, veg: true },
      { section: "Desserts", name: "Warm Brownie Fonduta", price: 8.79, cal: 720, veg: true },
      { section: "Desserts", name: "Lemon Cream Cake", price: 8.79, cal: 480, veg: true },
      { section: "Desserts", name: "Sicilian Cheesecake", price: 8.79, cal: 540, veg: true },
      { section: "Desserts", name: "Chocolate Lasagna", price: 9.29, cal: 780, veg: true },
      { section: "Desserts", name: "Black Tie Mousse Cake", price: 9.79, cal: 640, veg: true },

      { section: "Drinks", name: "Hot Tea", price: 2.79, cal: 0, veg: true },
      { section: "Drinks", name: "Coffee", price: 2.99, cal: 5, veg: true },
      { section: "Drinks", name: "Soft drinks, free refills", price: 3.29, veg: true, note: "0 to 250 cal" },
      { section: "Drinks", name: "Iced Tea, free refills", price: 3.29, veg: true, note: "0 to 120 cal" },
      { section: "Drinks", name: "Lemonade", price: 3.49, cal: 180, veg: true },
      { section: "Drinks", name: "Italian Soda", price: 3.99, cal: 130, veg: true },
    ],
    combos: [
      { name: "Take Home Entree", price: 6.0, note: "A chilled classic (Fettuccine Alfredo, Five Cheese Ziti al Forno or Spaghetti with Meat Sauce), added to an entree order: up to 5 per dine-in entree, 1 per To Go entree" },
      { name: "Family Meal: Spaghetti with Marinara", price: 34.99, note: "Serves 4 to 6" },
      { name: "Family Meal: Fettuccine Alfredo", price: 38.99, note: "Serves 4 to 6" },
      { name: "Family Meal: Five Cheese Ziti al Forno", price: 44.99, note: "Serves 4 to 6" },
      { name: "Family Meal: Chicken Alfredo", price: 48.99, note: "Serves 4 to 6" },
      { name: "Family Meal: Chicken Parmigiana", price: 48.99, note: "Serves 4 to 6" },
      { name: "Family Meal: Chicken Tortelloni Alfredo", price: 52.99, note: "Serves 4 to 6" },
      { name: "Family Meal: Shrimp Alfredo", price: 52.99, note: "Serves 4 to 6" },
    ],
    comboNote: "Dinner entrees include unlimited soup or salad and breadsticks. Prices vary by restaurant and do not include tax or tip.",
    budget: [
      {
        title: "Around $11",
        spend: "Lunch or a light dinner",
        picks: [
          { items: ["Unlimited Soup, Salad and Breadsticks"], why: "$10.99 for as much soup, salad and breadsticks as you want, at lunch or dinner." },
          { items: ["Fettuccine Alfredo, lighter portion"], why: "$11.79 for a smaller plate of the classic, about 530 calories." },
        ],
      },
      {
        title: "Around $25",
        spend: "Dinner plus tomorrow's meal",
        picks: [
          { items: ["Chicken Parmigiana", "Take Home Entree"], why: "$24.79 for dinner with unlimited soup or salad and breadsticks, plus a second entree to take home for $6." },
          { items: ["Fettuccine Alfredo", "Take Home Entree"], why: "$22.29 for two meals, the cheapest way to get the take-home deal with a classic pasta." },
        ],
      },
      {
        title: "Around $39",
        spend: "Feed a family at home",
        picks: [
          { items: ["Family Meal: Fettuccine Alfredo"], why: "$38.99 for 4 to 6 people, about $6.50 to $9.75 per person." },
        ],
      },
    ],
    alyPicks: [
      { item: "Unlimited Soup, Salad and Breadsticks", reason: "$10.99 and all you can eat. The cheapest way to fill up at Olive Garden." },
      { item: "Take Home Entree", reason: "Add it to any dine-in entree for $6 and tomorrow's dinner is sorted." },
      { item: "Chicken Parmigiana, lighter portion", reason: "The favorite in a smaller size, about 580 calories for $13.79." },
      { item: "Herb-Grilled Salmon", reason: "One of the lightest full entrees, about 460 calories." },
    ],
    makeAtHome: [
      { recipe: "copycat-olive-garden-chicken-alfredo", for: "Chicken Alfredo at home" },
      { recipe: "copycat-olive-garden-salad", for: "Famous House Salad and dressing" },
      { recipe: "slow-cooker-minestrone-soup", for: "A big pot of minestrone" },
      { recipe: "classic-baked-ziti", for: "A baked ziti for the family" },
      { recipe: "classic-beef-lasagna", for: "A homemade beef lasagna" },
      { recipe: "easy-spaghetti-bolognese", for: "Spaghetti with a rich beef bolognese" },
      { recipe: "easy-tiramisu", for: "A coffee dessert to finish an Italian dinner" },
    ],
    hours: [
      "Most restaurants open at 11 AM and close around 10 PM, a little later on Fridays and Saturdays.",
      "Lunch portions and prices are usually offered until 3 PM on weekdays.",
      "Hours vary by location, so check your local restaurant before you go.",
    ],
    faqs: [
      { q: "Do Olive Garden entrees come with unlimited soup, salad and breadsticks?", a: "Yes. Dinner entrees include unlimited soup or salad and breadsticks. You can also order Unlimited Soup, Salad and Breadsticks on its own for about $10.99." },
      { q: "What is the Olive Garden Take Home Entree?", a: "When you order an entree, you can add a freshly made, chilled classic to take home for $6: Fettuccine Alfredo, Five Cheese Ziti al Forno or Spaghetti with Meat Sauce. Dine-in guests can add up to 5 per entree and To Go orders 1 per entree. Prices vary by location." },
      { q: "What is the cheapest meal at Olive Garden?", a: "Unlimited Soup, Salad and Breadsticks at about $10.99, or a lighter portion such as Fettuccine Alfredo for about $11.79." },
      { q: "What are the lighter options at Olive Garden?", a: "The 6 oz Sirloin (about 280 calories), Sicilian Scallops (about 380 calories), Herb-Grilled Salmon (about 460 calories) and the lighter portions menu." },
      { q: "How many people does an Olive Garden family meal feed?", a: "Most family meals serve 4 to 6 people. Prices start at about $34.99." },
    ],
  },
  {
    slug: "starbucks",
    name: "Starbucks",
    tagline: "What to order at Starbucks for less: the cheapest drinks, lighter picks, filling breakfasts and lunches, and how to save with refills.",
    checked: "November 2026",
    valueMode: "calories",
    nutritionSource: { label: "Starbucks nutrition information", url: "https://www.starbucks.com/menu" },
    nutritionNote: "Calories are approximate, compiled in November 2026 from published nutrition information. Drink calories are for a Grande with the standard milk; drink prices shown are for a Tall. Use the Starbucks app for exact figures when you customize.",
    intro: [
      "A Starbucks run can cost anywhere from $2.65 to over $12, and most of the difference comes from the drink, not the food. Brewed coffee and iced tea cost about half as much as a latte, and Rewards members get free refills of brewed coffee and tea when they stay in the cafe.",
      "Below are picks by budget, the most filling food for the money, lighter choices and the full menu with prices.",
    ],
    sections: ["Breakfast sandwiches and wraps", "Egg bites and oatmeal", "Lunch", "Bakery", "Hot coffee and espresso", "Cold coffee", "Frappuccino", "Tea, refreshers and hot chocolate"],
    items: [
      { section: "Breakfast sandwiches and wraps", name: "Spinach, Feta and Egg White Wrap", price: 4.45, cal: 290, veg: true },
      { section: "Breakfast sandwiches and wraps", name: "Impossible Breakfast Sandwich", price: 6.25, cal: 420, veg: true },

      { section: "Egg bites and oatmeal", name: "Rolled and Steel-Cut Oatmeal", price: 4.45, cal: 160, veg: true },
      { section: "Egg bites and oatmeal", name: "Egg White and Roasted Red Pepper Egg Bites", price: 5.75, cal: 170, veg: true },
      { section: "Egg bites and oatmeal", name: "Kale and Mushroom Egg Bites", price: 5.75, cal: 230, veg: true },

      { section: "Lunch", name: "Spicy Falafel Pocket", price: 3.95, cal: 300, veg: true },
      { section: "Lunch", name: "Jalapeno Chicken Pocket", price: 3.95, cal: 290 },
      { section: "Lunch", name: "Crispy Grilled Cheese on Sourdough", price: 7.25, cal: 520, veg: true },
      { section: "Lunch", name: "Tomato and Mozzarella on Focaccia", price: 7.25, cal: 350, veg: true },
      { section: "Lunch", name: "Eggs and Cheddar Protein Box", price: 7.45, cal: 460, veg: true },
      { section: "Lunch", name: "Cheese and Fruit Protein Box", price: 7.45, cal: 480, veg: true },
      { section: "Lunch", name: "Turkey, Provolone and Pesto on Ciabatta", price: 7.45, cal: 540 },
      { section: "Lunch", name: "Chickpea Bites and Avocado Protein Box", price: 7.95, cal: 450, veg: true },

      { section: "Bakery", name: "Petite Vanilla Bean Scone", price: 2.15, cal: 130, veg: true },
      { section: "Bakery", name: "Cake Pop", price: 3.25, cal: 160, veg: true },
      { section: "Bakery", name: "Butter Croissant", price: 3.45, cal: 260, veg: true },
      { section: "Bakery", name: "Chocolate Chip Cookie", price: 3.45, cal: 370, veg: true },
      { section: "Bakery", name: "Blueberry Muffin", price: 3.65, cal: 360, veg: true },
      { section: "Bakery", name: "Chocolate Croissant", price: 3.95, cal: 340, veg: true },
      { section: "Bakery", name: "Banana Nut Loaf", price: 4.15, cal: 420, veg: true },
      { section: "Bakery", name: "Iced Lemon Loaf", price: 4.15, cal: 490, veg: true },

      { section: "Hot coffee and espresso", name: "Espresso, solo", price: 2.45, cal: 5, veg: true },
      { section: "Hot coffee and espresso", name: "Pike Place Roast", price: 2.65, cal: 5, veg: true },
      { section: "Hot coffee and espresso", name: "Caffe Americano", price: 3.75, cal: 15, veg: true },
      { section: "Hot coffee and espresso", name: "Cappuccino", price: 4.75, cal: 140, veg: true },
      { section: "Hot coffee and espresso", name: "Caffe Latte", price: 4.75, cal: 190, veg: true },
      { section: "Hot coffee and espresso", name: "Caramel Macchiato", price: 5.45, cal: 250, veg: true },
      { section: "Hot coffee and espresso", name: "White Chocolate Mocha", price: 5.45, cal: 430, veg: true },

      { section: "Cold coffee", name: "Iced Coffee", price: 3.45, cal: 5, veg: true },
      { section: "Cold coffee", name: "Cold Brew", price: 4.45, cal: 5, veg: true },
      { section: "Cold coffee", name: "Iced Caffe Latte", price: 4.75, cal: 130, veg: true },
      { section: "Cold coffee", name: "Vanilla Sweet Cream Cold Brew", price: 4.95, cal: 110, veg: true },
      { section: "Cold coffee", name: "Iced Brown Sugar Oatmilk Shaken Espresso", price: 5.45, cal: 120, veg: true },
      { section: "Cold coffee", name: "Iced Caramel Macchiato", price: 5.75, cal: 250, veg: true },

      { section: "Frappuccino", name: "Coffee Frappuccino", price: 4.95, cal: 230, veg: true },
      { section: "Frappuccino", name: "Caramel Frappuccino", price: 5.45, cal: 380, veg: true },
      { section: "Frappuccino", name: "Mocha Frappuccino", price: 5.45, cal: 370, veg: true },
      { section: "Frappuccino", name: "Java Chip Frappuccino", price: 5.75, cal: 440, veg: true },

      { section: "Tea, refreshers and hot chocolate", name: "Hot Tea", price: 3.35, cal: 0, veg: true },
      { section: "Tea, refreshers and hot chocolate", name: "Iced Black or Green Tea", price: 3.45, cal: 0, veg: true },
      { section: "Tea, refreshers and hot chocolate", name: "Chai Tea Latte", price: 4.95, cal: 240, veg: true },
      { section: "Tea, refreshers and hot chocolate", name: "Hot Chocolate", price: 4.45, cal: 370, veg: true },
      { section: "Tea, refreshers and hot chocolate", name: "Strawberry Acai Refresher", price: 4.45, cal: 90, veg: true },
      { section: "Tea, refreshers and hot chocolate", name: "Mango Dragonfruit Refresher", price: 4.45, cal: 90, veg: true },
      { section: "Tea, refreshers and hot chocolate", name: "Pink Drink", price: 5.25, cal: 140, veg: true },
    ],
    combos: [],
    comboNote: "",
    budget: [
      {
        title: "Under $5",
        spend: "Coffee and a bite",
        picks: [
          { items: ["Pike Place Roast", "Petite Vanilla Bean Scone"], why: "$4.80 for a Tall brewed coffee and a small treat." },
          { items: ["Iced Coffee"], why: "$3.45 for a Tall, about a dollar less than cold brew." },
        ],
      },
      {
        title: "Around $10",
        spend: "Breakfast with a latte",
        picks: [
          { items: ["Spinach, Feta and Egg White Wrap", "Caffe Latte"], why: "$9.20 for a filling, lighter breakfast and a Tall latte." },
          { items: ["Kale and Mushroom Egg Bites", "Pike Place Roast"], why: "$8.40 for a vegetarian breakfast with a Tall brewed coffee." },
        ],
      },
      {
        title: "About $11",
        spend: "Lunch on the go",
        picks: [
          { items: ["Eggs and Cheddar Protein Box", "Iced Coffee"], why: "$10.90 for a protein box and a Tall iced coffee." },
          { items: ["Spicy Falafel Pocket", "Iced Black or Green Tea"], why: "$7.40 for a quick vegetarian lunch and an unsweetened iced tea." },
        ],
      },
    ],
    alyPicks: [
      { item: "Pike Place Roast", reason: "The cheapest regular coffee at about $2.65 for a Tall, and Rewards members get free refills in the cafe." },
      { item: "Spinach, Feta and Egg White Wrap", reason: "A lighter breakfast that still fills you up, about 290 calories for $4.45." },
      { item: "Spicy Falafel Pocket", reason: "The cheapest lunch item at about $3.95, and vegetarian." },
      { item: "Iced Brown Sugar Oatmilk Shaken Espresso", reason: "Only about 120 calories for a Grande, and our copycat recipe makes it at home for much less." },
    ],
    makeAtHome: [
      { recipe: "copycat-brown-sugar-shaken-espresso", for: "Iced Brown Sugar Oatmilk Shaken Espresso" },
      { recipe: "copycat-starbucks-iced-matcha-latte", for: "Iced Matcha Latte" },
      { recipe: "copycat-starbucks-pumpkin-spice-latte", for: "Pumpkin Spice Latte" },
      { recipe: "easy-banana-bread", for: "A loaf like the Banana Nut Loaf" },
      { recipe: "homemade-hot-chocolate", for: "Rich hot chocolate" },
    ],
    hours: [
      "Most cafes open between 5:30 and 6 AM and close around 8 PM.",
      "Drive-thru locations often stay open until about 10 PM.",
      "Stores inside supermarkets and airports follow their building's hours.",
      "Hours vary by location, so check the Starbucks app before you go.",
    ],
    faqs: [
      { q: "What is the cheapest drink at Starbucks?", a: "A solo espresso at about $2.45, or a Tall brewed coffee such as Pike Place Roast at about $2.65." },
      { q: "Does Starbucks offer free refills?", a: "Starbucks Rewards members can get free refills of brewed coffee and tea during the same visit when they stay in the cafe." },
      { q: "What are the Starbucks cup sizes?", a: "Short is 8 oz, Tall 12 oz, Grande 16 oz, Venti 20 oz hot or 24 oz cold, and Trenta 30 oz for some cold drinks." },
      { q: "What is a low calorie drink at Starbucks?", a: "Brewed coffee, Americano, cold brew and unsweetened iced tea are close to zero calories. Refreshers are about 90 calories for a Grande." },
      { q: "What is a healthy breakfast at Starbucks?", a: "The Spinach, Feta and Egg White Wrap (about 290 calories), Egg White and Roasted Red Pepper Egg Bites (about 170 calories) or the oatmeal (about 160 calories)." },
      { q: "What is on the Starbucks holiday menu in 2026?", a: "The holiday menu arrived on November 5, 2026. Returning drinks are the Peppermint Mocha, Caramel Brulée Latte, Sugar Cookie Latte and Gingerbread Chai, and the new ones include the Tiramisu Velvet Latte (hot or iced), Tiramisu Velvet Cold Brew and the Apple Pomegranate Refresher. The Merry Berry Frappuccino, with white chocolate mocha sauce, strawberry puree and raspberry syrup, joined on December 17 in grande size only at participating stores. Holiday bakery items include the Cranberry Bliss Bar and the Sugar Plum Cheese Danish. Seasonal items are available while they last and prices vary by store." },
    ],
  },
  {
    slug: "chipotle",
    name: "Chipotle",
    tagline: "Chipotle menu with prices and calories, a bowl builder that adds up your order, and the best things to order on a budget.",
    checked: "November 2026",
    valueMode: "calories",
    nutritionSource: { label: "Chipotle nutrition calculator", url: "https://www.chipotle.com/nutrition-calculator" },
    nutritionNote: "Calories are approximate, compiled in November 2026 from published ingredient nutrition. Bowl and burrito calories assume white rice, black beans, fresh tomato salsa, cheese and lettuce. Use Chipotle's nutrition calculator for exact figures.",
    intro: [
      "At Chipotle the price is set by the protein you choose. A bowl, burrito or salad costs the same, and rice, beans, salsas, fajita veggies, cheese, sour cream and lettuce are included. Guacamole and queso cost extra, except on the Veggie bowl or burrito, where guacamole is included.",
      "That makes Chipotle easy to plan. Use the bowl builder below to add up your order before you get to the counter, then see the best orders by budget, the most food for your money and the full menu with prices.",
    ],
    sections: ["Bowls, burritos and salads", "Tacos", "Quesadillas", "Sides", "Drinks", "Kids"],
    items: [
      { section: "Bowls, burritos and salads", name: "Chicken Bowl", price: 9.79, cal: 660 },
      { section: "Bowls, burritos and salads", name: "Chicken Burrito", price: 9.79, cal: 980 },
      { section: "Bowls, burritos and salads", name: "Sofritas Bowl", price: 9.79, cal: 630, veg: true },
      { section: "Bowls, burritos and salads", name: "Sofritas Burrito", price: 9.79, cal: 950, veg: true },
      { section: "Bowls, burritos and salads", name: "Veggie Bowl", price: 9.79, cal: 710, veg: true, note: "guacamole included" },
      { section: "Bowls, burritos and salads", name: "Veggie Burrito", price: 9.79, cal: 1030, veg: true, note: "guacamole included" },
      { section: "Bowls, burritos and salads", name: "Chicken Salad", price: 9.79, cal: 245, note: "romaine, fajita veggies, two salsas, no dressing" },
      { section: "Bowls, burritos and salads", name: "Sofritas Salad", price: 9.79, cal: 215, veg: true, note: "romaine, fajita veggies, two salsas, no dressing" },
      { section: "Bowls, burritos and salads", name: "Chicken al Pastor Bowl", price: 10.15, cal: 660 },
      { section: "Bowls, burritos and salads", name: "Steak Bowl", price: 11.68, cal: 630 },
      { section: "Bowls, burritos and salads", name: "Steak Burrito", price: 11.68, cal: 950 },
      { section: "Bowls, burritos and salads", name: "Barbacoa Bowl", price: 11.68, cal: 650 },
      { section: "Bowls, burritos and salads", name: "Barbacoa Burrito", price: 11.68, cal: 970 },

      { section: "Tacos", name: "Veggie Tacos", price: 10.35, cal: 530, veg: true, note: "order of 3" },
      { section: "Tacos", name: "Sofritas Tacos", price: 10.35, cal: 560, veg: true, note: "order of 3" },
      { section: "Tacos", name: "Chicken Tacos", price: 10.6, cal: 600, note: "order of 3" },
      { section: "Tacos", name: "Steak Tacos", price: 13.53, cal: 580, note: "order of 3" },
      { section: "Tacos", name: "Barbacoa Tacos", price: 13.65, cal: 590, note: "order of 3" },

      { section: "Quesadillas", name: "Cheese Quesadilla", price: 9.55, cal: 820, veg: true },
      { section: "Quesadillas", name: "Chicken Quesadilla", price: 10.34, cal: 1000 },
      { section: "Quesadillas", name: "Sofritas Quesadilla", price: 10.34, cal: 970, veg: true },
      { section: "Quesadillas", name: "Steak Quesadilla", price: 12.1, cal: 970 },
      { section: "Quesadillas", name: "Barbacoa Quesadilla", price: 12.1, cal: 990 },

      { section: "Sides", name: "Tortilla on the Side", price: 0.65, cal: 320, veg: true },
      { section: "Sides", name: "Chips", price: 2.35, cal: 540, veg: true },
      { section: "Sides", name: "Side of Guacamole", price: 2.95, cal: 230, veg: true },
      { section: "Sides", name: "Side of Queso Blanco", price: 2.95, cal: 240, veg: true },
      { section: "Sides", name: "Large Chips", price: 3.6, cal: 810, veg: true },
      { section: "Sides", name: "Chips and Guacamole", price: 4.95, cal: 770, veg: true },
      { section: "Sides", name: "Chips and Queso Blanco", price: 4.95, cal: 780, veg: true },
      { section: "Sides", name: "Side of Chicken", price: 4.95, cal: 180 },
      { section: "Sides", name: "Side of Steak or Barbacoa", price: 6.55, cal: 160 },

      { section: "Drinks", name: "Bottled Water", price: 3.1, cal: 0, veg: true },
      { section: "Drinks", name: "Fountain Drink, 22 oz", price: 3.15, veg: true, note: "0 to 240 calories" },
      { section: "Drinks", name: "Agua Fresca", price: 3.25, cal: 140, veg: true },
      { section: "Drinks", name: "Mexican Coca-Cola", price: 3.55, cal: 150, veg: true },
      { section: "Drinks", name: "Jarritos", price: 3.55, cal: 180, veg: true },
      { section: "Drinks", name: "Tractor Organic Lemonade", price: 3.65, cal: 110, veg: true },
      { section: "Drinks", name: "Poppi Soda", price: 3.95, cal: 25, veg: true },

      { section: "Kids", name: "Kids Quesadilla", price: 4.95, veg: true, note: "cheese quesadilla, side and drink" },
      { section: "Kids", name: "Kids Build Your Own", price: 5.95, note: "two small tacos or a mini bowl, side and drink" },
    ],
    combos: [],
    comboNote: "",
    budget: [
      {
        title: "About $5",
        spend: "A snack or a tiny meal",
        picks: [
          { items: ["Chips and Guacamole"], why: "$4.95 for a shareable snack, about 770 calories." },
          { items: ["Side of Chicken", "Tortilla on the Side"], why: "$5.60 for a simple chicken wrap you put together yourself, about 500 calories." },
        ],
      },
      {
        title: "About $10",
        spend: "One full meal",
        picks: [
          { items: ["Veggie Bowl"], why: "$9.79 with guacamole already included, the only entree where guac costs nothing extra." },
          { items: ["Chicken Burrito"], why: "$9.79 for close to 1,000 calories. Ask for extra rice, beans and salsa at no charge." },
        ],
      },
      {
        title: "About $15",
        spend: "Meal with chips or a drink",
        picks: [
          { items: ["Chicken Bowl", "Chips and Guacamole"], why: "$14.74 for a bowl and a side of chips and guac to share." },
          { items: ["Steak Bowl", "Agua Fresca"], why: "$14.93 for the steak bowl and a fruit agua fresca." },
        ],
      },
      {
        title: "About $50",
        spend: "Family of four",
        picks: [
          { items: ["Chicken Bowl", "Chicken Bowl", "Sofritas Bowl", "Steak Burrito", "Large Chips", "Side of Guacamole"], why: "$47.60 for four entrees plus large chips and guacamole to share." },
        ],
      },
    ],
    alyPicks: [
      { item: "Veggie Bowl", reason: "Guacamole is included at no extra charge, so it is the cheapest way to get guac at Chipotle." },
      { item: "Chicken Burrito", reason: "One of the most filling orders, close to 1,000 calories for $9.79, and extra rice and beans are free." },
      { item: "Chicken Salad", reason: "The lightest full order, about 245 calories when you skip the vinaigrette and use salsa as the dressing." },
      { item: "Chips and Guacamole", reason: "Cheaper than buying chips and a side of guacamole separately, which costs $5.30." },
    ],
    makeAtHome: [
      { recipe: "copycat-chipotle-chicken-burrito", for: "Chicken Burrito and bowl" },
      { recipe: "easy-homemade-guacamole", for: "Chips and Guacamole" },
      { recipe: "watermelon-agua-fresca", for: "Agua Fresca" },
      { recipe: "slow-cooker-queso-dip", for: "Queso Blanco style dip" },
    ],
    hours: [
      "Monday to Thursday and Sunday: about 10:45 AM to 10 PM.",
      "Friday and Saturday: about 10:45 AM to 11 PM.",
      "Chipotlane drive-thru pickup follows the store hours.",
      "Hours vary by location, so check the Chipotle app before you go.",
    ],
    faqs: [
      { q: "Is a bowl or a burrito cheaper at Chipotle?", a: "They cost the same. The price depends on the protein, so a chicken bowl and a chicken burrito are both about $9.79." },
      { q: "Does guacamole cost extra at Chipotle?", a: "Yes, on most entrees. It is included at no extra charge when you order the Veggie bowl, burrito, salad or tacos." },
      { q: "What toppings are free at Chipotle?", a: "Rice, beans, all the salsas, fajita veggies, cheese, sour cream and lettuce are included. You can also ask for extra rice, beans and salsa at no charge." },
      { q: "How many calories are in a Chipotle chicken bowl?", a: "About 660 calories with white rice, black beans, fresh tomato salsa, cheese and lettuce. The same fillings in a burrito are about 980 calories because the tortilla adds 320." },
      { q: "What is the cheapest thing at Chipotle?", a: "A tortilla on the side at $0.65 or chips at $2.35. The cheapest entrees are the chicken, sofritas and veggie bowls or burritos at about $9.79." },
    ],
  },
  {
    slug: "raising-canes",
    name: "Raising Cane's",
    tagline: "Raising Cane's menu with prices and calories, which combo is the best value, Tailgates for groups and what comes in every box.",
    checked: "November 2026",
    valueMode: "calories",
    nutritionSource: { label: "Raising Cane's nutrition information", url: "https://www.raisingcanes.com/menu" },
    nutritionNote: "Calories are approximate, compiled in November 2026 from published nutrition. Combo calories shown are the low end, with an unsweetened or zero calorie drink; lemonade or sweet tea adds 190 to 400 more. Use Raising Cane's nutrition information for exact figures.",
    intro: [
      "Raising Cane's has one of the shortest menus in fast food: chicken fingers, crinkle cut fries, Texas toast, coleslaw, lemonade and Cane's Sauce. Every combo is built from those same pieces, so the only real choice is how many fingers you want.",
      "That makes ordering simple, and it also means there are few deals. Below you will find which combo gives the most for the money, how Tailgates bring down the cost per finger for groups, and the full menu with prices.",
    ],
    sections: ["Combos", "Chicken", "Sides", "Drinks", "Kids"],
    items: [
      { section: "Combos", name: "3 Finger Combo", price: 9.59, cal: 1050, note: "3 fingers, fries, Texas toast, 1 sauce, 22 oz drink" },
      { section: "Combos", name: "Sandwich Combo", price: 10.29, cal: 1140, note: "3 fingers on a bun, fries, 22 oz drink" },
      { section: "Combos", name: "Box Combo", price: 11.49, cal: 1290, note: "4 fingers, fries, coleslaw, Texas toast, 1 sauce, 22 oz drink" },
      { section: "Combos", name: "Caniac Combo", price: 16.59, cal: 1840, note: "6 fingers, fries, coleslaw, Texas toast, 2 sauces, 32 oz drink" },

      { section: "Chicken", name: "Chicken Finger", price: 2.49, cal: 130, note: "each" },

      { section: "Sides", name: "Texas Toast", price: 0.99, cal: 140, veg: true },
      { section: "Sides", name: "Cane's Sauce, extra cup", price: 0.49, cal: 190, veg: true },
      { section: "Sides", name: "Coleslaw", price: 1.79, cal: 100, veg: true },
      { section: "Sides", name: "Crinkle Cut Fries", price: 3.29, cal: 390, veg: true },

      { section: "Drinks", name: "Unsweet Tea, 22 oz", price: 2.49, cal: 0, veg: true },
      { section: "Drinks", name: "Sweet Tea, 22 oz", price: 2.49, cal: 190, veg: true },
      { section: "Drinks", name: "Fountain Drink, 22 oz", price: 2.49, veg: true, note: "0 to 300 calories" },
      { section: "Drinks", name: "Half and Half, 22 oz", price: 2.79, cal: 225, veg: true, note: "lemonade and tea" },
      { section: "Drinks", name: "Fresh Squeezed Lemonade, 22 oz", price: 2.99, cal: 260, veg: true },
      { section: "Drinks", name: "Fresh Squeezed Lemonade, 32 oz", price: 3.49, veg: true },
      { section: "Drinks", name: "Gallon of Tea", price: 7.99, veg: true, note: "0 to 1,400 calories" },
      { section: "Drinks", name: "Gallon of Lemonade", price: 11.99, veg: true, note: "about 1,900 calories" },

      { section: "Kids", name: "Kids Combo", price: 6.69, note: "2 fingers, fries, 1 sauce, 12 oz drink, 650 to 880 calories" },
    ],
    combos: [
      { name: "25 Chicken Finger Tailgate", price: 41.99, note: "feeds about 5 to 8, fries sold separately" },
      { name: "50 Chicken Finger Tailgate", price: 79.99, note: "feeds about 10 to 15" },
      { name: "75 Chicken Finger Tailgate", price: 114.99, note: "feeds about 15 to 22" },
      { name: "100 Chicken Finger Tailgate", price: 149.99, note: "feeds about 20 to 30" },
      { name: "Cane's Sauce Tailgate", price: 6.99, note: "about 20 servings" },
      { name: "Texas Toast Tailgate", price: 7.99, note: "10 slices" },
      { name: "Coleslaw Tailgate", price: 9.99, note: "serves about 10" },
    ],
    comboNote: "Tailgates are party packs. Order them ahead in the app or by phone, since large orders take time to fry.",
    budget: [
      {
        title: "Under $7",
        spend: "A small bite",
        picks: [
          { items: ["Chicken Finger", "Chicken Finger", "Texas Toast", "Cane's Sauce, extra cup"], why: "$6.46 for two fingers, Texas toast and sauce when you are not very hungry." },
        ],
      },
      {
        title: "About $10 to $12",
        spend: "One full meal",
        picks: [
          { items: ["3 Finger Combo"], why: "$9.59 for a full meal with fries, toast and a drink." },
          { items: ["Box Combo"], why: "$11.49 with a fourth finger and coleslaw. The one most people order." },
        ],
      },
      {
        title: "About $20",
        spend: "Two light eaters",
        picks: [
          { items: ["Caniac Combo", "Fresh Squeezed Lemonade, 22 oz"], why: "$19.58 for six fingers, two sauces and two drinks to split." },
        ],
      },
      {
        title: "About $69",
        spend: "A group of 5 to 8",
        picks: [
          { items: ["25 Chicken Finger Tailgate", "Cane's Sauce Tailgate", "Texas Toast Tailgate", "Gallon of Lemonade"], why: "$68.96 for 25 fingers, sauce, 10 slices of toast and a gallon of lemonade. Add fries separately." },
        ],
      },
    ],
    alyPicks: [
      { item: "Box Combo", reason: "The best balance of food and price, and you can usually swap the coleslaw for extra Texas toast or fries at no charge." },
      { item: "Caniac Combo", reason: "About $2.77 per finger, a little less than the Box Combo, plus a second sauce and a bigger drink." },
      { item: "25 Chicken Finger Tailgate", reason: "About $1.68 per finger, far less than the $2.49 for an extra finger. The smart buy for a group." },
      { item: "Chicken Finger", reason: "The lightest order at about 130 calories each. Pair two or three with coleslaw for a smaller meal." },
    ],
    makeAtHome: [
      { recipe: "copycat-chick-fil-a-lemonade", for: "Fresh squeezed lemonade" },
      { recipe: "frozen-strawberry-lemonade", for: "A frozen lemonade twist" },
      { recipe: "air-fryer-chicken-wings", for: "Crispy chicken at home" },
    ],
    hours: [
      "Most restaurants open between 10 and 10:30 AM.",
      "Sunday to Thursday: usually close between midnight and 1 AM.",
      "Friday and Saturday: usually close between 1 and 3 AM.",
      "There is no breakfast menu. Hours vary by location, so check before you go.",
    ],
    faqs: [
      { q: "What comes in a Raising Cane's Box Combo?", a: "Four chicken fingers, crinkle cut fries, coleslaw, Texas toast, one Cane's Sauce and a 22 oz drink, for about $11.49." },
      { q: "What is the best value at Raising Cane's?", a: "For one person, the Box Combo. If you are very hungry or sharing, the Caniac Combo costs slightly less per finger. For groups, Tailgates bring the price down to about $1.60 to $1.68 per finger." },
      { q: "Can I swap the coleslaw?", a: "Yes. Most locations will swap the coleslaw for extra Texas toast or extra fries at no charge." },
      { q: "Does Raising Cane's have a value menu?", a: "No. Cane's rarely discounts its combos. The main savings come from rewards in the Raising Cane's app and from Tailgates for groups." },
      { q: "How late is Raising Cane's open?", a: "Most locations stay open until midnight or 1 AM during the week and until 1 to 3 AM on Friday and Saturday. Hours vary by location." },
    ],
  },
  {
    slug: "popeyes",
    name: "Popeyes",
    tagline: "Popeyes menu with prices and calories: the famous chicken sandwich, tenders, nuggets, family meals and the best orders for your money.",
    checked: "November 2026",
    valueMode: "calories",
    nutritionSource: { label: "Popeyes nutrition information", url: "https://www.popeyes.com/nutrition" },
    nutritionNote: "Calories are approximate, compiled in November 2026 from published nutrition. Items sold as a range, such as buckets and wings, show the low end. Use Popeyes nutrition information for exact figures.",
    intro: [
      "Popeyes is known for its Louisiana style fried chicken, buttery biscuits and the chicken sandwich that set off the sandwich wars. The menu is bigger than it looks, with bone in chicken, tenders, nuggets, wings and family meals.",
      "Below are the best orders by budget, which items give you the most food for your money, the lighter blackened options and the full menu with prices.",
    ],
    sections: ["Chicken sandwiches", "Bone in chicken", "Tenders and nuggets", "Wings", "Sides", "Desserts", "Drinks", "Kids"],
    items: [
      { section: "Chicken sandwiches", name: "Classic Chicken Sandwich", price: 5.49, cal: 700 },
      { section: "Chicken sandwiches", name: "Spicy Chicken Sandwich", price: 5.49, cal: 700 },
      { section: "Chicken sandwiches", name: "Honey BBQ Chicken Sandwich", price: 5.49, cal: 630 },
      { section: "Chicken sandwiches", name: "Blackened Chicken Sandwich", price: 5.99, cal: 450 },

      { section: "Bone in chicken", name: "8 pc. Bucket", price: 15.99, cal: 1600, note: "chicken only, 1,600 to 2,900 calories" },
      { section: "Bone in chicken", name: "12 pc. Bucket", price: 21.99, cal: 2400, note: "chicken only, 2,400 to 4,400 calories" },

      { section: "Tenders and nuggets", name: "2 pc. Tenders", price: 4.99, cal: 290 },
      { section: "Tenders and nuggets", name: "3 pc. Tenders", price: 5.49, cal: 440 },
      { section: "Tenders and nuggets", name: "3 pc. Blackened Tenders", price: 5.99, cal: 170 },
      { section: "Tenders and nuggets", name: "5 pc. Tenders", price: 8.99, cal: 730 },
      { section: "Tenders and nuggets", name: "3 pc. Honey BBQ Tenders", price: 9.49, cal: 560 },
      { section: "Tenders and nuggets", name: "4 pc. Nuggets", price: 1.99, cal: 150 },
      { section: "Tenders and nuggets", name: "8 pc. Nuggets", price: 3.99, cal: 300 },
      { section: "Tenders and nuggets", name: "12 pc. Nuggets", price: 5.49, cal: 450 },
      { section: "Tenders and nuggets", name: "36 pc. Nuggets", price: 12.99, cal: 1350 },

      { section: "Wings", name: "6 pc. Wings", price: 8.99, cal: 560, note: "560 to 720 calories" },
      { section: "Wings", name: "Boneless Wings, 1 lb", price: 10.99, cal: 900, note: "900 to 1,100 calories" },
      { section: "Wings", name: "12 pc. Wings", price: 15.99, cal: 1120, note: "1,120 to 1,440 calories" },

      { section: "Sides", name: "Biscuit", price: 0.99, cal: 190, veg: true },
      { section: "Sides", name: "4 Biscuits", price: 3.49, cal: 760, veg: true },
      { section: "Sides", name: "Corn on the Cob", price: 2.99, cal: 190, veg: true },
      { section: "Sides", name: "Coleslaw", price: 2.99, cal: 200, veg: true, note: "regular" },
      { section: "Sides", name: "Mac and Cheese", price: 2.99, cal: 230, veg: true, note: "regular" },
      { section: "Sides", name: "Cajun Fries", price: 2.99, cal: 280, veg: true, note: "regular" },
      { section: "Sides", name: "Onion Rings", price: 2.99, cal: 320, veg: true, note: "regular, not at every location" },
      { section: "Sides", name: "Large side", price: 5.99, note: "double a regular side" },

      { section: "Desserts", name: "Apple Pie", price: 1.99, cal: 290, veg: true },
      { section: "Desserts", name: "Sweet Potato Pie", price: 2.49, cal: 300, veg: true },
      { section: "Desserts", name: "Pecan Pie", price: 2.49, cal: 350, veg: true },
      { section: "Desserts", name: "Cinnamon Apple Pie, 2 pack", price: 2.99, cal: 440, veg: true },
      { section: "Desserts", name: "Blueberry Lemon Cheesecake Cup", price: 3.99, cal: 350, veg: true },

      { section: "Drinks", name: "Bottled Water", price: 2.29, cal: 0, veg: true },
      { section: "Drinks", name: "Fountain Drink, regular", price: 2.49, veg: true, note: "0 to 250 calories" },
      { section: "Drinks", name: "Sweet Tea", price: 2.49, cal: 180, veg: true },
      { section: "Drinks", name: "Fountain Drink, large", price: 2.99, veg: true, note: "0 to 340 calories" },
      { section: "Drinks", name: "Strawberry Lemonade", price: 2.99, cal: 230, veg: true },

      { section: "Kids", name: "Kids Nuggets Meal", price: 5.49, note: "440 to 660 calories" },
      { section: "Kids", name: "Kids Tenders Meal", price: 5.99, note: "500 to 720 calories" },
    ],
    combos: [
      { name: "3 pc. Tenders Combo", price: 8.99 },
      { name: "Bigger Box", price: 9.99, note: "chicken, a side, a biscuit and a drink" },
      { name: "2 pc. Chicken Combo", price: 9.99 },
      { name: "Chicken Sandwich Combo", price: 10.49 },
      { name: "4 pc. Tenders Combo", price: 10.99 },
      { name: "3 pc. Chicken Combo", price: 11.99 },
      { name: "4 pc. Chicken Dinner", price: 12.99 },
      { name: "8 pc. Family Meal", price: 22.99, note: "8 pieces, 2 large sides and 4 biscuits" },
      { name: "12 pc. Family Meal", price: 30.99, note: "12 pieces, 3 large sides and 6 biscuits" },
      { name: "16 pc. Family Meal", price: 39.99, note: "16 pieces, 4 large sides and 8 biscuits" },
      { name: "5 pc. Tenders + Regular Side (offer)", price: 10.0, note: "Classic, Spicy or Blackened tenders with a regular side; from $10, Popeyes online and app offer" },
      { name: "2 Can Dine (offer)", price: 13.99, note: "5 pc. chicken, 6 pc. tenders, or 6 wings and 3 tenders, with 2 regular sides and 2 biscuits; from $13.99 for pickup, $14.99 for delivery" },
      { name: "10 pc. Family Meal (offer)", price: 26.99, note: "10 pieces, 2 large sides and 5 biscuits; from $26.99 for pickup, $27.99 for delivery" },
      { name: "12 pc. Wings + 6 pc. Tenders Family Bundle (offer)", price: 26.99, note: "12 wings, 6 tenders and 2 large sides; from $26.99 for pickup" },
    ],
    comboNote: "Offers marked (offer) are listed on the Popeyes website and app, change often and vary by restaurant. Check the Popeyes app for what your location offers.",
    budget: [
      {
        title: "About $5",
        spend: "A cheap lunch",
        picks: [
          { items: ["Classic Chicken Sandwich"], why: "$5.49 for the famous sandwich, about 700 calories." },
        ],
      },
      {
        title: "About $10",
        spend: "A full meal with a drink",
        picks: [
          { items: ["Bigger Box"], why: "$9.99 for chicken, a side, a biscuit and a drink." },
          { items: ["Chicken Sandwich Combo"], why: "$10.49 for the sandwich meal." },
          { items: ["5 pc. Tenders + Regular Side (offer)"], why: "From $10 for five tenders and a side when you order online or in the app." },
        ],
      },
      {
        title: "About $23 to $31",
        spend: "Family of four",
        picks: [
          { items: ["8 pc. Family Meal"], why: "$22.99 for 8 pieces, 2 large sides and 4 biscuits." },
          { items: ["12 pc. Family Meal"], why: "$30.99 for 12 pieces, 3 large sides and 6 biscuits, enough for leftovers." },
        ],
      },
    ],
    alyPicks: [
      { item: "Classic Chicken Sandwich", reason: "The most food for the money among the main items, about 700 calories for $5.49." },
      { item: "3 pc. Blackened Tenders", reason: "The lightest chicken order, about 170 calories, because the blackened tenders are not breaded." },
      { item: "36 pc. Nuggets", reason: "About 36 cents a nugget, compared with about 50 cents in the 4 piece. Great for sharing." },
      { item: "4 Biscuits", reason: "$3.49 for four, cheaper than buying them one at a time." },
    ],
    makeAtHome: [
      { recipe: "baked-mac-and-cheese", for: "Mac and Cheese" },
      { recipe: "southern-sweet-potato-pie", for: "Sweet Potato Pie" },
      { recipe: "classic-pecan-pie", for: "Pecan Pie" },
      { recipe: "air-fryer-chicken-wings", for: "Wings" },
      { recipe: "frozen-strawberry-lemonade", for: "Strawberry Lemonade" },
    ],
    hours: [
      "Monday to Thursday and Sunday: dining room about 10:30 AM to 10 PM, drive thru until about midnight.",
      "Friday and Saturday: dining room about 10:30 AM to 11 PM, drive thru until about 1 AM.",
      "Popeyes does not serve breakfast at most locations.",
      "Hours vary by location, so check before you go.",
    ],
    faqs: [
      { q: "How much is the Popeyes chicken sandwich?", a: "About $5.49 for the Classic or Spicy Chicken Sandwich on its own, or about $10.49 as a combo." },
      { q: "What is the cheapest meal at Popeyes?", a: "The Classic Chicken Sandwich at about $5.49 on its own, or the Bigger Box at about $9.99 for chicken, a side, a biscuit and a drink." },
      { q: "What is the lowest calorie item at Popeyes?", a: "The 3 piece Blackened Tenders at about 170 calories, or the Blackened Chicken Sandwich at about 450 calories." },
      { q: "How much is a Popeyes family meal?", a: "About $22.99 for 8 pieces, $30.99 for 12 pieces and $39.99 for 16 pieces, each with large sides and biscuits." },
      { q: "Does Popeyes serve breakfast?", a: "Most Popeyes locations open around 10:30 AM and do not serve a breakfast menu." },
    ],
  },
  {
    slug: "whataburger",
    name: "Whataburger",
    tagline: "Whataburger menu with prices and calories: burgers by number, chicken strips, breakfast, shakes, the cheapest orders and the best value meals.",
    checked: "November 2026",
    valueMode: "calories",
    nutritionSource: { label: "Whataburger nutrition information", url: "https://whataburger.com/nutrition" },
    nutritionNote: "Calories are approximate, compiled in November 2026 from published nutrition. Whatameal prices are the sandwich price plus the $3.20 upgrade. Use Whataburger's nutrition information for exact figures.",
    intro: [
      "Whataburger is the Texas burger chain with the orange and white stripes, open 24 hours at most locations and famous for big burgers made to order, Whatachick'n strips, Honey Butter Chicken Biscuits and Spicy Ketchup.",
      "Any sandwich becomes a Whatameal with medium fries and a medium drink for $3.20 more. Below are the cheapest orders, the most filling items for your money, lighter picks and the full menu with prices.",
    ],
    sections: ["Burgers", "Chicken and fish", "Salads", "Breakfast", "Sides", "Desserts", "Drinks", "Kids"],
    items: [
      { section: "Burgers", name: "Justaburger", price: 2.99, cal: 300 },
      { section: "Burgers", name: "Whataburger Jr.", price: 3.49, cal: 310 },
      { section: "Burgers", name: "Double Meat Whataburger Jr.", price: 4.49, cal: 420 },
      { section: "Burgers", name: "Whataburger", price: 5.79, cal: 590, note: "No. 1" },
      { section: "Burgers", name: "Jalapeño and Cheese Whataburger", price: 6.29, cal: 680 },
      { section: "Burgers", name: "Double Meat Whataburger", price: 6.99, cal: 835, note: "No. 2" },
      { section: "Burgers", name: "Patty Melt", price: 7.29, cal: 890 },
      { section: "Burgers", name: "Monterey Melt", price: 7.99, cal: 1010 },
      { section: "Burgers", name: "Triple Meat Whataburger", price: 8.29, cal: 1075, note: "No. 3" },

      { section: "Chicken and fish", name: "Big Ranch Wrap", price: 3.0, cal: 390 },
      { section: "Chicken and fish", name: "5 pc. Whatachick'n Bites", price: 4.0, cal: 350 },
      { section: "Chicken and fish", name: "2 pc. Whatachick'n Strips", price: 4.49, cal: 370 },
      { section: "Chicken and fish", name: "Chicken Fajita Taco", price: 4.79, cal: 400 },
      { section: "Chicken and fish", name: "Whatacatch Fish Sandwich", price: 4.99, cal: 500 },
      { section: "Chicken and fish", name: "Spicy Chicken Sandwich", price: 5.99, cal: 465 },
      { section: "Chicken and fish", name: "Whatachick'n Sandwich", price: 5.99, cal: 540 },
      { section: "Chicken and fish", name: "3 pc. Whatachick'n Strips", price: 5.99, cal: 550 },
      { section: "Chicken and fish", name: "6 pc. Whatachick'n Bites", price: 5.99, cal: 420 },
      { section: "Chicken and fish", name: "Grilled Chicken Sandwich", price: 6.59, cal: 430 },
      { section: "Chicken and fish", name: "6 pc. WhataWings", price: 6.99, cal: 380 },
      { section: "Chicken and fish", name: "4 pc. Whatachick'n Strips", price: 7.49, cal: 730 },
      { section: "Chicken and fish", name: "9 pc. Whatachick'n Bites", price: 8.99, cal: 600 },
      { section: "Chicken and fish", name: "9 pc. WhataWings", price: 8.99, cal: 570 },

      { section: "Salads", name: "Garden Salad", price: 8.39, cal: 290, veg: true },
      { section: "Salads", name: "Apple and Cranberry Chicken Salad", price: 9.39, cal: 385 },

      { section: "Breakfast", name: "Biscuit", price: 1.59, cal: 300, veg: true },
      { section: "Breakfast", name: "Egg and Cheese Biscuit", price: 2.99, cal: 425, veg: true },
      { section: "Breakfast", name: "Taquito with Egg and Potato", price: 3.39, cal: 380, veg: true },
      { section: "Breakfast", name: "Pancakes, 3 pc.", price: 3.49, cal: 630, veg: true },
      { section: "Breakfast", name: "Honey Butter Chicken Biscuit", price: 3.69, cal: 530 },

      { section: "Sides", name: "Apple Slices", price: 1.89, cal: 30, veg: true },
      { section: "Sides", name: "Hash Brown Sticks", price: 1.99, cal: 190, veg: true },
      { section: "Sides", name: "French Fries, medium", price: 2.99, cal: 420, veg: true },
      { section: "Sides", name: "Onion Rings, medium", price: 3.59, cal: 300, veg: true },
      { section: "Sides", name: "Jalapeño Cheese Bites, 6 pc.", price: 4.29, cal: 400, veg: true },
      { section: "Sides", name: "Family Fry Box", price: 12.79, cal: 1500, veg: true },

      { section: "Desserts", name: "Hot Apple Pie", price: 1.99, cal: 270, veg: true },
      { section: "Desserts", name: "Chocolate Chunk Cookie", price: 2.29, cal: 230, veg: true },
      { section: "Desserts", name: "Brownie", price: 2.69, cal: 390, veg: true },
      { section: "Desserts", name: "Cinnamon Roll", price: 2.99, cal: 580, veg: true },
      { section: "Desserts", name: "Vanilla Shake, medium", price: 4.19, cal: 570, veg: true },
      { section: "Desserts", name: "Chocolate Shake, medium", price: 4.19, cal: 610, veg: true },
      { section: "Desserts", name: "Strawberry Shake, medium", price: 4.19, cal: 620, veg: true },

      { section: "Drinks", name: "1% Milk", price: 1.99, cal: 110, veg: true },
      { section: "Drinks", name: "Hot Coffee", price: 2.19, cal: 0, veg: true },
      { section: "Drinks", name: "Soft Drink, medium", price: 2.39, veg: true, note: "0 to 300 calories" },
      { section: "Drinks", name: "Sweet or Unsweet Tea", price: 2.59, veg: true, note: "0 to 180 calories" },
      { section: "Drinks", name: "Orange Juice", price: 2.79, cal: 160, veg: true },
      { section: "Drinks", name: "Whatafresher, 16 oz", price: 3.69, veg: true, note: "170 to 230 calories" },
      { section: "Drinks", name: "Iced Coffee", price: 3.89, cal: 90, veg: true },
      { section: "Drinks", name: "Family Size Drink", price: 4.99, veg: true, note: "0 to 1,780 calories" },

      { section: "Kids", name: "Justaburger Kids Meal", price: 5.19 },
      { section: "Kids", name: "4 pc. Whatachick'n Bites Kids Meal", price: 5.29 },
      { section: "Kids", name: "2 pc. Whatachick'n Strips Kids Meal", price: 5.39 },
      { section: "Kids", name: "Grilled Cheese Kids Meal", price: 5.55 },
    ],
    combos: [
      { name: "Whataburger Whatameal", price: 8.99, note: "No. 1 with medium fries and a medium drink" },
      { name: "Whatachick'n Sandwich Whatameal", price: 9.19, note: "with medium fries and a medium drink" },
      { name: "3 pc. Whatachick'n Strips Whatameal", price: 9.19, note: "with medium fries and a medium drink" },
      { name: "Double Meat Whataburger Whatameal", price: 10.19, note: "No. 2 with medium fries and a medium drink" },
    ],
    comboNote: "Any sandwich becomes a Whatameal with medium fries and a medium drink for about $3.20 more. For the holidays, participating locations also have two limited-time treats: the Sleigh Berry Whatafresher (cranberry and citrus with soft whip) starting at $3.69 and the White Chocolate Raspberry Shake starting at $3.99. Prices vary by location.",
    budget: [
      {
        title: "About $3",
        spend: "The cheapest bite",
        picks: [
          { items: ["Justaburger"], why: "$2.99 for a small burger, about 300 calories." },
          { items: ["Big Ranch Wrap"], why: "$3 for crispy chicken, ranch, lettuce and cheese in a tortilla." },
        ],
      },
      {
        title: "About $9",
        spend: "A full meal",
        picks: [
          { items: ["Whataburger Whatameal"], why: "$8.99 for the No. 1 with medium fries and a medium drink." },
          { items: ["3 pc. Whatachick'n Strips Whatameal"], why: "$9.19 for three strips, fries and a drink." },
        ],
      },
      {
        title: "About $42",
        spend: "Family of four",
        picks: [
          { items: ["Whataburger", "Whataburger", "Whatachick'n Sandwich", "Whatachick'n Sandwich", "Family Fry Box", "Family Size Drink"], why: "$41.34 for four sandwiches, a Family Fry Box and a family size drink." },
        ],
      },
    ],
    alyPicks: [
      { item: "Big Ranch Wrap", reason: "$3 for about 390 calories, one of the most filling orders for the money on the menu." },
      { item: "Whataburger", reason: "The No. 1 is the classic, a big burger made to order for $5.79. Add jalapeños or Spicy Ketchup." },
      { item: "Grilled Chicken Sandwich", reason: "A lighter pick at about 430 calories." },
      { item: "Honey Butter Chicken Biscuit", reason: "The breakfast favorite, served overnight from 11 PM to 11 AM at most locations." },
    ],
    makeAtHome: [
      { recipe: "air-fryer-burgers", for: "A juicy burger at home" },
      { recipe: "fluffy-buttermilk-pancakes", for: "Pancakes" },
      { recipe: "homemade-cinnamon-rolls", for: "Cinnamon Roll" },
      { recipe: "chewy-chocolate-chip-cookies", for: "Chocolate Chunk Cookie" },
    ],
    hours: [
      "Most locations are open 24 hours a day.",
      "Breakfast: 11 PM to 11 AM.",
      "Lunch and dinner menu: 11 AM to 11 PM.",
      "Some newer and mall locations close overnight, so check your local restaurant.",
    ],
    faqs: [
      { q: "What is a Whatameal?", a: "Any sandwich with medium fries and a medium drink. It adds about $3.20 to the sandwich price, so a No. 1 Whatameal is about $8.99." },
      { q: "What time does Whataburger serve breakfast?", a: "From 11 PM to 11 AM at most locations, so you can get a Honey Butter Chicken Biscuit late at night or in the morning." },
      { q: "What is the cheapest item at Whataburger?", a: "The Justaburger at about $2.99, or the Big Ranch Wrap at $3." },
      { q: "How much is a Whataburger?", a: "The original Whataburger, the No. 1, is about $5.79 on its own. A Double Meat is about $6.99 and a Triple Meat about $8.29." },
      { q: "Is Whataburger open 24 hours?", a: "Most locations are open 24 hours. Some newer and mall locations close overnight." },
    ],
  },
  {
    slug: "kfc",
    name: "KFC",
    tagline: "KFC menu with prices and calories: Box Feasts, the $5 Famous Bowl, buckets, tenders, family meals and the cheapest ways to order.",
    checked: "November 2026",
    valueMode: "calories",
    nutritionSource: { label: "KFC nutrition information", url: "https://www.kfc.com/nutrition" },
    nutritionNote: "Calories are approximate, compiled in November 2026 from published nutrition. Bone in chicken and wings vary by piece, so they show the price only. Use KFC's nutrition calculator for exact figures.",
    intro: [
      "KFC is built around its Original Recipe and Extra Crispy chicken, but the best value on the menu today is often a bowl, a box or a family meal. Prices change a lot depending on how you order.",
      "Below are the cheapest full meals, the most filling items for your money, lighter sides and the full menu with prices, from the $5 Famous Bowl to the 16 piece family meal.",
    ],
    sections: ["Bowls", "Sandwiches", "Tenders and nuggets", "Chicken and wings", "Sides", "Desserts", "Drinks", "Kids"],
    items: [
      { section: "Bowls", name: "Famous Bowl", price: 5.0, cal: 590, note: "mashed potatoes, corn, popcorn chicken, gravy and cheese" },
      { section: "Bowls", name: "Nashville Hot Famous Bowl", price: 5.0, cal: 680 },
      { section: "Bowls", name: "Mac and Cheese Bowl", price: 5.0, cal: 520 },
      { section: "Bowls", name: "Mac and Cheese Bowl with Chicken", price: 6.49, cal: 720 },

      { section: "Sandwiches", name: "Chicken Little", price: 2.79, cal: 350 },
      { section: "Sandwiches", name: "KFC Snacker", price: 3.0, cal: 360, note: "360 to 420 calories" },
      { section: "Sandwiches", name: "2 Chicken Littles", price: 5.29, cal: 700 },
      { section: "Sandwiches", name: "Classic Chicken Sandwich", price: 5.49, cal: 620 },
      { section: "Sandwiches", name: "Spicy Chicken Sandwich", price: 5.49, cal: 650 },

      { section: "Tenders and nuggets", name: "2 pc. Tenders", price: 4.99, cal: 260 },
      { section: "Tenders and nuggets", name: "3 pc. Tenders", price: 6.49, cal: 390 },
      { section: "Tenders and nuggets", name: "5 pc. Tenders", price: 9.49, cal: 650 },
      { section: "Tenders and nuggets", name: "8 pc. Nuggets", price: 5.99, cal: 320 },
      { section: "Tenders and nuggets", name: "12 pc. Nuggets", price: 8.49, cal: 480 },
      { section: "Tenders and nuggets", name: "20 pc. Nuggets", price: 12.99, cal: 800 },

      { section: "Chicken and wings", name: "2 pc. Chicken", price: 5.49, note: "chicken only" },
      { section: "Chicken and wings", name: "3 pc. Chicken", price: 7.49, note: "chicken only" },
      { section: "Chicken and wings", name: "8 pc. Chicken Bucket", price: 21.99, note: "chicken only" },
      { section: "Chicken and wings", name: "12 pc. Chicken Bucket", price: 29.99, note: "chicken only" },
      { section: "Chicken and wings", name: "6 pc. Wings", price: 6.99, note: "560 to 760 calories" },
      { section: "Chicken and wings", name: "12 pc. Wings", price: 12.99, note: "1,120 to 1,520 calories" },

      { section: "Sides", name: "Biscuit", price: 1.29, cal: 180, veg: true },
      { section: "Sides", name: "4 Biscuits", price: 3.99, cal: 720, veg: true },
      { section: "Sides", name: "Sweet Kernel Corn", price: 2.99, cal: 70, veg: true, note: "individual" },
      { section: "Sides", name: "Mashed Potatoes without Gravy", price: 2.99, cal: 110, veg: true, note: "individual" },
      { section: "Sides", name: "Mashed Potatoes with Gravy", price: 2.99, cal: 130, note: "individual" },
      { section: "Sides", name: "Cole Slaw", price: 2.99, cal: 170, veg: true, note: "individual" },
      { section: "Sides", name: "Mac and Cheese", price: 3.29, cal: 170, veg: true, note: "individual" },
      { section: "Sides", name: "Secret Recipe Fries", price: 2.99, cal: 320, veg: true, note: "individual" },

      { section: "Desserts", name: "Chocolate Chunk Cookie", price: 0.99, cal: 190, veg: true },
      { section: "Desserts", name: "Cherry Pie Poppers, 4 pc.", price: 2.49, cal: 290, veg: true },
      { section: "Desserts", name: "Apple Pie Slice", price: 2.79, cal: 290, veg: true },
      { section: "Desserts", name: "Chocolate Chip Cake Slice", price: 3.49, cal: 310, veg: true },
      { section: "Desserts", name: "Lemon Cake Slice", price: 3.49, cal: 300, veg: true },

      { section: "Drinks", name: "Aquafina Bottled Water", price: 2.29, cal: 0, veg: true },
      { section: "Drinks", name: "Unsweetened Tea, medium", price: 2.49, cal: 0, veg: true },
      { section: "Drinks", name: "Sweet Tea, medium", price: 2.49, cal: 140, veg: true },
      { section: "Drinks", name: "Soft Drink, medium", price: 2.49, veg: true, note: "0 to 280 calories" },
      { section: "Drinks", name: "Lemonade, medium", price: 2.79, cal: 180, veg: true },
      { section: "Drinks", name: "Soft Drink, large", price: 2.89, veg: true, note: "0 to 380 calories" },
      { section: "Drinks", name: "Mega Jug", price: 3.29, veg: true, note: "0 to 500 calories" },

      { section: "Kids", name: "Chicken Little Kids Meal", price: 5.29 },
      { section: "Kids", name: "Drumstick Kids Meal", price: 5.29 },
      { section: "Kids", name: "5 pc. Nuggets Kids Meal", price: 5.49 },
      { section: "Kids", name: "2 pc. Tenders Kids Meal", price: 5.49 },
    ],
    combos: [
      { name: "Taste of KFC 2 pc. Deal", price: 4.99, note: "fried chicken, mashed potatoes and a biscuit" },
      { name: "Famous Bowl Combo", price: 6.99 },
      { name: "$7 Box Feast", price: 7.0, note: "1 KFC Snacker, 5 nuggets, fries, a medium drink and a dipping sauce" },
      { name: "Chicken Sandwich Combo", price: 8.49 },
      { name: "3 pc. Tenders Combo", price: 8.69 },
      { name: "2 pc. Chicken Combo", price: 8.89 },
      { name: "$9 Box Feast", price: 9.0, note: "2 KFC Snackers, 5 nuggets, fries, a medium drink and a dipping sauce" },
      { name: "Taste of KFC 4 pc. Deal", price: 10.0, note: "4 pieces of fried chicken, 2 mashed potatoes and gravy and 2 biscuits" },
      { name: "$11 Box Feast", price: 11.0, note: "a crispy Chicken Sandwich, 5 nuggets, fries, a medium drink and two dipping sauces" },
      { name: "3 pc. Chicken Combo", price: 11.19 },
      { name: "Fill Up Box", price: 20.0, note: "fried chicken, nuggets and more for the family" },
      { name: "$20 Taste of KFC Fried Chicken Meal", price: 20.0, note: "fried chicken, 4 sides and biscuits" },
      { name: "$20 Weekday Bucket (8 pc. Tenders Meal)", price: 20.0, note: "8 Original Recipe tenders, 2 large sides, 4 biscuits and 4 dipping sauces; while supplies last, not on third-party delivery apps" },
      { name: "Build-A-Bucket", price: 20.0, note: "8 pieces of dark meat chicken or 8 Original Recipe tenders, 4 sides, 4 dipping sauces and 4 biscuits" },
      { name: "8 pc. Chicken Meal", price: 29.99, note: "8 pieces, 2 large sides and 4 biscuits" },
      { name: "12 pc. Chicken Meal", price: 39.99, note: "12 pieces, 3 large sides and 6 biscuits" },
      { name: "16 pc. Chicken Meal", price: 47.99, note: "16 pieces, 4 large sides and 8 biscuits" },
    ],
    comboNote: "Box Feasts, Taste of KFC deals, the $20 Weekday Bucket and Build-A-Bucket are promotions that change and vary by restaurant. Check the KFC app for your location.",
    budget: [
      {
        title: "About $5",
        spend: "The cheapest full meal",
        picks: [
          { items: ["Famous Bowl"], why: "$5 for mashed potatoes, corn, popcorn chicken, gravy and cheese in one bowl." },
          { items: ["Taste of KFC 2 pc. Deal"], why: "$4.99 for fried chicken, mashed potatoes and a biscuit." },
        ],
      },
      {
        title: "About $7 to $9",
        spend: "A meal with more chicken",
        picks: [
          { items: ["$7 Box Feast"], why: "$7 for a KFC Snacker, 5 nuggets, fries, a medium drink and a sauce." },
          { items: ["3 pc. Tenders Combo"], why: "$8.69 for the three piece tenders combo." },
        ],
      },
      {
        title: "About $20 to $30",
        spend: "Family of four",
        picks: [
          { items: ["Build-A-Bucket"], why: "$20 for 8 pieces of dark meat chicken or 8 tenders, 4 sides, 4 sauces and 4 biscuits, while the deal runs." },
          { items: ["8 pc. Chicken Meal"], why: "$29.99 for 8 pieces, 2 large sides and 4 biscuits." },
        ],
      },
    ],
    alyPicks: [
      { item: "Famous Bowl", reason: "A full, filling meal in one bowl for $5, about 590 calories." },
      { item: "2 Chicken Littles", reason: "Two small sandwiches for $5.29, about 700 calories, one of the most filling orders for the money." },
      { item: "Build-A-Bucket", reason: "$10 less than the 8 piece meal and you get twice as many sides, if you are happy with dark meat." },
      { item: "Sweet Kernel Corn", reason: "The lightest side at about 70 calories." },
    ],
    makeAtHome: [
      { recipe: "creamy-mashed-potatoes", for: "Mashed Potatoes" },
      { recipe: "baked-mac-and-cheese", for: "Mac and Cheese" },
      { recipe: "easy-chicken-pot-pie", for: "A homemade chicken pot pie" },
      { recipe: "air-fryer-potato-wedges", for: "Seasoned potato wedges" },
      { recipe: "air-fryer-chicken-wings", for: "Wings" },
    ],
    hours: [
      "Monday to Thursday: dining room about 10:30 AM to 10 PM, drive thru until about 11 PM.",
      "Friday and Saturday: dining room about 10:30 AM to 11 PM, drive thru until about midnight.",
      "Sunday: about 10:30 AM to 10 PM. Some close earlier.",
      "KFC does not serve breakfast at most US locations. Hours vary, so check before you go.",
    ],
    faqs: [
      { q: "How much is a KFC Famous Bowl?", a: "About $5, or about $6.99 as a combo with a drink." },
      { q: "What is the cheapest meal at KFC?", a: "The Taste of KFC 2 piece deal at $4.99 or the Famous Bowl at about $5, when the deals are available." },
      { q: "How much is a KFC 8 piece bucket?", a: "About $21.99 for chicken only, or about $29.99 as a meal with 2 large sides and 4 biscuits." },
      { q: "What is the lowest calorie side at KFC?", a: "Sweet Kernel Corn at about 70 calories, then mashed potatoes without gravy at about 110." },
      { q: "Does KFC serve breakfast?", a: "Most US KFC locations open around 10:30 AM and do not serve breakfast." },
    ],
  },
  {
    slug: "five-guys",
    name: "Five Guys",
    tagline: "Five Guys menu with prices and calories, how to order a Little burger to save money, all 15 free toppings and what to share.",
    checked: "November 2026",
    valueMode: "calories",
    nutritionSource: { label: "Five Guys nutrition information", url: "https://www.fiveguys.com/fans/nutrition-allergen" },
    nutritionNote: "Calories are approximate, compiled in November 2026 from published nutrition, and are for the item before toppings. Use Five Guys nutrition information for exact figures.",
    intro: [
      "Five Guys keeps it simple: burgers, hot dogs, a few sandwiches, fresh cut fries and milkshakes. Every burger is made to order with your choice of 15 toppings, and every topping is free.",
      "It is not the cheapest burger in town, so how you order matters. A regular burger has two patties, a Little burger has one, and a regular order of fries is easily enough for two. Below are the best ways to order on a budget and the full menu with prices.",
    ],
    sections: ["Burgers", "Hot dogs", "Sandwiches", "Sides", "Desserts", "Drinks"],
    items: [
      { section: "Burgers", name: "Little Hamburger", price: 7.59, cal: 480, note: "one patty" },
      { section: "Burgers", name: "Little Cheeseburger", price: 8.69, cal: 550, note: "one patty" },
      { section: "Burgers", name: "Hamburger", price: 10.99, cal: 700, note: "two patties" },
      { section: "Burgers", name: "Cheeseburger", price: 12.09, cal: 840, note: "two patties" },

      { section: "Hot dogs", name: "Hot Dog", price: 6.99, cal: 520, note: "all beef" },
      { section: "Hot dogs", name: "Cheese Dog", price: 7.69, cal: 590, note: "all beef" },

      { section: "Sandwiches", name: "Veggie Sandwich", price: 5.49, cal: 280, veg: true },
      { section: "Sandwiches", name: "Grilled Cheese", price: 5.79, cal: 470, veg: true },
      { section: "Sandwiches", name: "Cheese Veggie Sandwich", price: 6.19, cal: 350, veg: true },

      { section: "Sides", name: "Little Fries", price: 5.79, cal: 530, veg: true, note: "Five Guys or Cajun style" },
      { section: "Sides", name: "Regular Fries", price: 7.49, cal: 950, veg: true, note: "Five Guys or Cajun style" },
      { section: "Sides", name: "Large Fries", price: 8.99, cal: 1310, veg: true, note: "Five Guys or Cajun style" },

      { section: "Desserts", name: "Milkshake", price: 6.99, veg: true, note: "free mix-ins, 670 to 1,100 calories; a blackberry mix-in made with Oregon Marion blackberries is on the menu for a limited time" },

      { section: "Drinks", name: "Bottled Water", price: 3.11, cal: 0, veg: true },
      { section: "Drinks", name: "Regular Fountain Drink", price: 3.49, veg: true, note: "free refills, 0 to 400 calories" },
      { section: "Drinks", name: "Large Fountain Drink", price: 3.99, veg: true, note: "0 to 500 calories" },
    ],
    combos: [],
    comboNote: "",
    budget: [
      {
        title: "About $7",
        spend: "A cheap lunch",
        picks: [
          { items: ["Hot Dog"], why: "$6.99 for a split and grilled all beef hot dog with free toppings." },
          { items: ["Veggie Sandwich"], why: "$5.49 for grilled onions, mushrooms, peppers and fresh toppings on a bun, the cheapest item on the menu." },
        ],
      },
      {
        title: "About $15",
        spend: "Burger and fries for one",
        picks: [
          { items: ["Little Cheeseburger", "Little Fries"], why: "$14.48 for a one patty cheeseburger and fries. Plenty for most people." },
        ],
      },
      {
        title: "About $35",
        spend: "Two people",
        picks: [
          { items: ["Cheeseburger", "Little Cheeseburger", "Regular Fries", "Regular Fountain Drink", "Regular Fountain Drink"], why: "$35.25 for two burgers, one regular fries to share and two drinks with free refills." },
        ],
      },
    ],
    alyPicks: [
      { item: "Little Cheeseburger", reason: "One patty instead of two for $3.40 less than the regular, and still a full meal." },
      { item: "Regular Fries", reason: "One regular order is enough for two people, so you rarely need two." },
      { item: "Little Hamburger", reason: "Ask for it All the Way: mayo, lettuce, pickles, tomatoes, grilled onions, grilled mushrooms, ketchup and mustard, all free." },
      { item: "Veggie Sandwich", reason: "The lightest item at about 280 calories before sauces, and the cheapest at $5.49." },
    ],
    makeAtHome: [
      { recipe: "copycat-five-guys-cajun-fries", for: "Cajun Fries" },
      { recipe: "air-fryer-burgers", for: "A juicy burger at home" },
      { recipe: "copycat-burger-king-whopper", for: "A classic burger with all the toppings" },
    ],
    hours: [
      "Sunday to Thursday: about 11 AM to 10 PM.",
      "Friday and Saturday: about 11 AM to 10 or 11 PM.",
      "The full menu is served all day. There is no breakfast menu.",
      "Hours vary by location, so check before you go.",
    ],
    faqs: [
      { q: "What is the difference between a Little and a regular burger at Five Guys?", a: "A regular burger has two patties and a Little burger has one. The Little Hamburger is about $7.59 and the regular Hamburger about $10.99." },
      { q: "Are Five Guys toppings free?", a: "Yes. All 15 toppings are free, including grilled onions, grilled mushrooms, jalapeños and every sauce." },
      { q: "What does All the Way mean at Five Guys?", a: "Mayo, lettuce, pickles, tomatoes, grilled onions, grilled mushrooms, ketchup and mustard." },
      { q: "How big are Five Guys fries?", a: "Large. A Little Fries is about 530 calories and a Regular about 950, so a regular order is easily enough to share." },
      { q: "What is the cheapest thing at Five Guys?", a: "The Veggie Sandwich at about $5.49, followed by the Grilled Cheese at about $5.79." },
    ],
  },
  {
    slug: "burger-king",
    name: "Burger King",
    tagline: "Burger King menu with prices and calories: the Whopper line, chicken, nuggets, breakfast, value deals and the best meal for your money.",
    checked: "November 2026",
    valueMode: "calories",
    nutritionSource: { label: "Burger King nutrition information", url: "https://www.bk.com/nutrition-explorer" },
    nutritionNote: "Calories are approximate, compiled in November 2026 from published nutrition. Meal prices include a medium side and drink. Use Burger King's nutrition explorer for exact figures.",
    intro: [
      "Burger King is the home of the flame-grilled Whopper, but the best value is often on the value list: $5 Duos, the $5 Your Way Meal and cheap burgers like the Rodeo Burger.",
      "Below are the cheapest full meals, the items that give you the most food for your money, lighter picks, breakfast and the full menu with prices.",
    ],
    sections: ["Burgers", "Whoppers", "Chicken", "Nuggets and Chicken Fries", "Fish", "Breakfast", "Sides", "Desserts", "Drinks", "Kids"],
    items: [
      { section: "Burgers", name: "Hamburger", price: 2.89, cal: 250 },
      { section: "Burgers", name: "Rodeo Burger", price: 3.29, cal: 320, note: "onion rings and BBQ sauce" },
      { section: "Burgers", name: "Cheeseburger", price: 3.39, cal: 300 },
      { section: "Burgers", name: "Rodeo Cheeseburger", price: 3.79, cal: 370 },
      { section: "Burgers", name: "Double Cheeseburger", price: 4.69, cal: 450 },
      { section: "Burgers", name: "Rodeo Double Cheeseburger", price: 5.19, cal: 520 },

      { section: "Whoppers", name: "Whopper Jr.", price: 4.49, cal: 330 },
      { section: "Whoppers", name: "Whopper", price: 7.59, cal: 670 },
      { section: "Whoppers", name: "Impossible Whopper", price: 7.69, cal: 630, note: "plant-based patty" },
      { section: "Whoppers", name: "Double Whopper", price: 11.09, cal: 900 },
      { section: "Whoppers", name: "Texas Double Whopper", price: 12.49, cal: 1060 },
      { section: "Whoppers", name: "Triple Whopper", price: 14.59, cal: 1130 },

      { section: "Chicken", name: "Chicken Jr.", price: 3.19, cal: 450 },
      { section: "Chicken", name: "Royal Crispy Wrap", price: 3.89, cal: 380 },
      { section: "Chicken", name: "Spicy Royal Crispy Wrap", price: 3.89, cal: 390 },
      { section: "Chicken", name: "Honey Mustard Royal Crispy Wrap", price: 3.89, cal: 390 },
      { section: "Chicken", name: "Original Chicken Sandwich", price: 7.09, cal: 660 },
      { section: "Chicken", name: "Royal Crispy Chicken", price: 7.39, cal: 630 },
      { section: "Chicken", name: "Spicy Royal Crispy Chicken", price: 7.99, cal: 680 },

      { section: "Nuggets and Chicken Fries", name: "4 pc. Crown Nuggets", price: 2.59, cal: 170 },
      { section: "Nuggets and Chicken Fries", name: "4 pc. Chicken Fries", price: 2.89, cal: 230 },
      { section: "Nuggets and Chicken Fries", name: "8 pc. Crown Nuggets", price: 4.59, cal: 340 },
      { section: "Nuggets and Chicken Fries", name: "8 pc. Chicken Fries", price: 5.19, cal: 460 },
      { section: "Nuggets and Chicken Fries", name: "12 pc. Chicken Fries", price: 6.49, cal: 690 },
      { section: "Nuggets and Chicken Fries", name: "16 pc. Crown Nuggets", price: 9.09, cal: 680 },

      { section: "Fish", name: "Big Fish", price: 7.09, cal: 510 },

      { section: "Breakfast", name: "Hash Browns, small", price: 1.79, cal: 250, veg: true },
      { section: "Breakfast", name: "French Toast Sticks, 3 pc.", price: 1.99, cal: 230, veg: true },
      { section: "Breakfast", name: "French Toast Sticks, 5 pc.", price: 2.99, cal: 380, veg: true },
      { section: "Breakfast", name: "Maple Flavour Oatmeal", price: 2.99, cal: 270, veg: true },

      { section: "Sides", name: "Mott's Applesauce", price: 2.09, cal: 50, veg: true },
      { section: "Sides", name: "French Fries, medium", price: 4.29, cal: 380, veg: true },
      { section: "Sides", name: "Onion Rings, medium", price: 4.29, cal: 410, veg: true },
      { section: "Sides", name: "Have-sies", price: 4.29, cal: 400, veg: true, note: "half fries, half onion rings" },
      { section: "Sides", name: "Mozzarella Fries", price: 5.49, cal: 520, veg: true },

      { section: "Desserts", name: "Chocolate Chip Cookies", price: 1.09, cal: 170, veg: true },
      { section: "Desserts", name: "Soft Serve Cup", price: 1.99, cal: 180, veg: true },
      { section: "Desserts", name: "Hershey's Sundae", price: 2.59, cal: 280, veg: true },
      { section: "Desserts", name: "Oreo Sundae", price: 2.99, cal: 310, veg: true },
      { section: "Desserts", name: "Hershey's Sundae Pie", price: 3.49, cal: 300, veg: true },
      { section: "Desserts", name: "Vanilla, Chocolate or Strawberry Shake", price: 5.19, veg: true, note: "560 to 620 calories" },
      { section: "Desserts", name: "Oreo Shake", price: 5.49, cal: 680, veg: true },

      { section: "Drinks", name: "Brewed Coffee", price: 2.39, cal: 0, veg: true },
      { section: "Drinks", name: "Pure Life Bottled Water", price: 2.89, cal: 0, veg: true },
      { section: "Drinks", name: "Coke Freezee King", price: 2.89, cal: 230, veg: true },
      { section: "Drinks", name: "Iced Coffee", price: 2.99, cal: 170, veg: true },
      { section: "Drinks", name: "Simply Orange Juice", price: 3.19, cal: 160, veg: true },
      { section: "Drinks", name: "Soft Drink, medium", price: 3.69, veg: true, note: "0 to 250 calories" },
      { section: "Drinks", name: "Signature Strawberry Lemonade", price: 3.79, cal: 250, veg: true },

      { section: "Kids", name: "Hamburger King Jr. Meal", price: 4.79, note: "about 500 calories" },
      { section: "Kids", name: "Cheeseburger King Jr. Meal", price: 4.79, note: "about 550 calories" },
      { section: "Kids", name: "4 pc. Crown Nuggets King Jr. Meal", price: 4.79, note: "about 420 calories" },
    ],
    combos: [
      { name: "$5 Your Way Meal", price: 5.0, note: "Whopper Jr., 4 nuggets, small fries and a small drink" },
      { name: "$5 Duos", price: 5.0, note: "any two items from a rotating value list" },
      { name: "$7 Trio", price: 7.0, note: "any three items from the value list" },
      { name: "Chicken Jr. Meal", price: 7.79 },
      { name: "8 pc. Crown Nuggets Meal", price: 8.29 },
      { name: "Whopper Jr. Meal", price: 8.49 },
      { name: "Big Fish Meal", price: 10.99 },
      { name: "Original Chicken Sandwich Meal", price: 10.99 },
      { name: "Royal Crispy Chicken Meal", price: 11.29 },
      { name: "Whopper Meal", price: 11.49 },
      { name: "Impossible Whopper Meal", price: 11.59 },
      { name: "Double Whopper Meal", price: 14.99 },
      { name: "Triple Whopper Meal", price: 18.49 },
    ],
    comboNote: "Meals come with a medium side and a medium drink. Value deals rotate and vary by restaurant; Royal Perks members get extra offers in the app. For the holidays, participating restaurants also have the limited-time Peanuts Inspired King Jr. Meal while supplies last: a Hamburger, Cheeseburger or 4 piece nuggets with applesauce or fries, milk or apple juice and a Peanuts holiday toy, in a Snoopy Doghouse Box.",
    budget: [
      {
        title: "About $5",
        spend: "The cheapest full meal",
        picks: [
          { items: ["$5 Your Way Meal"], why: "$5 for a Whopper Jr., 4 nuggets, small fries and a small drink." },
          { items: ["Rodeo Burger", "Chicken Jr."], why: "$6.48 for two filling sandwiches from the cheap menu." },
        ],
      },
      {
        title: "About $11",
        spend: "The classic meal",
        picks: [
          { items: ["Whopper Meal"], why: "$11.49 for the Whopper with medium fries and a drink." },
          { items: ["Royal Crispy Chicken Meal"], why: "$11.29 for the crispy chicken sandwich meal." },
        ],
      },
      {
        title: "About $42",
        spend: "Family of four",
        picks: [
          { items: ["Whopper Meal", "Whopper Meal", "Hamburger King Jr. Meal", "Hamburger King Jr. Meal", "16 pc. Crown Nuggets"], why: "$41.65 for two Whopper meals, two kids meals and 16 nuggets to share." },
        ],
      },
    ],
    alyPicks: [
      { item: "$5 Your Way Meal", reason: "A burger, nuggets, fries and a drink for $5, the best deal on the menu while it runs." },
      { item: "Rodeo Burger", reason: "Onion rings and BBQ sauce on a burger for $3.29, one of the cheapest ways to fill up." },
      { item: "Royal Crispy Wrap", reason: "A lighter chicken option at about 380 calories for $3.89." },
      { item: "Whopper", reason: "The flame-grilled classic. Ask for light mayo or no mayo if you want a lighter burger." },
    ],
    makeAtHome: [
      { recipe: "copycat-burger-king-whopper", for: "Whopper" },
      { recipe: "copycat-five-guys-cajun-fries", for: "Crispy fries" },
      { recipe: "chewy-chocolate-chip-cookies", for: "Chocolate Chip Cookies" },
    ],
    hours: [
      "Breakfast: about 6 AM to 10:30 AM on weekdays and until 11 AM on weekends.",
      "Lunch and dinner menu: from 10:30 AM until close.",
      "Dining room usually 6 AM to 10 PM; drive thru often until midnight. Some locations are open 24 hours.",
      "Hours vary by location, so check before you go.",
    ],
    faqs: [
      { q: "How much is a Whopper?", a: "About $7.59 on its own or about $11.49 as a meal with medium fries and a drink." },
      { q: "What is the $5 Your Way Meal at Burger King?", a: "A Whopper Jr., 4 piece nuggets, small fries and a small drink for $5, while the deal runs." },
      { q: "What time does Burger King stop serving breakfast?", a: "Usually 10:30 AM on weekdays and 11 AM on weekends." },
      { q: "What is the cheapest item at Burger King?", a: "Chocolate chip cookies at about $1.09. The cheapest burger is the Hamburger at about $2.89." },
      { q: "What is the lowest calorie sandwich at Burger King?", a: "The Hamburger at about 250 calories, then the Cheeseburger at about 300 and the Whopper Jr. at about 330." },
    ],
  },
];

export const getMenu = (slug: string) => menus.find((m) => m.slug === slug);

export const priceOf = (m: ChainMenu, names: string[]) =>
  names.reduce((sum, n) => sum + (m.items.find((i) => i.name === n)?.price ?? m.combos.find((c) => c.name === n)?.price ?? 0), 0);

const notMains = new Set(["Sides", "Treats", "Drinks", "Desserts", "Sweets", "Frosty and desserts", "Nachos and sides", "Appetizers", "Drinks and desserts", "Hot coffee and espresso", "Cold coffee", "Frappuccino", "Tea, refreshers and hot chocolate", "Bakery", "Kids"]);
export const isMain = (i: MenuItem) => !notMains.has(i.section);
export const modeOf = (m: ChainMenu) => m.valueMode ?? "protein";

/** Best value mains: protein per dollar, or calories per dollar when protein data is not available. */
export function proteinValue(m: ChainMenu, limit = 6) {
  const mode = modeOf(m);
  return m.items
    .filter((i) => isMain(i) && (mode === "protein" ? i.protein : i.cal && i.section !== "Breakfast"))
    .map((i) => ({ ...i, perDollar: ((mode === "protein" ? i.protein : i.cal) as number) / i.price }))
    .sort((a, b) => b.perDollar - a.perDollar)
    .slice(0, limit);
}

export function lighterPicks(m: ChainMenu, limit = 5) {
  const mode = modeOf(m);
  return m.items
    .filter((i) => isMain(i) && i.cal !== undefined && i.cal <= 400 && (mode === "protein" ? (i.protein ?? 0) >= 25 : i.cal >= 150 && i.section !== "Breakfast"))
    .sort((a, b) => (a.cal as number) - (b.cal as number))
    .slice(0, limit);
}

export const money = (n: number) => `$${n.toFixed(2)}`;
