/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  // Lets a test build use its own folder (NEXT_DIST_DIR=.next-check) so it
  // never clashes with a running `npm run dev`.
  distDir: process.env.NEXT_DIST_DIR || '.next',
  poweredByHeader: false,
  compress: true,
  // next/image: serve AVIF (then WebP) sized to each screen, and keep the
  // optimised copies cached for 30 days.
  images: {
    formats: ['image/avif', 'image/webp'],
    minimumCacheTTL: 2592000,
  },
  // Let browsers/CDNs cache images and other static public media for 30 days
  // (+1 day background revalidation). HTML, /api and /_next/static are not
  // touched here. If you replace an image, give the new file a new name.
  async headers() {
    const cache = [{ key: 'Cache-Control', value: 'public, max-age=2592000, stale-while-revalidate=86400' }];
    return [
      { source: '/images/:path*', headers: cache },
      { source: '/:file([^/]+\\.(?:png|jpg|jpeg|webp|avif|gif|svg|ico|mp4|webm|woff2?))', headers: cache },
    ];
  },
};

module.exports = nextConfig;
