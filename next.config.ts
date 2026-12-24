import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Fonts and the Chef Jen artwork, read at runtime by the recipe and tip picture routes.
  outputFileTracingIncludes: {
    '/api/og/recipe/[id]': ['./assets/og-fonts/**', './assets/og-brand/**'],
    '/api/og/recipe/[id]/tall': ['./assets/og-fonts/**', './assets/og-brand/**'],
    '/api/og/tip/[key]': ['./assets/og-fonts/**', './assets/og-brand/**'],
  },
  async redirects() {
    return [
      {
        source: '/:path*',
        has: [{ type: 'host', value: 'recipe.mycompanionapps.com' }],
        destination: 'https://mycompanionapps.com/myrecipe',
        permanent: false,
      },
      // Show Me How was replaced by the Chef Jen's Kitchen product page (December 24, 2026).
      { source: '/show-me-how', destination: '/chef-jens-kitchen', permanent: true },
    ]
  },
};

export default nextConfig;
