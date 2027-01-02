# form

The fields of one form: `onFormSubmit` gets all values by name once every field is right, and may answer with `errors` by field and a `failure`. Focus goes to the first wrong field. `FormRow` puts short fields side by side, `FormActions` holds the buttons, `FormSubmit` shows the sending, and `errorsOf` takes the issues of a schema library.

Not for: one control alone (`field`), settings that take effect at once (`switch`), or a text for an agent (`composer`).

```sh
npx @fang2hou/mochi@latest add form
```

Files: `form.tsx`, `form.css`. Comes with: `feedback`, `notice`, `part`, `ui-text`, `use-form-value`, `use-joined-ref`. npm: `@base-ui/react@^1.10.0`. Built on Base UI [Form](https://base-ui.com/react/components/form).

## Components

- `Form`: plus the props of Base UI [`Form`](https://base-ui.com/react/components/form#api-reference)
  - `onFormSubmit?: ( values: Values, details: Form.SubmitEventDetails, ) => FormReply | Promise<FormReply>`: Called with all values once validation passes; may be async. Return field errors to display them, or `false` if nothing was sent.
  - `errors?: FormErrors`: External validation errors keyed by field name.
  - `onFailure?: (error: unknown) => void`: Called with any error thrown by `onFormSubmit`, after which the form displays `failedText`.
  - `failedText?: ReactNode`: Overrides the default text for the submission failure message.
  - `className?: string`: Adds CSS classes to the root element.
- `FormRow`: plus the props of `<div>`
  - `least?: number`: The minimum field width, in pixels, before fields wrap onto separate lines.
- `FormActions`: plus the props of `<div>`
  - `align?: "start" | "center" | "end"`: Aligns the action buttons to the start, center, or end of the form.
- `FormSubmit`: plus the props of Base UI [`Button`](https://base-ui.com/react/components/button#api-reference)
  - `tone?: "primary" | "secondary" | "ghost" | "quiet" | "plain" | "danger" | "danger-soft" | "danger-tint" | "warning" | "warning-soft" | "surface" | "ai"`: `primary` for the main submit button, or a quieter tone when paired with a more prominent action.
  - `size?: ButtonSize`: The button dimensions: `regular` by default, `small` or `compact` in toolbars, rows, and cards, and `tiny` nested inside another control.
  - `leading?: ReactNode`: Content placed before the label, typically an `Icon`.
  - `trailing?: ReactNode`: Content placed after the label, such as an arrow or count.
  - `className?: string`: Adds CSS classes to the root element.
  - `workingLabel?: string`: Overrides the default text for the working state.
  - `doneLabel?: string`: Overrides the default text for the completed state.
  - `failedLabel?: string`: Overrides the default text for the failed state.

Also exports: `useFormState`, `errorsOf( issues: readonly { readonly message: string; readonly path?: readonly (PropertyKey | { readonly key: PropertyKey })[] | undefined; }[], ): FormErrors`.

## Types

- `FormReply`: `FormAnswer | false | void`
- `FormAnswer`: `{ errors?: FormErrors; failure?: ReactNode }`
- `FormErrors`: `Readonly<Record<string, string | string[]>>`
- `FeedbackButtonProps`: `ButtonProps & { readonly feedback: Feedback; readonly workingLabel?: string; readonly doneLabel?: string; readonly failedLabel?: string; }`
- `Feedback`: `"idle" | "working" | "done" | "failed"`

## Sample

```tsx
<Form
  onFormSubmit={async (values) => {
    const taken = await invite(values);
    return taken ? { errors: { mail: "Is a member already" } } : undefined;
  }}
>
  <Field name="mail">
    <FieldLabel>Email</FieldLabel>
    <Input type="email" required />
    <FieldMessage />
  </Field>
  <FormActions>
    <FormSubmit>Invite</FormSubmit>
  </FormActions>
</Form>
```
