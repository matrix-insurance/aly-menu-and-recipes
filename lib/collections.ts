export type Collection = {
  slug: string;
  title: string;
  seoTitle: string;
  description: string;
  intro: string[];
  /** Recipe slugs in menu order, grouped by course. */
  groups: { title: string; recipes: string[] }[];
  /** Optional make-ahead plan shown on the page. */
  plan?: { when: string; tasks: string[] }[];
  /** Show the homepage feature between these dates (YYYY-MM-DD). */
  featureFrom?: string;
  featureUntil?: string;
};

export const collections: Collection[] = [
  {
    slug: "thanksgiving-recipes",
    title: "Easy Thanksgiving Recipes",
    seoTitle: "Easy Thanksgiving Recipes 2026: Full Menu and Make-Ahead Plan",
    description:
      "12 easy Thanksgiving recipes for a complete menu: roast turkey with gravy, classic sides, dinner rolls, soup, pumpkin pie and apple pie, plus a day-by-day make-ahead plan.",
    intro: [
      "Thanksgiving dinner is easier when you plan the menu and cook a few dishes ahead. Here is a full, classic menu that serves 8 to 12 people, with every recipe written step by step.",
      "Thanksgiving is on Thursday, November 26, 2026. Use the make-ahead plan below so that on the day you only roast the turkey, make gravy and reheat the sides.",
    ],
    groups: [
      { title: "The main", recipes: ["easy-roast-turkey"] },
      { title: "Sides", recipes: ["creamy-mashed-potatoes", "maple-mashed-sweet-potatoes", "classic-green-bean-casserole", "air-fryer-brussels-sprouts", "homemade-cranberry-sauce", "soft-dinner-rolls"] },
      { title: "To start", recipes: ["butternut-squash-soup", "spinach-artichoke-dip"] },
      { title: "Desserts and drinks", recipes: ["easy-pumpkin-pie", "classic-apple-pie", "homemade-hot-chocolate"] },
    ],
    plan: [
      { when: "1 week before", tasks: ["Order a halal turkey if you need one, and buy a 12 to 14 lb bird for 10 to 12 people.", "Make the cranberry sauce and refrigerate it (keeps up to 10 days).", "Bake the dinner rolls and freeze them."] },
      { when: "Sunday before", tasks: ["Move a frozen 12 to 14 lb turkey to the fridge to thaw (allow about 24 hours per 4 to 5 lb)."] },
      { when: "Tuesday", tasks: ["Make the mashed potatoes, the mashed sweet potatoes and the butternut squash soup and refrigerate.", "Mix the spinach artichoke dip and refrigerate it unbaked."] },
      { when: "Wednesday", tasks: ["Bake the pumpkin pie and the apple pie.", "Move the frozen dinner rolls to the counter to thaw.", "Assemble the green bean casserole without the onion topping.", "Make the herb butter for the turkey."] },
      { when: "Thanksgiving Day", tasks: ["Roast the turkey (about 3 to 3 3/4 hours for 12 to 14 lb at 325°F).", "While the turkey rests 30 minutes, bake the green bean casserole, air fry the Brussels sprouts, reheat the potatoes and soup, and warm the rolls.", "Make the gravy from the pan drippings and serve."] },
    ],
    featureFrom: "2026-10-15",
    featureUntil: "2026-11-27",
  },
];

export const getCollection = (slug: string) => collections.find((c) => c.slug === slug);

export function activeCollection(today = new Date().toISOString().slice(0, 10)) {
  return collections.find((c) => c.featureFrom && c.featureUntil && c.featureFrom <= today && today <= c.featureUntil);
}
