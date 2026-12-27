import { useRef, useState } from "react";
import { Button } from "../../registry/ui/button";
import { Card, CardHeader, CardTitle } from "../../registry/ui/card";
import { FeedbackButton, useFeedback } from "../../registry/ui/feedback";
import { List, ListItem, ListRow, ListText } from "../../registry/ui/list";
import { MemberCard } from "../../registry/ui/member-card";
import {
  MemberLink,
  type MemberLinkState,
} from "../../registry/ui/member-link";
import {
  Advice,
  DemoDo,
  DemoDont,
  type DemoMeta,
  defineTexts,
  Example,
  Examples,
  useTexts,
  Variants,
} from "../src/demo";

export const meta: DemoMeta = {
  title: { ja: "会員証の連携", zh: "绑定会员卡", en: "Link a member card" },
  group: "inputs",
  order: 20,
};

export const texts = defineTexts({
  ja: {
    link: "会員証を連携する",
    linkNote:
      "任意の15桁を入力するか読み取りボタンを押してください。桁数がそろうとonCheckが呼ばれます。",
    problems: "連携できないとき",
    problemsNote:
      "エラー時も入力した番号は消えないため、入れ直す必要がありません。",
    checkDigit: "入力ミスの検出",
    checkDigitNote:
      "チェックデジットの計算式が公開されている場合のみ、ruleのcheckを設定します。この例では末尾が8なら正解です。",
    unlinking: "連携の解除と取り消し",
    advice: "原因を具体的に伝える",
    adviceDo: "連携できない理由を示し、入力された番号はそのまま残します。",
    adviceDont:
      "曖昧なエラー文で入力欄まで空になると、何が悪かったのかわかりません。",
    vague: "エラーが発生しました。",
    heading: "会員証を連携",
    programme: "ヤオトモポイント",
    second: "セガワ薬局",
    shop: "ヤオトモ",
    linkIt: "この会員証を連携",
    linkedCards: "連携済みの会員証",
    linkedSince: "2026年5月12日に連携",
    linkedLater: "2026年9月3日に連携",
    unlinked: "連携を解除しました",
    unlink: "連携解除",
    undo: "元に戻す",
    digits: 15,
    number: "290071385642017",
    currency: "JPY",
    points: 1240,
    worth: 1240,
  },
  zh: {
    link: "绑定会员卡",
    linkNote:
      "输入任意 16 位数字，或点击扫码按钮。输满位数后会自动触发 onCheck。",
    problems: "绑定失败",
    problemsNote: "出错时卡号会保留在输入框中，无需重新输入。",
    checkDigit: "校验位查错",
    checkDigitNote:
      "仅当积分计划公开了校验位算法时，才在 rule 中配置 check。此例最后一位应为 8。",
    unlinking: "解绑与撤销",
    advice: "写明具体原因",
    adviceDo: "说明无法绑定的原因，并保留已输入的卡号。",
    adviceDont: "提示含糊又清空输入框，只会让人无从下手。",
    vague: "出错了。",
    heading: "绑定会员卡",
    programme: "民丰超市积分",
    second: "九点咖啡",
    shop: "民丰超市",
    linkIt: "绑定此卡",
    linkedCards: "已绑定的会员卡",
    linkedSince: "2026年5月12日绑定",
    linkedLater: "2026年9月3日绑定",
    unlinked: "已解绑",
    unlink: "解绑",
    undo: "撤销",
    digits: 16,
    number: "2908610374925186",
    currency: "CNY",
    points: 2300,
    worth: 23,
  },
  en: {
    link: "Link a card",
    linkNote:
      "Enter any 12 digits or use the scan button. onCheck runs as soon as the number is complete.",
    problems: "Error states",
    problemsNote: "The number stays in the field so nobody has to retype it.",
    checkDigit: "Check-digit typos",
    checkDigitNote:
      "Set check in rule only when the program publishes its check-digit formula. Here, the last digit must be 8.",
    unlinking: "Unlink and undo",
    advice: "Say what went wrong",
    adviceDo: "State the reason and keep the number in the field.",
    adviceDont: "A vague error and a cleared field leave people guessing.",
    vague: "Something went wrong.",
    heading: "Link a member card",
    programme: "Mabry's Points",
    second: "Sutton Drugs",
    shop: "Mabry's Market",
    linkIt: "Link this card",
    linkedCards: "Linked cards",
    linkedSince: "Linked May 12, 2026",
    linkedLater: "Linked Sep 3, 2026",
    unlinked: "Unlinked",
    unlink: "Unlink",
    undo: "Undo",
    digits: 12,
    number: "441820365517",
    currency: "USD",
    points: 1240,
    worth: 12.4,
  },
});

