# form

The fields of one form: `onFormSubmit` gets all values by name once every field is right, and may answer with `errors` by field and a `failure`. Focus goes to the first wrong field. `FormRow` puts short fields side by side, `FormActions` holds the buttons, `FormSubmit` shows the sending, and `errorsOf` takes the issues of a schema library.

Not for: one control alone (`field`), settings that take effect at once (`switch`), or a text for an agent (`composer`).

```sh
npx @fang2hou/mochi@latest add form
```

Files: `form.tsx`, `form.css`. Comes with: `feedback`, `notice`, `part`, `ui-text`, `use-form-value`, `use-joined-ref`. npm: `@base-ui/react@^1.10.0`. Built on Base UI [Form](https://base-ui.com/react/components/form).

## Components

- `Form`: plus the props of Base UI [`Form`](https://base-ui.com/react/components/form#api-reference)
  - `onFormSubmit?: ( values: Values, details: Form.SubmitEventDetails, ) => FormReply | Promise<FormReply>`: Called with all values once every field is right, and may return a promise. Return errors to show them, or `false` when nothing was sent.
  - `errors?: FormErrors`: Errors the app has found elsewhere, by the names of the fields.
  - `onFailure?: (error: unknown) => void`: Called with what `onFormSubmit` has thrown. The form then shows `failedText`.
  - `failedText?: ReactNode`: Your own words for the message when sending has failed.
  - `className?: string`: Adds classes to its outermost element.
- `FormRow`: plus the props of `<div>`
  - `least?: number`: The least width of a field, in pixels, before they stand below each other.
- `FormActions`: plus the props of `<div>`
  - `align?: "start" | "center" | "end"`: Where in the form the buttons stand.
- `FormSubmit`: plus the props of Base UI [`Button`](https://base-ui.com/react/components/button#api-reference)
  - `tone?: "primary" | "secondary" | "ghost" | "quiet" | "plain" | "danger" | "danger-soft" | "danger-tint" | "warning" | "warning-soft" | "surface" | "ai"`: `primary` for the one button that sends; another tone where it stands beside something more important.
  - `size?: ButtonSize`: `regular` in most places, `small` and `compact` for bars, rows and cards, `tiny` inside another control.
  - `leading?: ReactNode`: Before the text, mostly an `Icon`.
  - `trailing?: ReactNode`: After the text, such as an arrow or a count.
  - `className?: string`: Adds classes to its outermost element.
  - `workingLabel?: string`: Your own words for the state while it works.
  - `doneLabel?: string`: Your own words for the state once it is done.
  - `failedLabel?: string`: Your own words for the state when it has failed.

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
