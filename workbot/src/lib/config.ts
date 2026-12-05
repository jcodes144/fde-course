// The only module that reads process.env. Add each setting here and import
// `config` everywhere else. ESLint enforces this.
//
// On Vercel, VERCEL_ENV and VERCEL_GIT_COMMIT_SHA are set for every
// deployment. Elsewhere they are not, so the fallbacks apply: NODE_ENV
// ("development" under `next dev`, "production" under `next start`) and "local".
// `||` also replaces empty strings.
export const config = {
  environment: process.env.VERCEL_ENV || process.env.NODE_ENV || "development",
  commit: process.env.VERCEL_GIT_COMMIT_SHA?.slice(0, 7) || "local",
} as const;
