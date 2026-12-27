// Runs `start` whenever some of the element comes into view, and what it returned when nothing of it is left there.
export function whileSeen(element: Element, start: () => () => void) {
  let stop: (() => void) | undefined;
  const observer = new IntersectionObserver((entries) => {
    if (entries.at(-1)?.isIntersecting !== true) {
      stop?.();
      stop = undefined;
    } else stop ??= start();
  });
  observer.observe(element);
  return () => {
    observer.disconnect();
    stop?.();
  };
}

// The same for the page as a whole, which is not seen while another tab is in front of it.
export function whilePageSeen(start: () => () => void) {
  let stop: (() => void) | undefined;
  const look = () => {
    if (document.hidden) {
      stop?.();
      stop = undefined;
    } else stop ??= start();
  };
  look();
  document.addEventListener("visibilitychange", look);
  return () => {
    document.removeEventListener("visibilitychange", look);
    stop?.();
  };
}
