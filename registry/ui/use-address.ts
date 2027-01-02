"use client";

import { useEffect, useLayoutEffect, useRef, useState } from "react";
import {
  type AddressCountry,
  type AddressHit,
  type AddressPath,
  type AddressPlace,
  type AddressSource,
  type AddressValue,
  commonPath,
  emptyAddress,
  isCodeBegun,
  keyOf,
  linesOf,
  plain,
  type PostalChoice,
  postalCodeIn,
  readPath,
  samePlace,
  typedForm,
  withNumber,
  withoutPlaces,
} from "./address";
import {
  type CodeAnswer,
  codeAfter,
  type PlacesAnswer,
  placesAfter,
} from "./address-agreement";

// A service is asked once the fingers rest.
const searchAfterMs = 150;
// What takes longer is said, so that nobody waits for it.
const slowAfterMs = 3000;
// Shorter than this a pasted text is a name to look for.
const leastWritten = 4;

export interface AddressOptions {
  /** The country configuration defining administrative levels, postal code rules, and address formatting. */
  readonly country: AddressCountry;
  /** The data source for administrative places, such as a service, file, or lookup table. */
  readonly source: AddressSource;
  /** The controlled address value. */
  readonly value?: AddressValue;
  /** The initial address value, when uncontrolled. */
  readonly defaultValue?: AddressValue;
  /** Called with the full address object whenever any part changes. */
  readonly onValueChange?: (value: AddressValue) => void;
}

// The pieces that have just come: from which on, and where the last one was pressed.
export interface AddressArrival {
  readonly from: number;
  readonly pressed?: DOMRect;
}

export type AddressTrouble = "unknown" | "failed";

// What is said about the code and the places, for as long as neither has changed.
export type AddressNote =
  | {
      readonly kind: "choose";
      readonly choices: readonly PostalChoice[];
      // Asked at once, and not only when somebody presses for it.
      readonly opens: boolean;
    }
  | Extract<CodeAnswer, { readonly kind: "differs" | "elsewhere" }>;

// Where the caret goes next. `turn` tells one wish from the one before it.
export interface AddressGoal {
  // `lines` is what is still empty behind the places, `number` the number whatever it holds.
  readonly to: "names" | "number" | "lines";
  readonly turn: number;
}

interface Level {
  readonly key: string;
  readonly places?: readonly AddressPlace[];
}

interface Found {
  readonly text: string;
  readonly paths: readonly AddressPath[];
}

interface Said {
  readonly note: AddressNote;
  readonly about: string;
}

const sharedLength = (one: AddressPath, other: AddressPath) => {
  const parting = one.findIndex(
    (place, index) => !samePlace(place, other[index]),
  );
  return parting === -1 ? one.length : parting;
};

const aboutOf = ({ postalCode, path }: AddressValue) =>
  `${postalCode} ${keyOf(path)}`;

const isAtEnd = (path: AddressPath) => path.at(-1)?.isLast === true;

const joined = (path: AddressPath) => path.map(({ name }) => name).join("");

const beginsWithNumber = /^\d/;

