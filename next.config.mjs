/** @type {import('next').NextConfig} */
const nextConfig = {
  experimental: {
    // Native View Transitions for route changes and the project → case study morph.
    viewTransition: true,
  },
  images: {
    formats: ["image/avif", "image/webp"],
    remotePatterns: [{ protocol: "https", hostname: "mir-s3-cdn-cf.behance.net" }],
  },
  async redirects() {
    return [{ source: "/info", destination: "/about", permanent: true }]
  },
}

export default nextConfig
