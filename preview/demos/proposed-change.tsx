import { useState } from "react";
import {
  ChangedText,
  ChangeSummary,
  ProposedChange,
} from "../../registry/ui/proposed-change";
import {
  Example,
  Examples,
  defineTexts,
  type DemoMeta,
  useTexts,
} from "../src/demo";

export const meta: DemoMeta = {
  title: { ja: "変更の提案", zh: "修改建议", en: "Proposed change" },
  group: "agents",
  order: 38,
};

export const texts = defineTexts({
  ja: {
    basic: "変更を反映するか元のままにする",
    own: "手入力した文への提案",
    ownNote:
      "own をつけた文は一括操作では変わらず、個別に反映したときだけ置き換わります。",
    words: "語句ごとの差分と値全体の置換",
    wordsNote:
      "通常は語句ごとに比較しますが、whole を渡すと値全体をひとまとまりで置き換えます。",
    added: "追記と削除のみ",
    together: "関連する複数の変更をまとめる",
    togetherNote: "変更される箇所と全体の変化をバーにまとめて表示します。",
    before: "勉強会は火曜日の9時から第4会議室で行います。",
    after: "勉強会は木曜日の9時から第4会議室で行います。",
    reason: "火曜日は2名が不在のため。",
    ownBefore: "マイカップをご持参ください。美味しいコーヒーを用意しています。",
    ownAfter: "コーヒーとカップは会場に用意しています。",
    ownReason: "新しい会場には給湯室があるため。",
    price: "¥120,000",
    priceAfter: "¥98,000",
    lunch: "昼食付きです。",
    taxi: "タクシーは事前に手配済みです。",
    title: "木曜日への日程変更",
    date: "日時",
    invitation: "案内文",
    dateBefore: "3月9日（火）",
    dateAfter: "3月11日（木）",
    invitationBefore: "金曜日までにご返信ください。",
    invitationAfter: "月曜日までにご返信ください。",
    outcome: "全員が出席可能になります",
  },
  zh: {
    basic: "采纳或保留原文",
    own: "手动编写的内容",
    ownNote: "设有 own 时，用户亲手写的内容只有单独点击确认才会被替换。",
    words: "局部对比与整项替换",
    wordsNote: "文本默认只标出改动处，设 whole 后整项一并替换。",
    added: "新增与删除",
    together: "多处联动修改",
    togetherNote: "汇总栏会列出每一处改动的位置及修改后的结果。",
    before: "工作坊定于周二 9:00 在 4 号会议室举行。",
    after: "工作坊定于周四 9:00 在 4 号会议室举行。",
    reason: "有两位同事周二出差。",
    ownBefore: "大家自带杯子就行，我们准备了现磨咖啡。",
    ownAfter: "现场提供咖啡和纸杯。",
    ownReason: "新换的会议室配有茶水间。",
    price: "¥1,200",
    priceAfter: "¥980",
    lunch: "含工作午餐。",
    taxi: "已提前预约送站车辆。",
    title: "改到周四举行",
    date: "日期",
    invitation: "邀请函",
    dateBefore: "3 月 9 日（周二）",
    dateAfter: "3 月 11 日（周四）",
    invitationBefore: "请于周五前回复确认。",
    invitationAfter: "请于周一前回复确认。",
    outcome: "全员都能到场",
  },
  en: {
    basic: "Accept or keep a change",
    own: "Hand-edited text",
    ownNote:
      "With own set, text the user wrote is only replaced if they accept that specific change.",
    words: "Words vs. whole values",
    wordsNote:
      "Text is compared word by word by default; whole swaps the entire value as one unit.",
    added: "Additions and removals",
    together: "Grouped changes",
    togetherNote:
      "ChangeSummary lists every place affected and the overall outcome.",
    before: "The workshop meets Tuesday at 9:00 AM in Room 4.",
    after: "The workshop meets Thursday at 9:00 AM in Room 4.",
    reason: "Two people are out on Tuesday.",
    ownBefore: "Bring your own mug, we’ve got great coffee.",
    ownAfter: "Coffee and mugs are provided.",
    ownReason: "The new room has a kitchen.",
    price: "$1,200",
    priceAfter: "$980",
    lunch: "Lunch is included.",
    taxi: "Taxis are booked in advance.",
    title: "Move to Thursday",
    date: "Date",
    invitation: "Invite",
    dateBefore: "Tuesday, March 9",
    dateAfter: "Thursday, March 11",
    invitationBefore: "Please RSVP by Friday.",
    invitationAfter: "Please RSVP by Monday.",
    outcome: "Everyone can make it",
  },
});

