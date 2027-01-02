# Recipes waiting for pins

These recipes are live on the site but have no Pinterest pins scheduled yet.
When the go-ahead comes, make pins and one schedule CSV for all of them together.
Remove a recipe from this list once its pins are in `scheduled.json`.

Total: 151 recipes

## Christmas (CSV already made, saved in `drafts/christmas-2026-part1.csv`)

- christmas-sugar-cookies
- garlic-herb-roast-beef
- soft-gingerbread-cookies

## Waiting for pins

- air-fryer-beef-empanadas
- air-fryer-burgers
- air-fryer-churros
- air-fryer-falafel
- air-fryer-fish-tacos
- air-fryer-honey-garlic-chicken-drumsticks
- air-fryer-jalapeno-poppers
- air-fryer-mozzarella-sticks
- air-fryer-potato-wedges
- air-fryer-spiced-cauliflower-almonds
- apple-cinnamon-oatmeal
- arugula-chickpea-feta-salad
- avocado-toast-jammy-eggs
- baked-brie-honey-cashews
- baked-meatballs-tomato-pepper-sauce
- banana-oat-smoothie
- banana-pudding-cups
- basil-pesto-pasta
- beef-and-broccoli
- beef-kofta-kebabs
- beef-udon-stir-fry
- birria-tacos
- blueberry-muffins
- burrata-caprese-salad
- chana-masala
- cheese-and-pepper-quesadillas
- cheesy-garlic-stuffed-mushrooms
- chicken-biryani
- chicken-fajitas
- chicken-potato-curry
- chicken-pozole-blanco
- chicken-satay-peanut-sauce
- chicken-tikka-masala
- chocolate-cashew-fudge
- classic-beef-chili
- classic-beef-lasagna
- classic-beef-stew
- classic-deviled-eggs
- classic-hummus
- classic-tomato-bruschetta
- coconut-jam-thumbprint-cookies
- coconut-red-lentil-curry
- copycat-burger-king-whopper
- copycat-chipotle-chicken-burrito
- copycat-five-guys-cajun-fries
- copycat-panda-express-fried-rice
- copycat-starbucks-iced-matcha-latte
- copycat-wendys-taco-salad
- couscous-stuffed-peppers
- cranberry-orange-scones
- creamy-broccoli-soup
- creamy-cauliflower-soup
- creamy-mushroom-risotto
- creamy-mushroom-soup
- creamy-tomato-basil-soup
- creamy-tomato-shrimp-pasta
- crispy-air-fryer-chickpeas
- crispy-air-fryer-shrimp
- crispy-buttermilk-chicken-tenders
- crispy-garlic-roast-potatoes
- crispy-onion-rings
- crispy-panko-chicken-nuggets
- crispy-shrimp-cocktail-cups
- crispy-vegetable-spring-rolls
- easy-chicken-pot-pie
- easy-chocolate-truffles
- easy-homemade-waffles
- easy-shakshuka
- easy-spaghetti-bolognese
- easy-tiramisu
- eggplant-lasagna
- eggs-benedict-smoked-salmon
- french-onion-soup
- french-toast-blueberry-compote
- frozen-strawberry-lemonade
- garlic-butter-lobster-tails
- garlic-green-beans
- garlic-naan
- garlic-parmesan-pull-apart-bread
- golden-milk-turmeric-latte
- greek-pasta-salad
- greek-yogurt-granola-parfaits
- grilled-chicken-salad-honey-mustard
- homemade-eggnog
- homemade-margherita-pizza
- honey-roasted-carrots
- instant-pot-chicken-bone-broth
- instant-pot-lentil-soup
- instant-pot-rice-pudding
- kale-pomegranate-walnut-salad
- lemon-cream-crepes
- lemon-garlic-butter-shrimp
- lemon-herb-roast-chicken
- lemon-posset
- mango-lassi
- mango-orange-chia-pudding
- mini-cheeseburger-sliders
- mixed-berry-smoothie
- mushroom-cheese-frittata
- one-pot-creamy-garlic-chicken-pasta
- palak-paneer
- pan-seared-cod-lemon-cream-sauce
- pan-seared-ribeye-steak-garlic-butter
- pan-seared-salmon-dill-yogurt-sauce
- pan-seared-salmon-lemon-green-beans
- penne-arrabbiata
- pesto-bow-tie-pasta-salad
- pinto-bean-soup
- red-velvet-crinkle-cookies
- rosemary-focaccia
- salmon-tacos-mango-salsa
- salmon-wellington
- sheet-pan-chicken-shawarma
- sheet-pan-chicken-thighs-potatoes
- shredded-beef-puff-pastry-pies
- shrimp-avocado-salad
- shrimp-corn-chowder
- shrimp-fried-rice
- shrimp-pasta-primavera
- shrimp-risotto
- shrimp-tacos-pineapple-salsa
- slow-cooker-beef-stroganoff
- slow-cooker-chicken-curry
- slow-cooker-chipotle-chicken-tacos
- slow-cooker-garlic-parmesan-chicken-pasta
- slow-cooker-italian-meatball-soup
- slow-cooker-lamb-shanks
- slow-cooker-vegetable-beef-soup
- smashed-chickpea-salad
- smashed-cucumber-tomato-salad
- smoked-salmon-bagel
- soft-chewy-sugar-cookies
- spaghetti-aglio-e-olio
- sparkling-cranberry-mocktail
- spinach-feta-puff-pastry-pie
- spinach-quinoa-salad
- spinach-stuffed-chicken-breast
- stuffed-cheesy-garlic-bread
- thai-basil-beef
- thai-steak-salad
- tofu-green-bean-stir-fry
- tuna-green-bean-salad
- turkish-red-lentil-soup
- turkish-stuffed-eggplant
- tuscan-chicken-pasta
- vegetable-samosas
- warm-spiced-rose-milk
- watermelon-agua-fresca
- white-chocolate-cranberry-pistachio-bark
- whole-roasted-sea-bream

## Video pins (recipe reels), CSV made 2026-11-21
File: pinterest/videos-2026-11-21.csv (23 video pins, Nov 22 to Nov 27, slots 13:00, 17:00, 20:30, 23:30 UTC, no clash with image pins).
Videos are served from Zernio's public media links (not Vercel). New reels: run the "Recipe video sync" workflow, then build the next video CSV from pinterest/video-media.json.

