import type { NextConfig } from 'next'

// Served as a GitHub Pages project page at iwandjudaric.github.io/Dev/,
// so the production export needs the /Dev prefix on every route and asset.
// `next dev` stays at the root (localhost:3000/) for convenience.
const basePath = process.env.NODE_ENV === 'production' ? '/Dev' : ''

const nextConfig: NextConfig = {
  output: 'export',
  basePath,
  trailingSlash: true,
  images: { unoptimized: true },
  // Don't drop an AGENTS.md into the repo on `next dev`.
  agentRules: false,
  // Let `next dev` serve its scripts however the Codespace is opened:
  // VS Code port forwarding (127.0.0.1) or the forwarded URL
  // (https://<name>-3000.app.github.dev). Otherwise every chunk is blocked
  // and the page never hydrates.
  allowedDevOrigins: ['127.0.0.1', 'localhost', '*.app.github.dev'],
}

export default nextConfig
