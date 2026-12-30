"use client";

import { RotateCcw } from "lucide-react";
import type { ComponentProps } from "react";
import { AgentIcon } from "./agent-icons";
import { Badge } from "./badge";
import { Button } from "./button";
import { Icon } from "./icon";
import { classes } from "./part";
import { formatClock } from "./time-format";
import { useUiLocale, useUiText } from "./ui-text";
import { useTimeZone } from "./use-time-zone";
import "./version-list.css";

export interface TextVersion {
  readonly id: string;
  // What was changed, in a few words.
  readonly name: string;
  readonly at: number;
  // The agent has written it, not the user.
  readonly byAgent?: boolean;
}

export interface VersionListProps extends Omit<
  ComponentProps<"ol">,
  "children" | "onSelect"
> {
  // The newest first; the first is the one in use.
  readonly versions: readonly TextVersion[];
  // The one that is looked at.
  readonly shown?: string;
  readonly onShow: (id: string) => void;
  // Brings an earlier one back. Add it as a new version, so that nothing gets lost.
  readonly onReturn?: (id: string) => void;
  // Such as "Asia/Tokyo"; without it the zone of the reader holds, which a server does not know.
  readonly timeZone?: string;
  readonly label?: string;
  readonly currentText?: string;
  readonly returnLabel?: string;
}

// The versions of a text. A press shows one in the place of the text; it comes back only by a press of its own.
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
  const seen = shown ?? versions[0]?.id;
  return (
    <ol
      aria-label={text.label}
      {...rest}
      className={classes("ui-version-list", className)}
    >
      {versions.map(({ id, name, at, byAgent }, index) => (
        <li
          key={id}
          className="ui-version-list__item ui-holder"
          data-shown={id === seen || undefined}
        >
          <button
            type="button"
            className="ui-version-list__row ui-touch ui-hover-fade"
            aria-pressed={id === seen}
            onClick={() => onShow(id)}
          >
            <span className="ui-version-list__lines ui-ink-box">
              <span className="ui-version-list__name">{name}</span>
              <span
                className="ui-version-list__facts ui-tabular ui-local-time"
                data-waits={waits}
              >
                {byAgent && <Icon icon={AgentIcon} size={12} />}
                {formatClock(at, locale, timeZone)}
              </span>
            </span>
          </button>
          {index === 0 ? (
            <Badge>{text.current}</Badge>
          ) : (
            id === seen &&
            onReturn !== undefined && (
              <Button
                tone="secondary"
                size="compact"
                leading={<Icon icon={RotateCcw} size={14} />}
                aria-label={`${text.return} ${name}`}
                onClick={() => onReturn(id)}
              >
                {text.return}
              </Button>
            )
          )}
        </li>
      ))}
    </ol>
  );
}
