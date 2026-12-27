import { useCallback, useMemo } from "react";
import {
  type Draft,
  firstDraft,
  isOwn,
  type PlaceId,
  placesOf,
  type PointId,
  type StatementId,
  type WishId,
  withTaken,
} from "./proposal-state";

export type VersionName =
  | { readonly kind: "first" | "byHand" }
  | { readonly kind: "wish"; readonly wish: WishId }
  | { readonly kind: "returned"; readonly of: VersionName };

export interface Version {
  readonly id: string;
  readonly name: VersionName;
  readonly at: number;
  readonly draft: Draft;
}

export interface Suggested {
  readonly wish: WishId;
  // Where the user has asked for it.
  readonly from: string;
  readonly open: readonly PlaceId[];
  // The version that holds what has been taken of it so far.
  readonly version?: string;
}

export interface ProposalKept {
  // How many passages have been written.
  readonly written: number;
  readonly stopped: boolean;
  readonly versions: readonly Version[];
  readonly suggested?: Suggested | undefined;
  readonly looking?: string | undefined;
  readonly checking: boolean;
  readonly waits?: boolean;
}

const begins = (): ProposalKept => ({
  written: 0,
  stopped: false,
  versions: [
    {
      id: "first",
      name: { kind: "first" },
      at: Date.now(),
      draft: firstDraft,
    },
  ],
  checking: false,
});

export function useProposalHistory(
  kept: unknown,
  // How many passages there are.
  whole: number,
  onKeep: (kept: ProposalKept) => void,
) {
  const now = useMemo(
    () => (kept as ProposalKept | undefined) ?? begins(),
    [kept],
  );
  const { versions, suggested, looking } = now;
  const last = versions.at(-1)!;
  const change = useCallback(
    (next: Partial<ProposalKept>) => {
      const all = { ...now, ...next };
      onKeep({ ...all, waits: all.stopped || all.written >= whole });
    },
    [now, onKeep, whole],
  );
  const added = (name: VersionName, draft: Draft): Version => ({
    id: crypto.randomUUID(),
    name,
    at: Date.now(),
    draft,
  });
  return {
    now,
    last,
    draft: last.draft,
    shown: versions.find(({ id }) => id === looking) ?? last,
    change,
    suggest: (wish: WishId, from: string) =>
      change({ suggested: { wish, from, open: placesOf(wish, last.draft) } }),
    take: (places: readonly PlaceId[]) => {
      if (suggested === undefined) return;
      const draft = withTaken(last.draft, places);
      const goesOn = suggested.version === last.id;
      const version = goesOn
        ? { ...last, draft }
        : added({ kind: "wish", wish: suggested.wish }, draft);
      const open = suggested.open.filter((place) => !places.includes(place));
      change({
        versions: [...(goesOn ? versions.slice(0, -1) : versions), version],
        suggested:
          open.length === 0
            ? undefined
            : { ...suggested, open, version: version.id },
      });
    },
    leave: (places: readonly PlaceId[]) => {
      if (suggested === undefined) return;
      const open = suggested.open.filter((place) => !places.includes(place));
      change({
        suggested: open.length === 0 ? undefined : { ...suggested, open },
      });
    },
    // What is written by hand is left out: it waits for a press of its own.
    takable: (suggested?.open ?? []).filter(
      (place) => !isOwn(last.draft, place),
    ),
    write: (id: StatementId, words: string) =>
      change({
        versions: [
          ...versions,
          added(
            { kind: "byHand" },
            { ...last.draft, own: { ...last.draft.own, [id]: words } },
          ),
        ],
      }),
    align: (wish: WishId, places: readonly PlaceId[]) =>
      change({
        versions: [
          ...versions,
          added({ kind: "wish", wish }, withTaken(last.draft, places)),
        ],
      }),
    confirm: (point: PointId) =>
      change({
        versions: [
          ...versions.slice(0, -1),
          {
            ...last,
            draft: {
              ...last.draft,
              confirmed: [...last.draft.confirmed, point],
            },
          },
        ],
      }),
    look: (id: string | undefined) =>
      change({ looking: id === last.id ? undefined : id }),
    restore: (id: string) => {
      const version = versions.find((each) => each.id === id);
      if (version === undefined) return;
      const { name } = version;
      change({
        versions: [
          ...versions,
          added(
            { kind: "returned", of: name.kind === "returned" ? name.of : name },
            version.draft,
          ),
        ],
        looking: undefined,
        suggested: undefined,
      });
    },
  };
}

export type ProposalHistory = ReturnType<typeof useProposalHistory>;
