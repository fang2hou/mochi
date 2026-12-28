import { Field, FieldLabel, FieldMessage } from "../../../registry/ui/field";
import { Input } from "../../../registry/ui/input";
import { describePart } from "../description";

export default describePart(
  {
    component: "FieldLabel",
    code: "<FieldLabel note={note}>{children}</FieldLabel>",
    root: ".ui-field__label",
    variants: {},
    render: () => (
      <Field>
        <FieldLabel note="Optional">Vendor</FieldLabel>
      </Field>
    ),
    layers: {
      ".ui-field__label": { width: "hug", text: "children" },
      ".ui-field__note": { text: "note", shown: "note" },
    },
  },
  {
    component: "FieldMessage",
    code: "<FieldMessage error={error}>{children}</FieldMessage>",
    root: ".ui-field__message",
    variants: { state: ["rest", "invalid"] },
    width: 280,
    recognise: (element) => ({
      state:
        element.querySelector(".ui-field__error") === null ? "rest" : "invalid",
    }),
    render: ({ state }) => (
      <Field>
        <FieldMessage error={state === "invalid" ? "Enter a name" : undefined}>
          As it stands on the invoice
        </FieldMessage>
      </Field>
    ),
    layers: {
      ".ui-field__description": { text: "children" },
      ".ui-field__error": { text: "error" },
    },
  },
  {
    component: "Field",
    code: "<Field><FieldLabel>…</FieldLabel><Input /><FieldMessage>…</FieldMessage></Field>",
    root: ".ui-field",
    variants: { state: ["rest", "invalid"] },
    width: 280,
    about:
      "A label, a control and the line under it, which keeps its room, so an error moves nothing.",
    render: ({ state }) => (
      <Field invalid={state === "invalid"}>
        <FieldLabel>Vendor</FieldLabel>
        <Input placeholder="Northwind Trading" />
        <FieldMessage error={state === "invalid" ? "Enter a name" : undefined}>
          As it stands on the invoice
        </FieldMessage>
      </Field>
    ),
    layers: {
      ".ui-field": { width: "fixed" },
      ".ui-field__message": { shown: "message" },
    },
  },
);
