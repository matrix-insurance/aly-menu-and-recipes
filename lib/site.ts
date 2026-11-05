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
  // Contact form delivery (FormSubmit). After the first test message, FormSubmit emails an
  // activation link and a random alias; put that alias in NEXT_PUBLIC_FORM_ENDPOINT to hide the address.
  formEndpoint:
    process.env.NEXT_PUBLIC_FORM_ENDPOINT || "https://formsubmit.co/ajax/jb.fapl1988@gmail.com",
  mailingAddress: "7246 Washington Ave S, Eden Prairie, MN 55344, USA",
  legalUpdated: "November 6, 2026",
};

export const legalLinks = [
  { label: "Contact", href: "/contact/" },
  { label: "Privacy Policy", href: "/privacy-policy/" },
  { label: "Cookie Policy", href: "/cookie-policy/" },
  { label: "Terms of Use", href: "/terms-of-use/" },
  { label: "Disclaimer", href: "/disclaimer/" },
  { label: "Affiliate Disclosure", href: "/affiliate-disclosure/" },
];

export const nav = [
  { label: "Home", href: "/" },
  { label: "All Recipes", href: "/recipes/" },
  { label: "Categories", href: "/categories/" },
  { label: "About", href: "/about/" },
  { label: "Contact", href: "/contact/" },
];