function TakeOrLeave() {
  const t = useTexts(texts);
  const [state, setState] = useState<"open" | "taken" | "left">("open");
  return (
    <div style={{ width: 480 }}>
      {state === "open" ? (
        <ProposedChange
          before={t.before}
          after={t.after}
          reason={t.reason}
          onTake={() => setState("taken")}
          onLeave={() => setState("left")}
        />
      ) : (
        <p style={{ margin: 0 }}>{state === "taken" ? t.after : t.before}</p>
      )}
    </div>
  );
}

function OwnWords() {
  const t = useTexts(texts);
  const [state, setState] = useState<"open" | "taken" | "left">("open");
  return (
    <div style={{ width: 480 }}>
      {state === "open" ? (
        <ProposedChange
          own
          before={t.ownBefore}
          after={t.ownAfter}
          reason={t.ownReason}
          onTake={() => setState("taken")}
          onLeave={() => setState("left")}
        />
      ) : (
        <p style={{ margin: 0 }}>
          {state === "taken" ? t.ownAfter : t.ownBefore}
        </p>
      )}
    </div>
  );
}

function WordsAndValues() {
  const t = useTexts(texts);
  return (
    <div style={{ display: "grid", gap: "var(--space-6)", width: 480 }}>
      <ChangedText before={t.before} after={t.after} />
      <ChangedText whole before={t.price} after={t.priceAfter} />
    </div>
  );
}

function AddedAndRemoved() {
  const t = useTexts(texts);
  return (
    <div style={{ display: "grid", gap: "var(--space-6)", width: 480 }}>
      <ChangedText before="" after={t.lunch} />
      <ChangedText before={t.taxi} after="" />
    </div>
  );
}

function Together() {
  const t = useTexts(texts);
  const [open, setOpen] = useState<readonly string[]>(["date", "invitation"]);
  const [taken, setTaken] = useState<readonly string[]>([]);
  const settle = (id: string, isTaken: boolean) => {
    setOpen(open.filter((each) => each !== id));
    if (isTaken) setTaken([...taken, id]);
  };
  return (
    <div style={{ display: "grid", gap: "var(--space-8)", width: 480 }}>
      {open.includes("date") ? (
        <ProposedChange
          before={t.dateBefore}
          after={t.dateAfter}
          onTake={() => settle("date", true)}
          onLeave={() => settle("date", false)}
        />
      ) : (
        <span>{taken.includes("date") ? t.dateAfter : t.dateBefore}</span>
      )}
      {open.includes("invitation") ? (
        <ProposedChange
          before={t.invitationBefore}
          after={t.invitationAfter}
          onTake={() => settle("invitation", true)}
          onLeave={() => settle("invitation", false)}
        />
      ) : (
        <span>
          {taken.includes("invitation")
            ? t.invitationAfter
            : t.invitationBefore}
        </span>
      )}
      {open.length > 0 && (
        <ChangeSummary
          title={t.title}
          places={[
            { id: "date", label: t.date },
            { id: "invitation", label: t.invitation },
          ].filter(({ id }) => open.includes(id))}
          outcome={t.outcome}
          onTakeAll={() => {
            setTaken([...taken, ...open]);
            setOpen([]);
          }}
          onLeaveAll={() => setOpen([])}
        />
      )}
    </div>
  );
}

export default function ProposedChangeDemo() {
  const t = useTexts(texts);
  return (
    <Examples>
      <Example title={t.basic} of={TakeOrLeave} />
      <Example title={t.own} note={t.ownNote} of={OwnWords} />
      <Example title={t.words} note={t.wordsNote} of={WordsAndValues} />
      <Example title={t.added} of={AddedAndRemoved} />
      <Example title={t.together} note={t.togetherNote} of={Together} />
    </Examples>
  );
}
