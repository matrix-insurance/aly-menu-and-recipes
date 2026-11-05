export const site = {
  name: "Aly's Menu and Recipes",
  shortName: "Aly's",
  domain: "alymenuandrecipes.com",
  url: "https://alymenuandrecipes.com",
  tagline: "Tested home recipes and restaurant menus, made simple.",
  description:
    "Easy, tested recipes for every meal plus restaurant menus with prices. Step-by-step photos, kitchen tips, and the tools that actually help.",
  author: "Aly",
  locale: "en_US",
  pinterest: "https://www.pinterest.com/",
  // Set NEXT_PUBLIC_AMAZON_TAG in Vercel once your Amazon Associates ID is approved.
  amazonTag: process.env.NEXT_PUBLIC_AMAZON_TAG || "alymenu-20",
  // Public base URL of the Cloudflare R2 bucket, e.g. https://img.alymenuandrecipes.com
  imageBase: process.env.NEXT_PUBLIC_IMAGE_BASE || "",
};

export const nav = [
  { label: "Home", href: "/" },
  { label: "All Recipes", href: "/recipes/" },
  { label: "Categories", href: "/categories/" },
  { label: "About", href: "/about/" },
];
