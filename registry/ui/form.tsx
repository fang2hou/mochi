"use client";

import { Form as BaseForm } from "@base-ui/react/form";
import {
  type ComponentProps,
  createContext,
  type ReactNode,
  use,
  useMemo,
  useRef,
  useState,
} from "react";
import {
  type Feedback,
  FeedbackButton,
  type FeedbackButtonProps,
  useFeedback,
} from "./feedback";
import { Notice } from "./notice";
import { classes } from "./part";
import { useUiText } from "./ui-text";
import { useFormReset } from "./use-form-value";
import { useJoinedRef } from "./use-joined-ref";
import "./form.css";

// What each field holds, by its name: a number for a `NumberField`, a list where several can be chosen, true or false
// for a single box, files for a `FileDrop`, and text for the others.
// oxlint-disable-next-line typescript/no-explicit-any
export type FormValues = Record<string, any>;

// By the name of the field.
export type FormErrors = Readonly<Record<string, string | string[]>>;

export interface FormAnswer {
  // They stand under their fields until these are changed, and the first of them gets the focus.
  readonly errors?: FormErrors;
  // Why all of it failed: no connection, no right to do it.
  readonly failure?: ReactNode;
}

type FormReply = FormAnswer | false | void;

export type FormProps<Values extends FormValues = FormValues> = Omit<
  BaseForm.Props<Values>,
  "className" | "errors" | "onFormSubmit"
> & {
  /**
   * Called with all values once validation passes; may be async. Return field errors to display them, or `false` if
   * nothing was sent.
   */
  readonly onFormSubmit?: (
    values: Values,
    details: BaseForm.SubmitEventDetails,
  ) => FormReply | Promise<FormReply>;
  /** External validation errors keyed by field name. */
  readonly errors?: FormErrors;
  /** Called with any error thrown by `onFormSubmit`, after which the form displays `failedText`. */
  readonly onFailure?: (error: unknown) => void;
  /** Overrides the default text for the submission failure message. */
  readonly failedText?: ReactNode;
  /** Adds CSS classes to the root element. */
  readonly className?: string;
};

interface FormState {
  readonly state: Feedback;
  readonly failure: ReactNode;
}

const FormContext = createContext<FormState>({
  state: "idle",
  failure: undefined,
});

// For what an app shows itself while the form around it is sent.
export const useFormState = (): FormState => use(FormContext);

// The files themselves in place of the made-up path a browser gives, and what stands in the form without a `Field`.
function wholeValues(form: HTMLFormElement, known: FormValues): FormValues {
  const values = { ...known };
  const sent = new FormData(form);
  for (const name of new Set(sent.keys())) {
    const all = sent.getAll(name);
    if (!(name in values)) values[name] = all.length > 1 ? all : all[0];
  }
  for (const field of form.querySelectorAll<HTMLInputElement>(
    "input[type=file][name]",
  ))
    values[field.name] = field.multiple
      ? [...(field.files ?? [])]
      : field.files?.[0];
  return values;
}

const hasField = (form: HTMLFormElement, name: string) =>
  [...form.elements].some(
    (each) =>
      each.getAttribute("name") === name && each.closest(".ui-field") !== null,
  );

// What a schema has found wrong, by the names of the fields. Zod, Valibot, ArkType and all that follow Standard Schema
// tell it in this form.
export function errorsOf(
  issues: readonly {
    readonly message: string;
    readonly path?:
      readonly (PropertyKey | { readonly key: PropertyKey })[] | undefined;
  }[],
): FormErrors {
  const errors: Record<string, string[]> = {};
  for (const { message, path = [] } of issues) {
    const name = path
      .map((each) => String(typeof each === "object" ? each.key : each))
      .join(".");
    (errors[name] ??= []).push(message);
  }
  return errors;
}

