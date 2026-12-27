"use client";

import { RotateCw } from "lucide-react";
import { memo, type ReactNode, useEffect, useRef } from "react";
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
}

export interface AddressChoices {
  readonly heading?: string;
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
  choice: { path, shown, label },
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
  readonly id: string;
  readonly label: string;
  readonly language: string;
  // Names the level; another one fades over in the same room.
  readonly stage: string;
  readonly groups: readonly AddressChoices[];
  readonly active?: number;
  // The piece of the path that belongs to this level.
  readonly chosen?: string;
  readonly isLoading: boolean;
  // Stands in place of the names.
  readonly notice?: ReactNode;
  readonly onActive: (index: number | undefined) => void;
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

// One level of an address at a time, always in the same room, whatever it holds.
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
  const list = useRef<HTMLDivElement>(null);
  const choices = groups.flatMap((group) => group.choices);
  // The pointer that rests while the names change under it chooses none of them.
  const pointer = useRef("");
  useEffect(() => {
    if (active === undefined) return;
    list.current
      ?.querySelector(`[data-index="${active}"]`)
      ?.scrollIntoView({ block: "nearest" });
  }, [active]);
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
      className="ui-address-panel__list ui-chrome"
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
          {notice}
          {groups.map(
            ({ heading, inRows = false, choices: members }, group) => {
              const headingId =
                heading === undefined ? undefined : `${id}-group-${group}`;
              return (
                <div
                  key={heading ?? ""}
                  role={heading === undefined ? "presentation" : "group"}
                  aria-labelledby={headingId}
                  className={classes(
                    "ui-address-group",
                    inRows && "ui-address-group--rows",
                  )}
                >
                  {heading !== undefined && (
                    <div
                      id={headingId}
                      className="ui-address-group__heading"
                      lang={inRows ? undefined : language}
                    >
                      {heading}
                    </div>
                  )}
                  <div role="presentation" className="ui-address-group__names">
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
        </ScrollArea>
      </ContentTransition>
    </div>
  );
}

interface PanelFailureProps {
  readonly children: ReactNode;
  readonly action: string;
  readonly onRetry: () => void;
}

export function PanelFailure({ children, action, onRetry }: PanelFailureProps) {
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