## Second Pinterest account
Designs 4 and 5 (`python3 scripts/make_pins.py --set=b <slugs>`), CSV via `python3 scripts/make_pins_csv_b.py --start=YYYY-MM-DD --days=30`.
Log: pinterest/scheduled-account2.json (separate from account 1).
- 2026-11-27: pinterest/account2-2026-11-28.csv, 114 pins (57 recipes x 2 designs), Nov 28 to Dec 26, 4 a day at 14:00, 17:30, 20:30, 23:30 UTC.
- Not yet on account 2: every recipe that has no -1/-2/-3 pins yet (see list above). Make their set b pins when their account 1 pins are made.

## Strategy from BeCentsational (studied 2026-11-27)
Their account: 37k followers, 10m+ monthly views, 51k pins, food site becentsational.com (dinner ideas, healthy, pasta).
What drives it: listicle ROUNDUP pins ("30 Christmas Dinner Sides") with a photo collage and a big bold number banner,
plus bright overhead single-dish pins; seasonal roundups pinned weeks early; many pins per post.
Our version:
- Roundup pages = collections in lib/collections.ts (title starts with the real count). Pins: `python3 scripts/make_roundup_pins.py` (designs 1-2 account 1, 3-4 account 2).
- Live roundups: christmas-side-dishes (18), christmas-cookies-and-desserts (15), healthy-dinner-ideas (20). Pins scheduled in roundups-2026-11-28.csv and account2-roundups-2026-11-28.csv.
- 2026-11-27: new roundup christmas-breakfast-recipes (13). Collage pins made (public/pins/collection-christmas-breakfast-recipes-1.jpg to -4.jpg), no CSV yet.
- christmas-cookies-and-desserts kept at 15 because its pins with "15" are already scheduled; lemon-cream-crepes could be added later as number 16 together with new pins.
- Next roundups once we have enough recipes: easy pasta recipes (DONE), ground beef dinners (DONE 2026-12-03), chicken dinner ideas (DONE 2026-12-02), New Year party food (DONE 2026-12-04).
- Recipes to add (their popular dishes, our own halal versions, 2 to 3 a day): salmon with mango salsa (DONE 2026-12-02: salmon-tacos-mango-salsa), lemon posset (no gelatin) (DONE 2026-12-02: lemon-posset), Italian bow tie pasta salad (DONE 2026-12-02: pesto-bow-tie-pasta-salad), lemon cream crepes (DONE 2026-11-27: lemon-cream-crepes), eggs Benedict with smoked salmon (DONE 2026-11-27: eggs-benedict-smoked-salmon), Christmas crack (saltine toffee), cranberry brie bites, garlic parmesan pull-apart bread (DONE 2026-12-03: garlic-parmesan-pull-apart-bread), tuscan chicken pasta (DONE 2026-12-29: tuscan-chicken-pasta), beef and broccoli (DONE 2026-12-03: beef-and-broccoli).
- 2026-11-27: salmon with mango salsa, lemon posset and Italian bow tie pasta salad skipped for now, no suitable real Pexels photo found. Try again next run.
- 2026-11-28: searched Pexels again for every remaining dish on the list (salmon with mango salsa, lemon posset, bow tie pasta salad, Christmas crack, cranberry brie bites, garlic parmesan pull-apart bread, tuscan chicken pasta, beef and broccoli). No real photo that shows the actual dish, so all skipped again. Added instead (own picks for Christmas and New Year): crispy-shrimp-cocktail-cups, burrata-caprese-salad, easy-spaghetti-bolognese.
- 2026-11-28: new roundup christmas-appetizers (13). Collage pins made (public/pins/collection-christmas-appetizers-1.jpg to -4.jpg), no CSV yet. The two new appetizers were also added to the christmas-recipes page (no number in its title).
- christmas-side-dishes kept at 18 because its pins with "18" are already scheduled; burrata-caprese-salad could be added later as number 19 together with new pins.
- Easy pasta recipes roundup: 12 real pasta dinners now (with easy-spaghetti-bolognese, not counting the meatball soup), so it can be made on a later run.
- 2026-11-29: searched Pexels a third time for every remaining dish on the list (salmon with mango salsa, lemon posset, bow tie pasta salad, Christmas crack, cranberry brie bites, garlic parmesan pull-apart bread, tuscan chicken pasta, beef and broccoli). Still no real photo of the actual dish, so all skipped. Added instead (own picks for Christmas and New Year, small categories): pan-seared-ribeye-steak-garlic-butter, lemon-garlic-butter-shrimp, classic-tomato-bruschetta.
- 2026-11-29: christmas-appetizers updated from 13 to 15 (added lemon-garlic-butter-shrimp and classic-tomato-bruschetta). Its collage pins were rebuilt with "15" (public/pins/collection-christmas-appetizers-1.jpg to -4.jpg), still no CSV. The three new recipes were also added to the christmas-recipes page.
- 2026-11-29: new roundup easy-pasta-recipes (12). Collage pins made (public/pins/collection-easy-pasta-recipes-1.jpg to -4.jpg), no CSV yet. Done from the "Next roundups" list; still to come: ground beef dinners, chicken dinner ideas, New Year party food.
- healthy-dinner-ideas kept at 20 because its pins with "20" are already scheduled; lemon-garlic-butter-shrimp (270 cal, 35 g protein) fits and could be added later as number 21 together with new pins.
- 2026-12-02: real Pexels photos found this time (searched pexels.com search pages directly). Added from the list: salmon-tacos-mango-salsa (photo shows salmon tacos with mango salsa, so it is written as tacos), lemon-posset (served in lemon halves, no gelatin, no eggs), pesto-bow-tie-pasta-salad (vegetarian, no cured meat).
- Next on the list: Christmas crack, cranberry brie bites, garlic parmesan pull-apart bread, tuscan chicken pasta, beef and broccoli. Good real photos already spotted for beef and broccoli (Pexels 35648025, 31867670). Christmas crack and cranberry brie bites still have no real photo of the dish (checked 2026-12-02).
- 2026-12-02: easy-pasta-recipes updated from 12 to 13 (added pesto-bow-tie-pasta-salad). Collage pins rebuilt with "13" (public/pins/collection-easy-pasta-recipes-1.jpg to -4.jpg), still no CSV.
- 2026-12-02: new roundup chicken-dinner-ideas (15). Collage pins made (public/pins/collection-chicken-dinner-ideas-1.jpg to -4.jpg), no CSV yet. Still to come: ground beef dinners (11 real ground beef dinners now, needs 1 more), New Year party food.
- lemon-posset was added to the christmas-recipes page (no number). christmas-cookies-and-desserts kept at 15 (pins scheduled); lemon-posset could be number 16 later with lemon-cream-crepes. healthy-dinner-ideas kept at 20; salmon-tacos-mango-salsa (470 cal, 31 g protein) also fits later.
- 2026-12-03: searched Pexels again (via search pages). Added from the list: garlic-parmesan-pull-apart-bread (Pexels 34300132, cheesy garlic rolls in a glass dish, written as mozzarella-stuffed pull-apart rolls) and beef-and-broccoli (Pexels 35648025). Still no real photo of the actual dish for Christmas crack, cranberry brie bites (only whole baked brie) or tuscan chicken pasta (no sun-dried tomato and spinach cream pasta), so those stay on the list.
- 2026-12-03: own pick thai-basil-beef (ground beef pad kra pao, Pexels 32436970) added to reach 12 ground beef dinners.
- 2026-12-03: new roundup ground-beef-dinners (12). Collage pins made (public/pins/collection-ground-beef-dinners-1.jpg to -4.jpg), no CSV yet. Still to come: New Year party food.
- 2026-12-03: christmas-appetizers updated from 15 to 16 (added garlic-parmesan-pull-apart-bread). Collage pins rebuilt with "16" (public/pins/collection-christmas-appetizers-1.jpg to -4.jpg), still no CSV. The bread was also added to the christmas-recipes page sides (no number). christmas-side-dishes kept at 18 (pins scheduled); the bread could be added there later with new pins. healthy-dinner-ideas kept at 20; beef-and-broccoli (370 cal, 32 g protein) also fits later.
- 2026-12-04: searched Pexels again for the three dishes left on the list. Christmas crack: still no photo of saltine toffee. Cranberry brie bites: only whole brie wheels and baked brie. Tuscan chicken pasta: only plain pasta with sun-dried tomatoes (dark photo, no chicken, no cream sauce). All three stay on the list.
- 2026-12-04: own picks for New Year party food added instead: baked-brie-honey-cashews (Pexels 41093247, brie baked in phyllo under honey cashews), chicken-satay-peanut-sauce (Pexels 19792082) and crispy-vegetable-spring-rolls (Pexels 11041855).
- 2026-12-04: new roundup new-years-eve-party-food (20), featured on the homepage Dec 26 to Jan 1. Collage pins made (public/pins/collection-new-years-eve-party-food-1.jpg to -4.jpg), no CSV yet. All "Next roundups" are now done.
- 2026-12-04: christmas-appetizers updated from 16 to 19 (added baked-brie-honey-cashews, chicken-satay-peanut-sauce, crispy-vegetable-spring-rolls). Collage pins rebuilt with "19" (public/pins/collection-christmas-appetizers-1.jpg to -4.jpg), still no CSV. The baked brie was also added to the christmas-recipes page (no number). chicken-dinner-ideas kept at 15; chicken-satay-peanut-sauce could be number 16 later.
- 2026-12-05: searched Pexels again for the three dishes left on the list. Christmas crack: no saltine toffee (only plain crackers). Cranberry brie bites: still only brie wedges and the baked brie we already use. Tuscan chicken pasta: only pesto chicken pasta and plain creamy pasta, nothing with sun-dried tomatoes and spinach. All three stay on the list.
- 2026-12-05: own picks added instead: crispy-buttermilk-chicken-tenders (Pexels 33068077, fried tenders on a board with two dips) and easy-chocolate-truffles (Pexels 10313341, cocoa-dusted truffles in a blue bowl). Only 2 this run.
- 2026-12-05: new-years-eve-party-food updated from 20 to 22 (added crispy-buttermilk-chicken-tenders and easy-chocolate-truffles) and chicken-dinner-ideas from 15 to 16 (added crispy-buttermilk-chicken-tenders). Collage pins rebuilt with "22" and "16" (public/pins/collection-new-years-eve-party-food-1.jpg to -4.jpg, public/pins/collection-chicken-dinner-ideas-1.jpg to -4.jpg), still no CSV. easy-chocolate-truffles also added to the christmas-recipes page (no number). christmas-cookies-and-desserts kept at 15 (pins scheduled); the truffles could join lemon-cream-crepes and lemon-posset later with new pins.
- 2026-12-06: searched Pexels again for the three dishes left on the list. Christmas crack: only plain caramel candies with crackers (Pexels 14631349, not saltine toffee). Cranberry brie bites: still only brie wedges and wheels. Tuscan chicken pasta: only a dark plate of plain spaghetti with sun-dried tomatoes and greens (Pexels 9304090, no chicken, no cream sauce). All three stay on the list.
- 2026-12-06: own picks added instead (small categories, Christmas morning): easy-homemade-waffles (Pexels 4109460, waffles with sliced strawberries), spaghetti-aglio-e-olio (Pexels 11654236) and creamy-broccoli-soup (Pexels 5644942, green soup with yogurt and pumpkin seeds).
- 2026-12-06: christmas-breakfast-recipes updated from 13 to 14 (added easy-homemade-waffles) and easy-pasta-recipes from 13 to 14 (added spaghetti-aglio-e-olio). Collage pins rebuilt with "14" (public/pins/collection-christmas-breakfast-recipes-1.jpg to -4.jpg, public/pins/collection-easy-pasta-recipes-1.jpg to -4.jpg), still no CSV. The waffles were also added to the christmas-recipes page (no number). No new roundup this run: every roundup on the "Next roundups" list is done.
- 2026-12-08: searched Pexels again for the three dishes left on the list. Christmas crack: the saltine search only shows plain and savory crackers. Cranberry brie bites: the cranberry search shows only fresh berries and drinks. Tuscan chicken pasta: still only 9304090 (no chicken, no cream) and pesto pasta with sun-dried tomatoes. All three stay on the list.
- 2026-12-08: own picks added instead (smallest categories: vegetarian, seafood, breakfast): chana-masala (Pexels 9287035, chickpea curry in a clay bowl with mint), mushroom-cheese-frittata (Pexels 5639255, cheesy mushroom frittata in a small cast iron skillet) and pan-seared-salmon-dill-yogurt-sauce (Pexels 842142, seared salmon with herb yogurt sauce and roasted peppers).
- 2026-12-08: christmas-breakfast-recipes updated from 14 to 15 (added mushroom-cheese-frittata). Collage pins rebuilt with "15" (public/pins/collection-christmas-breakfast-recipes-1.jpg to -4.jpg), still no CSV. The frittata was also added to the christmas-recipes page (no number). healthy-dinner-ideas kept at 20 (pins scheduled); pan-seared-salmon-dill-yogurt-sauce (450 cal, 39 g protein) also fits later.
- 2026-12-09: searched Pexels again for the three dishes left on the list. Christmas crack: only toffee candy (14631349) and Christmas crackers, no saltine toffee. Cranberry brie bites: only fresh cranberries and cranberry bread. Tuscan chicken pasta: only pesto chicken pasta (4730661) and plain creamy chicken pasta (10165873), nothing with sun-dried tomatoes and spinach. All three stay on the list.
- 2026-12-09: own picks added instead (Christmas and New Year, small categories): sparkling-cranberry-mocktail (Pexels 5947009, alcohol-free, drinks + holiday), garlic-butter-lobster-tails (Pexels 33748244, split tails broiled, seafood + holiday) and turkish-stuffed-eggplant (Pexels 29040190, karniyarik with ground beef).
- 2026-12-09: ground-beef-dinners updated from 12 to 13 (added turkish-stuffed-eggplant) and new-years-eve-party-food from 22 to 23 (added sparkling-cranberry-mocktail). Collage pins rebuilt with "13" and "23" (public/pins/collection-ground-beef-dinners-1.jpg to -4.jpg, public/pins/collection-new-years-eve-party-food-1.jpg to -4.jpg), still no CSV. The mocktail and the lobster tails were also added to the christmas-recipes page (no number). christmas-cookies-and-desserts kept at 15 (pins scheduled).
- 2026-12-10: searched Pexels again for the three dishes left on the list. Christmas crack: only Christmas crackers, hot chocolate and plain chocolate squares. Cranberry brie bites: no Pexels result at all. Tuscan chicken pasta: still only 9304090 (no chicken, no cream). All three stay on the list.
- 2026-12-10: own picks added instead (air-fryer and slow-cooker were the smallest categories at 10, plus a Christmas candy): white-chocolate-cranberry-pistachio-bark (Pexels 17498805, white chocolate bark with cranberries and pistachios), air-fryer-falafel (Pexels 4722529, falafel in a white bowl, one broken open) and slow-cooker-chicken-curry (Pexels 7353487, drumstick curry with basmati rice, cropped from portrait).
- 2026-12-10: chicken-dinner-ideas updated from 16 to 17 (added slow-cooker-chicken-curry; group "Creamy curries" renamed "Chicken curries") and new-years-eve-party-food from 23 to 25 (added air-fryer-falafel and white-chocolate-cranberry-pistachio-bark). Collage pins rebuilt with "17" and "25" (public/pins/collection-chicken-dinner-ideas-1.jpg to -4.jpg, public/pins/collection-new-years-eve-party-food-1.jpg to -4.jpg), still no CSV. The bark was also added to the christmas-recipes page (no number). christmas-cookies-and-desserts kept at 15 (pins scheduled); the bark could join lemon-cream-crepes, lemon-posset and the truffles later with new pins.
- 2026-12-11: searched Pexels again for the three dishes left on the list. Christmas crack: the saltine toffee search shows only a single saltine cracker close-up and caramel toffee with crackers (14631349). Cranberry brie bites: only brie and croissant, cheese boards and cured-meat tapas. Tuscan chicken pasta: only grilled chicken, roast chicken and salads, no creamy sun-dried tomato pasta. All three stay on the list.
- 2026-12-11: own picks added instead (air-fryer at 11 and salads at 12 were among the smallest categories, plus Christmas): crispy-air-fryer-chickpeas (Pexels 20556455, roasted chickpeas in a white bowl on a plaid cloth, cropped from square) and kale-pomegranate-walnut-salad (Pexels 4899800, kale salad with pomegranate seeds and walnuts). Only 2 this run: the hot apple cider photos were tea or mulled wine, so a slow cooker cider was skipped.
- 2026-12-11: new-years-eve-party-food updated from 25 to 26 (added crispy-air-fryer-chickpeas to "Make-ahead and a little fancy"). Collage pins rebuilt with "26" (public/pins/collection-new-years-eve-party-food-1.jpg to -4.jpg), still no CSV. kale-pomegranate-walnut-salad added to the christmas-recipes page sides (no number). christmas-side-dishes kept at 18 (pins scheduled); the kale salad could join it later as number 19 with burrata-caprese-salad and the pull-apart bread, together with new pins.
- 2026-12-12: searched Pexels again for the three dishes left on the list. Christmas crack: the saltine search shows only plain crackers and Christmas crackers. Cranberry brie bites: only puff pastry snacks and cranberry scones, no brie bites. Tuscan chicken pasta: only plain creamy chicken penne and fettuccine (12866988, 2703468), no sun-dried tomatoes or spinach. All three stay on the list.
- 2026-12-12: own picks added instead (smallest categories: vegetarian 7, chicken 9, baking-bread 9, plus Christmas and New Year): spinach-feta-puff-pastry-pie (Pexels 18884737, two slices of spinach feta pie on brown paper), sheet-pan-chicken-shawarma (Pexels 32845317, chopped chicken shawarma on a white plate with garlic sauce, cropped from portrait) and rosemary-focaccia (Pexels 30666809, sliced rosemary focaccia close-up).
- 2026-12-12: christmas-appetizers updated from 19 to 20 (added spinach-feta-puff-pastry-pie), chicken-dinner-ideas from 17 to 18 (added sheet-pan-chicken-shawarma) and new-years-eve-party-food from 26 to 27 (added spinach-feta-puff-pastry-pie). Collage pins rebuilt with "20", "18" and "27" (public/pins/collection-christmas-appetizers-1.jpg to -4.jpg, public/pins/collection-chicken-dinner-ideas-1.jpg to -4.jpg, public/pins/collection-new-years-eve-party-food-1.jpg to -4.jpg), still no CSV. rosemary-focaccia (sides) and spinach-feta-puff-pastry-pie (to start) also added to the christmas-recipes page (no number). christmas-side-dishes kept at 18 (pins scheduled); the focaccia could join it later with new pins.
- 2026-12-13: searched Pexels again for the three dishes left on the list (pexels.com search pages could not be opened this run, so searched Pexels through web search). Christmas crack: only toffee candy (14631349) and chocolate Santas. Cranberry brie bites: only puff pastry snacks, cheese platters and cranberry bread. Tuscan chicken pasta: only pesto pasta, plain chicken pasta (10165859, 10165873) and a creamy tomato shrimp pasta (29160624, no chicken, no spinach). All three stay on the list.
- 2026-12-13: own picks added instead (smallest categories: pasta 8, appetizers-snacks 8, soups-stews 9, vegetarian 8, plus Christmas and New Year): creamy-tomato-shrimp-pasta (Pexels 29160624, casarecce with shrimp in creamy tomato sauce, cropped from portrait), creamy-mushroom-soup (Pexels 39927805, bowl of creamy mushroom soup with browned mushroom slices on a wooden table) and cheese-and-pepper-quesadillas (Pexels 4955210, quesadilla wedges with lime and red and green salsa).
- 2026-12-13: easy-pasta-recipes updated from 14 to 15 (added creamy-tomato-shrimp-pasta) and new-years-eve-party-food from 27 to 28 (added cheese-and-pepper-quesadillas). Collage pins rebuilt with "15" and "28" (public/pins/collection-easy-pasta-recipes-1.jpg to -4.jpg, public/pins/collection-new-years-eve-party-food-1.jpg to -4.jpg), still no CSV. creamy-mushroom-soup added to the christmas-recipes page (to start, no number). No new roundup: every roundup on the "Next roundups" list is done.
- 2026-12-16: searched Pexels again for the three dishes left on the list (pexels.com search pages through web search). Christmas crack: the saltine search shows only plain, savory and sugar-dusted crackers. Cranberry brie bites: only cheese platters and cranberry bread. Tuscan chicken pasta: only creamy fettuccine in a takeout tray (12437582) and spaghetti with spinach and cherry tomatoes (1373915), no chicken in a sun-dried tomato cream sauce. All three stay on the list.
- 2026-12-16: own picks added instead (smallest categories: seafood 9, pasta 9, vegetarian 8, plus Christmas): salmon-wellington (Pexels 20182343, slice of salmon in a sesame-topped crust with a spinach and cream cheese layer, cropped to remove a drink glass) and penne-arrabbiata (Pexels 5419330, penne in tomato sauce with Parmesan and thyme, cropped from portrait). Only 2 this run: no real photo found for a third pick (coconut shrimp, stuffed shells, Dutch baby and breakfast casserole searches had no matching dish or had wine glasses in the shot).
- 2026-12-16: easy-pasta-recipes updated from 15 to 16 (added penne-arrabbiata to "Fresh, light and simple"). Collage pins rebuilt with "16" (public/pins/collection-easy-pasta-recipes-1.jpg to -4.jpg), still no CSV. salmon-wellington added to the christmas-recipes page (the main, no number). No new roundup: every roundup on the "Next roundups" list is done.
- 2026-12-17: searched Pexels again for the three dishes left on the list (through web search). Christmas crack, cranberry brie bites and tuscan chicken pasta: no Pexels photo of any of them came up, only recipe blogs. All three stay on the list.
- 2026-12-17: own picks added instead (smallest categories: vegetarian 8, breakfast 9): avocado-toast-jammy-eggs (Pexels 566566, whole grain toast with avocado, jammy eggs and pine nuts) and palak-paneer (Pexels 31249589, palak paneer with a cream swirl in a steel bowl). Only 2 this run: the only caprese skewers photo (22820141) had cured meat on the same board, so it was skipped.
- 2026-12-17: christmas-breakfast-recipes updated from 15 to 16 (added avocado-toast-jammy-eggs to "Eggs and savory brunch"). Collage pins rebuilt with "16" (public/pins/collection-christmas-breakfast-recipes-1.jpg to -4.jpg), still no CSV. No new roundup: every roundup on the "Next roundups" list is done.
- 2026-12-18: searched Pexels again for the three dishes left on the list (through web search). Christmas crack: only toffee candy (14631349), Christmas crackers and candy canes. Cranberry brie bites: only plain puff pastry snacks and cranberry bread. Tuscan chicken pasta: only pesto pasta and plain pasta dishes. All three stay on the list.
- 2026-12-18: own picks added instead (smallest categories: appetizers-snacks 9, vegetarian 9, plus New Year): vegetable-samosas (Pexels 8625953, samosas with potato and pea filling), crispy-onion-rings (Pexels 34528321, panko onion rings with a yellow mustard dip) and coconut-red-lentil-curry (Pexels 6544376, lentil curry and rice with chickpeas and pistachios).
- 2026-12-18: christmas-appetizers updated from 20 to 21 (added vegetable-samosas) and new-years-eve-party-food from 28 to 30 (added vegetable-samosas and crispy-onion-rings). Collage pins rebuilt with "21" and "30" (public/pins/collection-christmas-appetizers-1.jpg to -4.jpg, public/pins/collection-new-years-eve-party-food-1.jpg to -4.jpg), still no CSV. No new roundup: every roundup on the "Next roundups" list is done.
- 2026-12-19: searched Pexels again for the three dishes left on the list (through web search). Christmas crack: only Christmas crackers, plain saltines and nut chocolate (15940401, no saltine toffee). Cranberry brie bites: only bakery puff pastry displays and cranberry bread. Tuscan chicken pasta: only the plain pasta photos already rejected. All three stay on the list.
- 2026-12-19: own picks added instead (Christmas and New Year, small categories): french-onion-soup (Pexels 34583386, onion soup with cheesy toast, cropped from portrait, written with no alcohol), mini-cheeseburger-sliders (Pexels 35836913, sesame bun sliders with picks, cropped from portrait) and shrimp-fried-rice (Pexels 37173662, mound of shrimp and egg fried rice).
- 2026-12-19: christmas-appetizers updated from 21 to 22, new-years-eve-party-food from 30 to 31 and ground-beef-dinners from 13 to 14 (added mini-cheeseburger-sliders to all three). Collage pins rebuilt with "22", "31" and "14" (public/pins/collection-christmas-appetizers-1.jpg to -4.jpg, public/pins/collection-new-years-eve-party-food-1.jpg to -4.jpg, public/pins/collection-ground-beef-dinners-1.jpg to -4.jpg), still no CSV. french-onion-soup added to the christmas-recipes page (to start, no number). healthy-dinner-ideas kept at 20 (pins scheduled); shrimp-fried-rice (460 cal, 32 g protein) also fits later. No new roundup: every roundup on the "Next roundups" list is done.
- 2026-12-20: searched Pexels again for the three dishes left on the list (through web search). Christmas crack: only Christmas crackers, saltines and nut chocolate. Cranberry brie bites: only bakery puff pastry and cranberry bread. Tuscan chicken pasta: only the plain and pesto pasta photos already rejected. All three stay on the list.
- 2026-12-20: own picks added instead (Christmas and New Year, small categories air-fryer and drinks): homemade-eggnog (Pexels 29849802, eggnog with cinnamon and star anise, cropped from portrait, no alcohol, cooked to 160F), easy-tiramisu (Pexels 34063078, no alcohol, no raw eggs, no gelatin) and air-fryer-potato-wedges (Pexels 4394048, wedges with a white herb dip).
- 2026-12-20: new-years-eve-party-food updated from 31 to 34 (added all three). Collage pins rebuilt with "34" (public/pins/collection-new-years-eve-party-food-1.jpg to -4.jpg), still no CSV. easy-tiramisu and homemade-eggnog also added to the christmas-recipes page (no number). christmas-cookies-and-desserts kept at 15 (pins scheduled); the tiramisu could join it later with new pins. No new roundup: every roundup on the "Next roundups" list is done.
- 2026-12-23: searched Pexels again for the three dishes left on the list (through web search). Christmas crack: only plain crackers, Ritz and graham crackers, no saltine toffee. Cranberry brie bites: only brie wedges, cheese plates and cranberry bread. Tuscan chicken pasta: only the pesto, plain creamy and spinach tomato pasta photos already rejected (4730661, 2703468, 1373915, 12437582). All three stay on the list.
- 2026-12-23: own picks added instead (smallest categories chicken 10 and baking-bread 10, plus New Year): chicken-biryani (Pexels 12737817, biryani in a teal bowl with raita, onions and lime, and green chutney), garlic-naan (Pexels 10337726, two halves of garlic naan with cilantro on a white plate, cropped from 4:3) and stuffed-cheesy-garlic-bread (Pexels 40262829, scored cheese-stuffed garlic bread loaf on a wooden board).
- 2026-12-23: christmas-appetizers updated from 22 to 23 and new-years-eve-party-food from 34 to 35 (added stuffed-cheesy-garlic-bread to both), chicken-dinner-ideas from 18 to 19 (added chicken-biryani; group "Chicken curries" renamed "Chicken curries and biryani"). Collage pins rebuilt with "23", "35" and "19" (public/pins/collection-christmas-appetizers-1.jpg to -4.jpg, public/pins/collection-new-years-eve-party-food-1.jpg to -4.jpg, public/pins/collection-chicken-dinner-ideas-1.jpg to -4.jpg), still no CSV. chicken-biryani also added to the christmas-recipes page (the main, no number). No new roundup: every roundup on the "Next roundups" list is done.
- 2026-12-24: searched Pexels again for the three dishes left on the list (through web search limited to pexels.com). Christmas crack: only toffee candy (14631349) and caramel cookies. Cranberry brie bites: only cranberry bread, scones and a cheese-shaped dessert (16134595). Tuscan chicken pasta: only penne in red sauce (14930652, 14930655) and a creamy fettuccine with what looks like ham (13294544, rejected). All three stay on the list.
- 2026-12-24: own picks added instead (smallest categories pasta 10, beef 10 and vegetarian 10, plus Christmas and New Year mains): one-pot-creamy-garlic-chicken-pasta (Pexels 9760214, creamy fettuccine with sliced seared chicken and parsley in a white bowl), shredded-beef-puff-pastry-pies (Pexels 20095444, lattice puff pastry beef pie with gravy and chives, one half cut open; wine-free gravy) and eggplant-lasagna (Pexels 37679127, square of eggplant lasagna with a basil leaf on a blue plate, cropped from portrait to remove a person in the background). Beef wellington 11267448 was skipped because a beer glass and drinks menu are in the shot.
- 2026-12-24: easy-pasta-recipes updated from 16 to 18 (added eggplant-lasagna to "Baked pasta for a crowd" and one-pot-creamy-garlic-chicken-pasta to "Creamy chicken pasta") and chicken-dinner-ideas from 19 to 20 (added one-pot-creamy-garlic-chicken-pasta to "Chicken pasta"). Collage pins rebuilt with "18" and "20" (public/pins/collection-easy-pasta-recipes-1.jpg to -4.jpg, public/pins/collection-chicken-dinner-ideas-1.jpg to -4.jpg), still no CSV. shredded-beef-puff-pastry-pies and eggplant-lasagna also added to the christmas-recipes page (the main, no number). No new roundup: every roundup on the "Next roundups" list is done.
- 2026-12-25: searched Pexels again for the three dishes left on the list (through web search limited to pexels.com). Christmas crack: only toffee candy (14631349), Christmas crackers and plain crackers. Cranberry brie bites: only puff pastry displays and cranberry bread. Tuscan chicken pasta: only the spinach tomato pasta (1373915), pesto pasta and plain tomato pasta already rejected. All three stay on the list.
- 2026-12-25: own picks added instead (smallest categories breakfast 10, slow-cooker-instant-pot 10 and chicken 11, plus Christmas and New Year brunch): french-toast-blueberry-compote (Pexels 30900617, brioche French toast with blueberry compote, lemon wedge and a cup of lemon curd), instant-pot-rice-pudding (Pexels 33088382, rice pudding with cherry sauce on a turquoise plate, no eggs, no gelatin) and chicken-potato-curry (Pexels 35358037, aloo chicken curry with peas in a flowered bowl, cropped from 16:9).
- 2026-12-25: christmas-breakfast-recipes updated from 16 to 17 (added french-toast-blueberry-compote; group renamed "Pancakes, waffles, crepes and French toast") and chicken-dinner-ideas from 20 to 21 (added chicken-potato-curry to "Chicken curries and biryani"). Collage pins rebuilt with "17" and "21" (public/pins/collection-christmas-breakfast-recipes-1.jpg to -4.jpg, public/pins/collection-chicken-dinner-ideas-1.jpg to -4.jpg), still no CSV. french-toast-blueberry-compote (Christmas morning) and instant-pot-rice-pudding (desserts) also added to the christmas-recipes page (no number). christmas-cookies-and-desserts kept at 15 (pins scheduled); the rice pudding could join it later with new pins. No new roundup: every roundup on the "Next roundups" list is done.
- 2026-12-26: searched Pexels again for the three dishes left on the list (through web search limited to pexels.com). Christmas crack: only toffee candy (14631349), Christmas crackers and plain crackers. Cranberry brie bites: only puff pastry displays (19498991, 6215300) and cranberry bread (7693939). Tuscan chicken pasta: only the pesto, plain creamy and spinach tomato pasta photos already rejected (4730661, 12866988, 1373915). All three stay on the list.
- 2026-12-26: own picks added instead (New Year's Eve, smallest categories beef 11, soups-stews 11 and seafood 11): birria-tacos (Pexels 31632714, crispy red birria tacos with a cup of consommé, radishes and lime, cropped from portrait; no alcohol), chicken-pozole-blanco (Pexels 11715219, white pozole with hominy, shredded chicken, cilantro and chile flakes in a white bowl) and shrimp-risotto (Pexels 13806700, seared shrimp on parmesan risotto in a turquoise bowl, cropped from 4:3; no alcohol). Breakfast burrito photos were skipped: the egg and potato ones (5848084, 5848076, 29333173) all show a sausage patty or unknown meat.
- 2026-12-26: new-years-eve-party-food updated from 35 to 36 (added birria-tacos to "Hot finger foods") and chicken-dinner-ideas from 21 to 22 (added chicken-pozole-blanco; group "Salads and soup" renamed "Salads and soups"). Collage pins rebuilt with "36" and "22" (public/pins/collection-new-years-eve-party-food-1.jpg to -4.jpg, public/pins/collection-chicken-dinner-ideas-1.jpg to -4.jpg), still no CSV. No new roundup: every roundup on the "Next roundups" list is done.
- 2026-12-27: searched Pexels again for the three dishes left on the list (through web search limited to pexels.com). Christmas crack: only plain, round and graham crackers and toffee candy, no saltine toffee. Cranberry brie bites: only puff pastry displays (19498991, 6215300, 19499041) and cranberry bread (7693939). Tuscan chicken pasta: only the spinach tomato pasta (1373915), pesto pasta and plain creamy pasta already rejected, plus a chicken mushroom linguine (2697229, no sun-dried tomatoes or spinach). All three stay on the list.
- 2026-12-27: own picks added instead (smallest categories salads 11 and drinks-smoothies 11, light January food after the holidays): smashed-chickpea-salad (Pexels 6750382, creamy smashed chickpea salad with herbs and tomato wedges in a gray bowl on a wooden board) and golden-milk-turmeric-latte (Pexels 2633406, turmeric latte in a white cup with star anise and cinnamon, cropped from square; a small printed web address on the paper under the saucer was removed). Only 2 this run: no usable real photo of cooked black-eyed peas or collard greens for New Year's Day.
- 2026-12-27: no roundup changed. Neither new recipe fits an existing roundup, and every roundup on the "Next roundups" list is done.
- 2026-12-28: searched Pexels again for the three dishes left on the list (through web search limited to pexels.com). Christmas crack: only toffee candy (14631349), Christmas crackers and Christmas chocolate. Cranberry brie bites: only puff pastry displays (19499041, 6215300, 19498991) and berry scones. Tuscan chicken pasta: only the pesto, chicken mushroom and spinach tomato pasta photos already rejected (4730661, 2697229, 1373915, 12437582). All three stay on the list.
- 2026-12-28: own picks added instead (smallest categories slow-cooker-instant-pot 12, air-fryer 13 and salads 14): air-fryer-honey-garlic-chicken-drumsticks (Pexels 10165685, glossy drumsticks with rosemary and flaky salt on a white plate, cropped from 7:5), slow-cooker-chipotle-chicken-tacos (Pexels 4958645, shredded chicken taco with cabbage slaw, creamy sauce, cilantro and pomegranate seeds) and smashed-cucumber-tomato-salad (Pexels 15059716, smashed cucumbers and tomato wedges in a garlic chili dressing in a teal bowl). Sweet potato fries 33755324 was skipped because the paper liner shows a restaurant name.
- 2026-12-28: chicken-dinner-ideas updated from 22 to 24 (added air-fryer-honey-garlic-chicken-drumsticks to the group renamed "Baked, roasted and air fried chicken" and slow-cooker-chipotle-chicken-tacos to "Takeout favorites at home") and new-years-eve-party-food from 36 to 37 (added the drumsticks to "Hot finger foods"). Collage pins rebuilt with "24" and "37" (public/pins/collection-chicken-dinner-ideas-1.jpg to -4.jpg, public/pins/collection-new-years-eve-party-food-1.jpg to -4.jpg), still no CSV. No new roundup: every roundup on the "Next roundups" list is done.
- 2026-12-29: searched Pexels again for the dishes left on the list. Tuscan chicken pasta: found Pexels 3209101 (linguine in a creamy orange tomato sauce with spinach and chicken pieces in a white oval dish), added as tuscan-chicken-pasta. Christmas crack: still only plain crackers and saltines (34489907, 36134940). Cranberry brie bites: still only brie wedges and the baked brie we already use. Those two stay on the list.
- 2026-12-29: own pick added (light January soup, soups-stews 17): turkish-red-lentil-soup (Pexels 40135526, smooth golden lentil soup with red paprika butter, lemon wedges and croutons, cropped from 5:4). Only 2 this run. Skipped Pexels 10338451 (chicken drumstick soup) because the pale pieces could not be identified for sure.
- 2026-12-29: easy-pasta-recipes updated from 18 to 19 and chicken-dinner-ideas from 24 to 25 (added tuscan-chicken-pasta to "Creamy chicken pasta" and "Chicken pasta"). Collage pins rebuilt with "19" and "25" (public/pins/collection-easy-pasta-recipes-1.jpg to -4.jpg, public/pins/collection-chicken-dinner-ideas-1.jpg to -4.jpg), still no CSV. healthy-dinner-ideas kept at 20 (pins scheduled); turkish-red-lentil-soup (290 cal) is not a high protein dinner, so it was not added. No new roundup: every roundup on the "Next roundups" list is done.
- 2026-12-30: searched Pexels again for the two dishes left on the list (through web search limited to pexels.com). Christmas crack: only plain, graham and round crackers (38483954), no saltine toffee. Cranberry brie bites: only puff pastry displays (6215300, 19499041) and cranberry bread (7693939). Both stay on the list.
- 2026-12-30: own picks added instead (smallest categories vegetarian 11 and breakfast 11, light January breakfast and New Year's Eve pizza night): homemade-margherita-pizza (Pexels 23017571, close side view of a margherita pizza with charred crust, mozzarella and basil) and greek-yogurt-granola-parfaits (Pexels 11182255, glass cups of yogurt, granola and fresh fruit, colors lifted slightly). Only 2 this run. Skipped: overnight oats 7752366 (dry oats in a jar, not the dish), tofu stir fry 40327621 (the fried cubes could not be identified for sure), creamy mushroom tagliatelle 34380282 (pale strips could be chicken or mushroom).
- 2026-12-30: christmas-breakfast-recipes updated from 17 to 18 (added greek-yogurt-granola-parfaits to "Lighter options and warm drinks") and new-years-eve-party-food from 37 to 38 (added homemade-margherita-pizza to "Hot finger foods"). Collage pins rebuilt with "18" and "38" (public/pins/collection-christmas-breakfast-recipes-1.jpg to -4.jpg, public/pins/collection-new-years-eve-party-food-1.jpg to -4.jpg), still no CSV. No new roundup: every roundup on the "Next roundups" list is done.
- 2026-12-31: searched Pexels again for the two dishes left on the list (through web search limited to pexels.com). Christmas crack: only toffee candy (14631349), round crackers (38483954) and Christmas crackers (9524030). Cranberry brie bites: only puff pastry displays (6215300, 19499041) and cranberry bread (7693939, 7693942). Both stay on the list.
- 2026-12-31: own picks added instead (smallest categories air-fryer 14 and drinks-smoothies 14, light January food and a cozy caffeine-free drink): air-fryer-spiced-cauliflower-almonds (Pexels 38431249, golden spiced cauliflower wedge with toasted sliced almonds and oregano on a white plate) and warm-spiced-rose-milk (Pexels 5946623, pale spiced milk in a stoneware cup with cinnamon sticks, star anise and dried rose petals, cropped from 2:3; named rose milk, not chai, because the drink in the photo is milk-white). Only 2 this run. Skipped: sweet potato fries 33755328 (printed restaurant name on the paper liner), dim restaurant cauliflower 29989990, white beans 38431288 (printed "Bon Appetit" paper).
- 2026-12-31: no roundup changed. The cauliflower would fit christmas-side-dishes, but that one stays at 18 because its pins are scheduled; the rose milk fits no roundup. Every roundup on the "Next roundups" list is done.
- 2027-01-01: searched Pexels again for the two dishes left on the list (through web search limited to pexels.com). Christmas crack: only Christmas crackers (9524030), toffee candy (14631349) and round crackers (38483954). Cranberry brie bites: only puff pastry displays (19499041, 6215300, 19498991) and a cheese appetizer (16134595). Both stay on the list.
- 2027-01-01: own picks added instead (smallest categories slow-cooker-instant-pot 13, salads 15, plus an easy family dinner): slow-cooker-lamb-shanks (Pexels 30403529, braised lamb shank in brown gravy with cauliflower, carrots and pea shoots in a dark bowl, cropped from portrait; no alcohol), arugula-chickpea-feta-salad (Pexels 27850079, arugula salad with feta cubes, chickpeas, black olives and red pepper in a white bowl) and crispy-panko-chicken-nuggets (Pexels 39551220, breaded chicken nuggets with ketchup and cilantro on a wooden plate). Skipped: Pakistani chicken stew 41456882 (too close to chicken-potato-curry), dark lamb stew 27846446.
- 2027-01-01: chicken-dinner-ideas updated from 25 to 26 (added crispy-panko-chicken-nuggets to "Takeout favorites at home"). Collage pins rebuilt with "26" (public/pins/collection-chicken-dinner-ideas-1.jpg to -4.jpg), still no CSV. new-years-eve-party-food left at 38 (the party is over). No new roundup: every roundup on the "Next roundups" list is done.
- 2027-01-02: searched Pexels again for the two dishes left on the list (web search limited to pexels.com). Christmas crack: only chocolate bark with nuts (15940399, 15940401) and toffee search pages. Cranberry brie bites: only puff pastry (6215300, 19499041) and cranberry bread (7693939, 7693942). Both stay on the list (both are Christmas dishes, so they may be better kept for next December).
- 2027-01-02: own picks added instead (light January food; breakfast, vegetarian and soups are small categories): mango-orange-chia-pudding (Pexels 6544226, chia pudding over orange segments topped with diced mango and granola in a gold-rimmed glass, cropped from portrait), tofu-green-bean-stir-fry (Pexels 40327621, tofu cubes with green beans and three bell peppers in a dark pan, Pexels description confirms tofu, cropped from portrait) and pinto-bean-soup (Pexels 30635687, pinto bean soup with green onions in a white bowl on a lilac placemat; vegetarian). Skipped: dry oats in a jar 7752366 (not overnight oats), takeout tofu bowl 9213853, stir fry with sliced fish cakes 32036920.
- 2027-01-02: no roundup changed. healthy-dinner-ideas stays at 20 because its pins are scheduled (tofu-green-bean-stir-fry and pinto-bean-soup could join later with new pins); christmas-breakfast-recipes is out of season. Every roundup on the "Next roundups" list is done.

## Recipe card pins for THE TASTY EDITS account (full recipe on the pin, no link, branding only)
Images: `python3 scripts/make_recipe_card_pins.py <slugs>` -> public/pins/<slug>-card.jpg (1000x2100: photo, times, all ingredients, all steps).
CSV: `python3 scripts/make_recipe_card_csv.py --start=YYYY-MM-DD` (log pinterest/scheduled-recipecards.json, slots 12:00, 16:30, 19:30, 22:30 UTC, never used by the other CSVs).
- 2026-11-28: tastyedits-recipe-cards-2026-11-29-part1.csv (99) + part2.csv (31), 130 pins, Nov 29 to Dec 31. Skipped: classic-greek-salad (red wine vinegar in the recipe).

## THREE PINTEREST ACCOUNTS: each has its own style, wording and image crop. Never reuse one account's pin on another.
Pinterest bulk upload: max 99 rows per CSV file (100+ fails). No links on new CSVs until the owner says so (Link column empty).
1. Aly's Menu and Recipes: pin designs 1-3 (log scheduled.json) and 4-5 (log scheduled-account2.json), roundup collages. Branding alymenuandrecipes.com.
2. The Tasty Edits: recipe card pins <slug>-card.jpg (cream + sage, serif titles, two-column ingredients, full steps, photo as is).
   Script make_recipe_card_pins.py + make_recipe_card_csv.py, log scheduled-recipecards.json, slots 12:00, 16:30, 19:30, 22:30 UTC.
   Titles "<Recipe> Recipe (Ingredients and Steps)", description starts with times, then "Ingredients:".
3. USA Food Menu: recipe card pins <slug>-usa.jpg (navy header, red ribbon, Oswald + Lato, mirrored and zoomed photo,
   ingredients and steps side by side, "USA FOOD MENU" footer). Script make_usa_card_pins.py + make_usa_card_csv.py (auto-splits at 99),
   log scheduled-usafoodmenu.json, slots 13:30, 18:30, 21:00, 01:30 UTC. Titles "<Recipe>: Easy Homemade Recipe Card",
   description "Make ... at home in ..., serves N. You'll need: ...".
- 2026-11-28: usafoodmenu-2026-11-29-part1.csv (99 pins, Nov 29 to Dec 23) + part2.csv (31 pins, Dec 23 to Dec 31).
Recipes skipped on card pins: classic-greek-salad (red wine vinegar).
