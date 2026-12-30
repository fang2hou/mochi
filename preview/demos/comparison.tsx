import { Comparison } from "../../registry/ui/comparison";
import { ScrollArea } from "../../registry/ui/scroll-area";
import {
  Example,
  Examples,
  defineTexts,
  type DemoMeta,
  useTexts,
} from "../src/demo";

export const meta: DemoMeta = {
  title: { ja: "比較表", zh: "对比表", en: "Comparison table" },
  group: "data",
};

export const texts = defineTexts({
  ja: {
    differences: "違いのある項目だけ出す",
    differencesNote: "すべての候補で値が同じ行は、1行に折りたたまれます。",
    current: "選んだ候補を目立たせる",
    currentNote:
      "行の中で最も優れた値にはbestを付けます。好みが分かれる項目では省略します。",
    unknown: "不明な値があるとき",
    unknownNote: "valuesから省いた項目は、記載なしとして表示されます。",
    label: "デスクライト",
    arm: "ロングアーム",
    clip: "クリップライト",
    dome: "リトルドーム",
    brightness: "明るさ",
    armBright: "900lm",
    clipBright: "250lm",
    domeBright: "600lm",
    foot: "台座の幅",
    armFoot: "23cm",
    clipFoot: "なし",
    domeFoot: "13cm",
    price: "価格",
    armPrice: "¥8,900",
    clipPrice: "¥3,900",
    domePrice: "¥5,800",
    warranty: "保証",
    warrantyValue: "2年",
    plug: "給電",
    plugValue: "USB-C",
    life: "LED寿命",
    lifeValue: "25,000時間",
    groups: "グループと固定ヘッダー",
    groupsNote:
      "stickyHeadはスクロール中もプラン名を表示したままにし、trueとfalseはチェックとダッシュで示されます。",
    plans: "料金プラン",
    solo: "個人",
    team: "チーム",
    business: "ビジネス",
    enterprise: "法人",
    work: "共同作業",
    people: "メンバー数",
    guests: "ゲスト招待",
    history: "バージョン履歴",
    days7: "7日間",
    days30: "30日間",
    year1: "1年間",
    noLimit: "無制限",
    security: "セキュリティ",
    twoStep: "2段階認証",
    sso: "シングルサインオン",
    log: "監査ログ",
    help: "サポート",
    email: "メール",
    phone: "電話",
    answer: "初回応答",
    hours24: "24時間",
    hours4: "4時間",
  },
  zh: {
    differences: "只看差异项",
    differencesNote: "各候选项的值相同时，该行会归入可展开的相同项列表。",
    current: "标出当前选择与占优项",
    currentNote:
      "用 best 标出该行表现最好的一项。结果取决于个人偏好时，不要设置此项。",
    unknown: "缺失参数",
    unknownNote: "values 中未传入的字段会显示为未提供。",
    label: "桌面台灯",
    arm: "长臂台灯",
    clip: "夹式台灯",
    dome: "小圆顶灯",
    brightness: "亮度",
    armBright: "900 lm",
    clipBright: "250 lm",
    domeBright: "600 lm",
    foot: "底座直径",
    armFoot: "23 cm",
    clipFoot: "无底座",
    domeFoot: "13 cm",
    price: "价格",
    armPrice: "¥399",
    clipPrice: "¥169",
    domePrice: "¥259",
    warranty: "质保",
    warrantyValue: "2年",
    plug: "供电接口",
    plugValue: "USB-C",
    life: "光源寿命",
    lifeValue: "25,000小时",
    groups: "分组与吸顶表头",
    groupsNote:
      "stickyHead在滚动时让方案名称始终可见，true和false分别显示为勾号和短横线。",
    plans: "方案",
    solo: "个人版",
    team: "团队版",
    business: "商业版",
    enterprise: "企业版",
    work: "团队协作",
    people: "成员人数",
    guests: "外部访客",
    history: "版本历史",
    days7: "7天",
    days30: "30天",
    year1: "1年",
    noLimit: "不限",
    security: "安全",
    twoStep: "两步验证",
    sso: "单点登录",
    log: "审计日志",
    help: "客户支持",
    email: "邮件",
    phone: "电话",
    answer: "首次响应",
    hours24: "24小时",
    hours4: "4小时",
  },
  en: {
    differences: "Differences only",
    differencesNote:
      "Rows where every item shares the same value collapse into a single summary row.",
    current: "Marking the best value",
    currentNote:
      "best highlights the strongest value in a row. Omit it when the choice comes down to preference.",
    unknown: "Missing specs",
    unknownNote: "Leave a key out of values when the spec isn’t available.",
    label: "Desk lamps",
    arm: "Long Arm",
    clip: "Clip Lamp",
    dome: "Little Dome",
    brightness: "Brightness",
    armBright: "900 lm",
    clipBright: "250 lm",
    domeBright: "600 lm",
    foot: "Base width",
    armFoot: "9 in",
    clipFoot: "None",
    domeFoot: "5 in",
    price: "Price",
    armPrice: "$64",
    clipPrice: "$29",
    domePrice: "$42",
    warranty: "Warranty",
    warrantyValue: "2 years",
    plug: "Power",
    plugValue: "USB-C",
    life: "LED lifespan",
    lifeValue: "25,000 hours",
    groups: "Groups and sticky header",
    groupsNote:
      "stickyHead keeps the plan names in view while scrolling, and true and false render as a check and a dash.",
    plans: "Plans",
    solo: "Solo",
    team: "Team",
    business: "Business",
    enterprise: "Group",
    work: "Collaboration",
    people: "Members",
    guests: "Guests",
    history: "Version history",
    days7: "7 days",
    days30: "30 days",
    year1: "1 year",
    noLimit: "Unlimited",
    security: "Security",
    twoStep: "Two-step sign-in",
    sso: "Single sign-on",
    log: "Audit log",
    help: "Support",
    email: "Email",
    phone: "Phone",
    answer: "First response",
    hours24: "24 hours",
    hours4: "4 hours",
  },
});

