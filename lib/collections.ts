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
      "23 easy Thanksgiving recipes for a complete menu: roast turkey with gravy, stuffing, classic and healthy sides, cornbread and rolls, soup, pumpkin, sweet potato, apple and pecan pie, plus a day-by-day make-ahead plan.",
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
      "Easy Christmas recipes for the whole holiday: party appetizers, a garlic herb roast beef or roast turkey dinner with classic sides, a make-ahead Christmas morning breakfast, cookies, hot chocolate, alcohol-free eggnog and a sparkling cranberry mocktail.",
    intro: [
      "Christmas is easier when most of the cooking happens before the day. Here is a full holiday menu, from a make-ahead Christmas morning breakfast to a roast dinner with sides and a tray of homemade cookies.",
      "Christmas Day 2026 falls on a Friday. Use the plan below to bake cookies early in the week, prep breakfast on Christmas Eve and keep the day itself relaxed.",
    ],
    groups: [
      { title: "Christmas morning", recipes: ["overnight-french-toast-casserole", "french-toast-blueberry-compote", "homemade-cinnamon-rolls", "cranberry-orange-scones", "easy-homemade-waffles", "eggs-benedict-smoked-salmon", "mushroom-cheese-frittata", "lemon-cream-crepes"] },
      { title: "To start", recipes: ["baked-brie-honey-cashews", "crispy-shrimp-cocktail-cups", "lemon-garlic-butter-shrimp", "classic-tomato-bruschetta", "burrata-caprese-salad", "spinach-feta-puff-pastry-pie", "creamy-mushroom-soup", "french-onion-soup", "spinach-artichoke-dip", "cheesy-garlic-stuffed-mushrooms"] },
      { title: "The main", recipes: ["garlic-herb-roast-beef", "pan-seared-ribeye-steak-garlic-butter", "easy-roast-turkey", "salmon-wellington", "shredded-beef-puff-pastry-pies", "garlic-butter-lobster-tails", "lemon-herb-roast-chicken", "chicken-biryani", "spinach-stuffed-chicken-breast", "classic-beef-lasagna", "eggplant-lasagna"] },
      { title: "Sides", recipes: ["creamy-mashed-potatoes", "honey-roasted-carrots", "air-fryer-brussels-sprouts", "classic-green-bean-casserole", "garlic-green-beans", "soft-dinner-rolls", "garlic-parmesan-pull-apart-bread", "rosemary-focaccia", "kale-pomegranate-walnut-salad"] },
      { title: "Cookies, desserts and drinks", recipes: ["christmas-sugar-cookies", "soft-gingerbread-cookies", "red-velvet-crinkle-cookies", "coconut-jam-thumbprint-cookies", "chocolate-cashew-fudge", "easy-chocolate-truffles", "white-chocolate-cranberry-pistachio-bark", "lemon-posset", "easy-tiramisu", "instant-pot-rice-pudding", "classic-apple-pie", "classic-pecan-pie", "homemade-hot-chocolate", "homemade-eggnog", "sparkling-cranberry-mocktail"] },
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
  {
    slug: "christmas-side-dishes",
    title: "18 Easy Christmas Side Dishes",
    seoTitle: "18 Easy Christmas Side Dishes (Make-Ahead Holiday Sides for a Crowd)",
    description:
      "18 easy Christmas side dishes: creamy and crispy potatoes, sweet potatoes, casseroles, stuffing, roasted vegetables, cranberry sauce, rolls, cornbread and salads. Most can be made ahead.",
    intro: [
      "The main dish gets the attention, but the sides are what fill the plate. These 18 Christmas side dishes cover every spot on the table: potatoes, casseroles, roasted vegetables, bread and something fresh.",
      "Pick one or two from each group and you have a full holiday spread. Most of them can be made a day or two ahead, so Christmas Day is about reheating, not cooking from scratch.",
    ],
    groups: [
      { title: "Potatoes and sweet potatoes", recipes: ["creamy-mashed-potatoes", "crispy-garlic-roast-potatoes", "maple-mashed-sweet-potatoes", "honey-cinnamon-roasted-sweet-potatoes"] },
      { title: "Casseroles, stuffing and mac and cheese", recipes: ["cheesy-potato-spinach-casserole", "classic-green-bean-casserole", "bread-stuffing-with-ground-beef", "baked-mac-and-cheese"] },
      { title: "Roasted and green vegetables", recipes: ["garlic-green-beans", "air-fryer-brussels-sprouts", "honey-roasted-carrots", "roasted-parmesan-cauliflower", "roasted-squash-feta-cranberries"] },
      { title: "Bread and cranberry sauce", recipes: ["soft-dinner-rolls", "buttermilk-cornbread", "homemade-cranberry-sauce"] },
      { title: "Something fresh", recipes: ["classic-greek-salad", "copycat-olive-garden-salad"] },
    ],
    plan: [
      { when: "Up to 1 week before", tasks: ["Make the cranberry sauce (keeps 10 days in the fridge).", "Bake the dinner rolls and cornbread and freeze them."] },
      { when: "2 days before", tasks: ["Make the mashed potatoes and mashed sweet potatoes and refrigerate.", "Assemble the green bean casserole without the onion topping, the potato spinach casserole and the stuffing."] },
      { when: "Christmas Day", tasks: ["Bake the casseroles and stuffing while the main dish rests.", "Roast the potatoes, carrots and cauliflower, and air fry the Brussels sprouts.", "Reheat the mashed potatoes, warm the bread and toss the salad last."] },
    ],
  },
  {
    slug: "christmas-cookies-and-desserts",
    title: "15 Christmas Cookies and Desserts",
    seoTitle: "15 Easy Christmas Cookies and Desserts for Your Holiday Table",
    description:
      "15 easy Christmas cookies and desserts: sugar cookies, gingerbread, red velvet crinkles, thumbprints, fudge, brownies, pecan, pumpkin, apple and sweet potato pies, and banana pudding cups.",
    intro: [
      "A plate of homemade cookies and one good pie is all a Christmas dessert table needs. Here are 15 easy holiday cookies and desserts, from cut-out sugar cookies for decorating to classic pies for dinner.",
      "Cookie doughs freeze well and pies can be baked a day ahead, so you can spread the baking over the whole week instead of one long day.",
    ],
    groups: [
      { title: "Christmas cookies", recipes: ["christmas-sugar-cookies", "soft-chewy-sugar-cookies", "soft-gingerbread-cookies", "red-velvet-crinkle-cookies", "coconut-jam-thumbprint-cookies", "chewy-chocolate-chip-cookies"] },
      { title: "Fudge, brownies and bars", recipes: ["chocolate-cashew-fudge", "fudgy-brownies", "copycat-starbucks-lemon-loaf"] },
      { title: "Pies and make-ahead desserts", recipes: ["classic-pecan-pie", "easy-pumpkin-pie", "classic-apple-pie", "southern-sweet-potato-pie", "easy-apple-crisp", "banana-pudding-cups"] },
    ],
  },
  {
    slug: "christmas-breakfast-recipes",
    title: "18 Easy Christmas Breakfast Recipes",
    seoTitle: "18 Easy Christmas Breakfast Recipes (Make-Ahead Holiday Brunch Ideas)",
    description:
      "18 easy Christmas breakfast recipes: overnight French toast casserole, cinnamon rolls, scones, muffins, pancakes, crispy waffles, lemon cream crepes, brioche French toast with blueberry compote, smoked salmon eggs Benedict, a mushroom and cheese frittata, shakshuka, avocado toast with jammy eggs, Greek yogurt granola parfaits, oatmeal, smoothies and hot chocolate.",
    intro: [
      "Christmas morning should be about opening presents, not standing at the stove. These 18 Christmas breakfast recipes range from bakes you assemble the night before to a special smoked salmon eggs Benedict for a slower brunch.",
      "Pick one sweet dish and one savory dish, add a warm drink, and breakfast is done. Most of the baked recipes can be made or prepped a day ahead.",
    ],
    groups: [
      { title: "Make-ahead bakes and sweet rolls", recipes: ["overnight-french-toast-casserole", "homemade-cinnamon-rolls", "cranberry-orange-scones", "blueberry-muffins", "easy-banana-bread"] },
      { title: "Pancakes, waffles, crepes and French toast", recipes: ["fluffy-buttermilk-pancakes", "easy-homemade-waffles", "lemon-cream-crepes", "french-toast-blueberry-compote"] },
      { title: "Eggs and savory brunch", recipes: ["eggs-benedict-smoked-salmon", "mushroom-cheese-frittata", "easy-shakshuka", "avocado-toast-jammy-eggs", "smoked-salmon-bagel"] },
      { title: "Lighter options and warm drinks", recipes: ["greek-yogurt-granola-parfaits", "apple-cinnamon-oatmeal", "mixed-berry-smoothie", "homemade-hot-chocolate"] },
    ],
    plan: [
      { when: "Up to 1 month before", tasks: ["Bake the blueberry muffins and banana bread and freeze them."] },
      { when: "Christmas Eve", tasks: ["Assemble the French toast casserole or shape the cinnamon rolls and refrigerate overnight.", "Cut the scones and refrigerate them unbaked.", "Make the crepes and the lemon curd for the crepes, or mix the waffle batter and refrigerate it.", "Thaw the muffins and banana bread on the counter."] },
      { when: "Christmas morning", tasks: ["Bake the casserole, rolls or scones while the coffee brews.", "Make the hollandaise and poach the eggs for the eggs Benedict, bake the frittata, fill the crepes or cook the waffles.", "Blend smoothies and warm the hot chocolate last."] },
    ],
  },
  {
    slug: "christmas-appetizers",
    title: "23 Easy Christmas Appetizers",
    seoTitle: "23 Easy Christmas Appetizers (Party Dips, Finger Foods and Make-Ahead Bites)",
    description:
      "23 easy Christmas appetizers for holiday parties: spinach artichoke dip, queso, baked brie with honey cashews, hummus, guacamole, crispy shrimp cocktail cups, lemon garlic butter shrimp, air fryer wings, chicken satay, vegetable spring rolls, potato and pea samosas, mini cheeseburger sliders, empanadas, poppers, mozzarella sticks, stuffed mushrooms, garlic Parmesan pull-apart bread, stuffed cheesy garlic bread, spinach feta puff pastry pie, deviled eggs, tomato bruschetta and burrata caprese.",
    intro: [
      "A good holiday party needs a few warm bites, a dip or two and something fresh. These 23 easy Christmas appetizers cover all of it, from creamy hot dips and a baked brie piled with honey cashews to chicken satay, crispy spring rolls, samosas, garlic butter shrimp and a no-cook burrata caprese.",
      "Pick one or two from each group and you have a full appetizer table for Christmas Eve or New Year's Eve. Many of the dips and cold bites can be made ahead, and the spring rolls and samosas can be frozen uncooked, so you only need to bake, fry or air fry a couple of things when guests arrive.",
    ],
    groups: [
      { title: "Warm dips and baked brie", recipes: ["spinach-artichoke-dip", "slow-cooker-queso-dip", "baked-brie-honey-cashews"] },
      { title: "Shrimp bites", recipes: ["crispy-shrimp-cocktail-cups", "crispy-air-fryer-shrimp", "lemon-garlic-butter-shrimp"] },
      { title: "Hot finger foods", recipes: ["air-fryer-chicken-wings", "chicken-satay-peanut-sauce", "crispy-vegetable-spring-rolls", "vegetable-samosas", "mini-cheeseburger-sliders", "air-fryer-beef-empanadas", "air-fryer-jalapeno-poppers", "air-fryer-mozzarella-sticks", "cheesy-garlic-stuffed-mushrooms", "garlic-parmesan-pull-apart-bread", "stuffed-cheesy-garlic-bread", "spinach-feta-puff-pastry-pie"] },
      { title: "Cold, fresh and make-ahead", recipes: ["classic-tomato-bruschetta", "burrata-caprese-salad", "classic-deviled-eggs", "classic-hummus", "easy-homemade-guacamole"] },
    ],
  },
  {
    slug: "easy-pasta-recipes",
    title: "19 Easy Pasta Recipes",
    seoTitle: "19 Easy Pasta Recipes for Family Dinners (Baked, Creamy and Quick)",
    description:
      "19 easy pasta recipes for family dinners: beef lasagna, eggplant lasagna, baked ziti, mac and cheese, spaghetti bolognese, beef stroganoff, beef udon, chicken Alfredo, garlic Parmesan chicken pasta, one-pot creamy garlic chicken pasta, creamy Tuscan chicken pasta, garlic butter shrimp spaghetti, creamy tomato shrimp pasta, shrimp primavera, spaghetti aglio e olio, penne arrabbiata, pesto pasta, Greek pasta salad and pesto bow tie pasta salad.",
    intro: [
      "Pasta is the dinner most of us fall back on when the week gets busy, so it helps to have more than one good recipe ready. These 19 easy pasta recipes go from big baked dishes for a crowd to 20-minute weeknight bowls.",
      "There is a group for every kind of night: baked pasta you can assemble ahead, rich beef sauces, creamy chicken pasta, quick shrimp dinners and five fresh and simple options. Every recipe uses beef, chicken, seafood or vegetables only, with no alcohol in any sauce.",
    ],
    groups: [
      { title: "Baked pasta for a crowd", recipes: ["classic-beef-lasagna", "eggplant-lasagna", "classic-baked-ziti", "baked-mac-and-cheese"] },
      { title: "Beef and meat sauce", recipes: ["easy-spaghetti-bolognese", "slow-cooker-beef-stroganoff", "beef-udon-stir-fry"] },
      { title: "Creamy chicken pasta", recipes: ["one-pot-creamy-garlic-chicken-pasta", "tuscan-chicken-pasta", "copycat-olive-garden-chicken-alfredo", "slow-cooker-garlic-parmesan-chicken-pasta"] },
      { title: "Quick shrimp pasta", recipes: ["garlic-butter-shrimp-spaghetti", "creamy-tomato-shrimp-pasta", "shrimp-pasta-primavera"] },
      { title: "Fresh, light and simple", recipes: ["spaghetti-aglio-e-olio", "penne-arrabbiata", "basil-pesto-pasta", "greek-pasta-salad", "pesto-bow-tie-pasta-salad"] },
    ],
  },
  {
    slug: "healthy-dinner-ideas",
    title: "20 Easy Healthy Dinner Ideas",
    seoTitle: "20 Easy Healthy Dinner Ideas Under 500 Calories (High Protein)",
    description:
      "20 easy healthy dinner ideas, each under 500 calories a serving with at least 24 g of protein: salmon and cod, chicken, shrimp, lean beef, big salads and hearty soups.",
    intro: [
      "Healthy dinners do not have to be boring or take all evening. Every recipe here is under 500 calories a serving and has at least 24 grams of protein, so it keeps you full without a heavy meal.",
      "There is a mix of quick weeknight fish and chicken, salads that eat like a full meal, and soups and slow cooker dinners you can make once and eat twice. Nutrition numbers are estimates per serving and are listed on each recipe.",
    ],
    groups: [
      { title: "Salmon, cod and shrimp", recipes: ["honey-garlic-salmon", "air-fryer-salmon", "pan-seared-salmon-lemon-green-beans", "pan-seared-cod-lemon-cream-sauce", "shrimp-tacos-pineapple-salsa", "air-fryer-fish-tacos"] },
      { title: "Chicken", recipes: ["spinach-stuffed-chicken-breast", "garlic-butter-baked-chicken-thighs", "chicken-fajitas", "slow-cooker-butter-chicken"] },
      { title: "Salads that make a full meal", recipes: ["grilled-chicken-salad-honey-mustard", "thai-steak-salad", "shrimp-avocado-salad", "tuna-green-bean-salad"] },
      { title: "Lean beef", recipes: ["garlic-herb-roast-beef", "beef-kofta-kebabs", "slow-cooker-beef-pot-roast"] },
      { title: "Soups and chili", recipes: ["classic-beef-chili", "homemade-chicken-noodle-soup", "slow-cooker-vegetable-beef-soup"] },
    ],
  },
  {
    slug: "chicken-dinner-ideas",
    title: "26 Easy Chicken Dinner Ideas",
    seoTitle: "26 Easy Chicken Dinner Ideas (Baked, Creamy, Takeout Style and Weeknight Meals)",
    description:
      "26 easy chicken dinner ideas for busy weeknights and Sunday dinners: lemon herb roast chicken, garlic butter chicken thighs, air fryer honey garlic drumsticks, sheet pan chicken and potatoes, stuffed chicken breast, chicken pot pie, tikka masala, butter chicken, slow cooker chicken curry, aloo chicken curry with peas, chicken biryani, one-pot creamy garlic chicken pasta, creamy Tuscan chicken pasta, chicken Alfredo, garlic Parmesan chicken pasta, fajitas, slow cooker chipotle chicken tacos, burritos, orange chicken, sheet pan chicken shawarma, crispy buttermilk chicken tenders, homemade panko chicken nuggets, Caesar salad, honey mustard chicken salad, chicken noodle soup and chicken pozole blanco.",
    intro: [
      "Chicken is on our table more than any other protein, so it helps to have more than a few ways to cook it. These 26 easy chicken dinner ideas go from a whole roast chicken for Sunday to quick fajitas and salads for a busy Tuesday.",
      "There is a group for every kind of night: baked, roasted and air fried chicken, chicken curries and biryani, chicken pasta, takeout favorites made at home, and lighter salads and soups. Whichever you pick, raw chicken is done when it reaches the USDA safe internal temperature of 165°F in the thickest part.",
    ],
    groups: [
      { title: "Baked, roasted and air fried chicken", recipes: ["lemon-herb-roast-chicken", "garlic-butter-baked-chicken-thighs", "air-fryer-honey-garlic-chicken-drumsticks", "sheet-pan-chicken-thighs-potatoes", "spinach-stuffed-chicken-breast", "easy-chicken-pot-pie"] },
      { title: "Chicken curries and biryani", recipes: ["chicken-tikka-masala", "slow-cooker-butter-chicken", "slow-cooker-chicken-curry", "chicken-potato-curry", "chicken-biryani"] },
      { title: "Chicken pasta", recipes: ["one-pot-creamy-garlic-chicken-pasta", "tuscan-chicken-pasta", "copycat-olive-garden-chicken-alfredo", "slow-cooker-garlic-parmesan-chicken-pasta"] },
      { title: "Takeout favorites at home", recipes: ["chicken-fajitas", "slow-cooker-chipotle-chicken-tacos", "copycat-chipotle-chicken-burrito", "copycat-panda-express-orange-chicken", "sheet-pan-chicken-shawarma", "crispy-buttermilk-chicken-tenders", "crispy-panko-chicken-nuggets"] },
      { title: "Salads and soups", recipes: ["chicken-caesar-salad", "grilled-chicken-salad-honey-mustard", "homemade-chicken-noodle-soup", "chicken-pozole-blanco"] },
    ],
  },
  {
    slug: "ground-beef-dinners",
    title: "14 Easy Ground Beef Dinners",
    seoTitle: "14 Easy Ground Beef Dinners (Quick Weeknight Meals the Whole Family Likes)",
    description:
      "14 easy ground beef dinners for busy weeknights: beef lasagna, baked ziti, spaghetti bolognese, Turkish stuffed eggplant, beef chili, Italian meatball soup, baked meatballs, ground beef tacos, taco salad, Thai basil beef, beef kofta kebabs, air fryer burgers, mini cheeseburger sliders and a homemade Whopper-style burger.",
    intro: [
      "A pound of ground beef is one of the easiest things to turn into dinner, and it is usually the most budget-friendly meat in the store. These 14 easy ground beef dinners go from big baked pastas for a crowd to 20-minute tacos and stir fries for a busy Tuesday.",
      "There is a group for every kind of night: pasta and comfort food, chili and soup, tacos and bowls, and burgers and kebabs. Whichever you make, ground beef is done when it reaches the USDA safe internal temperature of 160°F, and every recipe works with halal ground beef.",
    ],
    groups: [
      { title: "Pasta and comfort food", recipes: ["classic-beef-lasagna", "classic-baked-ziti", "easy-spaghetti-bolognese", "baked-meatballs-tomato-pepper-sauce", "turkish-stuffed-eggplant"] },
      { title: "Chili and soup", recipes: ["classic-beef-chili", "slow-cooker-italian-meatball-soup"] },
      { title: "Tacos and bowls", recipes: ["ground-beef-tacos", "copycat-wendys-taco-salad", "thai-basil-beef"] },
      { title: "Burgers and kebabs", recipes: ["air-fryer-burgers", "mini-cheeseburger-sliders", "copycat-burger-king-whopper", "beef-kofta-kebabs"] },
    ],
  },
  {
    slug: "new-years-eve-party-food",
    title: "38 Easy New Year's Eve Party Food Ideas",
    seoTitle: "38 Easy New Year's Eve Party Food Ideas (Appetizers, Finger Foods and Midnight Sweets)",
    description:
      "38 easy New Year's Eve party food ideas: spinach artichoke dip, queso, hummus, guacamole, air fryer wings, honey garlic chicken drumsticks, crispy chicken tenders, chicken satay, mini cheeseburger sliders, crispy beef birria tacos with consommé, homemade margherita pizza, beef empanadas, air fryer falafel, vegetable spring rolls, potato and pea samosas, crispy onion rings, air fryer potato wedges, cheese and pepper quesadillas, mozzarella sticks, jalapeno poppers, stuffed mushrooms, shrimp cocktail cups, garlic butter shrimp, baked brie with honey cashews, tomato bruschetta, deviled eggs, pull-apart bread, stuffed cheesy garlic bread, spinach feta puff pastry pie, crispy air fryer chickpeas, fudge, chocolate truffles, white chocolate cranberry pistachio bark, brownies, alcohol-free tiramisu, hot chocolate, homemade eggnog with no alcohol and a sparkling cranberry mocktail.",
    intro: [
      "New Year's Eve at our house is a long, relaxed night of snacking, not a sit-down dinner. These 38 easy New Year's Eve party food ideas are everything I like to have on the table: a couple of dips, hot finger foods, shrimp bites, one fancy centerpiece, something sweet and a bubbly alcohol-free drink for midnight.",
      "Pick a few from each group and you have a full party spread. The dips, deviled eggs, bruschetta topping and crispy chickpeas can be made in the afternoon, the spring rolls, samosas and empanadas can wait in the freezer, and the wings, satay and mozzarella sticks cook in minutes once guests arrive.",
    ],
    groups: [
      { title: "Dips for the table", recipes: ["spinach-artichoke-dip", "slow-cooker-queso-dip", "classic-hummus", "easy-homemade-guacamole"] },
      { title: "Hot finger foods", recipes: ["air-fryer-chicken-wings", "air-fryer-honey-garlic-chicken-drumsticks", "crispy-buttermilk-chicken-tenders", "chicken-satay-peanut-sauce", "mini-cheeseburger-sliders", "birria-tacos", "homemade-margherita-pizza", "air-fryer-beef-empanadas", "air-fryer-falafel", "crispy-vegetable-spring-rolls", "vegetable-samosas", "crispy-onion-rings", "air-fryer-potato-wedges", "cheese-and-pepper-quesadillas", "air-fryer-mozzarella-sticks", "air-fryer-jalapeno-poppers", "cheesy-garlic-stuffed-mushrooms"] },
      { title: "Shrimp bites", recipes: ["crispy-shrimp-cocktail-cups", "lemon-garlic-butter-shrimp"] },
      { title: "Make-ahead and a little fancy", recipes: ["baked-brie-honey-cashews", "classic-tomato-bruschetta", "classic-deviled-eggs", "garlic-parmesan-pull-apart-bread", "stuffed-cheesy-garlic-bread", "spinach-feta-puff-pastry-pie", "crispy-air-fryer-chickpeas"] },
      { title: "Sweets and drinks for midnight", recipes: ["chocolate-cashew-fudge", "easy-chocolate-truffles", "white-chocolate-cranberry-pistachio-bark", "fudgy-brownies", "easy-tiramisu", "homemade-hot-chocolate", "homemade-eggnog", "sparkling-cranberry-mocktail"] },
    ],
    featureFrom: "2026-12-26",
    featureUntil: "2027-01-01",
  },
];

export const getCollection = (slug: string) => collections.find((c) => c.slug === slug);

export function activeCollection(today = new Date().toISOString().slice(0, 10)) {
  return collections.find((c) => c.featureFrom && c.featureUntil && c.featureFrom <= today && today <= c.featureUntil);
}
