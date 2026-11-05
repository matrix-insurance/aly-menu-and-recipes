export type Category = {
  slug: string;
  name: string;
  icon: string;
  color: string;
  short: string;
  intro: string;
  /** Pinterest board name for this category (created automatically by bulk upload). */
  board: string;
};

export const categories: Category[] = [
  {
    slug: "breakfast",
    name: "Breakfast",
    board: "Easy Breakfast Recipes",
    icon: "🥞",
    color: "#F6D7A7",
    short: "Pancakes, eggs, waffles and make-ahead mornings.",
    intro:
      "Start the day right with fluffy pancakes, egg bakes, overnight oats and quick breakfasts you can make ahead on Sunday and enjoy all week.",
  },
  {
    slug: "chicken",
    name: "Chicken Recipes",
    board: "Easy Chicken Recipes",
    icon: "🍗",
    color: "#F4C6A5",
    short: "Juicy weeknight chicken, baked, grilled and fried.",
    intro:
      "Chicken is the most cooked protein in American kitchens for a reason. Here you will find tender breasts, crispy thighs, wings and whole roast chicken with clear temperatures and timings.",
  },
  {
    slug: "beef",
    name: "Beef Recipes",
    board: "Easy Beef Recipes",
    icon: "🥩",
    color: "#E8B4A0",
    short: "Burgers, steaks, roasts and ground beef dinners.",
    intro:
      "From a perfect pan-seared steak to budget ground beef dinners, these beef recipes cover the cuts most people actually buy at the store.",
  },
  {
    slug: "seafood",
    name: "Fish & Seafood",
    board: "Fish and Seafood Recipes",
    icon: "🍤",
    color: "#BFD9E6",
    short: "Salmon, shrimp and easy fish dinners.",
    intro:
      "Seafood cooks fast, which makes it perfect for busy nights. Salmon, shrimp, tilapia and cod recipes with tips to keep fish moist every time.",
  },
  {
    slug: "pasta",
    name: "Pasta & Noodles",
    board: "Easy Pasta Recipes",
    icon: "🍝",
    color: "#F3E1A6",
    short: "Creamy, cheesy and tomato pasta favorites.",
    intro:
      "Comfort in a bowl. Baked pastas, creamy one-pot dinners, classic red sauces and noodle dishes from around the world.",
  },
  {
    slug: "soups-stews",
    name: "Soups & Stews",
    board: "Soup and Stew Recipes",
    icon: "🍲",
    color: "#E9C9A0",
    short: "Hearty soups, chili and slow-simmered stews.",
    intro:
      "Warm, filling and freezer friendly. Chili, chicken noodle, creamy potato soup and slow-simmered stews for cold days.",
  },
  {
    slug: "salads",
    name: "Salads & Bowls",
    board: "Healthy Salad Recipes",
    icon: "🥗",
    color: "#CFE3B5",
    short: "Fresh salads, grain bowls and homemade dressings.",
    intro:
      "Salads that actually fill you up. Pasta salads, grain bowls, side salads and homemade dressings that beat the bottle.",
  },
  {
    slug: "air-fryer",
    name: "Air Fryer Recipes",
    board: "Air Fryer Recipes",
    icon: "🌀",
    color: "#D6D3EC",
    short: "Crispy results with less oil and less time.",
    intro:
      "Get crispy results with a fraction of the oil. Every air fryer recipe lists the exact temperature, time and when to flip.",
  },
  {
    slug: "slow-cooker-instant-pot",
    name: "Slow Cooker & Instant Pot",
    board: "Slow Cooker and Instant Pot Recipes",
    icon: "⏲️",
    color: "#D9CBB8",
    short: "Set it and forget it dinners.",
    intro:
      "Hands-off cooking for busy families. Each recipe includes slow cooker and pressure cooker timing where both work.",
  },
  {
    slug: "copycat-recipes",
    name: "Copycat Restaurant Recipes",
    board: "Copycat Restaurant Recipes",
    icon: "🍔",
    color: "#F2B8A2",
    short: "Make your restaurant favorites at home.",
    intro:
      "Love a restaurant dish? Recreate famous sauces, sides and mains at home for less, with ingredients from any grocery store.",
  },
  {
    slug: "vegetarian",
    name: "Vegetarian",
    board: "Easy Vegetarian Recipes",
    icon: "🥦",
    color: "#C7E0C1",
    short: "Meatless mains and veggie-packed sides.",
    intro:
      "Satisfying meatless meals that even meat lovers enjoy. Beans, lentils, tofu, eggs and vegetables front and center.",
  },
  {
    slug: "appetizers-snacks",
    name: "Appetizers & Snacks",
    board: "Party Appetizers and Snacks",
    icon: "🧀",
    color: "#F5DE9C",
    short: "Party dips, finger foods and game day bites.",
    intro:
      "Dips, sliders, finger foods and snacks for game day, parties and holidays.",
  },
  {
    slug: "desserts",
    name: "Desserts",
    board: "Easy Dessert Recipes",
    icon: "🍰",
    color: "#F3C9D3",
    short: "Cakes, cookies, pies and no-bake treats.",
    intro:
      "Cookies, cakes, pies and no-bake treats with weights and cup measurements so they turn out right the first time.",
  },
  {
    slug: "baking-bread",
    name: "Baking & Bread",
    board: "Baking and Bread Recipes",
    icon: "🍞",
    color: "#E7D2AE",
    short: "Breads, rolls, muffins and quick breads.",
    intro:
      "Homemade bread is easier than you think. Sandwich loaves, dinner rolls, banana bread and muffins step by step.",
  },
  {
    slug: "drinks-smoothies",
    name: "Drinks & Smoothies",
    board: "Smoothies and Drinks",
    icon: "🥤",
    color: "#BEE0DA",
    short: "Smoothies, lemonades and coffee shop drinks.",
    intro:
      "Smoothies, lemonades, iced coffee and coffee shop copycat drinks you can make in a few minutes.",
  },
  {
    slug: "holiday",
    name: "Holiday Recipes",
    board: "Holiday Recipes",
    icon: "🦃",
    color: "#E6C2A8",
    short: "Thanksgiving, Christmas and celebration menus.",
    intro:
      "Plan your holiday table with turkey, sides, desserts and make-ahead tips for Thanksgiving, Christmas, Easter and the Fourth of July.",
  },
];

export function getCategory(slug: string) {
  return categories.find((c) => c.slug === slug);
}
