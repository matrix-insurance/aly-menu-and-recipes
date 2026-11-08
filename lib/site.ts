export const site = {
  name: "Aly's Menu and Recipes",
  shortName: "Aly's",
  domain: "alymenuandrecipes.com",
  url: "https://alymenuandrecipes.com",
  tagline: "Home recipes and restaurant menus, made simple.",
  description:
    "Easy recipes for every meal plus restaurant menus with prices. Step-by-step photos, kitchen tips, and the tools that actually help.",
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
  legalUpdated: "November 8, 2026",
  // Head codes, all in one place.
  gscVerification: "J8B9aCr6gOcUb-2etsX_Zgv272ceOJHNQ0Ulgv-Yhdk",
  ga4Id: "G-8XX48NKMW9",
  // Pinterest "Claim website" code (the content value of p:domain_verify). Leave empty until claimed.
  pinterestUrl: "https://pin.it/36sC6Qvj0",
  pinterestVerify: "",
  yandexVerify: "310b60ca3d5ef4df",
  monetagVerify: "ab7199b319dc05bc067935a297f8ed0d",
  monetagZone: "12214227",
  monetagSrc: "https://nap5k.com/tag.min.js",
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
  { label: "Recipes", href: "/recipes/" },
  { label: "Categories", href: "/categories/" },
  { label: "Menus", href: "/menu/" },
  { label: "Tools", href: "/tools/" },
  { label: "About", href: "/about/" },
  { label: "Contact", href: "/contact/" },
];
