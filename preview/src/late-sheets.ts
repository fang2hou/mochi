const isLate = ({ sheet }: HTMLLinkElement) => sheet === null;

// Safari runs a module before the sheets of the page are there. Every token is empty then, and a colour that a script
// asks for is the ink of the text around it.
export function lateSheets(): Promise<unknown> | undefined {
  const late = [
    ...document.querySelectorAll<HTMLLinkElement>("link[rel=stylesheet]"),
  ].filter(isLate);
  if (late.length === 0) return undefined;
  return Promise.all(
    late.map(
      (link) =>
        new Promise((done) => {
          link.addEventListener("load", done, { once: true });
          link.addEventListener("error", done, { once: true });
        }),
    ),
  );
}
