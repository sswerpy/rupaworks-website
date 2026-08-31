import type { NextConfig } from "next";

/**
 * Security headers applied to every response. This is a static marketing site
 * with one server action (the contact form) and no auth, cookies, or user
 * accounts, so the model is simple: lock the framing, pin the referrer, deny
 * unused browser features, and run a content-security policy tight enough to
 * matter without breaking Next's inline bootstrap or the self-hosted fonts.
 *
 * `script-src` keeps 'unsafe-inline' because Next injects an inline bootstrap
 * script and the JSON-LD block is inline too; a nonce needs middleware, which
 * is not worth it here given nothing renders user-generated HTML. Everything
 * else is 'self'-only. next/font self-hosts the Google fonts at build time,
 * so no external font/style origin is needed.
 */
const csp = [
  "default-src 'self'",
  "script-src 'self' 'unsafe-inline'",
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data: blob:",
  "font-src 'self'",
  "connect-src 'self'",
  "form-action 'self'",
  "frame-ancestors 'none'",
  "base-uri 'self'",
  "object-src 'none'",
  "upgrade-insecure-requests",
].join("; ");

const securityHeaders = [
  { key: "Content-Security-Policy", value: csp },
  { key: "X-Frame-Options", value: "DENY" },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  {
    key: "Permissions-Policy",
    value: "camera=(), microphone=(), geolocation=(), interest-cohort=()",
  },
  {
    key: "Strict-Transport-Security",
    value: "max-age=63072000; includeSubDomains; preload",
  },
];

const nextConfig: NextConfig = {
  /**
   * On Windows a running `next dev` keeps a lock on `.next`, so a concurrent
   * `next build` fails with EPERM. Setting NEXT_DIST_DIR lets a build run
   * beside the dev server:  NEXT_DIST_DIR=.next-build npm run build
   */
  distDir: process.env.NEXT_DIST_DIR || ".next",

  async headers() {
    return [{ source: "/:path*", headers: securityHeaders }];
  },
};

export default nextConfig;
