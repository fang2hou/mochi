"use client";

import { RotateCw } from "lucide-react";
import {
  memo,
  type ReactNode,
  useCallback,
  useEffect,
  useLayoutEffect,
  useRef,
} from "react";
import type { AddressPath } from "./address";
import { Button } from "./button";
import { ContentTransition } from "./content-transition";
import { Icon } from "./icon";
import { optionClass } from "./option-list";
import { classes } from "./part";
import { ScrollArea } from "./scroll-area";
import { Skeleton } from "./skeleton";
import { SkeletonGroup } from "./skeleton-shape";
import "./address-panel.css";

export interface AddressChoice {
  readonly path: AddressPath;
  // How many pieces at its end are written out; all but the last are quiet.
  readonly shown: number;
  // In place of the name, for what is taken as it was typed.
  readonly label?: string;
  // Goes on by hand instead of choosing a name.
  readonly writesOn?: boolean;
}

export interface AddressChoices {
  readonly heading?: string;
  // In the language of the page, not in the one of the names.
  readonly headingIsText?: boolean;
  // One below the other instead of side by side.
  readonly inRows?: boolean;
  readonly choices: readonly AddressChoice[];
}

interface ChoiceProps {
  readonly id: string;
  readonly index: number;
  readonly choice: AddressChoice;
  readonly language: string;
  readonly isActive: boolean;
  readonly isChosen: boolean;
}

const Choice = memo(function Choice({
  id,
  index,
  choice: { path, shown, label, writesOn },
  language,
  isActive,
  isChosen,
}: ChoiceProps) {
  const above = path.slice(path.length - shown, -1);
  const name = label ?? path.at(-1)?.name;
  return (
    <div
      id={id}
      role="option"
      aria-selected={isChosen}
      className={optionClass("ui-address-choice")}
      data-index={index}
      data-by-hand={writesOn}
      data-highlighted={isActive || undefined}
      data-selected={isChosen || undefined}
      lang={label === undefined ? language : undefined}
    >
      {above.map((place) => (
        <span key={place.name} className="ui-address-choice__above">
          {place.name}
        </span>
      ))}
      <span className="ui-address-choice__name ui-bold-room" data-text={name}>
        {name}
      </span>
    </div>
  );
});

export interface AddressPanelProps {
  /** The HTML id of the list element, referenced by the controlling input. */
  readonly id: string;
  /** The accessible label of the list. Defaults to the name of the current administrative level. */
  readonly label: string;
  /** The BCP 47 language tag for place names, such as `ja`. */
  readonly language: string;
  /** Identifies the current administrative level so transitioning to another level cross-fades in place. */
  readonly stage: string;
  /** Available place options, grouped when multiple categories apply. */
  readonly groups: readonly AddressChoices[];
  /** The flat zero-based index of the keyboard-highlighted option across all groups. */
  readonly active?: number;
  /** The currently selected place name at this level, marked with a checkmark. */
  readonly chosen?: string;
  /** Shows skeleton placeholders while place options are loading. */
  readonly isLoading: boolean;
  /** Replaces the option list with a status message, such as an error or empty state. */
  readonly notice?: ReactNode;
  /** Called with the hovered option index, or `undefined` when the pointer leaves. */
  readonly onActive: (index: number | undefined) => void;
  /** Called with the selected option and its bounding rectangle on screen to animate the label transition. */
  readonly onChoose: (choice: AddressChoice, pressed: DOMRect) => void;
}

const lengths = [
  44, 44, 58, 44, 58, 44, 44, 72, 44, 58, 44, 44, 58, 44, 72, 44,
];

const outline = (
  <SkeletonGroup className="ui-address-panel__outline">
    {[...lengths, ...lengths].map((width, index) => (
      <Skeleton key={index} width={width} height={12} line={34} />
    ))}
  </SkeletonGroup>
);

const indexOf = (target: EventTarget) => {
  const option =
    target instanceof Element
      ? target.closest<HTMLElement>("[role='option']")
      : null;
  const index = Number(option?.dataset["index"]);
  return option === null || Number.isNaN(index) ? undefined : { option, index };
};

export const nameBox = (option: HTMLElement) =>
  (
    option.querySelector(".ui-address-choice__name") ?? option
  ).getBoundingClientRect();

