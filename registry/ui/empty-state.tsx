"use client";

import type { LucideIcon } from "lucide-react";
import {
  type ComponentProps,
  isValidElement,
  type ReactElement,
  type ReactNode,
} from "react";
import { Icon } from "./icon";
import { classes } from "./part";
import "./empty-state.css";

export interface EmptyStateProps extends Omit<ComponentProps<"div">, "title"> {
  /** What is empty, as an icon or an element of 24 px, such as a `Spinner` while the first search runs. */
  readonly icon?: LucideIcon | ReactElement;
  /** What is missing here, in a few words. */
  readonly title: ReactNode;
  /** Why it is empty or what to do about it, in a sentence. */
  readonly description?: ReactNode;
  /** Buttons below the text that help to go on. */
  readonly actions?: ReactNode;
}

export function EmptyState({
  icon,
  title,
  description,
  actions,
  className,
  ...rest
}: EmptyStateProps) {
  return (
    <div className={classes("ui-empty-state", className)} {...rest}>
      {icon !== undefined && (
        <span className="ui-empty-state__icon">
          {isValidElement(icon) ? icon : <Icon icon={icon} size={24} />}
        </span>
      )}
      <div className="ui-empty-state__text">
        <p className="ui-empty-state__title">{title}</p>
        {description !== undefined && (
          <p className="ui-empty-state__description">{description}</p>
        )}
      </div>
      {actions !== undefined && (
        <div className="ui-empty-state__actions">{actions}</div>
      )}
    </div>
  );
}
