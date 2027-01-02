import { History, MessagesSquare, Undo2 } from "lucide-react";
import {
  type CSSProperties,
  type FormEvent,
  type ReactNode,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
} from "react";
import { AgentIcon } from "../../registry/ui/agent-icons";
import { AgentSteps } from "../../registry/ui/agent-steps";
import { Button, IconButton } from "../../registry/ui/button";
import { ChatThread, ChatThreadItem } from "../../registry/ui/chat-thread";
import { Composer } from "../../registry/ui/composer";
import { ContentTransition } from "../../registry/ui/content-transition";
import {
  Drawer,
  DrawerClose,
  DrawerContent,
  DrawerHeader,
  DrawerTitle,
} from "../../registry/ui/drawer";
import { Icon } from "../../registry/ui/icon";
import { Input } from "../../registry/ui/input";
import { Message, MessageContent } from "../../registry/ui/message";
import { Page } from "../../registry/ui/page";
import {
  PageHeader,
  PageHeaderActions,
  PageTitle,
} from "../../registry/ui/page-header";
import {
  Popover,
  PopoverContent,
  PopoverTitle,
  PopoverTrigger,
} from "../../registry/ui/popover";
import { Prose } from "../../registry/ui/prose";
import {
  changeKeys,
  ChangeSlot,
  ProposedChanges,
} from "../../registry/ui/change-in-text";
import {
  ChangeList,
  ChangeSummary,
  type ChangeUnit,
  ProposedChange,
} from "../../registry/ui/proposed-change";
import {
  ResizableHandle,
  ResizablePanel,
  ResizablePanelGroup,
} from "../../registry/ui/resizable";
import { useRoundSelection } from "../../registry/ui/round-selection";
import { ScrollArea } from "../../registry/ui/scroll-area";
import { TextMorph } from "../../registry/ui/text-morph";
import { useNarrow } from "../../registry/ui/use-narrow";
import { VersionList } from "../../registry/ui/version-list";
import {
  Example,
  Examples,
  defineTexts,
  type DemoMeta,
  useTexts,
} from "../src/demo";

export const meta: DemoMeta = {
  title: {
    ja: "エージェントと文書を編集",
    zh: "协作改稿",
    en: "Writing with an agent",
  },
  group: "screens",
  topic: "assisted",
};

