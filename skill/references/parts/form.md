# form

The fields of one form: `onFormSubmit` gets all values by name once every field is right, and may answer with `errors` by field and a `failure`. Focus goes to the first wrong field. `FormRow` puts short fields side by side, `FormActions` holds the buttons, `FormSubmit` shows the sending, and `errorsOf` takes the issues of a schema library.

Not for: one control alone (`field`), settings that take effect at once (`switch`), or a text for an agent (`composer`).

```sh
npx @fang2hou/mochi@latest add form
```

Files: `form.tsx`, `form.css`. Comes with: `feedback`, `notice`, `part`, `ui-text`, `use-form-value`, `use-joined-ref`. npm: `@base-ui/react@^1.10.0`. Built on Base UI [Form](https://base-ui.com/react/components/form).

## Components

- `Form`: `onFormSubmit?: ( values: Values, details: Form.SubmitEventDetails, ) => FormReply | Promise<FormReply>`, `errors?: FormErrors`, `onFailure?: (error: unknown) => void`, `failedText?: ReactNode`, `className?: string`; plus the props of Base UI [`Form`](https://base-ui.com/react/components/form#api-reference)
  - `onFormSubmit`: Is called once every field is right. The form works for as long as the promise is open, takes no second press, and shows what it answers. Without an answer all went well; after `false` nothing was sent and nothing is said.
  - `errors`: Errors the app has found elsewhere.
  - `onFailure`: Is told what `onFormSubmit` has thrown; the form then says `failedText`.
- `FormRow`: `least?: number`; plus the props of `<div>`
  - `least`: The least width of a field, in pixels, before they stand below each other.
- `FormActions`: `align?: "start" | "end"`; plus the props of `<div>`
- `FormSubmit`: `tone?: FeedbackButtonProps["tone"]`, `size?: ButtonSize`, `leading?: ReactNode`, `trailing?: ReactNode`, `className?: string`, `workingLabel?: string`, `doneLabel?: string`, `failedLabel?: string`; plus the props of Base UI [`Button`](https://base-ui.com/react/components/button#api-reference)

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