// Holds the fields of one form: it checks them together, sends them and says what came of it.
export function Form<Values extends FormValues = FormValues>({
  onFormSubmit,
  errors: givenErrors,
  onFailure = console.error,
  failedText,
  className,
  children,
  ref,
  ...rest
}: FormProps<Values>) {
  const text = useUiText({
    ja: { failed: "送信できませんでした。もう一度お試しください。" },
    zh: { failed: "提交失败，请重试。" },
    "zh-Hant": { failed: "送出失敗，請再試一次。" },
    ko: { failed: "보내지 못했습니다. 다시 시도해 주세요." },
    fr: { failed: "L’envoi a échoué. Réessayez." },
    en: { failed: "Couldn’t send. Try again." },
  });
  const form = useRef<HTMLFormElement>(null);
  const hold = useJoinedRef(form, ref);
  const [answer, setAnswer] = useState<FormAnswer>({});
  // What the app has said before a reset is over with it.
  const [past, setPast] = useState<FormErrors>();
  useFormReset(form, () => {
    setAnswer({});
    setPast(givenErrors);
  });
  const { state, run } = useFeedback();
  const isBusy = useRef(false);
  const errors = useMemo(
    () => ({
      ...(givenErrors !== past && givenErrors),
      ...answer.errors,
    }),
    [givenErrors, past, answer],
  );

  const submit = async (
    values: Values,
    details: BaseForm.SubmitEventDetails,
  ) => {
    const element = form.current;
    if (isBusy.current || element === null) return;
    isBusy.current = true;
    await run(async () => {
      let reply: FormReply;
      try {
        reply = await onFormSubmit?.(
          wholeValues(element, values) as Values,
          details,
        );
      } catch (error) {
        onFailure(error);
        reply = { failure: failedText ?? text.failed };
      }
      const said = reply || {};
      const names = Object.keys(said.errors ?? {});
      // An error of a field that is not here would be seen nowhere.
      const others = names
        .filter((name) => !hasField(element, name))
        .flatMap((name) => said.errors?.[name] ?? []);
      setAnswer({
        ...said,
        ...(others.length > 0 && {
          failure: [said.failure, others.join(" ")].find(Boolean),
        }),
      });
      return reply !== false && names.length === 0 && !said.failure;
    });
    isBusy.current = false;
  };

  const { failure } = answer;
  const context = useMemo(() => ({ state, failure }), [state, failure]);
  // It is still read while it goes.
  const [lastFailure, setLastFailure] = useState(failure);
  if (failure && failure !== lastFailure) setLastFailure(failure);
  return (
    <FormContext value={context}>
      <BaseForm<Values>
        {...rest}
        ref={hold}
        className={classes("ui-form", className)}
        aria-busy={state === "working" || undefined}
        errors={errors}
        onFormSubmit={
          onFormSubmit && ((values, details) => void submit(values, details))
        }
      >
        {children}
        <div className="ui-form__failure" data-shown={failure ? "" : undefined}>
          <div inert={!failure}>
            {lastFailure ? (
              <Notice tone="danger" title={failure || lastFailure} />
            ) : undefined}
          </div>
        </div>
      </BaseForm>
    </FormContext>
  );
}

export interface FormRowProps extends ComponentProps<"div"> {
  /** The minimum field width, in pixels, before fields wrap onto separate lines. */
  readonly least?: number;
}

// Short fields that belong together, side by side where there is room.
export function FormRow({
  least = 200,
  className,
  style,
  ...rest
}: FormRowProps) {
  return (
    <div
      {...rest}
      className={classes("ui-form-row", className)}
      style={
        { "--form-field-least": `${least}px`, ...style } as React.CSSProperties
      }
    />
  );
}

export interface FormActionsProps extends ComponentProps<"div"> {
  /** Aligns the action buttons to the start, center, or end of the form. */
  readonly align?: "start" | "center" | "end";
}

// The buttons of a form. A `Button` of the type `reset` puts every field back to its first value.
export function FormActions({
  align = "end",
  className,
  ...rest
}: FormActionsProps) {
  return (
    <div
      {...rest}
      className={classes("ui-form-actions ui-button-row", className)}
      data-align={align}
    />
  );
}

export interface FormSubmitProps extends Omit<
  FeedbackButtonProps,
  "feedback" | "tone" | "type"
> {
  /** `primary` for the main submit button, or a quieter tone when paired with a more prominent action. */
  readonly tone?: FeedbackButtonProps["tone"];
}

// Sends the form around it, works for as long as that takes and shows a check when it is done.
export function FormSubmit({ tone = "primary", ...rest }: FormSubmitProps) {
  return (
    <FeedbackButton
      {...rest}
      tone={tone}
      type="submit"
      feedback={useFormState().state}
    />
  );
}
