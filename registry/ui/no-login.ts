// For a field that is never a login, so that no password manager offers itself there; the last one counts only where its
// user lets a page decide. Spread it before the props of the field: what an app gives wins, and
// `undefined` takes an attribute away.
export const noLogin = {
  "data-1p-ignore": "true",
  "data-lpignore": "true",
  "data-form-type": "other",
  "data-bwignore": "true",
} as const;