// As high as what it holds, up to the room there is. The popup itself keeps all of that room, so its side never changes.
function useRoom() {
  const surface = useRef<HTMLDivElement>(null);
  const hold = useCallback((content: HTMLDivElement | null) => {
    if (content === null) return undefined;
    const measure = () => {
      if (content.closest("[data-away]") === null)
        surface.current?.style.setProperty(
          "--panel-content",
          `${content.offsetHeight}px`,
        );
    };
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(content);
    return () => observer.disconnect();
  }, []);
  useLayoutEffect(() => {
    // From the first height to the next one it glides, but it does not come up from nothing.
    const frame = requestAnimationFrame(() => {
      if (surface.current !== null) surface.current.dataset["settled"] = "";
    });
    return () => cancelAnimationFrame(frame);
  }, []);
  return { surface, hold };
}

// One level of an address at a time.
export function AddressPanel({
  id,
  label,
  language,
  stage,
  groups,
  active,
  chosen,
  isLoading,
  notice,
  onActive,
  onChoose,
}: AddressPanelProps) {
  const { surface: list, hold } = useRoom();
  const choices = groups.flatMap((group) => group.choices);
  // The pointer that rests while the names change under it chooses none of them.
  const pointer = useRef("");
  useEffect(() => {
    if (active === undefined) return;
    list.current
      ?.querySelector(`[data-index="${active}"]`)
      ?.scrollIntoView({ block: "nearest" });
  }, [active, list]);
  const starts = groups.map((_, index) =>
    groups
      .slice(0, index)
      .reduce((sum, group) => sum + group.choices.length, 0),
  );
  return (
    <div
      ref={list}
      id={id}
      role="listbox"
      aria-label={label}
      className="ui-address-panel__list ui-lined ui-chrome"
      // The caret stays in the field.
      onMouseDown={(event) => event.preventDefault()}
      onPointerMove={({ target, clientX, clientY, pointerType }) => {
        const place = `${clientX} ${clientY}`;
        if (pointerType === "touch" || pointer.current === place) return;
        pointer.current = place;
        const index = indexOf(target)?.index;
        if (index !== undefined && index !== active) onActive(index);
      }}
      onPointerLeave={() => onActive(undefined)}
      onClick={({ target }) => {
        const at = indexOf(target);
        const choice = at && choices[at.index];
        if (choice) onChoose(choice, nameBox(at.option));
      }}
    >
      <ContentTransition
        value={stage}
        loading={isLoading}
        skeleton={outline}
        animateHeight={false}
        className="ui-address-panel__stage"
      >
        <ScrollArea className="ui-address-panel__scroll">
          <div ref={hold} role="presentation">
            {notice}
            {groups.map(
              (
                {
                  heading,
                  headingIsText = false,
                  inRows = false,
                  choices: members,
                },
                group,
              ) => {
                const headingId =
                  heading === undefined ? undefined : `${id}-group-${group}`;
                return (
                  <div
                    key={heading ?? `${group}`}
                    role={heading === undefined ? "presentation" : "group"}
                    aria-labelledby={headingId}
                    className={classes(
                      "ui-address-group",
                      headingIsText && "ui-address-group--told",
                      inRows && "ui-address-group--rows",
                    )}
                  >
                    {heading !== undefined && (
                      <div
                        id={headingId}
                        className="ui-address-group__heading"
                        lang={headingIsText ? undefined : language}
                      >
                        {heading}
                      </div>
                    )}
                    <div
                      role="presentation"
                      className="ui-address-group__names"
                    >
                      {members.map((choice, place) => {
                        const index = (starts[group] ?? 0) + place;
                        const name = choice.path
                          .map((each) => each.name)
                          .join(" ");
                        return (
                          <Choice
                            key={`${name} ${choice.label ?? ""}`}
                            id={`${id}-${index}`}
                            index={index}
                            choice={choice}
                            language={language}
                            isActive={index === active}
                            isChosen={
                              !inRows && choice.path.at(-1)?.name === chosen
                            }
                          />
                        );
                      })}
                    </div>
                  </div>
                );
              },
            )}
          </div>
        </ScrollArea>
      </ContentTransition>
    </div>
  );
}

interface AddressPanelErrorProps {
  /** A brief message describing what went wrong. */
  readonly children: ReactNode;
  /** The label of the retry button. */
  readonly action: string;
  /** Called when the retry button is pressed to reload the place options. */
  readonly onRetry: () => void;
}

export function AddressPanelError({
  children,
  action,
  onRetry,
}: AddressPanelErrorProps) {
  return (
    <div className="ui-address-panel__notice" role="alert">
      <span>{children}</span>
      <Button
        tone="secondary"
        size="compact"
        leading={<Icon icon={RotateCw} size={14} />}
        onClick={onRetry}
      >
        {action}
      </Button>
    </div>
  );
}
