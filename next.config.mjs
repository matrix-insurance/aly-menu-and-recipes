/** @type {import('next').NextConfig} */
const nextConfig = {
  trailingSlash: true,
  images: {
    // Images are served from Cloudflare R2 as pre-sized WebP files,
    // so Vercel image optimization (and its usage limits) is not used.
    unoptimized: true,
  },
  poweredByHeader: false,
  // Inline the CSS in the HTML so it does not block the first paint.
  experimental: { inlineCss: true },
};

export default nextConfig;
