// Runs in the page. Safari before 27 leaves the gap between digits and ideographs out of the width of a line that holds
// more than words, pictures and empty boxes, so its end falls into a second line. Any browser shows such a line.
export function narrowLines(): string[] {
  const gap =
    /[\u3040-\u30ff\u4e00-\u9fff][\dA-Za-z]|[\dA-Za-z][\u3040-\u30ff\u4e00-\u9fff]/;
  const isOut = ({ position, float }: CSSStyleDeclaration) =>
    position === "absolute" || position === "fixed" || float !== "none";
  const paints = (element: Element, pseudo: string) => {
    const style = getComputedStyle(element, pseudo);
    return !/^(?:none|normal)$/.test(style.content) && isOut(style);
  };
  const isFilled = (box: Element) =>
    [...box.childNodes].some((child) =>
      child instanceof Element
        ? !isOut(getComputedStyle(child))
        : child.textContent !== "",
    );
  const holdsMore = (line: Element): boolean =>
    paints(line, "::before") ||
    paints(line, "::after") ||
    [...line.children].some((child) => {
      const style = getComputedStyle(child);
      if (style.display === "none" || child instanceof SVGElement) return false;
      if (isOut(style)) return true;
      return style.display === "inline" ? holdsMore(child) : isFilled(child);
    });
  const wordsOf = new Map<Element, string>();
  const texts = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
  while (texts.nextNode()) {
    let line = texts.currentNode.parentElement;
    while (line && getComputedStyle(line).display === "inline")
      line = line.parentElement;
    if (line)
      wordsOf.set(
        line,
        (wordsOf.get(line) ?? "") + texts.currentNode.textContent,
      );
  }
  const mixed = [...wordsOf.keys()].filter((line) => {
    if (!gap.test(wordsOf.get(line) ?? "")) return false;
    const style = getComputedStyle(line);
    return (
      style.getPropertyValue("text-autospace") === "normal" &&
      !/flex|grid/.test(style.display) &&
      line.getClientRects().length > 0 &&
      holdsMore(line)
    );
  });

  // A line that something wider makes wider is as wide as its words. All at once, for each reading lays out the page.
  const widths = mixed.map((line) => line.getBoundingClientRect().width);
  const probes = mixed.map((line) => {
    const probe = document.createElement("span");
    probe.style.cssText = "display: inline-block; width: 24px";
    line.append(probe);
    return probe;
  });
  const narrow = mixed.filter(
    (line, at) => line.getBoundingClientRect().width > (widths[at] ?? 0) + 1,
  );
  for (const probe of probes) probe.remove();
  return [
    ...new Set(
      narrow.map(
        (line) =>
          `.${line.classList[0] ?? line.localName} is as wide as its words and holds more than them, which Safari before 27 takes too narrow; ui-beside-words goes around what is out of the flow`,
      ),
    ),
  ];
}
