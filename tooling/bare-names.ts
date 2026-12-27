// Runs in the page: names of values, such as `{sum}`, that stand in a text or a label in place of the value.
export function bareNames(): string[] {
  // `open={false}` in a note is a prop.
  const name = /(?<!=)\{[a-z]\w*\}/i;
  const code = "pre, code, script, style";
  const labels = [
    "aria-label",
    "aria-description",
    "alt",
    "title",
    "placeholder",
  ];
  const found = new Set<string>();
  const look = (text: string | null, place: Element | null) => {
    if (text !== null && name.test(text) && place?.closest(code) === null)
      found.add(`“${text.trim().slice(0, 60)}” lacks a value`);
  };
  const texts = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
  while (texts.nextNode()) {
    const text = texts.currentNode;
    look(text.textContent, text.parentElement);
  }
  for (const label of labels)
    for (const each of document.querySelectorAll(`[${label}*="{"]`))
      look(each.getAttribute(label), each);
  return [...found];
}
