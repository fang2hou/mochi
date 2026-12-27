"use client";

import { useEffect, useLayoutEffect, useRef, useState } from "react";
import {
  type AddressCountry,
  type AddressPath,
  type AddressPlace,
  type AddressSource,
  type AddressValue,
  commonPath,
  emptyAddress,
  isCodeBegun,
  keyOf,
  linesOf,
  postalCodeIn,
  type ReadAddress,
  readPath,
  samePlace,
  typedForm,
} from "./address";

// A service is asked once the fingers rest.
const searchAfterMs = 150;
// Shorter than this a pasted text is a name to look for.
const leastWritten = 4;

export interface AddressOptions {
  readonly country: AddressCountry;
  readonly source: AddressSource;
  readonly value?: AddressValue;
  readonly defaultValue?: AddressValue;
  readonly onValueChange?: (value: AddressValue) => void;
}

// The pieces that have just come: from which on, and where the last one was pressed.
export interface AddressArrival {
  readonly from: number;
  readonly pressed?: DOMRect;
}

export type AddressTrouble = "unknown" | "failed";

interface Level {
  readonly key: string;
  readonly places?: readonly AddressPlace[];
}

interface Found {
  readonly text: string;
  readonly paths: readonly AddressPath[];
}

const sharedLength = (one: AddressPath, other: AddressPath) => {
  const parting = one.findIndex(
    (place, index) => !samePlace(place, other[index]),
  );
  return parting === -1 ? one.length : parting;
};