const nothing = () => undefined;

function LinkACard() {
  const t = useTexts(texts);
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
        <CardTitle>{t.heading}</CardTitle>
      </CardHeader>
      <MemberLink
        name={t.programme}
        value={number}
        rule={{ digits: t.digits }}
        state={state}
        onValueChange={(next) => {
          asked.current += 1;
          setNumber(next);
          setState("idle");
        }}
        onCheck={check}
        onScan={() => {
          setNumber(t.number);
          check();
        }}
      >
        <MemberCard
          name={t.programme}
          color="var(--color-warning)"
          number={number}
          points={t.points}
          worth={t.worth}
          currency={t.currency}
        />
        <FeedbackButton
          tone="primary"
          feedback={linking}
          onClick={() =>
            void run(() => new Promise<void>((done) => setTimeout(done, 900)))
          }
        >
          {t.linkIt}
        </FeedbackButton>
      </MemberLink>
    </Card>
  );
}

function Problems() {
  const t = useTexts(texts);
  return (
    <Variants by="state" wide>
      <MemberLink
        state="taken"
        name={t.programme}
        value={t.number}
        rule={{ digits: t.digits }}
        onValueChange={nothing}
        onCheck={nothing}
        style={{ minHeight: 198 }}
      />
      <MemberLink
        state="missing"
        name={t.programme}
        value={t.number}
        rule={{ digits: t.digits }}
        onValueChange={nothing}
        onCheck={nothing}
        style={{ minHeight: 198 }}
      />
      <MemberLink
        state="down"
        name={t.programme}
        value={t.number}
        rule={{ digits: t.digits }}
        onValueChange={nothing}
        onCheck={nothing}
        style={{ minHeight: 198 }}
      />
    </Variants>
  );
}

function CheckDigit() {
  const t = useTexts(texts);
  const [number, setNumber] = useState("2938105746091");
  return (
    <MemberLink
      name={t.shop}
      value={number}
      rule={{ digits: 13, groups: [1, 6, 6], check: "ean" }}
      state="idle"
      onValueChange={setNumber}
      onCheck={nothing}
      style={{ width: 360 }}
    />
  );
}

function Unlink() {
  const t = useTexts(texts);
  const [unlinked, setUnlinked] = useState<readonly string[]>(["second"]);
  const cards = [
    { id: "first", name: t.programme, note: t.linkedSince },
    { id: "second", name: t.second, note: t.linkedLater },
  ];
  return (
    <List divided aria-label={t.linkedCards} style={{ width: 400 }}>
      {cards.map(({ id, name, note }) => {
        const isUnlinked = unlinked.includes(id);
        return (
          <ListItem key={id}>
            <ListRow render={<div />}>
              <ListText
                title={name}
                description={isUnlinked ? t.unlinked : note}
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
                {isUnlinked ? t.undo : t.unlink}
              </Button>
            </ListRow>
          </ListItem>
        );
      })}
    </List>
  );
}

function NamesTheReason() {
  const t = useTexts(texts);
  const [number, setNumber] = useState(t.number);
  const [state, setState] = useState<MemberLinkState>("taken");
  return (
    <MemberLink
      state={state}
      name={t.programme}
      value={number}
      rule={{ digits: t.digits }}
      onValueChange={(next) => {
        setNumber(next);
        setState("idle");
      }}
      onCheck={() => setState("taken")}
    />
  );
}

function LeavesThemGuessing() {
  const t = useTexts(texts);
  const [number, setNumber] = useState("");
  const [state, setState] = useState<MemberLinkState>("missing");
  return (
    <MemberLink
      state={state}
      name={t.programme}
      value={number}
      rule={{ digits: t.digits }}
      texts={{ missing: t.vague }}
      onValueChange={(next) => {
        setNumber(next);
        setState("idle");
      }}
      onCheck={() => {
        setNumber("");
        setState("missing");
      }}
    />
  );
}

export default function MemberLinkDemo() {
  const t = useTexts(texts);
  return (
    <Examples showsMarks>
      <Example title={t.link} note={t.linkNote} ground="desk" of={LinkACard} />
      <Example title={t.problems} note={t.problemsNote} of={Problems} />
      <Example title={t.checkDigit} note={t.checkDigitNote} of={CheckDigit} />
      <Example title={t.unlinking} of={Unlink} />
      <Advice title={t.advice}>
        <DemoDo note={t.adviceDo}>
          <NamesTheReason />
        </DemoDo>
        <DemoDont note={t.adviceDont}>
          <LeavesThemGuessing />
        </DemoDont>
      </Advice>
    </Examples>
  );
}
