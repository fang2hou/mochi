import { MessageSquareText } from "lucide-react";
import { type ReactNode, useMemo } from "react";
import { IconButton } from "../../registry/ui/button";
import { Icon } from "../../registry/ui/icon";
import { ChangedText, ProposedChange } from "../../registry/ui/proposed-change";
import { Skeleton } from "../../registry/ui/skeleton";
import { TextMorph } from "../../registry/ui/text-morph";
import { formatDate } from "../../registry/ui/time-format";
import {
  Statement,
  StatementSource,
  type StatementSourceProps,
  ChangeAnchor,
  TracedText,
} from "../../registry/ui/traced-text";
import { useUiLocale } from "../../registry/ui/ui-text";
import { Adjust } from "./proposal-adjust";
import type { ProposalHistory } from "./proposal-history";
import {
  documentOf,
  isMoment,
  pricedItems,
  type ProposalWords,
  sourceIcons,
} from "./proposal-sources";
import {
  dateOf,
  type Draft,
  has,
  isOwn,
  type ItemId,
  itemsOf,
  mismatchAt,
  moments,
  openPoints,
  phases,
  type PlaceId,
  placesOf,
  type PointId,
  type Premises,
  type QuoteId,
  type StatementId,
  sumOf,
  type WishId,
} from "./proposal-state";
import { wholeWords } from "./whole-words";

type SectionId = "aim" | "scope" | "schedule" | "price";
type Passage = StatementId | "dates" | "rows";

const passagesIn: Readonly<Record<SectionId, readonly Passage[]>> = {
  aim: ["site", "phone", "launch"],
  scope: ["pages", "connect", "photos", "rounds", "language", "care"],
  schedule: ["dates", "deadline"],
  price: ["rows", "budget", "valid"],
};
const sectionIds = Object.keys(passagesIn) as readonly SectionId[];
export const passages = sectionIds.flatMap((id) => passagesIn[id]);

const allWishes: readonly WishId[] = ["cheaper", "march", "shorter"];

export const wishesFor = (draft: Draft): readonly WishId[] =>
  allWishes.filter((wish) => placesOf(wish, draft).length > 0);

const quoteAt: Readonly<Partial<Record<StatementId, QuoteId>>> = {
  site: "book",
  phone: "phone",
  launch: "season",
  pages: "pages",
  connect: "connect",
  language: "language",
  deadline: "deadline",
  valid: "valid",
};

const isPoint = (id: StatementId): id is PointId =>
  id === "photos" || id === "rounds" || id === "care";

export function useDraftText(words: ProposalWords, premises: Premises) {
  const { t, money } = words;
  const locale = useUiLocale();
  return useMemo(() => {
    const date = (at: number) => {
      const written = formatDate(at, locale, { month: "long" });
      return locale.startsWith("fr") ? written.replace(/^1 /, "1er ") : written;
    };
    const textOf = (id: StatementId, draft: Draft): string => {
      const own = draft.own[id];
      if (own !== undefined) return own;
      const { statements } = t;
      switch (id) {
        case "site":
          return has(draft, "site") ? statements.siteShort : statements.site;
        case "phone":
          return has(draft, "phone") ? "" : statements.phone;
        case "launch":
          return has(draft, "launch")
            ? statements.launchLate(date(dateOf("launch", true)))
            : statements.launch(date(dateOf("launch", false)));
        case "deadline":
          return statements.deadline(
            date(dateOf("deadline", has(draft, "deadline"))),
          );
        case "photos":
          return has(draft, "photos")
            ? statements.photosOwn
            : statements.photos;
        case "language":
          return premises.budget === "noted"
            ? statements.language
            : statements.languageOut;
        case "care":
          return premises.heard ? statements.care : statements.careMissing;
        case "budget":
          return statements.budget(money.write(t.budgets[premises.budget]));
        default:
          return statements[id];
      }
    };
    return { date, textOf };
  }, [t, money, locale, premises.budget, premises.heard]);
}

interface ProposalPaperProps {
  readonly words: ProposalWords;
  readonly premises: Premises;
  readonly history: ProposalHistory;
  // Nothing in it can be changed: an earlier version, or one that has been sent.
  readonly locked: boolean;
  readonly open: string | undefined;
  readonly onOpenChange: (open: string | undefined) => void;
  readonly passage: string | undefined;
  readonly onPassage: (passage: string | undefined) => void;
  // The places that have just changed, and the thread that ran to them.
  readonly settling: readonly string[] | undefined;
  readonly onTake: (places: readonly PlaceId[]) => void;
}

