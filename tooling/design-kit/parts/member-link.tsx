import {
  MemberLink,
  type MemberLinkState,
} from "../../../registry/ui/member-link";
import { describePart } from "../description";

const ignore = () => undefined;

export default describePart({
  component: "MemberLink",
  code: '<MemberLink name="{name}" value={value} onValueChange={setValue} rule={rule} state="{state}" onCheck={check} />',
  root: ".ui-member-link",
  variants: {
    state: [
      "idle",
      "checking",
      "found",
      "missing",
      "down",
    ] satisfies readonly MemberLinkState[],
  },
  width: 360,
  restsAfter: 900,
  render: ({ state }) => (
    <MemberLink
      name="Corner Bakery"
      value={state === "idle" ? "204811" : "2048117730"}
      rule={{ digits: 10, groups: [4, 3, 3] }}
      state={state as MemberLinkState}
      onValueChange={ignore}
      onCheck={ignore}
      onScan={ignore}
    >
      <p>Silver member since 2021</p>
    </MemberLink>
  ),
  layers: {
    ".ui-member-link": { width: "fixed" },
    ".ui-member-link__name": { text: "name" },
    ".ui-collapsible": { inPlace: true },
    ".ui-field": { inPlace: true },
    ".ui-field__message": { inPlace: true },
    ".ui-field-box": { inPlace: true },
    ".ui-field-box .ui-icon-button": { inPlace: true },
    ".ui-member-link__found": { name: "found", slot: "children" },
  },
});
