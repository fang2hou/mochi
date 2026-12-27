import "./rest-unseen.css";

// Asked once for all that has changed, for a browser goes through every animation of the page to answer.
function endlessOf(elements: ReadonlySet<Element>) {
  const found = new Map<Element, Animation[]>();
  for (const animation of document.getAnimations()) {
    const { effect } = animation;
    if (!(effect instanceof KeyframeEffect) || effect.target === null) continue;
    if (!elements.has(effect.target)) continue;
    if (effect.getTiming().iterations !== Infinity) continue;
    found.set(effect.target, [...(found.get(effect.target) ?? []), animation]);
  }
  return found;
}

// A browser goes on with an animation without end where nobody can see it, and the page with it, frame after frame. The
// sheet that has one is loaded together with this file, and it rests until it comes into view.
function watch() {
  const beginnings = new WeakMap<Animation, CSSNumberish>();
  const seen = new IntersectionObserver((entries) => {
    const changed = new Map<Element, boolean>();
    for (const { target, isIntersecting } of entries)
      if (target.hasAttribute("data-unseen") === isIntersecting)
        changed.set(target, isIntersecting);
      else changed.delete(target);
    if (changed.size === 0) return;
    const endless = endlessOf(new Set(changed.keys()));
    for (const [element, isSeen] of changed) {
      if (!isSeen)
        for (const animation of endless.get(element) ?? [])
          if (animation.startTime !== null)
            beginnings.set(animation, animation.startTime);
      element.toggleAttribute("data-unseen", !isSeen);
    }
    for (const [element, isSeen] of changed) {
      // Where `content-visibility` leaves it out of the page, it would take in the new style only when asked.
      for (const part of [null, "::before", "::after"])
        void getComputedStyle(element, part).animationPlayState;
      if (!isSeen) continue;
      // It goes on as if it had never stopped, so what runs in step with others still does.
      for (const animation of endless.get(element) ?? []) {
        const beginning = beginnings.get(animation);
        if (beginning !== undefined && animation.playState === "running")
          animation.startTime = beginning;
      }
    }
  });
  document.addEventListener(
    "animationstart",
    ({ target, animationName, pseudoElement }) => {
      if (
        animationName.startsWith("ui-") &&
        target instanceof Element &&
        getComputedStyle(
          target,
          pseudoElement,
        ).animationIterationCount.includes("infinite")
      )
        seen.observe(target);
    },
  );
}

if (typeof document !== "undefined") watch();
