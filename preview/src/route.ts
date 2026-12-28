import {
  startTransition,
  useEffect,
  useState,
  useSyncExternalStore,
} from "react";
import { afterPaint } from "./loading";
import { sharedPages } from "./shared-pages";

let known = { hash: "", route: "" };

function routeOf(): string {
  if (known.hash !== location.hash)
    known = { hash: location.hash, route: routeAt() };
  return known.route;
}

function routeAt(): string {
  // A link to a heading of an example stays on its page.
  if (/^#[^/]/.test(location.hash) && known.route !== "") {
    const id = decodeURIComponent(location.hash.slice(1));
    if (document.getElementById(id) !== null) return known.route;
  }
  const route = decodeURIComponent(location.hash.replace(/^#\/?/, ""));
  return sharedPages[route.split("/")[0] ?? ""] ?? route;
}

const subscribe = (onChange: () => void) => {
  addEventListener("hashchange", onChange);
  return () => removeEventListener("hashchange", onChange);
};

const whole = (route: string) => route;

// Where the address points. For what is pressed to get there, which answers at once. Whoever needs only a part of it
// says which, and hears of nothing else.
export const useRoute = (part: (route: string) => string = whole): string =>
  useSyncExternalStore(subscribe, () => part(routeOf()));

const atOnce = () => undefined;

// The page itself is large and follows once the pressed control is painted and the code is there; another press
// interrupts it.
export function useShownRoute(
  codeFor: (route: string) => Promise<unknown> | undefined = atOnce,
): string {
  const [route, setRoute] = useState(routeOf);
  useEffect(
    () =>
      subscribe(() =>
        afterPaint(() => {
          const asked = routeOf();
          const follow = () => {
            if (asked === routeOf()) startTransition(() => setRoute(asked));
          };
          const code = codeFor(asked);
          if (code === undefined) follow();
          else void code.then(follow);
        }),
      ),
    [codeFor],
  );
  return route;
}