export function ProposalPaper({
  words,
  premises,
  history,
  locked,
  open,
  onOpenChange,
  passage,
  onPassage,
  settling,
  onTake,
}: ProposalPaperProps) {
  const locale = useUiLocale();
  const { t, money, clock } = words;
  const { date, textOf } = useDraftText(words, premises);
  const { now, shown } = history;
  const { draft } = shown;
  const suggested = locked ? undefined : now.suggested;
  const left = openPoints(draft, premises);
  const isWritten = now.written >= passages.length;
  const reached = passages.slice(0, now.written);
  const wishes = suggested === undefined ? wishesFor(draft) : [];
  const change = useMemo(
    () =>
      settling ??
      (suggested && [
        suggested.from,
        ...suggested.open.filter((place) => place !== suggested.from),
      ]),
    [settling, suggested],
  );
  const isOpen = (place: PlaceId) => suggested?.open.includes(place) === true;
  const fresh = (place: string) =>
    settling?.slice(1).includes(place) || undefined;

  const sourceOf = (id: StatementId): Omit<StatementSourceProps, "of"> => {
    if (draft.own[id] !== undefined) return { title: t.ownText };
    if (mismatchAt(draft, id).length > 0) return { reason: t.mismatchNote };
    if (id === "photos" && has(draft, "photos"))
      return { reason: t.reasons.photos };
    if (isPoint(id) && !(id === "care" && premises.heard))
      return { reason: t.why[id] };
    const quote: QuoteId =
      id === "budget"
        ? premises.budget === "said"
          ? "budget"
          : "noted"
        : id === "care"
          ? "care"
          : (quoteAt[id] ?? "pages");
    const holder = isMoment(quote) ? "recording" : documentOf(quote);
    return {
      icon: sourceIcons[holder],
      title: t.documents[holder].name,
      place: isMoment(quote) ? clock(moments[quote]) : t.pages[quote],
      ...t.quotes[quote],
    };
  };
  const ask = (wish: WishId, from: string) => {
    onOpenChange(undefined);
    history.suggest(wish, from);
  };
  const changeAt = (
    place: PlaceId,
    before: string,
    after: string,
    children?: ReactNode,
  ) => (
    <ChangeAnchor key={place} id={place}>
      <ProposedChange
        aria-label={t.places[place]}
        before={before}
        after={after}
        reason={t.reasons[place]}
        own={isOwn(draft, place)}
        onTake={() => onTake([place])}
        onLeave={() => history.leave([place])}
      >
        {children}
      </ProposedChange>
    </ChangeAnchor>
  );

  const statement = (id: StatementId) => {
    const text = textOf(id, draft);
    const mismatch = mismatchAt(draft, id).length > 0;
    return (
      <Statement
        id={id}
        className="pv-proposal__statement"
        data-fresh={fresh(id)}
        certainty={
          mismatch || (id === "care" && left.includes("care"))
            ? "missing"
            : isPoint(id) && left.includes(id)
              ? "assumed"
              : "sourced"
        }
        flag={mismatch ? t.mismatch : undefined}
      >
        {text}
      </Statement>
    );
  };
  const source = (id: StatementId) => {
    const mismatch = mismatchAt(draft, id);
    return (
      <StatementSource key={`source ${id}`} of={id} {...sourceOf(id)}>
        {!locked && isWritten && (
          <Adjust
            t={t}
            text={textOf(id, draft)}
            passage={passage}
            wishes={wishes}
            onWish={(wish) => ask(wish, id)}
            onWrite={(written) => {
              history.write(id, written);
              onOpenChange(undefined);
            }}
            onAlign={
              mismatch.length > 0
                ? () => {
                    history.align(
                      id === "photos" ? "cheaper" : "march",
                      mismatch,
                    );
                    onOpenChange(undefined);
                  }
                : undefined
            }
            onConfirm={
              isPoint(id) && left.includes(id) && mismatch.length === 0
                ? () => {
                    history.confirm(id);
                    onOpenChange(undefined);
                  }
                : undefined
            }
          />
        )}
      </StatementSource>
    );
  };
  const isPlace = (id: StatementId): id is StatementId & PlaceId =>
    id in t.places;
  const line = (id: StatementId) => {
    if (isPlace(id) && isOpen(id))
      return changeAt(
        id,
        textOf(id, draft),
        textOf(id, {
          ...draft,
          taken: [...draft.taken, id],
          own: {},
        }),
      );
    return textOf(id, draft) === "" ? null : statement(id);
  };

  const inMarch = has(draft, "dates");
  const dayRow = (phase: (typeof phases)[number]) => {
    if (phase === "photos" && has(draft, "photosDay")) return null;
    const day = date(dateOf(phase, inMarch));
    const row = (value: ReactNode) => (
      <div className="pv-proposal__row">
        <span>{t.phases[phase]}</span>
        <span className="ui-tabular">{value}</span>
      </div>
    );
    if (phase === "photos" && isOpen("photosDay"))
      return changeAt(
        "photosDay",
        "",
        "",
        <div className="pv-proposal__row" data-goes>
          <span>
            <ChangedText before={t.phases.photos} after="" />
          </span>
          <span className="ui-tabular">
            <ChangedText before={day} after="" />
          </span>
        </div>,
      );
    return (
      <div key={phase} data-fresh={fresh("dates")}>
        {row(
          isOpen("dates") ? (
            <ChangedText whole before={day} after={date(dateOf(phase, true))} />
          ) : (
            <TextMorph text={day} />
          ),
        )}
      </div>
    );
  };
  const days = (
    <div key="dates" className="pv-proposal__rows">
      {isOpen("dates") ? (
        changeAt("dates", "", "", phases.map(dayRow))
      ) : (
        <ChangeAnchor id="dates">{phases.map(dayRow)}</ChangeAnchor>
      )}
    </div>
  );

  const items = itemsOf(draft, premises);
  const priceRow = (item: ItemId) => {
    const row = (name: ReactNode, value: ReactNode) => (
      <div className="pv-proposal__row">
        <span>{name}</span>
        <span className="ui-tabular">{value}</span>
      </div>
    );
    const price = money.write(t.prices[item]);
    if (item === "photos" && isOpen("photosPrice"))
      return changeAt(
        "photosPrice",
        "",
        "",
        row(
          <ChangedText before={t.items.photos} after="" />,
          <ChangedText before={price} after="" />,
        ),
      );
    return (
      <div key={item}>
        <ChangeAnchor id={`price-${item}`}>
          {row(
            <Statement id={`price-${item}`}>{t.items[item]}</Statement>,
            price,
          )}
        </ChangeAnchor>
        <StatementSource
          of={`price-${item}`}
          icon={sourceIcons.prices}
          title={t.documents.prices.name}
          place={t.row(String(pricedItems.indexOf(item) + 2))}
          before={`${t.items[item]}  `}
          words={price}
        />
      </div>
    );
  };
  const rows = (
    <div key="rows" className="pv-proposal__rows">
      {items.map(priceRow)}
      <ChangeAnchor
        id="sum"
        className="pv-proposal__row pv-proposal__total"
        data-fresh={fresh("sum")}
      >
        <span>{t.total}</span>
        <TextMorph
          className="ui-tabular"
          text={money.write(sumOf(items, t.prices))}
        />
      </ChangeAnchor>
    </div>
  );

  const passageOf = (id: Passage) => {
    if (!reached.includes(id)) return null;
    if (id === "dates") return days;
    if (id === "rows") return rows;
    return line(id);
  };
  const isStatement = (id: Passage): id is StatementId =>
    id !== "dates" && id !== "rows";
  return (
    <TracedText
      open={open ?? null}
      onOpenChange={(next) => {
        onPassage(undefined);
        onOpenChange(next);
      }}
      change={change}
      className="pv-proposal__paper"
      onPointerUp={(event) => {
        if (locked || !isWritten) return;
        const selection = event.currentTarget.ownerDocument.getSelection();
        const range = selection?.rangeCount ? selection.getRangeAt(0) : null;
        const marked =
          range?.startContainer instanceof Text &&
          range.startContainer === range.endContainer
            ? wholeWords(
                range.startContainer.data,
                range.startOffset,
                range.endOffset,
              )
            : (selection?.toString().trim() ?? "");
        const place = selection?.anchorNode?.parentElement
          ?.closest(".ui-statement")
          ?.getAttribute("data-thread");
        if (marked === "" || selection?.isCollapsed !== false || !place) return;
        onPassage(marked);
        onOpenChange(place);
      }}
    >
      {sectionIds.map((section) => {
        const own = passagesIn[section];
        const isBegun = own.some((id) => reached.includes(id));
        const isNext = !isWritten && !own.every((id) => reached.includes(id));
        const heading = `section-${section}`;
        return (
          <section key={section} className="pv-proposal__section">
            <ChangeAnchor id={heading} className="pv-proposal__heading">
              <h4>{t.sections[section]}</h4>
              {!locked && isWritten && wishes.length > 0 && (
                <IconButton
                  label={t.adjust(t.sections[section])}
                  size="compact"
                  tooltipAlign="end"
                  aria-expanded={open === heading}
                  onClick={() =>
                    onOpenChange(open === heading ? undefined : heading)
                  }
                >
                  <Icon icon={MessageSquareText} />
                </IconButton>
              )}
            </ChangeAnchor>
            <StatementSource of={heading}>
              <Adjust
                t={t}
                wishes={wishes}
                onWish={(wish) => ask(wish, heading)}
              />
            </StatementSource>
            {isBegun &&
              (section === "aim" ? (
                <>
                  <div className="pv-proposal__paragraph">
                    {own.map((id) => {
                      const shownLine = passageOf(id);
                      return (
                        shownLine !== null && (
                          <span key={id} className="pv-proposal__part">
                            {shownLine}
                            {/^(ja|zh)/.test(locale) ? null : " "}
                          </span>
                        )
                      );
                    })}
                  </div>
                  {own.filter(isStatement).map(source)}
                </>
              ) : (
                own.map((id) => {
                  const shownLine = passageOf(id);
                  if (shownLine === null || !isStatement(id)) return shownLine;
                  return (
                    <div key={id} className="pv-proposal__line">
                      {shownLine}
                      {source(id)}
                    </div>
                  );
                })
              ))}
            {isNext && (
              <div
                className="pv-proposal__skeleton"
                data-writing=""
                aria-hidden
              >
                <Skeleton width="92%" line="var(--leading-heading)" />
                {!isBegun && (
                  <Skeleton width="64%" line="var(--leading-heading)" />
                )}
              </div>
            )}
          </section>
        );
      })}
    </TracedText>
  );
}
