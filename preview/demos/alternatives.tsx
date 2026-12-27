import { useState } from "react";
import { Alternatives } from "../../registry/ui/alternatives";
import {
  Example,
  Examples,
  defineTexts,
  type DemoMeta,
  useTexts,
} from "../src/demo";

export const meta: DemoMeta = {
  title: { ja: "候補カード", zh: "备选方案", en: "Alternatives" },
  group: "agents",
  order: 32,
};

export const texts = defineTexts({
  ja: {
    differences: "選択中の候補との比較",
    differencesNote:
      "選択中の候補との差を算出して渡すことで、選び直すたびに差分表示も切り替わります。",
    reasons: "提案理由を添える",
    reasonsNote:
      "reasonにはAIのアイコンが付きます。おすすめを付けるのは最大1件に絞ります。",
    gone: "選べなくなった候補",
    goneNote: "goneを渡すと選択不可になり、その理由が表示されます。",
    locked: "確定",
    train: "金沢行きの列車",
    arrives: "11:59着",
    arrivesLater: "12:29着",
    earlier: "30分早い",
    later: "30分遅い",
    cheaper: "−¥800",
    dearer: "+¥800",
    time: "候補の日時",
    tuesday: "1月26日（火）",
    wednesday: "1月27日（水）",
    best: "全員空いており、9:00前の参加もありません",
    straight: "全員空いていますが、鈴木さんは直前まで別の予定があります",
    hotel: "ホテル",
    pier: "ホテル湊テラス",
    pierNote: "訪問先から12分",
    chandler: "ホテル葵コート",
    chandlerNote: "訪問先から16分",
    mill: "柳橋イン",
    millNote: "訪問先から25分",
    soldOut: "満室",
    millCheaper: "−¥4,200",
    lone: "名前だけの選択肢",
    sendTo: "お届け先",
    home: "自宅",
    homeAddress: "〒150-0001 東京都渋谷区神宮前1-2-3",
    friend: "美咲",
    friendAddress: "〒220-0012 横浜市西区みなとみらい4-5-6",
    otherAddress: "別の住所",
  },
  zh: {
    differences: "与当前所选对比",
    differencesNote:
      "以当前选中项为基准计算 differences，每次切换都会重新换算差值。",
    reasons: "附带推荐理由",
    reasonsNote: "reason 会带上智能体标识，最多只将其中一项设为推荐。",
    gone: "选项不可用",
    goneNote: "通过 gone 将选项置为不可选并说明原因。",
    locked: "已确定",
    train: "前往长沙的列车",
    arrives: "11:59 到达",
    arrivesLater: "12:29 到达",
    earlier: "早 30 分钟",
    later: "晚 30 分钟",
    cheaper: "−¥28",
    dearer: "+¥28",
    time: "建议时段",
    tuesday: "1月26日 周二",
    wednesday: "1月27日 周三",
    best: "全员有空，且无人早于 9:00",
    straight: "全员有空，周雯刚结束上一场会",
    hotel: "酒店",
    pier: "汀兰酒店",
    pierNote: "距客户 12 分钟",
    chandler: "栖梧酒店",
    chandlerNote: "距客户 16 分钟",
    mill: "青石酒店",
    millNote: "距客户 25 分钟",
    soldOut: "已订完",
    millCheaper: "−¥90",
    lone: "仅带名称的选项",
    sendTo: "收货地址",
    home: "家里",
    homeAddress: "上海市徐汇区桂林路128弄6号502室",
    friend: "林悦",
    friendAddress: "上海市静安区延平路245弄3号1104室",
    otherAddress: "其他地址",
  },
  en: {
    differences: "Comparing against the selection",
    differencesNote:
      "Compute differences relative to the active option so they update whenever the selection changes.",
    reasons: "Reasons and recommendations",
    reasonsNote:
      "reason renders with the AI icon. Mark at most one option as recommended.",
    gone: "Unavailable options",
    goneNote:
      "gone disables an option and explains why it is no longer available.",
    locked: "Confirmed",
    train: "Train to Baltimore",
    arrives: "Arrives 11:59",
    arrivesLater: "Arrives 12:29",
    earlier: "30 min earlier",
    later: "30 min later",
    cheaper: "−$14",
    dearer: "+$14",
    time: "Suggested times",
    tuesday: "Tuesday, January 26",
    wednesday: "Wednesday, January 27",
    best: "Everyone is free, nobody starts before 9:00",
    straight: "Everyone is free, Grace comes straight from another meeting",
    hotel: "Hotel",
    pier: "Pier House",
    pierNote: "12 min from the client",
    chandler: "The Chandler",
    chandlerNote: "16 min from the client",
    mill: "Mill Street Inn",
    millNote: "25 min from the client",
    soldOut: "Sold out",
    millCheaper: "−$45",
    lone: "Name-only option",
    sendTo: "Ship to",
    home: "Home",
    homeAddress: "218 Maple St, Apt 4B, Brooklyn, NY 11215",
    friend: "Emma",
    friendAddress: "67 Garden Rd, Montclair, NJ 07042",
    otherAddress: "New address",
  },
});

