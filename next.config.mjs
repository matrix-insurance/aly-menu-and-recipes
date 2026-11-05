/** @type {import('next').NextConfig} */
const nextConfig = {
  trailingSlash: true,
  images: {
    // Images are served from Cloudflare R2 as pre-sized WebP files,
    // so Vercel image optimization (and its usage limits) is not used.
    unoptimized: true,
  },
  poweredByHeader: false,
};

export default nextConfig;
