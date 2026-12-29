import { Checkbox as BaseCheckbox } from "@base-ui/react/checkbox";
import { Combobox as BaseCombobox } from "@base-ui/react/combobox";
import { Field as BaseField } from "@base-ui/react/field";
import { Form as BaseForm } from "@base-ui/react/form";
import { Input as BaseInput } from "@base-ui/react/input";
import { NumberField as BaseNumberField } from "@base-ui/react/number-field";
import { Radio as BaseRadio } from "@base-ui/react/radio";
import { RadioGroup as BaseRadioGroup } from "@base-ui/react/radio-group";
import { Select as BaseSelect } from "@base-ui/react/select";
import { Slider as BaseSlider } from "@base-ui/react/slider";
import { Switch as BaseSwitch } from "@base-ui/react/switch";
import { useEffect, useRef } from "react";
import type { AddressSource } from "../registry/ui/address";
import { AddressField } from "../registry/ui/address-field";
import { japan } from "../registry/ui/address-japan";
import { Calendar } from "../registry/ui/calendar";
import { attachTextareaCaret } from "../registry/ui/caret";
import { Checkbox } from "../registry/ui/checkbox";
import {
  Combobox,
  ComboboxContent,
  ComboboxInput,
  ComboboxItem,
} from "../registry/ui/combobox";
import { FileDrop } from "../registry/ui/file-drop";
import { DatePicker } from "../registry/ui/date-picker";
import { Field, FieldLabel, FieldMessage } from "../registry/ui/field";
import { Form, FormSubmit } from "../registry/ui/form";
import { FormControlLabel } from "../registry/ui/form-control-label";
import { InlineEdit } from "../registry/ui/inline-edit";
import { Input } from "../registry/ui/input";
import { NumberField } from "../registry/ui/number-field";
import { Radio, RadioGroup } from "../registry/ui/radio-group";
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
import { SelectionIndicator } from "../registry/ui/selection-indicator";
import { SimpleSelect } from "../registry/ui/simple-select";
import { Slider } from "../registry/ui/slider";
import { Switch } from "../registry/ui/switch";
import { Textarea } from "../registry/ui/textarea";
import { TimePicker } from "../registry/ui/time-picker";
import { TimeRangePicker } from "../registry/ui/time-range-picker";
import type { Cases, Turn } from "./case";
import { AmountChoice } from "../registry/ui/amount-choice";
import { CountedAmount } from "../registry/ui/counted-amount";
import { DigitsInput } from "../registry/ui/digits-input";
import { GiftCard } from "../registry/ui/gift-card";
import { CardPattern } from "../registry/ui/card-pattern";
import { MemberCard } from "../registry/ui/member-card";
import { MemberLink } from "../registry/ui/member-link";
import { OrderCode } from "../registry/ui/order-code";
import { OrderSaving, OrderSavings } from "../registry/ui/order-savings";
import { RedeemCode } from "../registry/ui/redeem-code";
import { ScanCode } from "../registry/ui/scan-code";
import { CardWallet, TillCard } from "../registry/ui/till-card";
import { PaymentCard } from "../registry/ui/payment-card";
import { emptyCard, PaymentCardForm } from "../registry/ui/payment-card-fields";
import { PaymentCode } from "../registry/ui/payment-code";
import {
  PaymentMethod,
  PaymentMethodList,
} from "../registry/ui/payment-method";
import { TransitCard } from "../registry/ui/transit-card";
import { TransitGate } from "../registry/ui/transit-gate";

const isOdd = (turn: number) => turn % 2 === 1;
const nothing = () => undefined;
const periods = ["day", "week", "month"] as const;
const periodAt = (turn: number) => periods[turn % 3] ?? "day";
const options = periods.map((value) => ({ value, label: value }));
const cities = ["Kyoto", "Osaka", "Sapporo", "Tokyo"];
const places: AddressSource = {
  children: () => Promise.resolve(cities.map((name) => ({ name }))),
};

function BareSelect({ turn }: Turn) {
  return (
    <BaseSelect.Root value={periodAt(turn)} onValueChange={nothing}>
      <BaseSelect.Trigger aria-label="Period">
        <BaseSelect.Value />
      </BaseSelect.Trigger>
      <BaseSelect.Portal>
        <BaseSelect.Positioner>
          <BaseSelect.Popup>
            {periods.map((period) => (
              <BaseSelect.Item key={period} value={period}>
                <BaseSelect.ItemText>{period}</BaseSelect.ItemText>
              </BaseSelect.Item>
            ))}
          </BaseSelect.Popup>
        </BaseSelect.Positioner>
      </BaseSelect.Portal>
    </BaseSelect.Root>
  );
}

