// Runs in the page: names the fields a password manager or the browser would fill together with those of another example.
// It takes all that stand in no form for one form, and shares a number or a code out among the fields that ask for it.
export const sharedForms = (): string[] => {
  const problems: string[] = [];
  for (const example of document.querySelectorAll("[data-example]")) {
    const seen = new Map<HTMLFormElement, Set<string>>();
    for (const field of example.querySelectorAll<HTMLInputElement>(
      "input[autocomplete], input[type=password]",
    )) {
      const wanted = field.getAttribute("autocomplete") ?? "password";
      if (/^(?:|on|off)$/.test(wanted) || field.closest("[data-mochi-ok]"))
        continue;
      const { form } = field;
      const place = `${example.getAttribute("data-example")}, ${wanted}`;
      if (form === null) {
        problems.push(`${place}: in no form`);
        continue;
      }
      const others = seen.get(form) ?? new Set();
      if (/cc-number|one-time-code/.test(wanted) && others.has(wanted))
        problems.push(`${place}: twice in one form`);
      seen.set(form, others.add(wanted));
    }
  }
  return problems;
};
