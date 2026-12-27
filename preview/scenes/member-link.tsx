import {
  MemberLink,
  type MemberLinkState,
} from "../../registry/ui/member-link";
import { defineTexts, useTexts } from "../src/language";
import { Scene, useBeats } from "../src/scene";
import "./member-link.css";

export const texts = defineTexts({
  ja: { programme: "あおばポイント" },
  zh: { programme: "云杉积分" },
  en: { programme: "Juniper Points" },
});

const nothing = () => undefined;
const number = "000012345678901";
const states: readonly MemberLinkState[] = [
  "idle",
  "idle",
  "idle",
  "checking",
  "found",
];

// The last digits come, and the number is known.
export default function MemberLinkScene() {
  const t = useTexts(texts);
  const beat = useBeats(160, 160, 700, 1300);
  return (
    <Scene name="member-link" beat={beat} ground="surface">
      <MemberLink
        name={t.programme}
        value={number.slice(0, beat === 0 ? 12 : Math.min(15, 12 + beat))}
        rule={{ digits: 15 }}
        state={states[beat] ?? "idle"}
        onValueChange={nothing}
        onCheck={nothing}
        onScan={nothing}
      />
    </Scene>
  );
}
