// Runs in the page: names what is pressed and has no corners, for its ground would be square under the pointer.
export function squareGrounds(): string[] {
  const square = [...document.querySelectorAll(".ui-press")].filter(
    (each) =>
      each.getClientRects().length > 0 &&
      getComputedStyle(each).borderTopLeftRadius === "0px",
  );
  return [
    ...new Set(
      square.map(
        (each) => `.${each.classList[0]} is pressed and has no corners`,
      ),
    ),
  ];
}
