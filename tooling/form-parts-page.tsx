import { type ReactNode, useState } from "react";
import { createRoot } from "react-dom/client";
import { AddressField } from "../registry/ui/address-field";
import { addressFiles } from "../registry/ui/address-files";
import { japan } from "../registry/ui/address-japan";
import { Alternatives } from "../registry/ui/alternatives";
import { AmountChoice } from "../registry/ui/amount-choice";
import { Calendar } from "../registry/ui/calendar";
import { Checkbox, CheckboxGroup } from "../registry/ui/checkbox";
import { CodeInput } from "../registry/ui/code-input";
import {
  Combobox,
  ComboboxChip,
  ComboboxChips,
  ComboboxContent,
  ComboboxInput,
  ComboboxItem,
  ComboboxTrigger,
  ComboboxValue,
} from "../registry/ui/combobox";
import { DatePicker } from "../registry/ui/date-picker";
import { Field, FieldLabel, FieldMessage } from "../registry/ui/field";
import { FileDrop } from "../registry/ui/file-drop";
import { Form, type FormAnswer, FormSubmit } from "../registry/ui/form";
import { FormControlLabel } from "../registry/ui/form-control-label";
import { Input } from "../registry/ui/input";
import { NumberField } from "../registry/ui/number-field";
import { PaymentCardFields } from "../registry/ui/payment-card-fields";
import {
  PaymentMethod,
  PaymentMethodList,
} from "../registry/ui/payment-method";
import { PostalCodeField } from "../registry/ui/postal-code-field";
import { PriceOffers } from "../registry/ui/price-offers";
import { Radio, RadioGroup, RadioTile } from "../registry/ui/radio-group";
import { RankedChoice } from "../registry/ui/ranked-choice";
import { Rating } from "../registry/ui/rating";
import { SearchField } from "../registry/ui/search-field";
import { SecretField } from "../registry/ui/secret-field";
import { SegmentedControl } from "../registry/ui/segmented-control";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "../registry/ui/select";
import { Slider } from "../registry/ui/slider";
import { Switch } from "../registry/ui/switch";
import { Textarea } from "../registry/ui/textarea";
import { TimePicker } from "../registry/ui/time-picker";
import "../registry/ui/tokens.css";
import "../registry/ui/base.css";

type Step =
  | readonly ["press", string]
  | readonly ["type", string, string]
  | readonly ["files", string];

export interface FormCase {
  readonly part: string;
  // What the form sends with `first` and after `steps`.
  readonly sends: readonly [string, string];
  readonly steps: readonly Step[];
  // It always has a value, so nothing can be missing.
  readonly isNeverEmpty?: boolean;
  // It brings its own label and error.
  readonly hasOwnField?: boolean;
}

interface Case extends FormCase {
  readonly first: unknown;
  // How its props are called where a value is not a `value`.
  readonly names?: readonly [string, string, string];
  // oxlint-disable-next-line typescript/no-explicit-any
  readonly draw: (props: any) => ReactNode;
}

const fruit = ["apple", "banana", "cherry"] as const;
const options = fruit.map((value) => ({ value, label: value }));
const cherry = ["press", "role=option[name=cherry]"] as const;

