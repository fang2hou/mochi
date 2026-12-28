// Runs in the page. A date, an amount, a time or a quantity that stands alone is one word, and no line breaks in it.
// With hiragana between the figures and the words, as in 6時10分の連絡船, it is a phrase and may break after them.
export function brokenValues(): readonly string[] {
  const value =
    /^[^\p{L}\d]{0,3}\d[\d\s.,:/–-]*(?:\p{L}{0,4}[\d\s.,:/–-]*){0,3}[^\p{L}\d]{0,3}$/u;
  const range = document.createRange();
  const problems = new Set<string>();
  const texts = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
  while (texts.nextNode()) {
    const text = texts.currentNode as Text;
    const written = text.data.trim();
    if (written.length < 3 || written.length > 16 || !value.test(written))
      continue;
    if (/\p{Script=Hiragana}/u.test(written)) continue;
    if (text.parentElement?.closest("pre, code, .ui-spoken")) continue;
    range.selectNodeContents(text);
    const lines = [...range.getClientRects()].filter(({ width }) => width > 1);
    const [first, last] = [lines[0], lines.at(-1)];
    if (first && last && last.top > first.top + first.height / 2)
      problems.add(
        `“${written}” is broken: ${text.parentElement?.className ?? ""}`,
      );
  }
  return [...problems];
}