function Differences() {
  const t = useTexts(texts);
  return (
    <Comparison
      style={{ width: 520 }}
      label={t.label}
      items={[
        { id: "arm", label: t.arm },
        { id: "dome", label: t.dome },
        { id: "clip", label: t.clip },
      ]}
      rows={[
        {
          id: "brightness",
          label: t.brightness,
          values: { arm: t.armBright, dome: t.domeBright, clip: t.clipBright },
        },
        {
          id: "foot",
          label: t.foot,
          values: { arm: t.armFoot, dome: t.domeFoot, clip: t.clipFoot },
        },
        {
          id: "warranty",
          label: t.warranty,
          values: {
            arm: t.warrantyValue,
            dome: t.warrantyValue,
            clip: t.warrantyValue,
          },
        },
        {
          id: "plug",
          label: t.plug,
          values: { arm: t.plugValue, dome: t.plugValue, clip: t.plugValue },
        },
      ]}
    />
  );
}

function WithChoice() {
  const t = useTexts(texts);
  return (
    <Comparison
      style={{ width: 520 }}
      label={t.label}
      current="dome"
      items={[
        { id: "arm", label: t.arm },
        { id: "dome", label: t.dome },
        { id: "clip", label: t.clip },
      ]}
      rows={[
        {
          id: "brightness",
          label: t.brightness,
          values: { arm: t.armBright, dome: t.domeBright, clip: t.clipBright },
          best: "arm",
        },
        {
          id: "price",
          label: t.price,
          values: { arm: t.armPrice, dome: t.domePrice, clip: t.clipPrice },
          best: "clip",
        },
      ]}
    />
  );
}

function NotGiven() {
  const t = useTexts(texts);
  return (
    <Comparison
      style={{ width: 440 }}
      label={t.label}
      items={[
        { id: "arm", label: t.arm },
        { id: "clip", label: t.clip },
      ]}
      rows={[
        {
          id: "life",
          label: t.life,
          values: { arm: t.lifeValue },
        },
        {
          id: "price",
          label: t.price,
          values: { arm: t.armPrice, clip: t.clipPrice },
        },
      ]}
    />
  );
}

function InGroups() {
  const t = useTexts(texts);
  return (
    <ScrollArea style={{ width: 560, height: 380 }}>
      <Comparison
        stickyHead
        label={t.plans}
        current="team"
        items={[
          { id: "solo", label: t.solo },
          { id: "team", label: t.team },
          { id: "business", label: t.business },
          { id: "enterprise", label: t.enterprise },
        ]}
        rows={[
          {
            id: "people",
            group: t.work,
            label: t.people,
            values: {
              solo: "1",
              team: "10",
              business: "50",
              enterprise: t.noLimit,
            },
          },
          {
            id: "guests",
            group: t.work,
            label: t.guests,
            values: {
              solo: false,
              team: true,
              business: true,
              enterprise: true,
            },
          },
          {
            id: "history",
            group: t.work,
            label: t.history,
            values: {
              solo: t.days7,
              team: t.days30,
              business: t.year1,
              enterprise: t.noLimit,
            },
          },
          {
            id: "two-step",
            group: t.security,
            label: t.twoStep,
            values: {
              solo: false,
              team: true,
              business: true,
              enterprise: true,
            },
          },
          {
            id: "sso",
            group: t.security,
            label: t.sso,
            values: {
              solo: false,
              team: false,
              business: true,
              enterprise: true,
            },
          },
          {
            id: "log",
            group: t.security,
            label: t.log,
            values: {
              solo: false,
              team: false,
              business: t.days30,
              enterprise: t.year1,
            },
          },
          {
            id: "email",
            group: t.help,
            label: t.email,
            values: {
              solo: true,
              team: true,
              business: true,
              enterprise: true,
            },
          },
          {
            id: "phone",
            group: t.help,
            label: t.phone,
            values: {
              solo: false,
              team: false,
              business: true,
              enterprise: true,
            },
          },
          {
            id: "answer",
            group: t.help,
            label: t.answer,
            values: {
              team: t.hours24,
              business: t.hours24,
              enterprise: t.hours4,
            },
          },
        ]}
      />
    </ScrollArea>
  );
}

export default function ComparisonDemo() {
  const t = useTexts(texts);
  return (
    <Examples>
      <Example
        title={t.differences}
        note={t.differencesNote}
        of={Differences}
      />
      <Example title={t.current} note={t.currentNote} of={WithChoice} />
      <Example title={t.unknown} note={t.unknownNote} of={NotGiven} />
      <Example title={t.groups} note={t.groupsNote} of={InGroups} />
    </Examples>
  );
}