export const texts = defineTexts({
  ja: {
    example: "お知らせを短く、親しみやすく直す",
    exampleReviewing: "提案をひとつずつ確認する",
    file: "受付時間のお知らせ",
    gap: "",
    byWords: false,
    count: (count: number) => `全文 ${count}文字`,
    words: {
      title: "カスタマーサポート受付時間の変更に関するご案内",
      greeting: "平素より格別のご高配を賜り、厚く御礼申し上げます。",
      why: "お問い合わせの増加に対応するため、このたび",
      nameFirst: "カスタマーサポートセンター",
      whyEnd: "の体制を見直しました。",
      hoursHeading: "変更の内容",
      fromBefore: "2月3日（水）",
      from: "より",
      fromAfter: "、受付時間を1時間延長し、土曜日もお電話を承ります。",
      saturday: "受付を行っておりません",
      asksHeading: "お客様へのお願い",
      busy: "変更直後の3日間は、お電話がつながりにくくなることが予想されます。",
      urgent: "お急ぎの場合は、",
      nameSecond: "カスタマーサポートセンター",
      urgentEnd: "のチャットをご利用ください。",
      contract:
        "ご契約内容の変更をご希望の場合は、1月29日（金）までにお申し出ください。",
      detour:
        "なお、体制の見直しに至った経緯の詳細につきましては、紙幅の都合により、本書面でのご説明を割愛させていただきます。",
      sorry:
        "年末にお電話をお待たせしてしまったこと、担当一同たいへん申し訳なく思っております。",
      reply: "",
      closing: "今後とも変わらぬご愛顧を賜りますよう、お願い申し上げます。",
    },
    table: "受付時間",
    day: "曜日",
    until: "2月2日まで",
    since: "2月3日から",
    weekdays: "月〜金",
    weekdaysUntil: "9:00〜18:00",
    weekdaysSince: "9:00〜19:00",
    saturdays: "土",
    saturdaysSince: "10:00〜17:00",
    sundays: "日・祝",
    closed: "お休み",
    changes: {
      title: {
        label: "タイトル",
        after: "サポートの受付時間が長くなります",
        reason: "何が変わるのかが、件名だけで伝わります。",
        again: "土曜日もお電話いただけます",
      },
      greeting: {
        label: "冒頭のあいさつ",
        after: "いつもご利用いただき、ありがとうございます。",
        reason: "定型のあいさつを、普段の言葉にしました。",
        again: "いつもありがとうございます。",
      },
      name: {
        label: "窓口の呼び方（2か所）",
        after: "サポート窓口",
        reason: "お客様向けページの呼び方にそろえます。",
      },
      from: {
        label: "「より」を「から」に",
        after: "から",
        reason: "話し言葉に近い言い方です。",
      },
      saturday: {
        label: "表：土曜日の欄",
        after: "お休み",
        reason: "すぐ下の「日・祝」と同じ書き方にします。",
      },
      detour: {
        label: "経緯を省く段落",
        after: "",
        reason: "「書かない」と断るだけの段落なので、なくても困りません。",
      },
      sorry: {
        label: "年末のお詫び",
        after: "年末はお電話をお待たせして、申し訳ありませんでした。",
        reason: "短くするなら、この形です。",
        again: "年末はお待たせしました。申し訳ありません。",
      },
      reply: {
        label: "問い合わせ先の段落",
        after:
          "ご不明な点は、このメールにそのままご返信ください。1営業日以内にお答えします。",
        reason: "読み終えたあと、どこに聞けばよいかがわかります。",
        again: "ご不明な点は、このメールにご返信ください。",
      },
    },
    shorter: {
      busy: "変更後の3日間は、お電話がつながりにくいかもしれません。",
      contract: "ご契約の変更は、1月29日（金）までにご連絡ください。",
      closing: "これからもよろしくお願いいたします。",
    },
    wish: "もっと短く、親しみやすくしてください",
    steps: [
      "お知らせを最後まで読みました",
      "過去のお知らせ2件で言い回しを確かめました",
      "直し方を8か所にまとめました",
    ],
    running: "お知らせを読んでいます",
    ran: "直し方をまとめました",
    answer:
      "8か所の直し方を提案しました。堅い言い回しをほどき、なくても困らない段落を1つ外しています。",
    chat: "エージェント",
    askAgent: "エージェントに頼む",
    close: "閉じる",
    placeholder: "直したいことを入力",
    onlyHere: "本文で直したい箇所を選ぶと、そこだけを書き直します。",
    short: "短く",
    soft: "やわらかく",
    how: "どう直しますか？",
    passage: "選んだ箇所の書き直し",
    asked: (passage: string, how: string) => `「${passage}」を${how}`,
    rewritten: "書き直しました。本文で確かめてください。",
    rewrittenReason: "選んだ箇所だけを直しました。",
    asItIs:
      "ここはもう十分に短く、これ以上削ると意味が変わるため、そのままにしました。",
    open: (count: number) => `提案 ${count}件`,
    apart: (count: number) => `手入力の${count}文は変えずに残しました。`,
    leaveAll: "すべて元のまま",
    done: (taken: number, left: number) =>
      left === 0
        ? `${taken}か所を反映しました。`
        : `${taken}か所を反映し、${left}か所は元のままです。`,
    unchanged: "文面は元のままです。",
    back: "変更前の文面に戻す",
    wentBack: "変更前の文面に戻しました。",
    versions: "履歴",
    original: "変更前の文面",
    revised: "短く、親しみやすく",
    returned: "変更前に戻した文面",
    looking: "以前の版を表示しています",
    toLatest: "最新に戻る",
    bringBack: "この版に戻す",
  },
  zh: {
    example: "把通知改得更短、更亲切",
    exampleReviewing: "逐条查看修改建议",
    file: "受理时间调整通知",
    gap: "",
    byWords: false,
    count: (count: number) => `全文 ${count} 字`,
    words: {
      title: "关于调整客户服务受理时间的通知",
      greeting: "承蒙各位客户长期以来的信赖与支持，谨此致以诚挚谢意。",
      why: "为应对咨询量的增长，我们近期调整了",
      nameFirst: "客户服务支持中心",
      whyEnd: "的安排。",
      hoursHeading: "调整内容",
      fromBefore: "",
      from: "兹定于",
      fromAfter:
        " 2 月 3 日（周三）起，受理时间延长一小时，周六也可拨打电话咨询。",
      saturday: "暂不提供受理服务",
      asksHeading: "温馨提示",
      busy: "调整后的前三天，预计电话线路将较为繁忙。",
      urgent: "如有急事，请通过在线聊天联系",
      nameSecond: "客户服务支持中心",
      urgentEnd: "。",
      contract: "如需变更合同内容，请于 1 月 29 日（周五）前提出申请。",
      detour:
        "另，关于本次调整的具体缘由，因篇幅所限，恕不在本通知中一一说明。",
      sorry: "年底让大家在电话里久等了，我们全体客服人员都感到十分抱歉。",
      reply: "",
      closing: "今后仍望各位客户一如既往地给予支持与厚爱。",
    },
    table: "受理时间",
    day: "日期",
    until: "2 月 2 日前",
    since: "2 月 3 日起",
    weekdays: "周一至周五",
    weekdaysUntil: "9:00–18:00",
    weekdaysSince: "9:00–19:00",
    saturdays: "周六",
    saturdaysSince: "10:00–17:00",
    sundays: "周日及节假日",
    closed: "休息",
    changes: {
      title: {
        label: "标题",
        after: "客服时间延长了",
        reason: "只看标题就知道变了什么。",
        again: "周六也能打电话找客服了",
      },
      greeting: {
        label: "开头的问候",
        after: "感谢您一直以来的支持。",
        reason: "把套话换成了平时说的话。",
        again: "感谢您的支持。",
      },
      name: {
        label: "客服的叫法（2 处）",
        after: "客服团队",
        reason: "和官网上的叫法保持一致。",
      },
      from: {
        label: "“兹定于”改为“从”",
        after: "从",
        reason: "更接近口语。",
      },
      saturday: {
        label: "表格：周六一栏",
        after: "休息",
        reason: "和下一行“周日及节假日”的写法统一。",
      },
      detour: {
        label: "说明缘由的段落",
        after: "",
        reason: "这一段只说了“不作说明”，删掉也不影响理解。",
      },
      sorry: {
        label: "年底的致歉",
        after: "年底让您在电话里久等了，非常抱歉。",
        reason: "如果要缩短，可以这样写。",
        again: "年底让您久等了，抱歉。",
      },
      reply: {
        label: "联系方式",
        after: "如有疑问，直接回复这封邮件即可，我们会在一个工作日内答复。",
        reason: "读完之后，知道该去哪里问。",
        again: "如有疑问，直接回复这封邮件即可。",
      },
    },
    shorter: {
      busy: "调整后的前三天，电话可能不太容易接通。",
      contract: "如需变更合同，请在 1 月 29 日（周五）前联系我们。",
      closing: "今后也请多多关照。",
    },
    wish: "改得短一些，语气亲切一点",
    steps: [
      "通读了整篇通知",
      "参考了过去两份通知的语气",
      "整理出 8 处修改建议",
    ],
    running: "正在阅读通知",
    ran: "已读完并整理好建议",
    answer:
      "我提了 8 处修改建议：把生硬的说法改得自然，并去掉一段可有可无的内容。",
    chat: "Agent",
    askAgent: "让 Agent 修改",
    close: "关闭",
    placeholder: "想怎么改？",
    onlyHere: "在正文里选中要改的地方，我就只改那一处。",
    short: "更短",
    soft: "更亲切",
    how: "希望怎么改？",
    passage: "所选内容的改写",
    asked: (passage: string, how: string) => `把“${passage}”改得${how}`,
    rewritten: "改好了，请在正文里确认。",
    rewrittenReason: "只改了您选中的地方。",
    asItIs: "这一处已经很短了，再删意思就会变，所以保留原样。",
    open: (count: number) => `${count} 条建议`,
    apart: (count: number) => `您亲手写的 ${count} 句没有改动。`,
    leaveAll: "全部保留原文",
    done: (taken: number, left: number) =>
      left === 0
        ? `已采纳 ${taken} 处修改。`
        : `已采纳 ${taken} 处修改，${left} 处保留原文。`,
    unchanged: "正文保持原样。",
    back: "恢复修改前的版本",
    wentBack: "已恢复修改前的版本。",
    versions: "历史版本",
    original: "修改前",
    revised: "更短、更亲切",
    returned: "恢复到修改前",
    looking: "正在查看之前的版本",
    toLatest: "回到最新版本",
    bringBack: "恢复这一版",
  },
  en: {
    example: "Make a notice shorter and friendlier",
    exampleReviewing: "Going through the changes",
    file: "Support hours notice",
    gap: " ",
    byWords: true,
    count: (count: number) => `${count} words`,
    words: {
      title: "Notice Regarding Changes to Customer Support Hours",
      greeting:
        "We would like to take this opportunity to express our sincere gratitude for your continued patronage.",
      why: "Following a rise in inquiries, we have reorganized ",
      nameFirst: "the Customer Support Center",
      whyEnd: ".",
      hoursHeading: "What is changing",
      fromBefore: "",
      from: "Commencing",
      fromAfter:
        " Wednesday, February 3, phone lines stay open one hour longer, and on Saturdays too.",
      saturday: "Not in operation",
      asksHeading: "Before you call",
      busy: "It is anticipated that wait times may be longer than usual during the first three days.",
      urgent: "If it’s urgent, you can reach ",
      nameSecond: "the Customer Support Center",
      urgentEnd: " by chat.",
      contract:
        "Should you wish to amend your contract, kindly submit your request by Friday, January 29.",
      detour:
        "For reasons of space, a detailed account of the circumstances leading to this reorganization has been omitted from the present notice.",
      sorry:
        "We kept many of you waiting on the phone in December, and everyone on the team feels terrible about it.",
      reply: "",
      closing:
        "We remain at your disposal and look forward to continuing to serve you.",
    },
    table: "Phone hours",
    day: "Day",
    until: "Until Feb 2",
    since: "From Feb 3",
    weekdays: "Mon–Fri",
    weekdaysUntil: "9 AM–6 PM",
    weekdaysSince: "9 AM–7 PM",
    saturdays: "Saturday",
    saturdaysSince: "10 AM–5 PM",
    sundays: "Sunday",
    closed: "Closed",
    changes: {
      title: {
        label: "Title",
        after: "We’re now open longer",
        reason: "The subject line alone now says what changes.",
        again: "You can now call us on Saturdays",
      },
      greeting: {
        label: "Opening line",
        after: "Thank you for being with us.",
        reason: "Says the same thing in everyday words.",
        again: "Thanks for being a customer.",
      },
      name: {
        label: "Name of the team (2 places)",
        after: "our support team",
        reason: "Matches the name on the help pages.",
      },
      from: {
        label: "“Commencing” to “From”",
        after: "From",
        reason: "Closer to how people talk.",
      },
      saturday: {
        label: "Table: Saturday",
        after: "Closed",
        reason: "Same wording as the Sunday row below.",
      },
      detour: {
        label: "Paragraph on the background",
        after: "",
        reason:
          "It only says that something is left out, so nobody will miss it.",
      },
      sorry: {
        label: "Apology for December",
        after: "We’re sorry for the long waits in December.",
        reason: "If you want it shorter, this keeps the apology.",
        again: "Sorry about the long waits in December.",
      },
      reply: {
        label: "Where to ask",
        after:
          "Any questions? Just reply to this email and we’ll answer within one business day.",
        reason: "Tells readers what to do next.",
        again: "Any questions? Just reply to this email.",
      },
    },
    shorter: {
      busy: "Expect longer waits in the first three days.",
      contract: "To change your contract, write to us by Friday, January 29.",
      closing: "We look forward to hearing from you.",
    },
    wish: "Make it shorter and friendlier",
    steps: [
      "Read the whole notice",
      "Checked the tone of two earlier notices",
      "Put together 8 changes",
    ],
    running: "Reading the notice",
    ran: "Changes are ready",
    answer:
      "I suggest 8 changes: plainer wording throughout, and one paragraph gone that nobody will miss.",
    chat: "Agent",
    askAgent: "Ask the agent",
    close: "Close",
    placeholder: "What should change?",
    onlyHere: "Select a passage in the text and I’ll rewrite just that.",
    short: "Shorter",
    soft: "Friendlier",
    how: "What should change?",
    passage: "Passage you selected",
    asked: (passage: string, how: string) => `“${passage}” – ${how}`,
    rewritten: "Done. Have a look at it in the text.",
    rewrittenReason: "Only the passage you selected has changed.",
    asItIs:
      "This is already short. Cutting more would change what it says, so I left it.",
    open: (count: number) =>
      count === 1 ? "1 suggestion" : `${count} suggestions`,
    apart: (count: number) =>
      count === 1
        ? "The sentence you wrote yourself is untouched."
        : `The ${count} sentences you wrote yourself are untouched.`,
    leaveAll: "Keep all as is",
    done: (taken: number, left: number) =>
      left === 0
        ? `${taken} ${taken === 1 ? "change" : "changes"} made.`
        : `${taken} ${taken === 1 ? "change" : "changes"} made, ${left} left as it was.`,
    unchanged: "The text is as it was.",
    back: "Go back to the version before",
    wentBack: "The notice is back to how it was before.",
    versions: "Versions",
    original: "Before the changes",
    revised: "Shorter and friendlier",
    returned: "Back to before",
    looking: "You are looking at an earlier version",
    toLatest: "Back to latest",
    bringBack: "Restore this version",
  },
});

