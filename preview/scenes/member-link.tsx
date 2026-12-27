import {
  MemberLink,
  type MemberLinkState,
} from "../../registry/ui/member-link";
import { defineTexts, useTexts } from "../src/language";
import { Scene, useBeats } from "../src/scene";
import "./member-link.css";

export const texts = defineTexts({
  ja: { programme: "ヤオトモポイント", digits: 15, number: "290071385642017" },
  zh: { programme: "民丰超市积分", digits: 16, number: "2908610374925186" },
  en: { programme: "Mabry's Points", digits: 12, number: "441820365517" },
});

const nothing = () => undefined;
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
        value={t.number.slice(0, t.digits - Math.max(0, 3 - beat))}
        rule={{ digits: t.digits }}
        state={states[beat] ?? "idle"}
        onValueChange={nothing}
        onCheck={nothing}
        onScan={nothing}
      />
    </Scene>
  );
}
