export type ErrorSource = "background" | "boundary";
export type ErrorReporter = (
  source: ErrorSource,
  error: unknown,
  boundary?: string,
) => void;

let reporter: ErrorReporter = () => {};

// The app says once, when it starts, where the errors this library catches go; until then they only reach the
// console.
export function reportErrorsTo(next: ErrorReporter): void {
  reporter = next;
}

export const reportError: ErrorReporter = (source, error, boundary) =>
  reporter(source, error, boundary);