function Differences() {
  const t = useTexts(texts);
  const [train, setTrain] = useState("9:33");
  return (
    <Alternatives
      style={{ width: 400 }}
      label={t.train}
      value={train}
      onValueChange={setTrain}
      items={[
        {
          value: "9:33",
          label: "09:33",
          note: t.arrives,
          differences: [t.earlier, t.cheaper],
        },
        {
          value: "10:03",
          label: "10:03",
          note: t.arrivesLater,
          differences: [t.later, t.dearer],
        },
      ]}
    />
  );
}

function Reasons() {
  const t = useTexts(texts);
  return (
    <Alternatives
      style={{ width: 480 }}
      label={t.time}
      defaultValue="tuesday"
      items={[
        {
          value: "tuesday",
          label: "17:00–18:00",
          note: t.tuesday,
          reason: t.best,
          recommended: true,
        },
        {
          value: "wednesday",
          label: "17:00–18:00",
          note: t.wednesday,
          reason: t.straight,
        },
      ]}
    />
  );
}

function SoldOut() {
  const t = useTexts(texts);
  return (
    <Alternatives
      style={{ width: 600 }}
      label={t.hotel}
      defaultValue="chandler"
      items={[
        {
          value: "pier",
          label: t.pier,
          note: t.pierNote,
          gone: t.soldOut,
        },
        {
          value: "chandler",
          label: t.chandler,
          note: t.chandlerNote,
          differences: [],
        },
        {
          value: "mill",
          label: t.mill,
          note: t.millNote,
          differences: [t.millCheaper],
        },
      ]}
    />
  );
}

function Decided() {
  const t = useTexts(texts);
  return (
    <Alternatives
      style={{ width: 400 }}
      label={t.train}
      defaultValue="9:33"
      disabled
      items={[
        { value: "9:33", label: "09:33", note: t.arrives },
        { value: "10:03", label: "10:03", note: t.arrivesLater },
      ]}
    />
  );
}

function NameAlone() {
  const t = useTexts(texts);
  return (
    <Alternatives
      style={{ width: 400 }}
      label={t.sendTo}
      defaultValue="home"
      items={[
        { value: "home", label: t.home, note: t.homeAddress },
        { value: "friend", label: t.friend, note: t.friendAddress },
        { value: "other", label: t.otherAddress },
      ]}
    />
  );
}

export default function AlternativesDemo() {
  const t = useTexts(texts);
  return (
    <Examples>
      <Example
        title={t.differences}
        note={t.differencesNote}
        of={Differences}
      />
      <Example title={t.reasons} note={t.reasonsNote} of={Reasons} />
      <Example title={t.gone} note={t.goneNote} of={SoldOut} />
      <Example title={t.lone} of={NameAlone} />
      <Example title={t.locked} of={Decided} />
    </Examples>
  );
}
