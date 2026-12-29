import { Button } from "../../../registry/ui/button";
import { Field, FieldLabel, FieldMessage } from "../../../registry/ui/field";
import { Form, FormActions, FormSubmit } from "../../../registry/ui/form";
import { Input } from "../../../registry/ui/input";
import { describePart } from "../description";

export default describePart({
  component: "Form",
  code: "<Form onFormSubmit={send}><Field>…</Field><FormActions>…<FormSubmit>{submit}</FormSubmit></FormActions></Form>",
  root: ".ui-form",
  variants: { state: ["rest", "invalid"] },
  width: 320,
  about:
    "The fields of one form at equal distances, with the buttons below them at the end.",
  render: ({ state }) => (
    <Form>
      <Field invalid={state === "invalid"}>
        <FieldLabel>Name</FieldLabel>
        <Input defaultValue={state === "invalid" ? "" : "Maya Patel"} />
        <FieldMessage error={state === "invalid" ? "Enter a name" : undefined}>
          As it stands on the invoice
        </FieldMessage>
      </Field>
      <Field>
        <FieldLabel>Email</FieldLabel>
        <Input defaultValue="maya@example.com" />
        <FieldMessage />
      </Field>
      <FormActions>
        <Button tone="ghost">Cancel</Button>
        <FormSubmit>Send</FormSubmit>
      </FormActions>
    </Form>
  ),
  layers: {
    ".ui-form": { width: "fixed" },
    ".ui-form-actions": { name: "actions", shown: "actions", width: "fill" },
    ".ui-form__failure": { skip: true },
  },
});
