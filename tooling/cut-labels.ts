// Runs in the page, after every tile of the opening page has loaded: names each text a box in the scene cuts off, with an
// ellipsis or without. What runs out over the edge of the tile itself does so on purpose.
export function cutLabels(): readonly string[] {
  const slack = 0.5;
  // Names beside a line that is drawn over them, a paper one looks at closely, and a word on its way to another.
  const meant = ".pv-split__notes, .ui-document-view__frame, .ui-text-morph";
  const problems = new Set<string>();

  for (const scene of document.querySelectorAll(".pv-tile .pv-scene")) {
    const name = scene.className.replace(/^.*pv-scene--(\S+).*$/, "$1");
    const say = (text: string) =>
      problems.add(`The tile ${name}: a text is cut, "${text.slice(0, 24)}"`);
    const clips = new Map<Element, DOMRect | undefined>();
    const clipOf = (element: Element): DOMRect | undefined => {
      if (element === scene) return undefined;
      if (!clips.has(element))
        clips.set(
          element,
          getComputedStyle(element).overflowX === "visible"
            ? element.parentElement === null
              ? undefined
              : clipOf(element.parentElement)
            : element.getBoundingClientRect(),
        );
      return clips.get(element);
    };

    for (const field of scene.querySelectorAll("input"))
      if (field.clientWidth > 4 && field.scrollWidth > field.clientWidth + 1)
        say(field.value || field.placeholder);

    const texts = document.createTreeWalker(scene, NodeFilter.SHOW_TEXT);
    for (let node = texts.nextNode(); node; node = texts.nextNode()) {
      const text = node.textContent?.trim() ?? "";
      const element = node.parentElement;
      if (text === "" || element === null) continue;
      const clip = clipOf(element);
      if (clip === undefined || clip.width < 2) continue;
      const range = document.createRange();
      range.selectNodeContents(node);
      const { left, right, width } = range.getBoundingClientRect();
      if (
        width > 0 &&
        (left < clip.left - slack || right > clip.right + slack) &&
        element.closest(meant) === null &&
        element.checkVisibility({
          opacityProperty: true,
          visibilityProperty: true,
        })
      )
        say(text);
    }
  }
  return [...problems];
}