// What happens in an address field: which level is open, what is typed, asked and answered. An answer that comes after
// something else was typed or chosen is dropped.
export function useAddress({
  country,
  source,
  value,
  defaultValue = emptyAddress,
  onValueChange,
}: AddressOptions) {
  const [own, setOwn] = useState(defaultValue);
  const address = value ?? own;
  const [query, setQuery] = useState("");
  const [open, setOpen] = useState(false);
  const [level, setLevel] = useState(0);
  const [loaded, setLoaded] = useState<Level>();
  const [attempt, setAttempt] = useState(0);
  const [choices, setChoices] = useState<readonly AddressPath[]>();
  const [found, setFound] = useState<Found>();
  const [trouble, setTrouble] = useState<AddressTrouble>();
  const [looking, setLooking] = useState(false);
  const [editsCode, setEditsCode] = useState(false);
  const [arrival, setArrival] = useState<AddressArrival>();
  const [hasLines, setHasLines] = useState(address.path.length > 0);
  // Counts the times the places were complete, for whoever takes the caret on to the street.
  const [completed, setCompleted] = useState(0);

  const latest = useRef(address);
  const asked = useRef(source);
  useLayoutEffect(() => {
    latest.current = address;
    asked.current = source;
  });
  const levels = useRef<{
    readonly country: AddressCountry;
    readonly known: Map<string, Promise<readonly AddressPlace[]>>;
  }>(undefined);
  const asking = useRef<AbortController>(undefined);
  const goesOn = useRef(false);
  useEffect(() => () => asking.current?.abort(), []);

  const change = (next: Partial<AddressValue>) => {
    const whole = { ...latest.current, ...next };
    latest.current = whole;
    setOwn(whole);
    onValueChange?.(whole);
  };

  const childrenOf = (path: AddressPath) => {
    if (levels.current?.country !== country)
      levels.current = { country, known: new Map() };
    const { known } = levels.current;
    const key = keyOf(path);
    const load = async () => {
      const places = await asked.current.children(path);
      const lists = await Promise.all(
        places.map((place) =>
          country.fillers?.includes(place.name)
            ? asked.current.children([...path, place])
            : Promise.resolve([place]),
        ),
      );
      return lists.flat();
    };
    const loading =
      known.get(key) ??
      load().catch((error: unknown) => {
        known.delete(key);
        throw error;
      });
    known.set(key, loading);
    return loading;
  };

  const stop = () => {
    asking.current?.abort();
    setLooking(false);
  };
  const ask = () => {
    stop();
    asking.current = new AbortController();
    setLooking(true);
    return asking.current.signal;
  };

  const finish = () => {
    goesOn.current = false;
    setOpen(false);
    setHasLines(true);
    setCompleted((count) => count + 1);
  };

  const base = choices ? commonPath(choices) : address.path.slice(0, level);
  const key = keyOf(base);
  const isChoosing = choices !== undefined;
  const belowBase = useRef(childrenOf);
  const end = useRef(finish);
  const from = useRef(base);
  useLayoutEffect(() => {
    belowBase.current = childrenOf;
    end.current = finish;
    from.current = base;
  });
  useEffect(() => {
    if (!open || isChoosing) return undefined;
    let current = true;
    const path = from.current;
    belowBase.current(path).then(
      (places) => {
        if (!current) return;
        if (places.length > 0 || path.length === 0) setLoaded({ key, places });
        else if (goesOn.current) end.current();
        else setLevel(path.length - 1);
      },
      () => {
        if (current) setLoaded({ key });
      },
    );
    return () => {
      current = false;
    };
  }, [open, isChoosing, key, attempt, country]);

  const typed = isCodeBegun(query) || editsCode ? "" : typedForm(query);
  const searches = open && typed !== "" && source.search !== undefined;
  useEffect(() => {
    if (!searches) return undefined;
    const controller = new AbortController();
    const { signal } = controller;
    const answer = (paths: readonly AddressPath[]) => {
      if (!signal.aborted) setFound({ text: query, paths });
    };
    const timer = window.setTimeout(() => {
      asked.current.search?.(query, signal).then(answer, () => answer([]));
    }, searchAfterMs);
    return () => {
      window.clearTimeout(timer);
      controller.abort();
    };
  }, [searches, query]);

  const settle = (path: AddressPath, code: string, pressed?: DOMRect) => {
    const before = latest.current;
    const kept = sharedLength(path, before.path);
    const isSame = kept === path.length;
    setQuery("");
    setChoices(undefined);
    setTrouble(undefined);
    setEditsCode(false);
    setLevel(path.length);
    if (isSame && (code === "" || code === before.postalCode)) return;
    if (!isSame || before.path.length === path.length)
      setArrival({ from: kept, pressed });
    change({ path: isSame ? before.path : path, postalCode: code });
  };

  const codeFor = (path: AddressPath) => {
    const known = path.at(-1)?.postalCode;
    if (known !== undefined) return country.writePostalCode(known);
    const byHand = postalCodeIn(country, query)?.digits;
    if (byHand !== undefined) return country.writePostalCode(byHand);
    const { path: before, postalCode } = latest.current;
    return sharedLength(before, path) === before.length ? postalCode : "";
  };

  const goOn = (path: AddressPath) => {
    if (path.at(-1)?.isLast === true) finish();
    else {
      goesOn.current = true;
      setOpen(true);
    }
  };

  const choose = (path: AddressPath, pressed?: DOMRect) => {
    stop();
    const wasWhole = latest.current.path;
    const isKept = sharedLength(path, wasWhole) === path.length;
    settle(path, isKept ? latest.current.postalCode : codeFor(path), pressed);
    if (isKept && path.length === wasWhole.length) finish();
    else goOn(path);
  };

  // Pieces that come by themselves: the panel opens only where there is something left to choose.
  const arrive = async (
    path: AddressPath,
    code: string,
    signal: AbortSignal,
    // A street stands behind it, so there is nothing left to choose.
    isWhole = false,
  ) => {
    settle(path, code);
    if (isWhole || path.at(-1)?.isLast === true) {
      finish();
      return;
    }
    const isEnd = await childrenOf(path).then(
      (places) => places.length === 0,
      () => false,
    );
    if (signal.aborted) return;
    if (isEnd) finish();
    else goOn(path);
  };

  const offer = (paths: readonly AddressPath[], code: string) => {
    settle(commonPath(paths), code);
    setChoices(paths);
    setOpen(true);
  };

  const lookUp = async (digits: string) => {
    const code = country.writePostalCode(digits);
    if (asked.current.lookUp === undefined) {
      change({ postalCode: code });
      setQuery("");
      setEditsCode(false);
      return;
    }
    const signal = ask();
    try {
      const paths = await asked.current.lookUp(digits, signal);
      if (signal.aborted) return;
      const [first, ...others] = paths;
      if (first === undefined) setTrouble("unknown");
      else if (others.length === 0) await arrive(first, code, signal);
      else offer(paths, code);
    } catch {
      if (!signal.aborted) setTrouble("failed");
    }
    if (!signal.aborted) setLooking(false);
  };

  // An address written elsewhere, pasted or filled in by the browser.
  const read = async (text: string) => {
    const code = postalCodeIn(country, text);
    const written = code?.rest ?? text;
    const signal = ask();
    const { path, rest } = await readPath(country, written, childrenOf).catch(
      (): ReadAddress => ({ path: [], rest: written }),
    );
    if (signal.aborted) return;
    if (path.length === 0) {
      if (code !== undefined) await lookUp(code.digits);
      else setLooking(false);
      return;
    }
    const lines = linesOf(country, rest);
    if (rest !== "") change(lines);
    const known = path.at(-1)?.postalCode;
    const digits = code?.digits ?? known;
    await arrive(
      path,
      digits === undefined ? "" : country.writePostalCode(digits),
      signal,
      rest !== "",
    );
    if (!signal.aborted) setLooking(false);
  };

  const type = (text: string, isPasted: boolean) => {
    stop();
    setQuery(text);
    setTrouble(undefined);
    const code = postalCodeIn(country, text);
    if (code?.rest === "") {
      setOpen(false);
      void lookUp(code.digits);
      return;
    }
    // Names are no help with a code, and the panel would cover what is said about it.
    const isCode = editsCode || isCodeBegun(text);
    setOpen(!isCode);
    if (isCode) return;
    if (isPasted && text.trim().length >= leastWritten) void read(text);
  };

  const show = () => {
    if (open) return;
    const { path } = latest.current;
    goesOn.current = false;
    setLevel(path.at(-1)?.isLast === true ? path.length - 1 : path.length);
    setOpen(true);
  };

  const revisit = (index: number) => {
    stop();
    goesOn.current = false;
    setQuery("");
    setEditsCode(false);
    setTrouble(undefined);
    setChoices(undefined);
    setLevel(index);
    setOpen(true);
  };

  const editCode = () => {
    stop();
    setOpen(false);
    setChoices(undefined);
    setEditsCode(true);
    setQuery(latest.current.postalCode);
  };

  // A code nobody knows is kept as it was typed: new ones come before the lists have them.
  const leave = () => {
    stop();
    goesOn.current = false;
    setOpen(false);
    const byHand = postalCodeIn(country, query)?.digits;
    if (byHand !== undefined)
      change({ postalCode: country.writePostalCode(byHand) });
    else if (editsCode && query.trim() === "") change({ postalCode: "" });
    if (editsCode || byHand !== undefined) setQuery("");
    setEditsCode(false);
  };

  const cancel = () => {
    stop();
    setQuery("");
    setTrouble(undefined);
    setEditsCode(false);
  };

  const removeLast = () => {
    const { path, postalCode } = latest.current;
    if (path.length === 0) {
      if (postalCode !== "") change({ postalCode: "" });
      return;
    }
    change({ path: path.slice(0, -1), postalCode: "" });
    revisit(path.length - 1);
  };

  const clear = () => {
    cancel();
    change(emptyAddress);
    setHasLines(false);
    revisit(0);
  };

  const isLoaded = loaded?.key === key;
  return {
    address,
    query,
    typed,
    open,
    base,
    choices,
    trouble,
    looking,
    editsCode,
    arrival,
    completed,
    hasLines: hasLines || address.street !== "" || address.building !== "",
    places: isLoaded ? loaded.places : undefined,
    hasFailed: isLoaded && loaded.places === undefined,
    found: typed === "" ? undefined : found,
    isSearching: searches && found?.text !== query,
    change,
    type,
    read,
    choose,
    show,
    revisit,
    editCode,
    leave,
    cancel,
    removeLast,
    clear,
    retry: () => {
      setLoaded(undefined);
      setAttempt((count) => count + 1);
    },
    retryCode: () => {
      const code = postalCodeIn(country, query);
      if (code !== undefined) void lookUp(code.digits);
    },
  };
}
