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
  tiktokUrl: "https://www.tiktok.com/@alymenuandrecipes",
  youtubeUrl: "https://www.youtube.com/channel/UC6I8tuAu3EA8m3o0mT_h12A",
  pinterestVerify: "7db84a530441610be3671347a8871897",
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

/** Aly's social profiles, used in the footer, About page, author box and schema sameAs. */
export const socials = [
  { label: "Pinterest", url: site.pinterestUrl, note: "recipe pins and holiday menus" },
  { label: "TikTok", url: site.tiktokUrl, note: "quick recipe videos" },
  { label: "YouTube", url: site.youtubeUrl, note: "step by step cooking videos" },
];
