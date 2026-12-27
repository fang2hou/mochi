import type { ReactNode } from "react";
import { Notice, type NoticeProps } from "./notice";

export interface ErrorBannerProps extends Omit<
  NoticeProps,
  "tone" | "emphasis" | "actions" | "onClose" | "closeLabel"
> {
  // What failed, where `children` say more about it.
  readonly title?: ReactNode;
  // What failed, in one short sentence, or what to do about it below a `title`.
  readonly children?: ReactNode;
  readonly action?: ReactNode;
}

export function ErrorBanner({
  title,
  children,
  action,
  ...rest
}: ErrorBannerProps) {
  return (
    <Notice
      {...rest}
      tone="danger"
      emphasis="strong"
      title={title ?? children}
      actions={action}
    >
      {title === undefined ? undefined : children}
    </Notice>
  );
}
