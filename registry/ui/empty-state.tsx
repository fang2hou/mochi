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
  /** A 24 px icon or element representing the empty state, such as a `Spinner` during an initial search. */
  readonly icon?: LucideIcon | ReactElement;
  /** A short heading stating what is missing. */
  readonly title: ReactNode;
  /** A single sentence explaining why it is empty or what to do next. */
  readonly description?: ReactNode;
  /** Action buttons shown below the text to help the user proceed. */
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