const cases: readonly Case[] = [
  {
    part: "input",
    first: "one",
    sends: ["one", "two"],
    steps: [["type", "input", "two"]],
    draw: (props) => <Input {...props} />,
  },
  {
    part: "textarea",
    first: "one",
    sends: ["one", "two"],
    steps: [["type", "textarea", "two"]],
    draw: (props) => <Textarea {...props} />,
  },
  {
    part: "number-field",
    first: 3,
    sends: ["3", "7"],
    steps: [["type", "input", "7"]],
    draw: (props) => <NumberField {...props} />,
  },
  {
    part: "secret-field",
    first: "one",
    sends: ["one", "two"],
    steps: [["type", "input", "two"]],
    draw: (props) => <SecretField {...props} />,
  },
  {
    part: "search-field",
    first: "one",
    sends: ["one", "two"],
    steps: [["type", "input", "two"]],
    draw: (props) => <SearchField {...props} />,
  },
  {
    part: "code-input",
    first: "123456",
    sends: ["123456", "654321"],
    steps: [["type", "input", "654321"]],
    draw: (props) => <CodeInput {...props} />,
  },
  {
    part: "postal-code-field",
    first: "150-0001",
    sends: ["150-0001", "100-0005"],
    steps: [["type", "input", "100-0005"]],
    hasOwnField: true,
    draw: (props) => (
      <PostalCodeField label="Label" description="Hint" {...props} />
    ),
  },
  {
    part: "checkbox",
    first: true,
    names: ["checked", "defaultChecked", "onCheckedChange"],
    sends: ["on", ""],
    steps: [["press", ".ui-checkbox"]],
    draw: (props) => <Checkbox {...props} />,
  },
  {
    part: "switch",
    first: true,
    names: ["checked", "defaultChecked", "onCheckedChange"],
    sends: ["on", ""],
    steps: [["press", ".ui-switch"]],
    draw: (props) => <Switch {...props} />,
  },
  {
    part: "checkbox-group",
    first: ["apple"],
    sends: ["apple", "apple,cherry"],
    steps: [["press", "text=cherry"]],
    draw: (props) => (
      <CheckboxGroup {...props}>
        {fruit.map((each) => (
          <FormControlLabel key={each} control={<Checkbox value={each} />}>
            {each}
          </FormControlLabel>
        ))}
      </CheckboxGroup>
    ),
  },
  {
    part: "radio-group",
    first: "apple",
    sends: ["apple", "cherry"],
    steps: [["press", "text=cherry"]],
    draw: (props) => (
      <RadioGroup {...props}>
        {fruit.map((each) => (
          <FormControlLabel key={each} control={<Radio value={each} />}>
            {each}
          </FormControlLabel>
        ))}
      </RadioGroup>
    ),
  },
  {
    part: "radio-tile",
    first: "apple",
    sends: ["apple", "cherry"],
    steps: [["press", "text=cherry"]],
    draw: (props) => (
      <RadioGroup {...props}>
        {fruit.map((each) => (
          <RadioTile key={each} value={each}>
            {each}
          </RadioTile>
        ))}
      </RadioGroup>
    ),
  },
  {
    part: "segmented-control",
    first: "apple",
    sends: ["apple", "cherry"],
    steps: [["press", "text=cherry"]],
    draw: (props) => (
      <SegmentedControl label="Label" options={options} {...props} />
    ),
  },
  {
    part: "slider",
    first: 30,
    sends: ["30", "31"],
    steps: [["type", "input", "ArrowRight"]],
    isNeverEmpty: true,
    draw: (props) => <Slider {...props} />,
  },
  {
    part: "select",
    first: "apple",
    sends: ["apple", "cherry"],
    steps: [["press", "[role=combobox]"], cherry],
    draw: (props) => (
      <Select {...props}>
        <SelectTrigger>
          <SelectValue />
        </SelectTrigger>
        <SelectContent>
          {fruit.map((each) => (
            <SelectItem key={each} value={each}>
              {each}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
    ),
  },
  {
    part: "select-options",
    first: "apple",
    sends: ["apple", "cherry"],
    steps: [["press", "[role=combobox]"], cherry],
    draw: (props) => <Select label="Label" options={options} {...props} />,
  },
  {
    part: "combobox",
    first: "apple",
    sends: ["apple", "cherry"],
    steps: [["type", "input", "cher"], cherry],
    draw: (props) => (
      <Combobox items={fruit} {...props}>
        <ComboboxInput />
        <ComboboxContent>
          {(each: string) => (
            <ComboboxItem key={each} value={each}>
              {each}
            </ComboboxItem>
          )}
        </ComboboxContent>
      </Combobox>
    ),
  },
  {
    part: "combobox-chips",
    first: ["apple"],
    sends: ["apple", "apple,cherry"],
    steps: [["type", "input", "cher"], cherry, ["press", "text=Label"]],
    draw: (props) => (
      <Combobox multiple items={fruit} {...props}>
        <ComboboxChips<string>>
          {(values) =>
            values.map((each) => <ComboboxChip key={each}>{each}</ComboboxChip>)
          }
        </ComboboxChips>
        <ComboboxContent>
          {(each: string) => (
            <ComboboxItem key={each} value={each}>
              {each}
            </ComboboxItem>
          )}
        </ComboboxContent>
      </Combobox>
    ),
  },
  {
    part: "combobox-trigger",
    first: "apple",
    sends: ["apple", "cherry"],
    steps: [["press", "[role=combobox]"], cherry],
    draw: (props) => (
      <Combobox items={fruit} {...props}>
        <ComboboxTrigger>
          <ComboboxValue placeholder="None" />
        </ComboboxTrigger>
        <ComboboxContent search="Search">
          {(each: string) => (
            <ComboboxItem key={each} value={each}>
              {each}
            </ComboboxItem>
          )}
        </ComboboxContent>
      </Combobox>
    ),
  },
  {
    part: "rating",
    first: 2,
    sends: ["2", "4"],
    steps: [["press", "role=radio >> nth=3"]],
    draw: (props) => <Rating label="Label" {...props} />,
  },
  {
    part: "amount-choice",
    first: 10,
    sends: ["10", "50"],
    steps: [["press", "role=radio >> nth=2"]],
    draw: (props) => (
      <AmountChoice
        label="Label"
        sums={[10, 20, 50]}
        currency="USD"
        {...props}
      />
    ),
  },
  {
    part: "alternatives",
    first: "apple",
    sends: ["apple", "cherry"],
    steps: [["press", "text=cherry"]],
    draw: (props) => <Alternatives label="Label" items={options} {...props} />,
  },
  {
    part: "price-offers",
    first: "apple",
    sends: ["apple", "cherry"],
    steps: [["press", "text=cherry"]],
    isNeverEmpty: true,
    draw: (props) => (
      <PriceOffers
        label="Label"
        offers={fruit.map((value, place) => ({
          value,
          shop: value,
          price: place + 1,
        }))}
        format={String}
        {...props}
      />
    ),
  },
  {
    part: "ranked-choice",
    first: "apple",
    sends: ["apple", "cherry"],
    steps: [["press", "text=cherry"]],
    isNeverEmpty: true,
    draw: (props) => (
      <RankedChoice
        label="Label"
        items={options.map((each) => ({ ...each, scores: { price: 1 } }))}
        criteria={[{ id: "price", label: "Price" }]}
        {...props}
      />
    ),
  },
  {
    part: "payment-method",
    first: "card",
    sends: ["card", "bank"],
    steps: [["press", "text=Bank"]],
    draw: (props) => (
      <PaymentMethodList label="Label" {...props}>
        <PaymentMethod value="card" kind="card" name="Card" />
        <PaymentMethod value="bank" kind="bank" name="Bank" />
      </PaymentMethodList>
    ),
  },
  {
    part: "file-drop",
    first: [],
    sends: ["", "note.txt"],
    steps: [["files", "note.txt"]],
    draw: (props) => <FileDrop {...props} />,
  },
  {
    part: "calendar",
    first: "2026-12-07",
    sends: ["2026-12-07", "2026-12-24"],
    steps: [["press", ".ui-calendar [data-day='24']"]],
    draw: (props) => <Calendar {...props} />,
  },
  {
    part: "date-picker",
    first: "2026-12-07",
    sends: ["2026-12-07", "2026-12-24"],
    steps: [
      ["press", ".ui-date-trigger"],
      ["press", ".ui-calendar [data-day='24']"],
    ],
    draw: (props) => <DatePicker label="Label" {...props} />,
  },
  {
    part: "date-picker-range",
    first: { from: "2026-12-07", to: "2026-12-09" },
    sends: ["2026-12-07/2026-12-09", "2026-12-14/2026-12-16"],
    steps: [
      ["press", ".ui-date-trigger"],
      ["press", ".ui-calendar [data-day='14'] >> nth=0"],
      ["press", ".ui-calendar [data-day='16'] >> nth=0"],
    ],
    draw: (props) => <DatePicker label="Label" mode="range" {...props} />,
  },
  {
    part: "time-picker",
    first: "09:00",
    sends: ["09:00", "09:30"],
    steps: [
      ["press", ".ui-date-trigger"],
      ["press", ".ui-time-picker [data-index='38']"],
    ],
    draw: (props) => <TimePicker label="Label" {...props} />,
  },
  {
    part: "time-picker-range",
    first: { start: "09:00", end: "10:00" },
    sends: ["09:00/10:00", "09:00/11:00"],
    steps: [
      ["press", ".ui-time-field [aria-label='End time']"],
      ["press", ".ui-time-sheet__end [data-index='7']"],
    ],
    draw: (props) => <TimePicker label="Label" mode="range" {...props} />,
  },
  {
    part: "time-picker-inline",
    first: { start: "09:00", end: "10:00" },
    sends: ["09:00/10:00", "09:00/11:00"],
    steps: [["press", ".ui-time-sheet__end [data-index='7']"]],
    draw: (props) => (
      <TimePicker label="Label" mode="range" inline clearable {...props} />
    ),
  },
  {
    part: "address-field",
    first: undefined,
    sends: ["", "2F"],
    steps: [["type", ".ui-address > :nth-child(3) input", "2F"]],
    isNeverEmpty: true,
    hasOwnField: true,
    draw: (props) => (
      <AddressField
        country={japan}
        source={addressFiles(japan, () => Promise.resolve([]))}
        {...props}
      />
    ),
  },
  {
    part: "payment-card-fields",
    first: { number: "4242", name: "", expiry: "", code: "" },
    // Card data go to a payment provider and never along with a form.
    sends: ["", ""],
    steps: [["type", "[data-part=number] input", "4111"]],
    isNeverEmpty: true,
    hasOwnField: true,
    draw: (props) => <PaymentCardFields {...props} />,
  },
];

function Holder({ given, kind }: { given: Case; kind: string }) {
  const [value, onValue] = useState(given.first);
  const [held, holds, tells] = given.names ?? [
    "value",
    "defaultValue",
    "onValueChange",
  ];
  const props: Record<string, unknown> =
    kind === "held"
      ? { [held]: value, [tells]: onValue }
      : kind === "free"
        ? { [holds]: given.first }
        : { required: true };
  if (given.hasOwnField) props["name"] = "field";
  const part = given.draw(props);
  return (
    <Form
      id={`${given.part}-${kind}`}
      onSubmit={(event) => event.preventDefault()}
    >
      {given.hasOwnField ? (
        part
      ) : (
        <Field name="field">
          <FieldLabel>Label</FieldLabel>
          {part}
          <FieldMessage>Hint</FieldMessage>
        </Field>
      )}
      <button type="submit">Send</button>
      <button type="reset">Reset</button>
    </Form>
  );
}

// Three fields whose answers are given one after another.
function WholeForm({ answers }: { answers: (FormAnswer | "throws")[] }) {
  return (
    <Form
      failedText="Failed"
      onFailure={() => undefined}
      onFormSubmit={(values) => {
        window.sent.push(values);
        const answer = answers.shift();
        if (answer === "throws") throw new Error("offline");
        return answer;
      }}
    >
      {["one", "two"].map((name) => (
        <Field key={name} name={name}>
          <FieldLabel>{name}</FieldLabel>
          <Input required />
          <FieldMessage />
        </Field>
      ))}
      <Field name="many">
        <NumberField label="many" defaultValue={3} />
      </Field>
      <FileDrop name="files" multiple />
      <FormSubmit>Send</FormSubmit>
      <button type="reset">Reset</button>
    </Form>
  );
}

declare global {
  interface Window {
    sent: unknown[];
    showForm: (answers: (FormAnswer | "throws")[]) => void;
    formCases: readonly FormCase[];
    show: (part: string, kind: string) => void;
  }
}

const root = createRoot(document.getElementById("root")!);
let turn = 0;
window.formCases = cases.map(
  ({ part, sends, steps, isNeverEmpty = false, hasOwnField = false }) => ({
    part,
    sends,
    steps,
    isNeverEmpty,
    hasOwnField,
  }),
);
window.show = (part, kind) => {
  const given = cases.find((each) => each.part === part)!;
  root.render(<Holder key={turn++} given={given} kind={kind} />);
};
window.sent = [];
window.showForm = (answers) =>
  root.render(<WholeForm key={turn++} answers={answers} />);
