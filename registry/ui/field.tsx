"use client";

import { Field as BaseField } from "@base-ui/react/field";
import { Fieldset as BaseFieldset } from "@base-ui/react/fieldset";
import {
  type ComponentProps,
  type CSSProperties,
  type ReactNode,
  useImperativeHandle,
  useRef,
  useState,
} from "react";
import { classes } from "./part";
import { Icon } from "./icon";
import { DangerSign } from "./state-sign";
import { useFormReset } from "./use-form-value";
import { useJoinedRef } from "./use-joined-ref";
import "./field.css";

type Styled<Props> = Omit<Props, "className"> & {
  /** Adds CSS classes to the root element. */
  readonly className?: string;
};

export interface FieldProps extends Styled<
  ComponentProps<typeof BaseField.Root>
> {
  /**
   * Aligns the label, a code input, and the message. Use `center` for a single field below a centered title, such as a
   * one-time code.
   */
  readonly align?: "start" | "center";
}

type Fillable = HTMLInputElement | HTMLTextAreaElement;

// A form that begins anew is not yet wrong. Base UI keeps the errors, so the field is checked once more while its
// controls say that nobody checks them.
function withoutChecks(root: HTMLElement | null, check: () => void) {
  const all = root?.querySelectorAll<Fillable>("input, textarea") ?? [];
  const controls = [...all].filter((each) => each.willValidate);
  for (const each of controls)
    Object.defineProperty(each, "willValidate", {
      value: false,
      configurable: true,
    });
  check();
  for (const each of controls) Reflect.deleteProperty(each, "willValidate");
}

export function Field({
  align = "start",
  className,
  validate,
  actionsRef,
  ref,
  ...rest
}: FieldProps) {
  const root = useRef<HTMLDivElement>(null);
  const actions = useRef<BaseField.Root.Actions>(null);
  const begins = useRef(false);
  useImperativeHandle(actionsRef, () => ({
    validate: () => actions.current?.validate(),
  }));
  // After the parts in it have taken their first value.
  useFormReset(root, () =>
    setTimeout(() => {
      begins.current = true;
      withoutChecks(root.current, () => actions.current?.validate());
      begins.current = false;
    }),
  );
  return (
    <BaseField.Root
      ref={useJoinedRef(root, ref)}
      actionsRef={actions}
      validate={(value, values) =>
        begins.current ? null : (validate?.(value, values) ?? null)
      }
      className={classes("ui-field", className)}
      data-align={align}
      {...rest}
    />
  );
}

export interface FieldLabelProps extends Styled<
  ComponentProps<typeof BaseField.Label>
> {
  /** Secondary content placed after the label, such as “optional”, a badge, or a count. */
  readonly note?: ReactNode;
}

export function FieldLabel({
  note,
  className,
  onClick,
  children,
  ...rest
}: FieldLabelProps) {
  // Several controls have no single one that the label could press, so it goes to the first.
  const goToFirst: FieldLabelProps["onClick"] = (event) => {
    onClick?.(event);
    const label = event.currentTarget;
    if (event.defaultPrevented || label.control !== null) return;
    label
      .closest(".ui-field")
      ?.querySelector<HTMLElement>(
        ':is(button, input, textarea, [tabindex="0"]):not(:disabled, [tabindex="-1"], [aria-disabled="true"])',
      )
      ?.focus({ preventScroll: true });
  };
  return (
    <BaseField.Label
      className={classes("ui-field__label", className)}
      onClick={goToFirst}
      {...rest}
    >
      {children}
      {note !== undefined && <span className="ui-field__note">{note}</span>}
    </BaseField.Label>
  );
}

export type FieldDescriptionProps = Styled<
  ComponentProps<typeof BaseField.Description>
>;

export function FieldDescription({
  className,
  ...rest
}: FieldDescriptionProps) {
  return (
    <BaseField.Description
      className={classes("ui-field__description", className)}
      {...rest}
    />
  );
}

export type FieldErrorProps = Styled<ComponentProps<typeof BaseField.Error>>;

export function FieldError({ className, ...rest }: FieldErrorProps) {
  return (
    <BaseField.Error
      className={classes("ui-field__error", className)}
      render={({ children, ...props }) => (
        <div {...props}>
          <Icon icon={DangerSign} size={14} className="ui-field__sign" />
          {children}
        </div>
      )}
      {...rest}
    />
  );
}

export interface FieldMessageProps {
  /** Helper text shown before typing, replaced by any validation error. */
  readonly children?: ReactNode;
  /** An external error message, such as from a server. Defaults to the field's built-in validation message. */
  readonly error?: string;
  /** Adds CSS classes to the root element. */
  readonly className?: string;
  /** Inline styles applied to the root element. */
  readonly style?: CSSProperties;
}

// The line under a field. It is there from the beginning, so an error comes and goes without moving what is below.
export function FieldMessage({
  children,
  error,
  className,
  style,
}: FieldMessageProps) {
  const [last, setLast] = useState(error);
  if (error !== undefined && error !== last) setLast(error);
  return (
    <div
      className={classes("ui-field__message", className)}
      style={style}
      aria-live="polite"
    >
      {children !== undefined && (
        <FieldDescription>{children}</FieldDescription>
      )}
      {error === undefined ? (
        <FieldError />
      ) : (
        <FieldError match>{error}</FieldError>
      )}
      {error === undefined && last !== undefined && (
        <div
          className="ui-field__error ui-field__error--leaving"
          aria-hidden
          onAnimationEnd={() => setLast(undefined)}
        >
          <Icon icon={DangerSign} size={14} className="ui-field__sign" />
          {last}
        </div>
      )}
    </div>
  );
}

export type FieldsetProps = Styled<ComponentProps<typeof BaseFieldset.Root>>;

export function Fieldset({ className, ...rest }: FieldsetProps) {
  return (
    <BaseFieldset.Root
      className={classes("ui-fieldset", className)}
      {...rest}
    />
  );
}

export type FieldsetLegendProps = Styled<
  ComponentProps<typeof BaseFieldset.Legend>
>;

export function FieldsetLegend({ className, ...rest }: FieldsetLegendProps) {
  return (
    <BaseFieldset.Legend
      className={classes("ui-fieldset__legend ui-chrome", className)}
      {...rest}
    />
  );
}
