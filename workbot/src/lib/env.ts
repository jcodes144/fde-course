// The only module that reads process.env. Add each variable here and import
// `env` everywhere else. ESLint enforces this.
export const env = {
  nodeEnv: process.env.NODE_ENV,
} as const;
