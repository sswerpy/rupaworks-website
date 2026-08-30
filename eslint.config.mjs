import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";

const eslintConfig = defineConfig([
  ...nextVitals,
  ...nextTs,
  // Override default ignores of eslint-config-next.
  globalIgnores([
    // Default ignores of eslint-config-next:
    ".next/**",
    "out/**",
    "build/**",
    "next-env.d.ts",
    // Alternate build dir used to build alongside a running dev server
    // on Windows — see distDir in next.config.ts.
    ".next-build/**",
    // Supplied originals, not source.
    "rupaworks assets/**",
  ]),
]);

export default eslintConfig;
