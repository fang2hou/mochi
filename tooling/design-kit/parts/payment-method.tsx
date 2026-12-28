import { CreditCard, Landmark, Store, Wallet } from "lucide-react";
import { Icon } from "../../../registry/ui/icon";
import {
  PaymentMethod,
  PaymentMethodList,
} from "../../../registry/ui/payment-method";
import { describePart, yesOrNo } from "../description";

const ignore = () => undefined;

export default describePart(
  {
    component: "PaymentMethod",
    code: '<PaymentMethod value="card" kind="card" name="{name}" note="{note}" />',
    root: ".ui-payment-method",
    variants: {
      chosen: yesOrNo,
      state: ["rest", "hover", "pressed", "disabled"],
    },
    width: 360,
    isOnDesk: () => true,
    target: ".ui-payment-method__head",
    recognise: (element) => ({
      chosen: String(element.hasAttribute("data-chosen")),
    }),
    render: ({ chosen, state }) => (
      <PaymentMethodList
        value={chosen === "true" ? "card" : ""}
        onValueChange={ignore}
        byLocale={false}
      >
        <PaymentMethod
          value="card"
          kind="card"
          name="Company card"
          note="Ends in 4821"
          trailing="Default"
          mark={<Icon icon={CreditCard} size={20} />}
          disabled={state === "disabled"}
        />
      </PaymentMethodList>
    ),
    layers: {
      ".ui-payment-method": { width: "fixed" },
      ".ui-payment-method__name": { text: "name" },
      ".ui-payment-method__note": { text: "note", shown: "note" },
      ".ui-payment-method__trailing": { text: "trailing", shown: "trailing" },
      ".ui-payment-method__mark": { name: "mark" },
      ".ui-payment-method__mark svg": { swap: "icon" },
    },
  },
  {
    component: "PaymentMethodList",
    code: "<PaymentMethodList value={value} onValueChange={setValue}>…</PaymentMethodList>",
    root: ".ui-payment-method-list",
    variants: {},
    width: 360,
    isOnDesk: () => true,
    render: () => (
      <PaymentMethodList value="card" onValueChange={ignore} byLocale={false}>
        <PaymentMethod
          value="card"
          name="Credit or debit card"
          mark={<Icon icon={CreditCard} size={20} />}
        />
        <PaymentMethod
          value="bank"
          name="Bank transfer"
          note="Takes two days"
          mark={<Icon icon={Landmark} size={20} />}
        />
        <PaymentMethod
          value="wallet"
          name="Wallet"
          mark={<Icon icon={Wallet} size={20} />}
        />
        <PaymentMethod
          value="cash"
          name="Cash at a store"
          mark={<Icon icon={Store} size={20} />}
        />
        <PaymentMethod value="gift" kind="gift-card" />
        <PaymentMethod value="later" kind="klarna" />
      </PaymentMethodList>
    ),
    layers: {
      ".ui-payment-method-list": { slot: "children" },
      ".ui-payment-method-list > .ui-collapsible:not(.ui-payment-method)": {
        inPlace: true,
      },
      ".ui-payment-method-list__more": { inPlace: true },
    },
  },
);
