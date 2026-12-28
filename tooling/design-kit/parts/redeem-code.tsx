import { RedeemCode, type RedeemState } from "../../../registry/ui/redeem-code";
import { describePart } from "../description";

const ignore = () => undefined;

export default describePart({
  component: "RedeemCode",
  code: '<RedeemCode value={value} onValueChange={setValue} state="{state}" onRedeem={redeem} />',
  root: ".ui-redeem-code",
  variants: {
    state: ["idle", "filled", "checking", "done", "used", "disabled"],
  },
  width: 360,
  restsAfter: 900,
  sheet: "[data-cell] * { transition: none !important; }",
  recognise: (element) => ({
    state: element.getAttribute("data-state") ?? "idle",
  }),
  render: ({ state }) => (
    <RedeemCode
      value={state === "idle" ? "" : "SPRING-2027"}
      onValueChange={ignore}
      state={
        (state === "filled" || state === "disabled"
          ? "idle"
          : state) as RedeemState
      }
      disabled={state === "disabled"}
      onRedeem={ignore}
      onRemove={ignore}
      placeholder="Enter a code"
      gain="$5 off"
    />
  ),
  layers: {
    ".ui-redeem-code": { width: "fixed" },
    ".ui-field": { inPlace: true },
    ".ui-field-box": { inPlace: true },
    ".ui-redeem-code__apply": { inPlace: true },
    ".ui-field__message": { inPlace: true },
    ".ui-redeem-code__code": { text: "code" },
    ".ui-redeem-code__gain": { text: "gain", shown: "gain" },
  },
});
