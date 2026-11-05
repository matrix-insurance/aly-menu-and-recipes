# Aly's Menu and Recipes (alymenuandrecipes.com)

Next.js 16 static site. Content lives in `content/recipes/*.json`, one file per recipe.
Every push to GitHub `main` deploys automatically on Vercel.

## Run locally
npm install
npm run dev        # http://localhost:3000

## Add a recipe
Copy `content/recipes/air-fryer-chicken-wings.json`, change the slug and content, commit, push.
Category slugs are in `lib/categories.ts`. Recipe schema, FAQ schema, breadcrumbs and sitemap are generated automatically.

## Environment variables (Vercel > Settings > Environment Variables)
NEXT_PUBLIC_IMAGE_BASE = https://img.alymenuandrecipes.com   (Cloudflare R2 public bucket URL)
NEXT_PUBLIC_AMAZON_TAG = your-associates-tag-20

Image `src` values in recipe JSON are R2 keys like `air-fryer-chicken-wings/hero.webp`.
Until NEXT_PUBLIC_IMAGE_BASE is set, images load from `public/images/`.

## Structure
app/                    pages (home, recipes, categories, category/[slug], recipe/[slug], about, sitemap, robots)
components/             reusable UI (Header, Footer, Logo, cards, Breadcrumbs, JsonLd)
components/recipe/      recipe page parts (Ingredients scaler, Nutrition, Equipment/Amazon, Faq, Schema, Print, Pin)
lib/                    site config, categories, recipe loader, types
content/recipes/        recipe JSON files
