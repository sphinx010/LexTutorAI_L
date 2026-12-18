/** @type {import('next').NextConfig} */
const nextConfig = {
  output: "standalone",
  images: {
    unoptimized: true,
  },
  // One address for the site: www.lextutor.online answered 200 with the same page, and Google chose www as the page's
  // canonical (Search Console, 2026-12-18), so its index and Gemini kept an older www copy. A permanent redirect sends
  // every www path to lextutor.online, the address the canonical tag and the sitemap name.
  async redirects() {
    return [
      {
        source: "/:path*",
        has: [{ type: "host", value: "www.lextutor.online" }],
        destination: "https://lextutor.online/:path*",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
