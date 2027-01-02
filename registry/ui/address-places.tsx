"use client";

import { Input as BaseInput } from "@base-ui/react/input";
import { X } from "lucide-react";
import {
  type CSSProperties,
  type KeyboardEvent,
  type ReactNode,
  useEffect,
  useId,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import {
  type AddressPath as Path,
  type AddressPlace,
  arranged,
  matching,
  samePlace,
} from "./address";
import { tokenOf } from "./address-filled";
import {
  type AddressChoice,
  type AddressChoices,
  AddressPanel,
  nameBox,
  AddressPanelError,
} from "./address-panel";
import { AddressPath } from "./address-path";
import { useAddressContext } from "./address-root";
import { asTyped, counted } from "./address-texts";
import { useAnnouncement } from "./announcement";
import { besideOf, type Direction } from "./beside";
import { Field, FieldLabel, FieldMessage } from "./field";
import { FieldBox, fieldIconSize } from "./field-box";
import { Icon } from "./icon";
import { isComposing } from "./is-composing";
import { textIn } from "./locale";
import { Popover, PopoverContent } from "./popover";
import { usePresence } from "./presence";
import { pressClass } from "./press";
import { ShimmerText } from "./shimmer-text";
import { Spinner } from "./spinner";
import { useUiLocale } from "./ui-text";
import "./address-places.css";

const directions: Readonly<Record<string, Direction>> = {
  ArrowUp: "up",
  ArrowDown: "down",
  ArrowLeft: "left",
  ArrowRight: "right",
};

const isAtStart = ({ selectionStart, selectionEnd }: HTMLInputElement) =>
  selectionStart === 0 && selectionEnd === 0;

const withoutFoundHere = (
  paths: readonly Path[],
  base: Path,
  here: readonly AddressPlace[],
) =>
  paths.filter(
    (path) =>
      path.length !== base.length + 1 ||
      !base.every((place, index) => samePlace(place, path[index])) ||
      !here.some((place) => samePlace(place, path.at(-1))),
  );

// The names one can choose from, in groups: those of the open level, what a search has found, or the places of a code.
function useChoices() {
  const { state, country, text } = useAddressContext();
  const locale = useUiLocale();
  const { base, choices, places, found, typed, query, isSearching } = state;
  const groups = useMemo((): readonly AddressChoices[] => {
    const under = (place: AddressPlace): AddressChoice => ({
      path: [...base, place],
      shown: 1,
    });
    if (choices !== undefined) {
      const fitting = choices
        .map(({ path }) => path)
        .filter(
          (path) =>
            typed === "" || matching(country, path.slice(-1), query).length > 0,
        )
        .map((path) => ({ path, shown: path.length - base.length }));
      return [
        {
          heading: text.several,
          headingIsText: true,
          inRows: fitting.some(({ shown }) => shown > 1),
          choices: fitting,
        },
      ];
    }
    const here = places ?? [];
    if (typed === "")
      return arranged(country, here).map(({ heading, places: members }) => ({
        heading,
        choices: members.map(under),
      }));
    const near = matching(country, here, query);
    const far = withoutFoundHere(found?.paths ?? [], base, near);
    return [
      ...(near.length > 0 ? [{ choices: near.map(under) }] : []),
      ...(far.length > 0
        ? [
            {
              heading: near.length > 0 ? text.elsewhere : undefined,
              headingIsText: true,
              inRows: true,
              choices: far.map((path) => ({ path, shown: path.length })),
            },
          ]
        : []),
    ];
  }, [base, choices, places, found, typed, query, country, text]);

  const isEmpty = typed !== "" && groups.every((each) => !each.choices.length);
  const mayWrite =
    choices === undefined &&
    places !== undefined &&
    base.length >= country.leastLevels;
  const byHand: readonly AddressChoice[] = !mayWrite
    ? []
    : typed === ""
      ? [{ path: base, shown: 0, label: text.byHand, writesOn: true }]
      : isEmpty && !isSearching
        ? [
            {
              path: [...base, { name: query.trim(), isLast: true }],
              shown: 1,
              label: textIn(asTyped, locale)(query.trim()),
            },
          ]
        : [];
  return {
    isEmpty,
    mayWrite,
    groups:
      byHand.length === 0
        ? groups
        : [...groups, { inRows: true, choices: byHand }],
  };
}

export interface AddressPlacesProps {
  /** The label above the row. Defaults to the built-in address label. */
  readonly label?: ReactNode;
  /** Helper text shown before input. Replaced by any validation error. */
  readonly description?: ReactNode;
  /** Validation error message for the address, shown below the row. */
  readonly error?: string;
  /** Includes the street number input after the places. Set to `false` when only administrative places are needed. */
  readonly number?: boolean;
  /** Example text shown when the street number input is empty. */
  readonly numberPlaceholder?: string;
}

// The address in one line: the places as pieces that go back to their level, and the number written on behind them.
export function AddressPlaces({
  label,
  description,
  error,
  number: hasNumber = true,
  numberPlaceholder,
}: AddressPlacesProps) {
  const {
    state,
    country,
    source,
    text,
    size,
    disabled,
    required,
    autoComplete,
    root,
    building,
    postalCode: codeField,
  } = useAddressContext();
  const locale = useUiLocale();
  const labels = textIn(country.lineLabels, locale);
  const { language } = country;
  const listId = `${useId()}-places`;
  const box = useRef<HTMLSpanElement>(null);
  const names = useRef<HTMLInputElement>(null);
  const number = useRef<HTMLInputElement>(null);
  const pasted = useRef(false);
  const composing = useRef(false);
  const { region, announce } = useAnnouncement();
  const [active, setActive] = useState<number>();
  const { address, query, typed, open, base, choices, places, goal } = state;
  const { path, street } = address;
  const { groups, isEmpty, mayWrite } = useChoices();
  const all = groups.flatMap((each) => each.choices);
  // What is typed is answered by Enter with the first name; a hand-written one has to be meant.
  const first = typed !== "" && !isEmpty ? 0 : undefined;
  const marked = active !== undefined && active < all.length ? active : first;

  const asksNext =
    query !== "" ||
    choices !== undefined ||
    !state.isFar ||
    (open && base.length === path.length);
  const showsNumber = hasNumber && (street !== "" || !asksNext);
  const namesRest = !asksNext && !open;

  const written = path.map(({ name }) => name).join(" ");
  const said = useRef(written);
  useEffect(() => {
    if (written === said.current) return;
    said.current = written;
    announce(written);
  }, [written, announce]);
  useEffect(() => {
    if (open && all.length > 0) announce(textIn(counted, locale)(all.length));
  }, [open, all.length, announce, locale]);

  // The caret goes on to what is still empty, unless somebody is elsewhere by now.
  const reached = useRef(goal);
  useLayoutEffect(() => {
    if (goal === reached.current || root.current === null) return;
    reached.current = goal;
    const { activeElement: at, body } = root.current.ownerDocument;
    if (
      at !== null &&
      at !== body &&
      !root.current.contains(at) &&
      at.closest("[role='menu']") === null
    )
      return;
    const lines = number.current ?? names.current;
    const next =
      goal.to === "names"
        ? names.current
        : goal.to === "lines" &&
            number.current?.value &&
            building.current?.value === ""
          ? building.current
          : lines;
    if (next === at) return;
    next?.focus({ preventScroll: true });
    next?.setSelectionRange(next.value.length, next.value.length);
  }, [goal, root, building]);

  const choose = (choice: AddressChoice, pressed?: DOMRect) => {
    setActive(undefined);
    // An input method would write its unfinished word into the empty field.
    if (composing.current) {
      names.current?.blur();
      names.current?.focus({ preventScroll: true });
    }
    if (choice.writesOn === true) state.writeOn();
    else state.choose(choice.path, pressed);
  };

  const optionAt = (index: number) =>
    box.current?.ownerDocument.getElementById(`${listId}-${index}`);
  const lastPiece = () =>
    [
      ...(box.current?.querySelectorAll<HTMLElement>(
        ".ui-address-path__piece:not(.ui-address-path__gone)",
      ) ?? []),
    ].at(-1);

  const onNamesKey = (event: KeyboardEvent<HTMLInputElement>) => {
    if (isComposing(event)) return;
    const direction = directions[event.key];
    const isSideways = direction === "left" || direction === "right";
    if (
      direction !== undefined &&
      (!isSideways || (query === "" && active !== undefined))
    ) {
      event.preventDefault();
      if (!open) {
        state.show();
        return;
      }
      const boxes = all.flatMap(
        (_, index) => optionAt(index)?.getBoundingClientRect() ?? [],
      );
      setActive(besideOf(boxes, marked, direction));
    } else if (event.key === "ArrowLeft" && isAtStart(event.currentTarget)) {
      const piece = lastPiece();
      if (piece === undefined) return;
      event.preventDefault();
      piece.focus();
    } else if (event.key === "Enter") {
      const choice = marked === undefined || !open ? undefined : all[marked];
      const option = marked === undefined ? undefined : optionAt(marked);
      if (choice !== undefined)
        choose(choice, option ? nameBox(option) : undefined);
      else if (typed !== "") void state.read(query, base);
      else return;
      event.preventDefault();
    } else if (event.key === "Backspace" && query === "") {
      event.preventDefault();
      state.removeLast();
    } else if (event.key === "Escape" && query !== "") {
      event.preventDefault();
      event.stopPropagation();
      state.cancel();
    }
  };

  const onNumberKey = (event: KeyboardEvent<HTMLInputElement>) => {
    if (isComposing(event) || !isAtStart(event.currentTarget)) return;
    if (event.key === "Backspace" && street === "") {
      event.preventDefault();
      state.removeLast();
    } else if (event.key === "ArrowLeft") {
      event.preventDefault();
      lastPiece()?.focus();
    }
  };

  const isAlone = codeField.current === null;
  const waiting = usePresence(state.looking && isAlone, "--duration-fade-out");
  // Without a field of its own a code that was typed here is answered here.
  const trouble =
    !isAlone || source.lookUp === undefined || state.trouble === undefined
      ? undefined
      : state.trouble === "unknown"
        ? text.unknown
        : text.failedCode;
  const isFilled = path.length > 0 || street !== "" || query !== "";
  const notice = state.hasFailed ? (
    <AddressPanelError action={text.retry} onRetry={state.retry}>
      {text.failed}
    </AddressPanelError>
  ) : isEmpty ? (
    <div className="ui-address-panel__notice">
      {state.isSearching ? (
        <ShimmerText>{text.searching}</ShimmerText>
      ) : mayWrite || choices !== undefined ? (
        text.none
      ) : (
        text.noneAbove
      )}
    </div>
  ) : undefined;

  const isWithin = (target: EventTarget | null) =>
    target instanceof Node && box.current?.contains(target);

  return (
    <Field invalid={error !== undefined} disabled={disabled}>
      <FieldLabel>{label ?? text.label}</FieldLabel>
      <FieldBox
        ref={box}
        size={size}
        className="ui-address-places"
        data-popup-open={open || undefined}
        data-invalid={error !== undefined || undefined}
        data-disabled={disabled || undefined}
        onClick={({ target }) => {
          if (
            !disabled &&
            asksNext &&
            target instanceof Element &&
            target.closest("button") === null &&
            target !== number.current
          )
            state.show();
        }}
        trailing={
          <span className="ui-address-places__end">
            {waiting.mounted && (
              <Spinner
                className="ui-address-places__wait"
                data-closing={waiting.closing || undefined}
              />
            )}
            <button
              type="button"
              className={`ui-address-places__clear ui-field-box__plate ui-hover-fade ${pressClass}`}
              aria-label={text.clear}
              tabIndex={-1}
              disabled={disabled}
              data-shown={
                (isFilled && !disabled && !waiting.mounted) || undefined
              }
              onClick={() => {
                state.clear();
                names.current?.focus();
              }}
            >
              <Icon icon={X} size={fieldIconSize[size]} />
            </button>
          </span>
        }
      >
        <span className="ui-address-places__row">
          <AddressPath
            path={path}
            language={language}
            current={open ? base.length : undefined}
            arrival={state.arrival}
            disabled={disabled}
            isStop={namesRest}
            onPiece={(index) => {
              setActive(undefined);
              state.revisit(index);
            }}
            onLeave={() => (number.current ?? names.current)?.focus()}
          />
          <BaseInput
            ref={names}
            role="combobox"
            lang={query === "" ? undefined : language}
            aria-expanded={open}
            aria-controls={open ? listId : undefined}
            aria-haspopup="listbox"
            aria-autocomplete="list"
            aria-activedescendant={
              open && marked !== undefined ? `${listId}-${marked}` : undefined
            }
            required={required && path.length === 0}
            aria-required={required}
            className="ui-field-box__control ui-address-places__names"
            data-resting={(!asksNext && query === "") || undefined}
            data-beside={(showsNumber && query !== "") || undefined}
            style={{ "--letters": query.length } as CSSProperties}
            tabIndex={namesRest ? -1 : 0}
            autoComplete="off"
            autoCorrect="off"
            spellCheck={false}
            placeholder={
              path.length === 0
                ? text.placeholder
                : asksNext
                  ? text.next
                  : undefined
            }
            value={query}
            onFocus={() => {
              // Behind whole places one writes the number, however the caret came here.
              if (namesRest) number.current?.focus();
            }}
            onPaste={() => {
              pasted.current = true;
            }}
            onValueChange={(next, { event }) => {
              setActive(undefined);
              state.type(next, {
                isPasted: pasted.current,
                isComposing:
                  "isComposing" in event && event.isComposing === true,
              });
              pasted.current = false;
            }}
            onCompositionStart={() => {
              composing.current = true;
            }}
            onCompositionEnd={({ currentTarget }) => {
              composing.current = false;
              state.type(currentTarget.value, {
                isPasted: false,
                isComposing: false,
              });
            }}
            onKeyDown={onNamesKey}
            onBlur={({ relatedTarget }) => {
              if (isWithin(relatedTarget) && relatedTarget !== number.current)
                return;
              // The keyboard of a phone was put away; the names stay to be pressed.
              if (relatedTarget === null && open) return;
              state.leave();
            }}
          />
          {showsNumber && (
            <input
              ref={number}
              lang={language}
              className="ui-field-box__control ui-address-places__number"
              aria-label={text.number}
              disabled={disabled}
              autoComplete={tokenOf(autoComplete, "address-line1")}
              autoCorrect="off"
              spellCheck={false}
              placeholder={
                numberPlaceholder ??
                (path.length > country.leastLevels ||
                path.at(-1)?.isLast === true
                  ? labels.street
                  : labels.rest)
              }
              value={street}
              onPaste={(event) => {
                const written = event.clipboardData.getData("text");
                if (street !== "" || !state.isWhole(written)) return;
                event.preventDefault();
                void state.read(written);
              }}
              onChange={({ currentTarget }) => {
                state.change({ street: currentTarget.value });
                // The browser has filled it in, so nobody will leave it.
                if (currentTarget.ownerDocument.activeElement !== currentTarget)
                  void state.tidy();
              }}
              onKeyDown={onNumberKey}
              onBlur={() => void state.tidy()}
            />
          )}
        </span>
      </FieldBox>
      <FieldMessage error={error ?? trouble}>{description}</FieldMessage>
      <Popover
        open={open}
        onOpenChange={(next) => {
          if (!next) state.leave();
        }}
      >
        <PopoverContent
          anchor={box}
          align="start"
          role="presentation"
          finalFocus={false}
          lockSide
          collisionAvoidance={{ fallbackAxisSide: "none" }}
          className="ui-address-panel"
        >
          <AddressPanel
            id={listId}
            label={text.names}
            language={language}
            stage={
              choices === undefined
                ? `${base.length} ${base.map(({ name }) => name).join(" ")}`
                : "choices"
            }
            groups={groups}
            active={marked}
            chosen={path[base.length]?.name}
            isLoading={
              choices === undefined && places === undefined && !state.hasFailed
            }
            notice={notice}
            onActive={setActive}
            onChoose={choose}
          />
        </PopoverContent>
      </Popover>
      {region}
    </Field>
  );
}
