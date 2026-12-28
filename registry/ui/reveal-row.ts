import { still } from "./glide";

const fadeRoom = 56;

// Scrolls the list of a row until it stands clear of the fades; in the middle when it has just come. By hand, because
// `scrollIntoView` would also scroll what is around the list, such as a drawer that is still on its way in.
export function revealRow(row: HTMLElement, arrives: boolean) {
  const view = row.closest(".ui-scroll-area__viewport");
  if (view === null) return;
  const box = row.getBoundingClientRect();
  const frame = view.getBoundingClientRect();
  const above = box.top - frame.top - fadeRoom;
  const below = box.bottom - frame.bottom + fadeRoom;
  const way = above < 0 ? above : Math.max(below, 0);
  if (way === 0) return;
  if (arrives)
    view.scrollTop += (box.top + box.bottom - frame.top - frame.bottom) / 2;
  else view.scrollBy({ top: way, behavior: still() ? "auto" : "smooth" });
}
