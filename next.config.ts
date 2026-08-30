import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /**
   * On Windows a running `next dev` keeps a lock on `.next`, so a concurrent
   * `next build` fails with EPERM. Setting NEXT_DIST_DIR lets a build run
   * beside the dev server:  NEXT_DIST_DIR=.next-build npm run build
   */
  distDir: process.env.NEXT_DIST_DIR || ".next",
};

export default nextConfig;
