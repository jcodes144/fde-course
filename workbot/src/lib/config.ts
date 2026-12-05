// The only module that reads process.env. Add each setting here and import
// `config` everywhere else. ESLint enforces this.
//
// On Vercel, VERCEL_ENV and VERCEL_GIT_COMMIT_SHA are set for every
// deployment. On your machine they are not, so the fallbacks apply.
export const config = {
  environment: process.env.VERCEL_ENV ?? "development",
  commit: process.env.VERCEL_GIT_COMMIT_SHA?.slice(0, 7) ?? "local",
} as const;
