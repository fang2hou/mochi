import type { ReactNode } from "react";
import { NoticeClose } from "./notice-close";
import { classes, type PartProps, usePart } from "./part";
import { StateSign, type StateTone } from "./state-sign";
import { type Emphasis, isDeepGround, strongGround } from "./strong-ground";
import "./notice.css";

export type NoticeTone = StateTone;
export type NoticeEmphasis = Emphasis;

export interface NoticeProps extends Omit<PartProps<"div">, "title"> {
  /** What it says: `info`, `success`, `warning` or `danger`, `ai` for an agent, `neutral` for the rest. */
  readonly tone?: NoticeTone;
  /** `strong` is for the one message on a page that must not be missed, such as a failure that stops the work. */
  readonly emphasis?: NoticeEmphasis;
  /** The message in a few words. Use it once the text below is longer than a line or two. */
  readonly title?: ReactNode;
  /** Small buttons beside the text. They go below it where there is no room. */
  readonly actions?: ReactNode;
  /** Called by the button that closes it; the app takes the notice away. Without it there is no button. */
  readonly onClose?: () => void;
  /** Your own words for the button that closes the notice. */
  readonly closeLabel?: string;
  /** Lets it reach from edge to edge of its place, such as a bar over a page, without corners. */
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
  /** What failed, in one short sentence, or what to do about it below a `title`. */
  readonly children?: ReactNode;
  /**
   * The former name of `actions`, as `Notice` has it.
   * @deprecated It is `actions`, as in `Notice`.
   */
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