type PieceId =
  | "title"
  | "greeting"
  | "why"
  | "nameFirst"
  | "whyEnd"
  | "hoursHeading"
  | "fromBefore"
  | "from"
  | "fromAfter"
  | "saturday"
  | "asksHeading"
  | "busy"
  | "urgent"
  | "nameSecond"
  | "urgentEnd"
  | "contract"
  | "detour"
  | "sorry"
  | "reply"
  | "closing";

type Words = Readonly<Record<PieceId, string>>;

interface Change {
  readonly id: string;
  readonly pieces: readonly PieceId[];
  readonly unit: ChangeUnit;
  readonly label: string;
  readonly before: string;
  readonly after: string;
  readonly reason: string;
  readonly again?: string | undefined;
  readonly own: boolean;
  readonly state: "open" | "taken" | "left";
  readonly working?: boolean;
}

interface Work {
  readonly words: Words;
  readonly changes: readonly Change[];
}

type Entry = { readonly id: string } & (
  | { readonly kind: "user"; readonly text: string }
  | { readonly kind: "agent"; readonly text: string }
  | { readonly kind: "run" | "answer" | "done" }
);

interface Version {
  readonly id: string;
  readonly name: string;
  readonly at: number;
  readonly byAgent: boolean;
  readonly work: Work;
}

