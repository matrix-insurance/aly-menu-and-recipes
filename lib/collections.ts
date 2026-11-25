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
      "21 easy Thanksgiving recipes for a complete menu: roast turkey with gravy, stuffing, classic and healthy sides, cornbread and rolls, soup, pumpkin, sweet potato, apple and pecan pie, plus a day-by-day make-ahead plan.",
    intro: [
      "Thanksgiving dinner is easier when you plan the menu and cook a few dishes ahead. Here is a full, classic menu that serves 8 to 12 people, with every recipe written step by step.",
      "Thanksgiving is on Thursday, November 26, 2026. Use the make-ahead plan below so that on the day you only roast the turkey, make gravy and reheat the sides.",
    ],
    groups: [
      { title: "The main", recipes: ["easy-roast-turkey"] },
      { title: "Sides", recipes: ["bread-stuffing-with-ground-beef", "creamy-mashed-potatoes", "maple-mashed-sweet-potatoes", "honey-cinnamon-roasted-sweet-potatoes", "cheesy-potato-spinach-casserole", "roasted-squash-feta-cranberries", "roasted-parmesan-cauliflower", "classic-green-bean-casserole", "garlic-green-beans", "air-fryer-brussels-sprouts", "homemade-cranberry-sauce", "soft-dinner-rolls", "buttermilk-cornbread"] },
      { title: "To start", recipes: ["butternut-squash-soup", "spinach-artichoke-dip", "cheesy-garlic-stuffed-mushrooms", "classic-deviled-eggs"] },
      { title: "Desserts and drinks", recipes: ["easy-pumpkin-pie", "southern-sweet-potato-pie", "classic-apple-pie", "classic-pecan-pie", "homemade-hot-chocolate"] },
    ],
    plan: [
      { when: "1 week before", tasks: ["Order a halal turkey if you need one, and buy a 12 to 14 lb bird for 10 to 12 people.", "Make the cranberry sauce and refrigerate it (keeps up to 10 days).", "Bake the dinner rolls and freeze them."] },
      { when: "Sunday before", tasks: ["Move a frozen 12 to 14 lb turkey to the fridge to thaw (allow about 24 hours per 4 to 5 lb)."] },
      { when: "Tuesday", tasks: ["Make the mashed potatoes, the mashed sweet potatoes and the butternut squash soup and refrigerate.", "Mix the spinach artichoke dip and refrigerate it unbaked."] },
      { when: "Wednesday", tasks: ["Bake the pumpkin, sweet potato, apple and pecan pies.", "Move the frozen dinner rolls to the counter to thaw.", "Assemble the green bean casserole without the onion topping, the stuffing and the potato casserole, and refrigerate them.", "Fill the stuffed mushrooms and refrigerate them unbaked.", "Make the herb butter for the turkey."] },
      { when: "Thanksgiving Day", tasks: ["Roast the turkey (about 3 to 3 3/4 hours for 12 to 14 lb at 325°F).", "While the turkey rests 30 minutes, bake the stuffing, the potato casserole and the green bean casserole, roast the sweet potatoes, air fry the Brussels sprouts, reheat the potatoes and soup, and warm the rolls.", "Make the gravy from the pan drippings and serve."] },
    ],
    featureFrom: "2026-10-15",
    featureUntil: "2026-11-27",
  },
  {
    slug: "christmas-recipes",
    title: "Easy Christmas Recipes",
    seoTitle: "Easy Christmas Recipes 2026: Dinner, Breakfast, Cookies and Make-Ahead Plan",
    description:
      "Easy Christmas recipes for the whole holiday: a garlic herb roast beef or roast turkey dinner with classic sides, a make-ahead Christmas morning breakfast, cookies and hot chocolate.",
    intro: [
      "Christmas is easier when most of the cooking happens before the day. Here is a full holiday menu, from a make-ahead Christmas morning breakfast to a roast dinner with sides and a tray of homemade cookies.",
      "Christmas Day 2026 falls on a Friday. Use the plan below to bake cookies early in the week, prep breakfast on Christmas Eve and keep the day itself relaxed.",
    ],
    groups: [
      { title: "Christmas morning", recipes: ["overnight-french-toast-casserole", "homemade-cinnamon-rolls", "cranberry-orange-scones"] },
      { title: "The main", recipes: ["garlic-herb-roast-beef", "easy-roast-turkey", "lemon-herb-roast-chicken", "spinach-stuffed-chicken-breast", "classic-beef-lasagna"] },
      { title: "Sides", recipes: ["creamy-mashed-potatoes", "honey-roasted-carrots", "air-fryer-brussels-sprouts", "classic-green-bean-casserole", "garlic-green-beans", "soft-dinner-rolls"] },
      { title: "Cookies, desserts and drinks", recipes: ["christmas-sugar-cookies", "soft-gingerbread-cookies", "red-velvet-crinkle-cookies", "coconut-jam-thumbprint-cookies", "chocolate-cashew-fudge", "classic-apple-pie", "classic-pecan-pie", "homemade-hot-chocolate"] },
    ],
    plan: [
      { when: "1 to 2 weeks before", tasks: ["Order your roast or a halal turkey.", "Make the sugar cookie, gingerbread and red velvet crinkle doughs and freeze them.", "Bake the dinner rolls and freeze them."] },
      { when: "Weekend before", tasks: ["Bake and decorate the cookies; royal icing needs 6 to 8 hours to set.", "If roasting a frozen turkey, check the thawing time with the turkey calculator and move it to the fridge in time."] },
      { when: "Wednesday, December 23", tasks: ["Make the mashed potatoes and refrigerate.", "Peel and cut the carrots and trim the Brussels sprouts.", "Assemble the green bean casserole without the onion topping."] },
      { when: "Christmas Eve", tasks: ["Assemble the French toast casserole or shape the cinnamon rolls and refrigerate overnight.", "Bake the apple pie.", "Season the roast beef and refrigerate it uncovered.", "Thaw the dinner rolls on the counter."] },
      { when: "Christmas Day", tasks: ["Bake breakfast while the coffee brews.", "Roast the beef (about 1 1/4 hours for 3 lb) or the turkey, and rest it.", "While the meat rests, roast the carrots, air fry the sprouts, bake the casserole and reheat the potatoes and rolls.", "Make hot chocolate for dessert with the cookies."] },
    ],
    featureFrom: "2026-11-28",
    featureUntil: "2026-12-25",
  },
];

export const getCollection = (slug: string) => collections.find((c) => c.slug === slug);

export function activeCollection(today = new Date().toISOString().slice(0, 10)) {
  return collections.find((c) => c.featureFrom && c.featureUntil && c.featureFrom <= today && today <= c.featureUntil);
}