function BareSegments({ turn }: Turn) {
  return (
    <BaseRadioGroup
      aria-label="Period"
      value={periodAt(turn)}
      onValueChange={nothing}
    >
      {periods.map((period) => (
        <BaseRadio.Root key={period} value={period}>
          {period}
        </BaseRadio.Root>
      ))}
    </BaseRadioGroup>
  );
}

function PaintedCaret({ turn }: Turn) {
  const field = useRef<HTMLTextAreaElement>(null);
  useEffect(
    () =>
      field.current === null ? undefined : attachTextareaCaret(field.current),
    [],
  );
  return (
    <div style={{ position: "relative" }}>
      <textarea ref={field} aria-label={`Memo ${turn}`} />
    </div>
  );
}

const monthDays = Array.from({ length: 35 }, (_, day) => (day % 31) + 1);
const halfHour = 1_800_000;
const morning = new Date(2026, 11, 17, 10).getTime();

export const inputs = {
  "address-field": {
    mochi: ({ turn }) => (
      <AddressField country={japan} source={places} label={`Address ${turn}`} />
    ),
    bare: ({ turn }) => (
      <BaseField.Root>
        <BaseField.Label>Address {turn}</BaseField.Label>
        <BaseCombobox.Root items={cities}>
          <BaseCombobox.Input />
          <BaseCombobox.Portal>
            <BaseCombobox.Positioner>
              <BaseCombobox.Popup>
                <BaseCombobox.List>
                  {(city: string) => (
                    <BaseCombobox.Item key={city} value={city}>
                      {city}
                    </BaseCombobox.Item>
                  )}
                </BaseCombobox.List>
              </BaseCombobox.Popup>
            </BaseCombobox.Positioner>
          </BaseCombobox.Portal>
        </BaseCombobox.Root>
      </BaseField.Root>
    ),
    act: "type",
    target: "[role=combobox]",
  },
  calendar: {
    mochi: ({ turn }) => (
      <Calendar value={`2026-12-${10 + (turn % 9)}`} onValueChange={nothing} />
    ),
    bare: ({ turn }) => (
      <table>
        <tbody>
          {[0, 1, 2, 3, 4].map((week) => (
            <tr key={week}>
              {monthDays.slice(week * 7, week * 7 + 7).map((day) => (
                <td key={day}>
                  <button type="button" aria-pressed={day === 10 + (turn % 9)}>
                    {day}
                  </button>
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    ),
  },
  caret: {
    mochi: PaintedCaret,
    bare: ({ turn }) => <textarea aria-label={`Memo ${turn}`} />,
    act: "type",
  },
  checkbox: {
    mochi: ({ turn }) => <Checkbox label="Choose" disabled={isOdd(turn)} />,
    bare: ({ turn }) => (
      <BaseCheckbox.Root aria-label="Choose" disabled={isOdd(turn)}>
        <BaseCheckbox.Indicator>x</BaseCheckbox.Indicator>
      </BaseCheckbox.Root>
    ),
  },
  combobox: {
    mochi: ({ turn }) => (
      <Combobox items={cities} disabled={isOdd(turn)}>
        <ComboboxInput aria-label="City" />
        <ComboboxContent>
          {(city: string) => (
            <ComboboxItem key={city} value={city}>
              {city}
            </ComboboxItem>
          )}
        </ComboboxContent>
      </Combobox>
    ),
    bare: ({ turn }) => (
      <BaseCombobox.Root items={cities} disabled={isOdd(turn)}>
        <BaseCombobox.Input aria-label="City" />
        <BaseCombobox.Portal>
          <BaseCombobox.Positioner>
            <BaseCombobox.Popup>
              <BaseCombobox.List>
                {(city: string) => (
                  <BaseCombobox.Item key={city} value={city}>
                    {city}
                  </BaseCombobox.Item>
                )}
              </BaseCombobox.List>
            </BaseCombobox.Popup>
          </BaseCombobox.Positioner>
        </BaseCombobox.Portal>
      </BaseCombobox.Root>
    ),
    act: "type",
    target: "input",
  },
  "file-drop": {
    mochi: ({ turn }) => (
      <FileDrop multiple disabled={isOdd(turn)} onFiles={nothing} />
    ),
    bare: ({ turn }) => (
      <label>
        Choose files
        <input type="file" multiple disabled={isOdd(turn)} />
      </label>
    ),
    act: "none",
  },
  "date-picker": {
    mochi: ({ turn }) => (
      <DatePicker
        label="Due"
        value={`2026-12-${10 + (turn % 9)}`}
        onValueChange={nothing}
      />
    ),
    bare: ({ turn }) => (
      <input
        type="date"
        aria-label="Due"
        value={`2026-12-${10 + (turn % 9)}`}
        onChange={nothing}
      />
    ),
  },
  field: {
    mochi: ({ turn }) => (
      <Field>
        <FieldLabel>Space</FieldLabel>
        <Input defaultValue="Sales" />
        <FieldMessage>Everyone sees it {turn}</FieldMessage>
      </Field>
    ),
    bare: ({ turn }) => (
      <BaseField.Root>
        <BaseField.Label>Space</BaseField.Label>
        <BaseField.Control defaultValue="Sales" />
        <BaseField.Description>Everyone sees it {turn}</BaseField.Description>
      </BaseField.Root>
    ),
    act: "type",
  },
  form: {
    mochi: ({ turn }) => (
      <Form>
        <Field name="space">
          <FieldLabel>Space</FieldLabel>
          <Input defaultValue="Sales" />
          <FieldMessage>Everyone sees it {turn}</FieldMessage>
        </Field>
        <FormSubmit>Save</FormSubmit>
      </Form>
    ),
    bare: ({ turn }) => (
      <BaseForm>
        <BaseField.Root name="space">
          <BaseField.Label>Space</BaseField.Label>
          <BaseField.Control defaultValue="Sales" />
          <BaseField.Description>Everyone sees it {turn}</BaseField.Description>
        </BaseField.Root>
        <button type="submit">Save</button>
      </BaseForm>
    ),
    act: "type",
  },
  "time-picker": {
    mochi: ({ turn }) => (
      <TimePicker
        label="Start"
        value={isOdd(turn) ? "09:30" : "10:00"}
        onValueChange={nothing}
      />
    ),
    bare: ({ turn }) => (
      <input
        type="time"
        aria-label="Start"
        value={isOdd(turn) ? "09:30" : "10:00"}
        onChange={nothing}
      />
    ),
  },
  "inline-edit": {
    mochi: ({ turn }) => (
      <InlineEdit
        label={`Name ${turn}`}
        initial="Kickoff"
        focusOnMount={false}
      />
    ),
    bare: ({ turn }) => (
      <textarea aria-label={`Name ${turn}`} defaultValue="Kickoff" />
    ),
    act: "type",
  },
  input: {
    mochi: ({ turn }) => <Input aria-label="Meeting" disabled={isOdd(turn)} />,
    bare: ({ turn }) => (
      <BaseInput aria-label="Meeting" disabled={isOdd(turn)} />
    ),
    act: "type",
  },
  "number-field": {
    mochi: ({ turn }) => (
      <NumberField label="People" value={turn} onValueChange={nothing} />
    ),
    bare: ({ turn }) => (
      <BaseNumberField.Root value={turn} onValueChange={nothing}>
        <BaseNumberField.Group>
          <BaseNumberField.Decrement>-</BaseNumberField.Decrement>
          <BaseNumberField.Input aria-label="People" />
          <BaseNumberField.Increment>+</BaseNumberField.Increment>
        </BaseNumberField.Group>
      </BaseNumberField.Root>
    ),
  },
  "radio-group": {
    mochi: ({ turn }) => (
      <RadioGroup
        aria-label="Period"
        value={periodAt(turn)}
        onValueChange={nothing}
      >
        {periods.map((period) => (
          <FormControlLabel key={period} control={<Radio value={period} />}>
            {period}
          </FormControlLabel>
        ))}
      </RadioGroup>
    ),
    bare: ({ turn }) => (
      <BaseRadioGroup
        aria-label="Period"
        value={periodAt(turn)}
        onValueChange={nothing}
      >
        {periods.map((period) => (
          <label key={period}>
            <BaseRadio.Root value={period}>
              <BaseRadio.Indicator />
            </BaseRadio.Root>
            {period}
          </label>
        ))}
      </BaseRadioGroup>
    ),
  },
  rating: {
    mochi: ({ turn }) => (
      <Rating label="Shirt" value={(turn % 5) + 1} onValueChange={nothing} />
    ),
    bare: ({ turn }) => (
      <BaseRadioGroup aria-label="Shirt" value={(turn % 5) + 1}>
        {[1, 2, 3, 4, 5].map((each) => (
          <BaseRadio.Root key={each} value={each}>
            {each}
          </BaseRadio.Root>
        ))}
      </BaseRadioGroup>
    ),
  },
  "search-field": {
    mochi: ({ turn }) => (
      <SearchField label={`Search ${turn}`} defaultValue="" />
    ),
    bare: ({ turn }) => (
      <BaseInput type="search" aria-label={`Search ${turn}`} />
    ),
    act: "type",
  },
  "secret-field": {
    mochi: ({ turn }) => (
      <SecretField
        aria-label="Key"
        defaultValue="wk-7Qx4mN"
        disabled={isOdd(turn)}
      />
    ),
    bare: ({ turn }) => (
      <BaseInput
        type="password"
        aria-label="Key"
        defaultValue="wk-7Qx4mN"
        disabled={isOdd(turn)}
      />
    ),
    act: "type",
  },
  "segmented-control": {
    mochi: ({ turn }) => (
      <SegmentedControl
        label="Period"
        options={options}
        value={periodAt(turn)}
        onValueChange={nothing}
      />
    ),
    bare: BareSegments,
  },
  select: {
    mochi: ({ turn }) => (
      <Select value={periodAt(turn)} onValueChange={nothing}>
        <SelectTrigger aria-label="Period">
          <SelectValue />
        </SelectTrigger>
        <SelectContent>
          {periods.map((period) => (
            <SelectItem key={period} value={period}>
              {period}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
    ),
    bare: BareSelect,
  },
  "selection-indicator": {
    mochi: ({ turn }) => (
      <BaseRadioGroup
        aria-label="Period"
        value={periodAt(turn)}
        onValueChange={nothing}
        style={{ position: "relative", display: "flex" }}
      >
        <SelectionIndicator />
        {periods.map((period) => (
          <BaseRadio.Root key={period} value={period}>
            {period}
          </BaseRadio.Root>
        ))}
      </BaseRadioGroup>
    ),
    bare: BareSegments,
  },
  "simple-select": {
    mochi: ({ turn }) => (
      <SimpleSelect
        label="Period"
        options={options}
        value={periodAt(turn)}
        onValueChange={nothing}
      />
    ),
    bare: BareSelect,
  },
  slider: {
    mochi: ({ turn }) => (
      <Slider aria-label="Volume" value={60 + turn} onValueChange={nothing} />
    ),
    bare: ({ turn }) => (
      <BaseSlider.Root value={60 + turn} onValueChange={nothing}>
        <BaseSlider.Control>
          <BaseSlider.Track>
            <BaseSlider.Indicator />
            <BaseSlider.Thumb aria-label="Volume" />
          </BaseSlider.Track>
        </BaseSlider.Control>
      </BaseSlider.Root>
    ),
    act: "none",
  },
  switch: {
    mochi: ({ turn }) => (
      <Switch label="Notices" checked={isOdd(turn)} onCheckedChange={nothing} />
    ),
    bare: ({ turn }) => (
      <BaseSwitch.Root
        aria-label="Notices"
        checked={isOdd(turn)}
        onCheckedChange={nothing}
      >
        <BaseSwitch.Thumb />
      </BaseSwitch.Root>
    ),
  },
  textarea: {
    mochi: ({ turn }) => <Textarea aria-label="Note" disabled={isOdd(turn)} />,
    bare: ({ turn }) => (
      <BaseField.Control
        aria-label="Note"
        disabled={isOdd(turn)}
        render={<textarea />}
      />
    ),
    act: "type",
  },
  "time-range-picker": {
    mochi: ({ turn }) => (
      <TimeRangePicker
        value={{
          start: morning + turn * halfHour,
          end: morning + (turn + 3) * halfHour,
        }}
        onValueChange={nothing}
        style={{ height: 280 }}
      />
    ),
    bare: ({ turn }) => (
      <div>
        {[turn, turn + 3].map((chosen, column) => (
          <ul key={column} style={{ height: 280, overflow: "auto" }}>
            {Array.from({ length: 48 }, (_, slot) => (
              <li key={slot}>
                <button type="button" aria-pressed={slot === 20 + chosen}>
                  {`${Math.floor(slot / 2)}:${isOdd(slot) ? "30" : "00"}`}
                </button>
              </li>
            ))}
          </ul>
        ))}
      </div>
    ),
  },
  "payment-card": {
    mochi: ({ turn }) => (
      <PaymentCard number={isOdd(turn) ? "42424" : "4242"} name="Emma Clark" />
    ),
    bare: ({ turn }) => (
      <div>
        <span>{isOdd(turn) ? "4242 4" : "4242"}</span>
        <span>Emma Clark</span>
      </div>
    ),
    act: "none",
  },
  "payment-card-fields": {
    mochi: ({ turn }) => (
      <PaymentCardForm
        value={{ ...emptyCard, number: isOdd(turn) ? "42424" : "4242" }}
        onValueChange={nothing}
      />
    ),
    bare: ({ turn }) => (
      <div>
        {[isOdd(turn) ? "4242 4" : "4242", "", "", ""].map((value, field) => (
          <BaseField.Root key={field}>
            <BaseField.Label>Field</BaseField.Label>
            <BaseInput value={value} onValueChange={nothing} />
          </BaseField.Root>
        ))}
      </div>
    ),
    act: "type",
  },
  "payment-code": {
    mochi: ({ turn }) => (
      <PaymentCode
        value={`https://example.com/pay/${turn % 2}`}
        since={morning}
        until={morning}
      />
    ),
    bare: ({ turn }) => (
      <div>
        <svg viewBox="0 0 25 25">
          <path d={`M0 0h${1 + (turn % 2)}v1H0z`} />
        </svg>
        <span>04:59</span>
      </div>
    ),
    act: "none",
  },
  "payment-method": {
    mochi: ({ turn }) => (
      <PaymentMethodList
        value={isOdd(turn) ? "card" : "bank"}
        onValueChange={nothing}
      >
        <PaymentMethod value="card" kind="card">
          Card
        </PaymentMethod>
        <PaymentMethod value="bank" kind="bank">
          Bank
        </PaymentMethod>
      </PaymentMethodList>
    ),
    bare: ({ turn }) => (
      <BaseRadioGroup value={isOdd(turn) ? "card" : "bank"}>
        {["card", "bank"].map((value) => (
          <div key={value}>
            <label>
              <BaseRadio.Root value={value} />
              {value}
            </label>
            {value === (isOdd(turn) ? "card" : "bank") && <div>{value}</div>}
          </div>
        ))}
      </BaseRadioGroup>
    ),
  },
  "transit-card": {
    mochi: ({ turn }) => (
      <TransitCard
        balance={isOdd(turn) ? 5242 : 5420}
        currency="JPY"
        trip={{ from: "Omotesando", to: "Shibuya" }}
      />
    ),
    bare: ({ turn }) => (
      <div>
        <span>{isOdd(turn) ? "¥5,242" : "¥5,420"}</span>
        <span>Omotesando</span>
        <span>Shibuya</span>
      </div>
    ),
    act: "none",
  },
  "transit-gate": {
    mochi: ({ turn }) => (
      <TransitGate state={isOdd(turn) ? "open" : "closed"} text="Welcome">
        <span>Card</span>
      </TransitGate>
    ),
    bare: ({ turn }) => (
      <div data-state={isOdd(turn) ? "open" : "closed"}>
        <p>Welcome</p>
        <span>Card</span>
      </div>
    ),
    act: "none",
  },
  "amount-choice": {
    mochi: ({ turn }) => (
      <AmountChoice
        label="Amount"
        sums={[10, 20]}
        value={isOdd(turn) ? 10 : 20}
        onValueChange={nothing}
        currency="USD"
      />
    ),
    bare: ({ turn }) => (
      <BaseRadioGroup value={isOdd(turn) ? 10 : 20}>
        <BaseRadio.Root value={10}>$10</BaseRadio.Root>
        <BaseRadio.Root value={20}>$20</BaseRadio.Root>
      </BaseRadioGroup>
    ),
  },
  "counted-amount": {
    mochi: ({ turn }) => <CountedAmount value={100 + (turn % 2)} />,
    bare: ({ turn }) => <span>{100 + (turn % 2)}</span>,
    act: "none",
  },
  "digits-input": {
    mochi: ({ turn }) => (
      <DigitsInput
        value={isOdd(turn) ? "1234" : "123"}
        format={(digits) => digits}
        read={(text) => text}
        onDigits={nothing}
      />
    ),
    bare: ({ turn }) => (
      <BaseInput value={isOdd(turn) ? "1234" : "123"} onValueChange={nothing} />
    ),
    act: "type",
  },
  "gift-card": {
    mochi: ({ turn }) => (
      <GiftCard
        look="ribbon"
        number="0000482610573926"
        amount={50}
        balance={isOdd(turn) ? 30 : 50}
        currency="USD"
      />
    ),
    bare: ({ turn }) => (
      <button type="button">Gift card ${isOdd(turn) ? 30 : 50}</button>
    ),
  },
  "card-pattern": {
    act: "none",
    mochi: ({ turn }) => <CardPattern kind={isOdd(turn) ? "beans" : "waves"} />,
    bare: ({ turn }) => (
      <svg viewBox="0 0 100 63">
        <path d={isOdd(turn) ? "M0 0h9v9z" : "M0 0h8v8z"} />
      </svg>
    ),
  },
  "member-card": {
    mochi: ({ turn }) => (
      <MemberCard
        name="Points"
        number="000012345678901"
        points={isOdd(turn) ? 740 : 750}
      />
    ),
    bare: ({ turn }) => (
      <button type="button">Points {isOdd(turn) ? 740 : 750}</button>
    ),
  },
  "member-link": {
    mochi: ({ turn }) => (
      <MemberLink
        name="Points"
        value={isOdd(turn) ? "0000123" : "0000"}
        rule={{ digits: 15 }}
        state="idle"
        onValueChange={nothing}
        onCheck={nothing}
      />
    ),
    bare: ({ turn }) => (
      <BaseField.Root>
        <BaseField.Label>Number</BaseField.Label>
        <BaseInput
          value={isOdd(turn) ? "0000 123" : "0000"}
          onValueChange={nothing}
        />
      </BaseField.Root>
    ),
    act: "type",
  },
  "order-code": {
    mochi: ({ turn }) => (
      <OrderCode
        name="Promo code"
        value="WINTER24"
        state={isOdd(turn) ? "done" : "idle"}
        off={8}
        left={56}
        onValueChange={nothing}
        onRedeem={nothing}
        onRemove={nothing}
      />
    ),
    bare: ({ turn }) =>
      isOdd(turn) ? (
        <p>
          WINTER24 -$8 <button type="button">Remove</button>
        </p>
      ) : (
        <BaseField.Root>
          <BaseField.Label>Promo code</BaseField.Label>
          <BaseInput value="WINTER24" onValueChange={nothing} />
          <button type="button">Apply</button>
        </BaseField.Root>
      ),
    act: "none",
  },
  "order-savings": {
    mochi: ({ turn }) => (
      <OrderSavings total={64} left={isOdd(turn) ? 34 : 64} currency="USD">
        <OrderSaving
          mark="G"
          name="Gift card"
          off={isOdd(turn) ? 30 : 0}
          left={34}
          used={isOdd(turn)}
          onUsedChange={nothing}
        />
      </OrderSavings>
    ),
    bare: ({ turn }) => (
      <section>
        <p>Total $64</p>
        <label>
          Gift card <BaseSwitch.Root checked={isOdd(turn)} />
        </label>
        <p>Left ${isOdd(turn) ? 34 : 64}</p>
      </section>
    ),
  },
  "redeem-code": {
    mochi: ({ turn }) => (
      <RedeemCode
        value={isOdd(turn) ? "ABCD" : "ABC"}
        state="idle"
        onValueChange={nothing}
        onRedeem={nothing}
      />
    ),
    bare: ({ turn }) => (
      <BaseField.Root>
        <BaseField.Label>Code</BaseField.Label>
        <BaseInput
          value={isOdd(turn) ? "ABCD" : "ABC"}
          onValueChange={nothing}
        />
        <button type="button">Apply</button>
      </BaseField.Root>
    ),
    act: "type",
  },
  "scan-code": {
    mochi: ({ turn }) => <ScanCode value={`00001234${turn % 2}`} />,
    bare: ({ turn }) => (
      <svg viewBox="0 0 90 1">
        <path d={`M0 0h${1 + (turn % 2)}v1H0z`} />
      </svg>
    ),
    act: "none",
  },
  "till-card": {
    mochi: ({ turn }) => (
      <CardWallet
        value={isOdd(turn) ? "one" : undefined}
        onValueChange={nothing}
      >
        <TillCard value="one" number="000012345678901">
          One
        </TillCard>
        <TillCard value="two" number="000098765432109">
          Two
        </TillCard>
      </CardWallet>
    ),
    bare: ({ turn }) => (
      <div>
        <button type="button">One</button>
        {isOdd(turn) && <span>0000 1234 5678 901</span>}
        <button type="button">Two</button>
      </div>
    ),
  },
} satisfies Cases;
