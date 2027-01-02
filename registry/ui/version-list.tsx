"use client";

import type { ComponentProps } from "react";
import { AgentIcon } from "./agent-icons";
import { Button } from "./button";
import { Icon } from "./icon";
import { classes } from "./part";
import { ScrollArea } from "./scroll-area";
import { formatClock } from "./time-format";
import { useUiLocale, useUiText } from "./ui-text";
import { useTimeZone } from "./use-time-zone";
import "./version-list.css";

export interface TextVersion {
  readonly id: string;
  // What was changed, in a few words.
  readonly name: string;
  readonly at: number;
  // The agent has written it, not the user. The sign for it shows where the list has versions of both.
  readonly byAgent?: boolean;
  // How much was changed, in a few words, such as "4 pages, 7 places".
  readonly extent?: string;
}

export interface VersionListProps extends Omit<
  ComponentProps<"div">,
  "children" | "onSelect"
> {
  /** Saved versions ordered newest first, with the first item representing the active version. */
  readonly versions: readonly TextVersion[];
  /** The ID of the version currently being previewed. */
  readonly shown?: string;
  /** Called with the ID of a clicked version to preview it. */
  readonly onShow: (id: string) => void;
  /** Called with the ID of an older version to restore. Append it as a new version so history is preserved. */
  readonly onReturn?: (id: string) => void;
  /** The time zone, such as `Asia/Tokyo`. Defaults to the reader's own, which is unknown during server rendering. */
  readonly timeZone?: string;
  /** Overrides the default accessible name. */
  readonly label?: string;
  /** Overrides the default text for the active version badge. */
  readonly currentText?: string;
  /** Overrides the default label of the restore-version button. */
  readonly returnLabel?: string;
}

// The versions of a text on a line, for a card or a popup, with a button below that brings back the one looked at. A
// press shows one in the place of the text. In a box of a limited height the versions scroll above the button.
export function VersionList({
  versions,
  shown,
  onShow,
  onReturn,
  timeZone: givenZone,
  label,
  currentText,
  returnLabel,
  className,
  ...rest
}: VersionListProps) {
  const locale = useUiLocale();
  const { timeZone, waits } = useTimeZone(givenZone);
  const text = useUiText(
    {
      ja: { label: "履歴", current: "現在", return: "この版に戻す" },
      zh: { label: "历史版本", current: "当前", return: "恢复这一版" },
      "zh-Hant": {
        label: "版本紀錄",
        current: "目前版本",
        return: "還原這一版",
      },
      ko: { label: "버전 기록", current: "현재", return: "복원" },
      fr: {
        label: "Versions",
        current: "Actuelle",
        return: "Restaurer",
      },
      en: {
        label: "Versions",
        current: "Current",
        return: "Restore this version",
      },
    },
    { label, current: currentText, return: returnLabel },
  );
  const current = versions[0]?.id;
  const seen = versions.find(({ id }) => id === (shown ?? current));
  const isMixed = versions.some(
    ({ byAgent = false }) => byAgent !== (versions[0]?.byAgent ?? false),
  );
  return (
    <div {...rest} className={classes("ui-version-list", className)}>
      <ScrollArea
        viewportProps={{
          style: { marginInlineEnd: "calc(var(--scroll-reach-inline) * -1)" },
        }}
      >
        <ol aria-label={text.label} className="ui-version-list__versions">
          {versions.map(({ id, name, at, byAgent, extent }) => (
            <li key={id}>
              <button
                type="button"
                className="ui-version-list__item ui-touch ui-hover-fade"
                aria-pressed={id === seen?.id}
                data-shown={id === seen?.id || undefined}
                data-current={id === current || undefined}
                onClick={() => onShow(id)}
              >
                <span className="ui-version-list__rail" aria-hidden />
                <span
                  className="ui-version-list__name"
                  data-text={name}
                  title={name}
                >
                  <span>{name}</span>
                </span>
                <span className="ui-version-list__facts ui-tabular">
                  {id === current && <strong>{text.current}</strong>}
                  <span className="ui-version-list__time">
                    {byAgent && isMixed && <Icon icon={AgentIcon} size={12} />}
                    <span className="ui-local-time" data-waits={waits}>
                      {formatClock(at, locale, timeZone)}
                    </span>
                  </span>
                  {extent !== undefined && (
                    <span className="ui-version-list__extent">{extent}</span>
                  )}
                </span>
              </button>
            </li>
          ))}
        </ol>
      </ScrollArea>
      {onReturn !== undefined && (
        <Button
          tone="secondary"
          className="ui-version-list__return"
          disabled={seen === undefined || seen.id === current}
          focusableWhenDisabled
          aria-label={
            seen === undefined ? text.return : `${text.return}: ${seen.name}`
          }
          onClick={() => {
            if (seen !== undefined) onReturn(seen.id);
          }}
        >
          {text.return}
        </Button>
      )}
    </div>
  );
}