const plan = [
  { id: "title", pieces: ["title"], unit: "heading" },
  { id: "greeting", pieces: ["greeting"], unit: "sentence" },
  { id: "name", pieces: ["nameFirst", "nameSecond"], unit: "word" },
  { id: "from", pieces: ["from"], unit: "word" },
  { id: "saturday", pieces: ["saturday"], unit: "value" },
  { id: "detour", pieces: ["detour"], unit: "paragraph" },
  { id: "sorry", pieces: ["sorry"], unit: "sentence" },
  { id: "reply", pieces: ["reply"], unit: "paragraph" },
] as const;

const whole: CSSProperties = { whiteSpace: "nowrap" };

const order: readonly PieceId[] = [
  "title",
  "greeting",
  "nameFirst",
  "from",
  "saturday",
  "busy",
  "contract",
  "detour",
  "sorry",
  "reply",
  "closing",
];

const wait = (ms: number) => new Promise((done) => setTimeout(done, ms));

const isOpen = ({ state }: Change) => state === "open";
const placeOf = ({ pieces }: Change) => order.indexOf(pieces[0] ?? "closing");

interface PieceProps {
  readonly id: PieceId;
  readonly text: string;
}

// The browser writes into it while somebody types, so it is only touched when the text comes from elsewhere.
function Piece({ id, text }: PieceProps) {
  const [first] = useState(text);
  const element = useRef<HTMLSpanElement>(null);
  useLayoutEffect(() => {
    if (element.current !== null && element.current.textContent !== text)
      element.current.textContent = text;
  }, [text]);
  return (
    <span ref={element} data-piece={id}>
      {first}
    </span>
  );
}

interface PassageProps {
  readonly as: "h1" | "h2" | "p" | "li";
  readonly locked: boolean;
  readonly onWrite: (words: Partial<Words>) => void;
  readonly children: ReactNode;
}

function Passage({ as: Tag, locked, onWrite, children }: PassageProps) {
  const [edition, setEdition] = useState(0);
  const ids = useRef<readonly string[]>([]);
  const idsIn = (element: HTMLElement) =>
    [...element.querySelectorAll<HTMLElement>("[data-piece]")].map(
      ({ dataset }) => dataset["piece"] ?? "",
    );
  return (
    <Tag
      key={edition}
      contentEditable={locked ? undefined : "plaintext-only"}
      suppressContentEditableWarning
      spellCheck={false}
      style={{ outline: "none", whiteSpace: "pre-wrap" }}
      onFocus={({ currentTarget }) => {
        ids.current = idsIn(currentTarget);
      }}
      onInput={({ currentTarget }: FormEvent<HTMLElement>) => {
        const left = idsIn(currentTarget);
        onWrite(
          Object.fromEntries(
            ids.current.map((id) => [
              id,
              currentTarget.querySelector(`[data-piece="${id}"]`)
                ?.textContent ?? "",
            ]),
          ),
        );
        if (left.length < ids.current.length) setEdition(edition + 1);
      }}
    >
      {children}
    </Tag>
  );
}

const ownAtFirst = ["sorry"];

