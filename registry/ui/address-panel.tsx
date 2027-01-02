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
  /** The id of the list, by which the field that controls it refers to it. */
  readonly id: string;
  /** The name of the list; without it the place whose level is shown names it. */
  readonly label: string;
  /** The language the names are written in, as a tag such as `ja`. */
  readonly language: string;
  /** Names the level; the list of another one fades over in the same room. */
  readonly stage: string;
  /** The places to choose from, in groups where there are several kinds. */
  readonly groups: readonly AddressChoices[];
  /** The index of the choice the arrow keys have reached, counted over all groups. */
  readonly active?: number;
  /** The name that is already chosen on this level; it has the tick. */
  readonly chosen?: string;
  /** Shows a skeleton in place of the names while they are on their way. */
  readonly isLoading: boolean;
  /** Stands in place of the names, such as an error or that nothing was found. */
  readonly notice?: ReactNode;
  /** Called with the index of the choice that is pointed at, or `undefined` once the pointer has left. */
  readonly onActive: (index: number | undefined) => void;
  /** Called with the choice and the box of its name on the screen, from which the name can move on. */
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
  /** What went wrong, in a short sentence. */
  readonly children: ReactNode;
  /** The text of the button that tries again. */
  readonly action: string;
  /** Called when the button is pressed, to ask for the names again. */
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
