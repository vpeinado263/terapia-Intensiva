module.exports = {
  async rewrites() {
    return [
      {
        source: '/blog/:slug*',
        destination: '/[slug]',
      },
    ];
  },
  images: {
    remotePatterns: [],
    unoptimized: false,
  },
};