// With `reviewed` the agent is through already, and its changes wait for a decision.
function Writing({ reviewed = false }: { readonly reviewed?: boolean }) {
  const t = useTexts(texts);
  const isPhone = useNarrow(720);
  const proposed = (
    { id, pieces, unit }: (typeof plan)[number],
    words: Words,
    written: readonly string[],
  ): Change => {
    const planned = t.changes[id];
    return {
      id,
      pieces,
      unit,
      before: words[pieces[0]],
      label: planned.label,
      after: planned.after,
      reason: planned.reason,
      again: "again" in planned ? planned.again : undefined,
      own: pieces.some((piece) => written.includes(piece)),
      state: "open",
    };
  };
  const [work, setWork] = useState<Work>(() => ({
    words: t.words,
    changes: reviewed
      ? plan.map((place) => proposed(place, t.words, ownAtFirst))
      : [],
  }));
  const [past, setPast] = useState<readonly Work[]>([]);
  const [settled, setSettled] = useState<readonly string[]>([]);
  const [written, setWritten] = useState<readonly string[]>(ownAtFirst);
  const [current, setCurrent] = useState<string | undefined>(
    reviewed ? "greeting" : undefined,
  );
  const [lit, setLit] = useState<string>();
  const [entries, setEntries] = useState<readonly Entry[]>(
    reviewed
      ? [
          { id: "wish", kind: "user", text: t.wish },
          { id: "run", kind: "run" },
          { id: "answer", kind: "answer" },
        ]
      : [],
  );
  const [wish, setWish] = useState(reviewed ? "" : t.wish);
  const [step, setStep] = useState<number | undefined>(
    reviewed ? t.steps.length : undefined,
  );
  const [versions, setVersions] = useState<readonly Version[]>(() =>
    reviewed
      ? [
          {
            id: "original",
            name: t.original,
            at: Date.now(),
            byAgent: false,
            work: { words: t.words, changes: [] },
          },
        ]
      : [],
  );
  const [shown, setShown] = useState<string>();
  const [chatIsOpen, setChatIsOpen] = useState(false);
  const [marked, setMarked] = useState<Range>();
  const [how, setHow] = useState("");
  const paper = useRef<HTMLDivElement>(null);
  const text = useRef<HTMLDivElement>(null);
  const now = useRef(work);
  useEffect(() => {
    now.current = work;
  }, [work]);
  useRoundSelection(paper, { held: marked !== undefined });
  useEffect(() => {
    if (settled.length === 0) return undefined;
    const timer = window.setTimeout(() => setSettled([]), 1000);
    return () => window.clearTimeout(timer);
  }, [settled]);

  const old = versions.find(({ id }) => id === shown && id !== versions[0]?.id);
  const { words, changes } = old?.work ?? work;
  const open = work.changes
    .filter(isOpen)
    .toSorted((one, other) => placeOf(one) - placeOf(other));
  const ready = open.filter(({ working }) => !working);
  const isRunning = step !== undefined && step < t.steps.length;

  const say = (entry: Entry) => setEntries((all) => [...all, entry]);
  const keep = (name: string, byAgent: boolean, next: Work) =>
    setVersions((all) => [
      {
        id: crypto.randomUUID(),
        name,
        at: Date.now(),
        byAgent,
        work: { words: next.words, changes: [] },
      },
      ...all,
    ]);

  const write = (next: Partial<Words>) => {
    setWork((before) => ({ ...before, words: { ...before.words, ...next } }));
    setWritten((all) => [
      ...new Set([
        ...all,
        ...Object.entries(next).flatMap(([id, text]) =>
          text === now.current.words[id as PieceId] ? [] : id,
        ),
      ]),
    ]);
  };

  // What an app asks its server for.
  const run = async () => {
    say({ id: "run", kind: "run" });
    if (versions.length === 0) keep(t.original, false, now.current);
    for (const [index] of t.steps.entries()) {
      setStep(index);
      await wait(1100);
    }
    for (const place of plan) {
      const change = proposed(place, now.current.words, written);
      setWork((work) => ({
        ...work,
        changes: [...work.changes.filter(({ id }) => id !== change.id), change],
      }));
      await wait(110);
    }
    setStep(t.steps.length);
    say({ id: "answer", kind: "answer" });
  };

  // The button that was pressed is gone with what it did, and the keys go on from the text.
  const goToText = () => {
    if (!chatIsOpen) text.current?.focus({ preventScroll: true });
  };
  const settle = (
    ids: readonly string[],
    state: "taken" | "left",
    edited?: string,
  ) => {
    const before = now.current;
    const decided = before.changes.map((change) =>
      ids.includes(change.id)
        ? { ...change, after: edited ?? change.after, state }
        : change,
    );
    const next: Work = {
      words: {
        ...before.words,
        ...Object.fromEntries(
          decided
            .filter(({ id, state }) => ids.includes(id) && state === "taken")
            .flatMap(({ pieces, after }) =>
              pieces.map((piece) => [piece, after]),
            ),
        ),
      },
      changes: decided,
    };
    setPast([...past, before]);
    setWork(next);
    setSettled(ids);
    if (ids.length > 1) goToText();
    const at = ready.findIndex(({ id }) => id === current);
    const left = [...ready.slice(at + 1), ...ready.slice(0, at + 1)].filter(
      ({ id }) => !ids.includes(id),
    );
    setCurrent(
      current === undefined || ids.length > 1 ? undefined : left[0]?.id,
    );
    const isDone = left.every(({ own }) => own && ids.length > 1);
    if (isDone) {
      setEntries((all) => [
        ...all.filter(({ kind }) => kind !== "done"),
        { id: crypto.randomUUID(), kind: "done" },
      ]);
      const last = versions[0]?.work.words;
      if (Object.values(next.words).join() !== Object.values(last ?? {}).join())
        keep(t.revised, true, next);
    }
  };

  const reopen = (id: string) => {
    const change = work.changes.find((each) => each.id === id);
    if (change === undefined) return;
    setPast([...past, work]);
    setWork({
      words: {
        ...work.words,
        ...Object.fromEntries(
          change.pieces.map((piece) => [piece, change.before]),
        ),
      },
      changes: work.changes.map((each) =>
        each.id === id ? { ...each, state: "open" } : each,
      ),
    });
    setEntries((all) => all.filter(({ kind }) => kind !== "done"));
    setCurrent(id);
    goToText();
  };
  const undo = () => {
    const before = past.at(-1);
    if (before === undefined) return;
    const back = before.changes.find(
      ({ id, state }) =>
        state === "open" &&
        work.changes.some((each) => each.id === id && !isOpen(each)),
    );
    setPast(past.slice(0, -1));
    setWork(before);
    setEntries((all) => all.filter(({ kind }) => kind !== "done"));
    setCurrent(back?.id);
  };
  const returnTo = (version: Version | undefined) => {
    if (version === undefined) return;
    setPast([...past, work]);
    setWork(version.work);
    setCurrent(undefined);
    setShown(undefined);
    goToText();
    keep(t.returned, false, version.work);
    setEntries((all) => [
      ...all.filter(({ kind }) => kind !== "done"),
      { id: crypto.randomUUID(), kind: "agent", text: t.wentBack },
    ]);
  };

  const askAgain = async (change: Change) => {
    const { id, again } = change;
    const put = (next: Partial<Change>) =>
      setWork((work) => ({
        ...work,
        changes: work.changes.map((each) =>
          each.id === id ? { ...each, ...next } : each,
        ),
      }));
    setCurrent(undefined);
    put({ working: true });
    await wait(1500);
    put({ working: false, after: again ?? change.after, again: undefined });
    setCurrent(id);
  };

  const askFor = async (wanted: string) => {
    const range = marked;
    setMarked(undefined);
    setHow("");
    const piece = [
      ...(paper.current?.querySelectorAll<HTMLElement>("[data-piece]") ?? []),
    ].find((each) => range?.intersectsNode(each))?.dataset["piece"] as
      PieceId | undefined;
    if (piece === undefined) return;
    const before = now.current.words[piece];
    say({
      id: crypto.randomUUID(),
      kind: "user",
      text: t.asked(before.trim(), wanted),
    });
    const id = `passage-${piece}`;
    const change: Change = {
      id,
      pieces: [piece],
      unit: "sentence",
      label: t.passage,
      before,
      after: before,
      reason: t.rewrittenReason,
      own: false,
      state: "open",
      working: true,
    };
    setWork((work) => ({
      ...work,
      changes: [...work.changes.filter((each) => each.id !== id), change],
    }));
    await wait(1600);
    const shorter: Partial<Words> = t.shorter;
    const after = shorter[piece];
    const isNew = after !== undefined && after !== before;
    setWork((work) => ({
      ...work,
      changes: isNew
        ? work.changes.map((each) =>
            each.id === id ? { ...each, after, working: false } : each,
          )
        : work.changes.filter((each) => each.id !== id),
    }));
    if (isNew) setCurrent(id);
    say({
      id: crypto.randomUUID(),
      kind: "agent",
      text: isNew ? t.rewritten : t.asItIs,
    });
  };

  const noteSelection = () => {
    const selection = document.getSelection();
    const range =
      selection !== null && selection.rangeCount > 0
        ? selection.getRangeAt(0)
        : undefined;
    const isIn =
      range !== undefined &&
      !range.collapsed &&
      old === undefined &&
      paper.current?.contains(range.commonAncestorContainer) === true &&
      range.toString().trim() !== "";
    setMarked(isIn ? range.cloneRange() : undefined);
  };

  const goTo = (id: string) => {
    setShown(undefined);
    setChatIsOpen(false);
    setCurrent(id);
  };
  const stepBy = (by: 1 | -1) => {
    const at = ready.findIndex(({ id }) => id === current);
    const from = at === -1 && by === -1 ? 0 : at;
    const next = ready[(from + by + ready.length) % ready.length];
    if (next !== undefined) setCurrent(next.id);
  };
  const send = (text: string) => {
    setWish("");
    say({ id: crypto.randomUUID(), kind: "user", text });
    if (step === undefined) void run();
    else say({ id: crypto.randomUUID(), kind: "agent", text: t.onlyHere });
  };

  const piece = (id: PieceId) => {
    const change = changes.find(
      (each) =>
        each.pieces.includes(id) && (isOpen(each) || settled.includes(each.id)),
    );
    if (change === undefined)
      return <Piece key={id} id={id} text={words[id]} />;
    return (
      <ProposedChange
        key={id}
        id={change.id}
        before={change.before}
        after={change.after}
        unit={change.unit}
        reason={change.reason}
        own={change.own}
        state={change.state}
        working={change.working ?? false}
        editable={change.unit !== "value"}
        onTake={(edited) => settle([change.id], "taken", edited)}
        onLeave={() => settle([change.id], "left")}
        {...(change.again !== undefined && {
          onAskAgain: () => void askAgain(change),
        })}
      />
    );
  };
  const isThere = (id: PieceId) =>
    words[id] !== "" ||
    changes.some((each) => each.pieces.includes(id) && isOpen(each));
  const passage = { locked: old !== undefined, onWrite: write } as const;

  const letters = Object.values(words).join(" ");
  const count = t.byWords
    ? letters.split(/\s+/).filter(Boolean).length
    : letters.replaceAll(/\s/g, "").length;

  const taken = work.changes.filter(({ state }) => state === "taken").length;
  const left = work.changes.filter(({ state }) => state === "left").length;

  const untouched = open.filter(({ own }) => own).length;

  const chat = (
    <ChatThread
      label={t.chat}
      style={{ height: "100%" }}
      streaming={isRunning}
      footer={
        <Composer
          value={wish}
          onValueChange={setWish}
          placeholder={t.placeholder}
          maxRows={4}
          working={isRunning}
          onSend={send}
        />
      }
    >
      {entries.map((entry) => (
        <ChatThreadItem
          key={entry.id}
          message={entry.id}
          startsTurn={entry.kind === "user"}
        >
          {entry.kind === "run" ? (
            <AgentSteps
              runningLabel={t.running}
              doneLabel={t.ran}
              steps={t.steps.slice(0, (step ?? 0) + 1).map((text, index) => ({
                id: text,
                text,
                state: index === step ? "running" : "done",
              }))}
            />
          ) : entry.kind === "answer" ? (
            <Message from="agent">
              <MessageContent>{t.answer}</MessageContent>
              <ChangeList
                aria-label={t.wish}
                changes={work.changes
                  .toSorted((one, other) => placeOf(one) - placeOf(other))
                  .map(({ id, label, before, after, state, own }) => ({
                    id,
                    label,
                    state,
                    own,
                    kind:
                      before === "" ? "new" : after === "" ? "gone" : "both",
                  }))}
                current={current}
                lit={lit}
                onPlace={goTo}
                onPoint={setLit}
                onUndo={reopen}
              />
            </Message>
          ) : entry.kind === "done" ? (
            <Message from="agent">
              <MessageContent>
                {taken === 0 ? t.unchanged : t.done(taken, left)}
                {untouched > 0 && t.gap}
                {untouched > 0 && t.apart(untouched)}
              </MessageContent>
              {taken > 0 && (
                <div>
                  <Button
                    tone="secondary"
                    size="small"
                    leading={<Icon icon={Undo2} />}
                    onClick={() => returnTo(versions.at(-1))}
                  >
                    {t.back}
                  </Button>
                </div>
              )}
            </Message>
          ) : entry.kind === "user" || entry.kind === "agent" ? (
            <Message from={entry.kind}>
              <MessageContent>{entry.text}</MessageContent>
            </Message>
          ) : null}
        </ChatThreadItem>
      ))}
    </ChatThread>
  );

  const mode = old !== undefined ? "old" : ready.length > 0 ? "open" : "calm";
  const foot = {
    old: (
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: "var(--group-gap)",
          height: 40,
        }}
      >
        <span
          style={{
            flex: 1,
            color: "var(--color-text-2)",
            fontSize: "var(--text-note)",
          }}
        >
          {t.looking}
        </span>
        <Button tone="quiet" onClick={() => setShown(undefined)}>
          {t.toLatest}
        </Button>
        <Button tone="primary" onClick={() => returnTo(old)}>
          {t.bringBack}
        </Button>
      </div>
    ),
    open: (
      <ChangeSummary
        form="bar"
        showsKeys
        title={t.open(ready.length)}
        places={ready}
        current={current}
        onCurrentChange={setCurrent}
        leaveAllLabel={t.leaveAll}
        onLeaveAll={() =>
          settle(
            ready.map(({ id }) => id),
            "left",
          )
        }
        onTakeAll={
          ready.every(({ own }) => own)
            ? undefined
            : () =>
                settle(
                  ready.filter(({ own }) => !own).map(({ id }) => id),
                  "taken",
                )
        }
        style={{ minHeight: 40 }}
      />
    ),
    calm: (
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          height: 40,
          color: "var(--color-text-2)",
          fontSize: "var(--text-note)",
        }}
      >
        <TextMorph text={t.count(count)} />
        {isPhone && (
          <Button
            tone="secondary"
            leading={<Icon icon={AgentIcon} />}
            onClick={() => setChatIsOpen(true)}
          >
            {t.askAgent}
          </Button>
        )}
      </div>
    ),
  }[mode];

  const desk = (
    <div style={{ display: "flex", flexDirection: "column", height: "100%" }}>
      <ScrollArea style={{ flex: 1, minHeight: 0 }}>
        <div
          style={{
            maxWidth: 560,
            margin: "0 auto",
            padding: isPhone
              ? "var(--space-10) var(--space-8) var(--space-16) 40px"
              : "var(--space-16) 48px 64px",
          }}
        >
          <ProposedChanges
            ref={text}
            showsKeys
            current={current}
            onCurrentChange={setCurrent}
            lit={lit}
            onPoint={setLit}
          >
            <Prose
              ref={paper}
              onPointerUp={noteSelection}
              onKeyUp={({ shiftKey }) => shiftKey && noteSelection()}
            >
              <Passage as="h1" {...passage}>
                {piece("title")}
              </Passage>
              <Passage as="p" {...passage}>
                {piece("greeting")}
                {t.gap}
                {piece("why")}
                {piece("nameFirst")}
                {piece("whyEnd")}
              </Passage>
              <Passage as="h2" {...passage}>
                {piece("hoursHeading")}
              </Passage>
              <Passage as="p" {...passage}>
                {piece("fromBefore")}
                {piece("from")}
                {piece("fromAfter")}
              </Passage>
              <table
                aria-label={t.table}
                style={isPhone ? { fontSize: "var(--text-note)" } : undefined}
              >
                <thead>
                  <tr>
                    <th scope="col">{t.day}</th>
                    <th scope="col">{t.until}</th>
                    <th scope="col">{t.since}</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <th scope="row" style={whole}>
                      {t.weekdays}
                    </th>
                    <td style={whole}>{t.weekdaysUntil}</td>
                    <td style={whole}>{t.weekdaysSince}</td>
                  </tr>
                  <tr>
                    <th scope="row" style={whole}>
                      {t.saturdays}
                    </th>
                    <td>{piece("saturday")}</td>
                    <td style={whole}>{t.saturdaysSince}</td>
                  </tr>
                  <ChangeSlot of="saturday" colSpan={3} />
                  <tr>
                    <th scope="row" style={whole}>
                      {t.sundays}
                    </th>
                    <td>{t.closed}</td>
                    <td>{t.closed}</td>
                  </tr>
                </tbody>
              </table>
              <Passage as="h2" {...passage}>
                {piece("asksHeading")}
              </Passage>
              <ul>
                <Passage as="li" {...passage}>
                  {piece("busy")}
                </Passage>
                <Passage as="li" {...passage}>
                  {piece("urgent")}
                  {piece("nameSecond")}
                  {piece("urgentEnd")}
                </Passage>
                <Passage as="li" {...passage}>
                  {piece("contract")}
                </Passage>
              </ul>
              {isThere("detour") && (
                <Passage as="p" {...passage}>
                  {piece("detour")}
                </Passage>
              )}
              <Passage as="p" {...passage}>
                {piece("sorry")}
              </Passage>
              {isThere("reply") && (
                <Passage as="p" {...passage}>
                  {piece("reply")}
                </Passage>
              )}
              <Passage as="p" {...passage}>
                {piece("closing")}
              </Passage>
            </Prose>
          </ProposedChanges>
        </div>
      </ScrollArea>
      <div
        style={{
          padding: "var(--space-5) var(--space-8)",
          borderBlockStart: "1px solid var(--color-border)",
        }}
      >
        <ContentTransition value={mode}>{foot}</ContentTransition>
      </div>
    </div>
  );

  return (
    <div
      style={{ height: "100dvh" }}
      onKeyDown={changeKeys({
        onNext: () => stepBy(1),
        onPrevious: () => stepBy(-1),
        onTake: () => {
          if (current !== undefined) settle([current], "taken");
        },
        onLeave: () => {
          if (current !== undefined) settle([current], "left");
        },
        onUndo: undo,
      })}
    >
      <Page
        style={{ "--surface-color": "var(--color-surface)" } as CSSProperties}
      >
        <PageHeader>
          <PageTitle title={t.file} />
          <PageHeaderActions>
            {versions.length > 1 && (
              <Popover>
                <PopoverTrigger
                  render={
                    isPhone ? (
                      <IconButton label={t.versions}>
                        <Icon icon={History} />
                      </IconButton>
                    ) : (
                      <Button tone="quiet" leading={<Icon icon={History} />}>
                        {t.versions}
                      </Button>
                    )
                  }
                />
                <PopoverContent padded align="end">
                  <PopoverTitle>{t.versions}</PopoverTitle>
                  <VersionList
                    versions={versions}
                    {...(shown !== undefined && { shown })}
                    onShow={setShown}
                    onReturn={(id) =>
                      returnTo(versions.find((each) => each.id === id))
                    }
                  />
                </PopoverContent>
              </Popover>
            )}
            {isPhone && (
              <IconButton
                label={t.chat}
                tooltipAlign="end"
                onClick={() => setChatIsOpen(true)}
              >
                <Icon icon={MessagesSquare} />
              </IconButton>
            )}
          </PageHeaderActions>
        </PageHeader>
        {isPhone ? (
          <>
            <div style={{ flex: 1, minHeight: 0 }}>{desk}</div>
            <Drawer
              side="bottom"
              open={chatIsOpen}
              onOpenChange={setChatIsOpen}
            >
              <DrawerContent style={{ height: "min(620px, 88dvh)" }}>
                <DrawerHeader>
                  <DrawerTitle>{t.chat}</DrawerTitle>
                  <DrawerClose label={t.close} />
                </DrawerHeader>
                <div style={{ flex: 1, minHeight: 0 }}>{chat}</div>
              </DrawerContent>
            </Drawer>
          </>
        ) : (
          <ResizablePanelGroup style={{ flex: 1, minHeight: 0 }}>
            <ResizablePanel minSize={440} style={{ height: "100%" }}>
              {desk}
            </ResizablePanel>
            <ResizableHandle />
            <ResizablePanel
              defaultSize={340}
              minSize={280}
              maxSize={440}
              style={{ height: "100%" }}
            >
              {chat}
            </ResizablePanel>
          </ResizablePanelGroup>
        )}
      </Page>
      <Popover
        open={marked !== undefined}
        onOpenChange={(isOpen) => {
          if (!isOpen) setMarked(undefined);
        }}
      >
        <PopoverContent
          anchor={() =>
            marked === undefined
              ? null
              : {
                  getBoundingClientRect: () => marked.getBoundingClientRect(),
                  getClientRects: () => marked.getClientRects(),
                  contextElement: paper.current ?? undefined,
                }
          }
          aria-label={t.passage}
          side="top"
          sideOffset={8}
        >
          <div
            style={{
              display: "flex",
              flexWrap: "wrap",
              alignItems: "center",
              gap: "var(--control-gap)",
            }}
          >
            <Button
              tone="plain"
              size="small"
              leading={<Icon icon={AgentIcon} />}
              onClick={() => void askFor(t.short)}
            >
              {t.short}
            </Button>
            <Button
              tone="plain"
              size="small"
              onClick={() => void askFor(t.soft)}
            >
              {t.soft}
            </Button>
            <Input
              size="small"
              aria-label={t.how}
              placeholder={t.how}
              value={how}
              onValueChange={setHow}
              onEnter={() => {
                if (how.trim() !== "") void askFor(how.trim());
              }}
              style={{ width: 200 }}
            />
          </div>
        </PopoverContent>
      </Popover>
    </div>
  );
}

function Reviewing() {
  return <Writing reviewed />;
}

export default function WritingWithAgentDemo() {
  const t = useTexts(texts);
  return (
    <Examples>
      <Example title={t.example} flush of={Writing} />
      <Example title={t.exampleReviewing} flush of={Reviewing} />
    </Examples>
  );
}
