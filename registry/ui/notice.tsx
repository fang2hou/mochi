import type { ReactNode } from "react";
import { NoticeClose } from "./notice-close";
import { classes, type PartProps, usePart } from "./part";
import { StateSign, type StateTone } from "./state-sign";
import { type Emphasis, isDeepGround, strongGround } from "./strong-ground";
import "./notice.css";

export type NoticeTone = StateTone;
export type NoticeEmphasis = Emphasis;

export interface NoticeProps extends Omit<PartProps<"div">, "title"> {
  /** Semantic tone: `info`, `success`, `warning`, `danger`, `ai` for agent notices, or `neutral`. */
  readonly tone?: NoticeTone;
  /** `strong` gives high-contrast emphasis for a single critical message on the page, such as a blocking error. */
  readonly emphasis?: NoticeEmphasis;
  /** Short summary heading. Use it when the body message exceeds one or two lines. */
  readonly title?: ReactNode;
  /** Compact action buttons placed beside the message, wrapping below when space is tight. */
  readonly actions?: ReactNode;
  /** Called when the close button is clicked so the app can remove the notice. Omit it to hide the button. */
  readonly onClose?: () => void;
  /** Overrides the default label of the close notice button. */
  readonly closeLabel?: string;
  /** Removes border radius so the banner spans edge-to-edge, such as across the top of a page. */
  readonly flush?: boolean;
}

export function Notice({
  tone = "neutral",
  emphasis = "quiet",
  title,
  actions,
  onClose,
  closeLabel,
  flush = false,
  children,
  ...rest
}: NoticeProps) {
  const hasBoth = title !== undefined && children !== undefined;
  const isStrong = emphasis === "strong";
  const hasSheet = hasBoth && isStrong;
  const buttons = actions !== undefined && (
    <div className="ui-notice__actions">{actions}</div>
  );
  const props = {
    role: isDeepGround(tone) ? "alert" : "status",
    "data-tone": tone,
    "data-emphasis": emphasis,
    "data-flush": flush ? "" : undefined,
    ...rest,
    children: (
      <>
        <div
          className={classes(
            "ui-notice__head",
            isStrong && isDeepGround(tone) && "dark",
          )}
        >
          <div className="ui-notice__row">
            <div className="ui-notice__text">
              {title !== undefined && (
                <strong className="ui-notice__title">
                  <StateSign tone={tone} className="ui-notice__sign" />
                  {title}
                </strong>
              )}
              {!hasSheet && children !== undefined && (
                <div className="ui-notice__body">
                  {title === undefined && (
                    <StateSign tone={tone} className="ui-notice__sign" />
                  )}
                  {children}
                </div>
              )}
            </div>
            {!hasSheet && buttons}
          </div>
          {onClose !== undefined && (
            <NoticeClose label={closeLabel} onClose={onClose} />
          )}
        </div>
        {hasSheet && (
          <div className="ui-notice__sheet ui-notice__row">
            <div className="ui-notice__text ui-notice__body">{children}</div>
            {buttons}
          </div>
        )}
      </>
    ),
  };
  return usePart(
    "div",
    classes("ui-notice", !flush && "ui-lined", isStrong && strongGround),
    props,
  );
}

export interface ErrorBannerProps extends Omit<
  NoticeProps,
  "tone" | "emphasis"
> {
  /** A brief sentence describing what failed, or recovery instructions beneath a `title`. */
  readonly children?: ReactNode;
  /** Deprecated alias for `actions`, matching `Notice`. */
  readonly action?: ReactNode;
}

// The short form for a failure, so that all of them look alike.
export function ErrorBanner({
  title,
  children,
  action,
  actions = action,
  ...rest
}: ErrorBannerProps) {
  return (
    <Notice
      {...rest}
      tone="danger"
      emphasis="strong"
      title={title ?? children}
      actions={actions}
    >
      {title === undefined ? undefined : children}
    </Notice>
  );
}
