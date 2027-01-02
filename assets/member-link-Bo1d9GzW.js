var e={texts:{link:`綁定會員卡`,linkNote:`輸入任意 16 碼數字或點掃描按鈕即可測試，輸滿位數後會自動觸發 onCheck。`,problems:`無法綁定的情況`,problemsNote:`發生錯誤時卡號會保留在欄位中，不用重新輸入。`,checkDigit:`輸入錯誤檢查`,checkDigitNote:`只有在發卡方公開檢查碼規則時，才需設定 rule 的 check。這裡最後一碼應為 8。`,unlinking:`解除綁定與復原`,advice:`說清楚失敗原因`,adviceDo:`明確指出無法綁定的原因，並保留已輸入的卡號。`,adviceDont:`含糊的錯誤訊息加上被清空的欄位，只會讓人無從下手。`,vague:`發生錯誤。`,heading:`綁定會員卡`,programme:`惠家點數`,second:`品康藥妝`,shop:`惠家超市`,linkIt:`綁定這張會員卡`,linkedCards:`已綁定的會員卡`,linkedSince:`2026 年 5 月 12 日綁定`,linkedLater:`2026 年 9 月 3 日綁定`,unlinked:`已解除綁定`,unlink:`解除綁定`,undo:`復原`,digits:16,number:`2904182760395514`,currency:`TWD`,points:320,worth:320},code:{"link-a-card":`import { useRef, useState } from "react";
import { Card, CardHeader, CardTitle } from "./ui/card";
import { FeedbackButton, useFeedback } from "./ui/feedback";
import { MemberCard } from "./ui/member-card";
import { MemberLink, type MemberLinkState } from "./ui/member-link";

export function LinkACard() {
  const [number, setNumber] = useState("");
  const [state, setState] = useState<MemberLinkState>("idle");
  const asked = useRef(0);
  const { state: linking, run } = useFeedback();
  const check = () => {
    asked.current += 1;
    const question = asked.current;
    setState("checking");
    setTimeout(() => {
      if (question === asked.current) setState("found");
    }, 1100);
  };
  return (
    <Card style={{ width: 400 }}>
      <CardHeader>
        <CardTitle>綁定會員卡</CardTitle>
      </CardHeader>
      <MemberLink
        name="惠家點數"
        value={number}
        rule={{ digits: 16 }}
        state={state}
        onValueChange={(next) => {
          asked.current += 1;
          setNumber(next);
          setState("idle");
        }}
        onCheck={check}
        onScan={() => {
          setNumber("2904182760395514");
          check();
        }}
      >
        <MemberCard
          name="惠家點數"
          color="var(--color-warning)"
          number={number}
          points={320}
          worth={320}
          currency="TWD"
        />
        <FeedbackButton
          tone="primary"
          feedback={linking}
          onClick={() =>
            void run(() => new Promise<void>((done) => setTimeout(done, 900)))
          }
        >
          綁定這張會員卡
        </FeedbackButton>
      </MemberLink>
    </Card>
  );
}`,problems:`import { MemberLink } from "./ui/member-link";

const nothing = () => undefined;

export function Problems() {
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--space-5)" }}>
      <MemberLink
        state="taken"
        name="惠家點數"
        value="2904182760395514"
        rule={{ digits: 16 }}
        onValueChange={nothing}
        onCheck={nothing}
        style={{ minHeight: 198 }}
      />
      <MemberLink
        state="missing"
        name="惠家點數"
        value="2904182760395514"
        rule={{ digits: 16 }}
        onValueChange={nothing}
        onCheck={nothing}
        style={{ minHeight: 198 }}
      />
      <MemberLink
        state="down"
        name="惠家點數"
        value="2904182760395514"
        rule={{ digits: 16 }}
        onValueChange={nothing}
        onCheck={nothing}
        style={{ minHeight: 198 }}
      />
    </div>
  );
}`,"check-digit":`import { useState } from "react";
import { MemberLink } from "./ui/member-link";

const nothing = () => undefined;

export function CheckDigit() {
  const [number, setNumber] = useState("2938105746091");
  return (
    <MemberLink
      name="惠家超市"
      value={number}
      rule={{ digits: 13, groups: [1, 6, 6], check: "ean" }}
      state="idle"
      onValueChange={setNumber}
      onCheck={nothing}
      style={{ width: 360 }}
    />
  );
}`,unlink:`import { useState } from "react";
import { Button } from "./ui/button";
import { List, ListItem, ListRow, ListText } from "./ui/list";

export function Unlink() {
  const [unlinked, setUnlinked] = useState<readonly string[]>(["second"]);
  const cards = [
    { id: "first", name: "惠家點數", note: "2026 年 5 月 12 日綁定" },
    { id: "second", name: "品康藥妝", note: "2026 年 9 月 3 日綁定" },
  ];
  return (
    <List divided aria-label="已綁定的會員卡" style={{ width: 400 }}>
      {cards.map(({ id, name, note }) => {
        const isUnlinked = unlinked.includes(id);
        return (
          <ListItem key={id}>
            <ListRow render={<div />}>
              <ListText
                title={name}
                description={isUnlinked ? "已解除綁定" : note}
              />
              <Button
                tone={isUnlinked ? "secondary" : "ghost"}
                size="small"
                style={{ minWidth: 88 }}
                onClick={() =>
                  setUnlinked(
                    isUnlinked
                      ? unlinked.filter((each) => each !== id)
                      : [...unlinked, id],
                  )
                }
              >
                {isUnlinked ? "復原" : "解除綁定"}
              </Button>
            </ListRow>
          </ListItem>
        );
      })}
    </List>
  );
}`}};export{e as default};