// What happens in an address: which level is open, what is typed, asked and answered. An answer that comes after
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
  const [first] = useState(address);
  const [query, setQuery] = useState("");
  const [open, setOpen] = useState(false);
  const [level, setLevel] = useState(0);
  const [loaded, setLoaded] = useState<Level>();
  const [attempt, setAttempt] = useState(0);
  const [choices, setChoices] = useState<readonly AddressHit[]>();
  const [found, setFound] = useState<Found>();
  const [trouble, setTrouble] = useState<AddressTrouble>();
  const [said, setSaid] = useState<Said>();
  const [looking, setLooking] = useState(false);
  const [slow, setSlow] = useState(false);
  const [arrival, setArrival] = useState<AddressArrival>();
  const [goal, setGoal] = useState<AddressGoal>({ to: "names", turn: 0 });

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
  // What the field has put in by itself, and so may put in anew.
  const filledIn = useRef(emptyAddress);
  const answered = useRef<{
    readonly code: string;
    readonly hits: readonly AddressHit[];
  }>({ code: "", hits: [] });
  useEffect(() => () => asking.current?.abort(), []);
  useEffect(() => {
    if (!looking) return undefined;
    const timer = window.setTimeout(() => setSlow(true), slowAfterMs);
    return () => {
      window.clearTimeout(timer);
      setSlow(false);
    };
  }, [looking]);

  const change = (next: Partial<AddressValue>) => {
    const whole = { ...latest.current, ...next };
    latest.current = whole;
    setOwn(whole);
    onValueChange?.(whole);
  };
  const fillIn = (next: Partial<AddressValue>) => {
    filledIn.current = { ...filledIn.current, ...next };
    change(next);
  };
  const isFilledIn = (part: "postalCode" | "street" | "building") =>
    latest.current[part] === "" ||
    latest.current[part] === filledIn.current[part];
  const hasFilledPath = () =>
    latest.current.path.length === 0 ||
    keyOf(latest.current.path) === keyOf(filledIn.current.path);

  const goTo = (to: AddressGoal["to"]) =>
    setGoal(({ turn }) => ({ to, turn: turn + 1 }));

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

  const digitsNow = () =>
    postalCodeIn(country, latest.current.postalCode)?.digits ?? "";

  const say = (note: AddressNote) =>
    setSaid({ note, about: aboutOf(latest.current) });

  const hitsOf = async (code: string) => {
    if (code === "" || asked.current.lookUp === undefined) return [];
    if (answered.current.code === code) return answered.current.hits;
    const { signal } = new AbortController();
    const hits = await asked.current
      .lookUp(code, signal)
      .catch(() => undefined);
    if (hits !== undefined) answered.current = { code, hits };
    return hits ?? [];
  };

  const heed = (answer: CodeAnswer, opens: boolean) => {
    if (answer.kind === "fill") {
      if (answer.code !== digitsNow())
        fillIn({ postalCode: country.writePostalCode(answer.code) });
    } else if (answer.kind === "choose") say({ ...answer, opens });
    else if (answer.kind !== "keep") say(answer);
  };

  // The places are complete: the code follows them, or it is said that it does not.
  const agree = async (opens: boolean) => {
    const about = aboutOf(latest.current);
    const { path } = latest.current;
    const code = digitsNow();
    const mayFill = isFilledIn("postalCode");
    const hits = mayFill ? [] : await hitsOf(code);
    if (about !== aboutOf(latest.current)) return;
    heed(codeAfter(path, code, mayFill, hits), opens && mayFill);
  };

  const finish = () => {
    goesOn.current = false;
    setOpen(false);
    goTo("lines");
    void agree(true);
  };

  const base = choices
    ? commonPath(choices.map(({ path }) => path))
    : address.path.slice(0, level);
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

  const typed = isCodeBegun(query) ? "" : typedForm(query);
  const searches = open && typed !== "" && source.search !== undefined;
  useEffect(() => {
    if (!searches) return undefined;
    const controller = new AbortController();
    const { signal } = controller;
    const answer = (paths: readonly AddressPath[]) => {
      if (!signal.aborted) setFound({ text: query, paths });
    };
    const timer = window.setTimeout(() => {
      asked.current
        .search?.(query, signal, from.current)
        .then(answer, () => answer([]));
    }, searchAfterMs);
    return () => {
      window.clearTimeout(timer);
      controller.abort();
    };
  }, [searches, query]);

  const settle = (path: AddressPath, isOurs: boolean, pressed?: DOMRect) => {
    const before = latest.current;
    const kept = sharedLength(path, before.path);
    const isSame = kept === path.length && kept === before.path.length;
    setQuery("");
    setChoices(undefined);
    setTrouble(undefined);
    setLevel(path.length);
    if (isOurs) filledIn.current = { ...filledIn.current, path };
    if (isSame) return;
    setArrival({ from: kept, pressed });
    const street = withoutPlaces(path, before.street);
    change({ path, street });
    // A code that came with other places goes with them; one that somebody wrote is spoken of at the end.
    if (
      before.postalCode !== "" &&
      isFilledIn("postalCode") &&
      codeAfter(path, digitsNow(), true, answered.current.hits).kind !== "keep"
    )
      fillIn({ postalCode: "" });
  };

  const goOn = (path: AddressPath) => {
    if (isAtEnd(path)) {
      finish();
      return;
    }
    goesOn.current = true;
    setOpen(true);
    goTo("names");
  };

  // The panel opens only where there is something left to choose.
  const goOnFrom = async (path: AddressPath, signal: AbortSignal) => {
    const isEnd =
      isAtEnd(path) ||
      (await childrenOf(path).then(
        (places) => places.length === 0,
        () => false,
      ));
    if (signal.aborted) return;
    if (isEnd) finish();
    else goOn(path);
  };

  const arrive = (hit: AddressHit) => {
    settle(hit.path, true);
    const { street = "", building = "" } = hit;
    fillIn({
      ...(isFilledIn("street") && { street }),
      ...(isFilledIn("building") && { building }),
    });
  };

  const offer = (hits: readonly AddressHit[]) => {
    settle(commonPath(hits.map(({ path }) => path)), true);
    setChoices(hits);
    setOpen(true);
    goTo("names");
  };

  const answerCode = async (answer: PlacesAnswer, signal: AbortSignal) => {
    if (answer.kind === "unknown") setTrouble("unknown");
    else if (answer.kind === "offer") offer(answer.hits);
    else if (answer.kind === "arrive") {
      arrive(answer.hit);
      await goOnFrom(answer.hit.path, signal);
    } else {
      heed(answer, false);
      if (answer.kind === "keep") goTo("lines");
    }
  };

  const lookUp = async (code: string) => {
    if (asked.current.lookUp === undefined) return;
    const signal = ask();
    setTrouble(undefined);
    try {
      const hits = await asked.current.lookUp(code, signal);
      if (signal.aborted) return;
      answered.current = { code, hits };
      const { path } = latest.current;
      await answerCode(placesAfter(hits, path, code, hasFilledPath()), signal);
    } catch {
      if (!signal.aborted) setTrouble("failed");
    }
    if (!signal.aborted) setLooking(false);
  };

  const typeCode = (text: string) => {
    const digits = postalCodeIn(country, text)?.digits;
    const isNew = digits !== undefined && digits !== digitsNow();
    if (digits === undefined || isNew) {
      stop();
      setTrouble(undefined);
      setChoices(undefined);
      setOpen(false);
    }
    change({
      postalCode: digits === undefined ? text : country.writePostalCode(digits),
    });
    if (isNew) void lookUp(digits);
  };

  const fromTheTop = async (
    written: string,
    signal: AbortSignal,
  ): Promise<{ readonly path: AddressPath; readonly rest: string }> => {
    const read = await readPath(country, written, childrenOf);
    if (read.path.length > 0 || asked.current.search === undefined) return read;
    // One rarely writes the prefecture in front of a large city.
    const text = plain(written).trim();
    for (let length = 2; length <= Math.min(text.length, 8); length += 1) {
      const name = text.slice(0, length);
      if (!country.ending.test(name)) continue;
      const paths = await asked.current.search(name, signal, []);
      const [only, ...others] = paths.filter(
        (path) => path.at(-1)?.name === name,
      );
      if (only !== undefined && others.length === 0)
        return readPath(country, text.slice(length), childrenOf, only);
    }
    return read;
  };

  // An address written elsewhere, pasted or filled in by the browser.
  const read = async (text: string, start: AddressPath = []) => {
    const code = postalCodeIn(country, text)?.digits;
    const written = postalCodeIn(country, text)?.rest ?? text;
    const signal = ask();
    const { path, rest } = await (
      start.length === 0
        ? fromTheTop(written, signal)
        : readPath(country, written, childrenOf, start)
    ).catch(() => ({ path: start, rest: written }));
    if (signal.aborted) return;
    setLooking(false);
    if (path.length === start.length && start.length > 0) {
      await read(text);
      return;
    }
    if (path.length === 0) {
      if (code === undefined) return;
      if (code === digitsNow()) await lookUp(code);
      else typeCode(code);
      return;
    }
    if (code !== undefined)
      change({ postalCode: country.writePostalCode(code) });
    settle(path, false);
    if (rest === "") {
      await goOnFrom(path, signal);
      return;
    }
    const { street, building } = linesOf(country, rest);
    change(building === "" ? { street } : { street, building });
    finish();
  };

  const toNumber = (text: string) => {
    setQuery("");
    change({ street: text });
    setOpen(false);
    goTo("number");
  };

  const isFar = (path: AddressPath) =>
    path.length >= country.leastLevels || isAtEnd(path);

  // A number that is typed on behind a name belongs behind it: 神宮前3 is 神宮前 and 3.
  const goesToNumber = (text: string) => {
    const { path, street } = latest.current;
    const places = loaded?.key === key ? loaded.places : undefined;
    if (!open || isChoosing || street !== "" || places === undefined)
      return false;
    const split = withNumber(places, text);
    if (split === undefined) return false;
    if (split.place !== undefined) {
      const whole = [...base, split.place];
      if (!isFar(whole)) return false;
      settle(whole, false);
      toNumber(split.number);
      void agree(false);
      return true;
    }
    if (!isFar(path) || base.length < path.length) return false;
    toNumber(split.number);
    return true;
  };

  const type = (
    text: string,
    { isPasted, isComposing }: Readonly<Record<string, boolean>>,
  ) => {
    stop();
    setTrouble(undefined);
    const code = postalCodeIn(country, text);
    if (code?.rest === "") {
      setQuery("");
      setOpen(false);
      if (code.digits === digitsNow()) void lookUp(code.digits);
      else typeCode(code.digits);
      return;
    }
    if (!isComposing && !isPasted && goesToNumber(text)) return;
    setQuery(text);
    // Names are no help with a code.
    const isCode = isCodeBegun(text);
    setOpen(!isCode);
    if (!isCode && isPasted && text.trim().length >= leastWritten)
      void read(text);
  };

  // What was typed behind the places may begin with one: it was not in the list, or came from the browser.
  const tidy = async () => {
    const { path, street } = latest.current;
    if (street.trim() === "" || !isFar(path)) return;
    const about = aboutOf(latest.current);
    const further = await readPath(country, street, childrenOf, path).catch(
      () => ({ path, rest: street }),
    );
    const now = latest.current;
    if (about !== aboutOf(now) || now.street !== street) return;
    if (
      further.path.length > path.length &&
      (further.rest === "" || beginsWithNumber.test(further.rest))
    ) {
      settle(further.path, false);
      change({ street: further.rest });
    } else {
      const bare = withoutPlaces(path, street);
      if (bare !== street) change({ street: bare });
    }
    await agree(false);
  };

  // The names of the upper levels, as the browser has kept them. A code beside them says more than they do.
  const fill = async (names: string, line: string) => {
    if (line !== "") change({ street: line });
    const hits = await hitsOf(digitsNow());
    const hit = hits.find(({ path }) => plain(names).startsWith(joined(path)));
    if (hits.length === 0) await read(`${names}${latest.current.street}`);
    else if (choices !== undefined || hits.length > 1) {
      if (hit !== undefined) {
        arrive(hit);
        setOpen(false);
      }
    }
    await tidy();
  };

  const revisit = (index: number) => {
    stop();
    goesOn.current = false;
    setQuery("");
    setTrouble(undefined);
    setChoices(undefined);
    setLevel(index);
    setOpen(true);
    goTo("names");
  };

  const removeLast = () => {
    const { path } = latest.current;
    if (path.length === 0) return;
    const shorter = path.slice(0, -1);
    settle(shorter, false);
    revisit(shorter.length);
  };

  const cancel = () => {
    stop();
    setQuery("");
    setTrouble(undefined);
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
    note: said?.about === aboutOf(address) ? said.note : undefined,
    looking,
    slow,
    arrival,
    goal,
    isFar: isFar(address.path),
    places: isLoaded ? loaded.places : undefined,
    hasFailed: isLoaded && loaded.places === undefined,
    found: typed === "" ? undefined : found,
    isSearching: searches && found?.text !== query,
    change,
    type,
    typeCode,
    read,
    fill,
    // Whether a text begins with more than what stands behind the places.
    isWhole: (text: string) =>
      postalCodeIn(country, text) !== undefined ||
      country.whole.test(plain(text).trim()),
    goTo,
    tidy,
    revisit,
    removeLast,
    cancel,
    choose: (path: AddressPath, pressed?: DOMRect) => {
      stop();
      const hit = choices?.find((each) => keyOf(each.path) === keyOf(path));
      if (hit === undefined) settle(path, false, pressed);
      else {
        settle(path, true, pressed);
        arrive(hit);
      }
      goOn(path);
    },
    // The rest is written by hand behind the places that are open.
    writeOn: () => {
      settle(base, false);
      finish();
    },
    chooseCode: (code: string) => {
      fillIn({ postalCode: country.writePostalCode(code) });
      goTo("lines");
    },
    takePlaces: (hits: readonly AddressHit[]) => {
      const [first, ...others] = hits;
      if (first === undefined) return;
      if (others.length > 0) offer(hits);
      else {
        arrive(first);
        void goOnFrom(first.path, new AbortController().signal);
      }
    },
    show: () => {
      if (open) return;
      const { path } = latest.current;
      goesOn.current = false;
      setLevel(isAtEnd(path) ? path.length - 1 : path.length);
      setOpen(true);
    },
    leave: () => {
      goesOn.current = false;
      setOpen(false);
    },
    clear: () => {
      cancel();
      change({
        path: [],
        street: "",
        ...(isFilledIn("postalCode") && { postalCode: "" }),
        ...(isFilledIn("building") && { building: "" }),
      });
      revisit(0);
    },
    // As it was at first, with nothing open, asked or said.
    begin: () => {
      cancel();
      setSaid(undefined);
      setOpen(false);
      if (latest.current !== first) change(first);
    },
    retry: () => {
      setLoaded(undefined);
      setAttempt((count) => count + 1);
    },
    retryCode: () => {
      const code = digitsNow();
      if (code !== "") void lookUp(code);
    },
  };
}

export type AddressState = ReturnType<typeof useAddress>;
