var e={texts:{example:`把通知改得更短、更親切`,exampleReviewing:`逐條檢視修改建議`,file:`服務時間調整通知`,gap:``,byWords:!1,count:e=>`全文 ${e} 字`,words:{title:`關於調整客戶服務受理時間之通知`,greeting:`承蒙各位客戶長期以來之支持與愛護，謹此致上誠摯謝意。`,why:`為因應詢問量增加，我們近期調整了`,nameFirst:`客戶服務支援中心`,whyEnd:`的運作方式。`,hoursHeading:`調整內容`,fromBefore:``,from:`茲訂於`,fromAfter:` 2 月 3 日（三）起，受理時間延長一小時，週六也可來電洽詢。`,saturday:`暫不提供受理服務`,asksHeading:`貼心提醒`,busy:`調整後的前三天，預期電話線路將較為忙碌。`,urgent:`如有急事，請透過線上文字客服聯絡`,nameSecond:`客戶服務支援中心`,urgentEnd:`。`,contract:`如需變更合約內容，請於 1 月 29 日（五）前提出申請。`,detour:`另，有關本次調整之詳細緣由，因篇幅所限，恕不於本通知中逐一說明。`,sorry:`年底讓大家在電話中久候，我們全體客服人員都感到非常抱歉。`,reply:``,closing:`今後仍盼各位客戶一如既往給予支持與指教。`},table:`服務時間`,day:`日期`,until:`2 月 2 日前`,since:`2 月 3 日起`,weekdays:`週一至週五`,weekdaysUntil:`9:00–18:00`,weekdaysSince:`9:00–19:00`,saturdays:`週六`,saturdaysSince:`10:00–17:00`,sundays:`週日及國定假日`,closed:`休息`,changes:{title:{label:`標題`,after:`客服時間延長了`,reason:`只看標題就知道改了什麼。`,again:`週六也能打電話找客服了`},greeting:{label:`開頭的問候`,after:`謝謝您一直以來的支持。`,reason:`把客套話換成平常說的話。`,again:`謝謝您的支持。`},name:{label:`客服的稱呼（2 處）`,after:`客服團隊`,reason:`和官網上的稱呼一致。`},from:{label:`「茲訂於」改成「從」`,after:`從`,reason:`更接近口語。`},saturday:{label:`表格：週六那一格`,after:`休息`,reason:`和下一列「週日及國定假日」的寫法統一。`},detour:{label:`說明緣由的段落`,after:``,reason:`這一段只說了「不說明」，拿掉也不影響理解。`},sorry:{label:`年底的致歉`,after:`年底讓您在電話中久候，非常抱歉。`,reason:`如果想縮短，可以這樣寫。`,again:`年底讓您久等了，真的很抱歉。`},reply:{label:`聯絡方式`,after:`有任何疑問，直接回覆這封信就可以，我們會在一個工作天內答覆。`,reason:`讀完之後，就知道該問誰。`,again:`有任何疑問，直接回覆這封信就可以。`}},shorter:{busy:`調整後的前三天，電話可能比較難接通。`,contract:`如需變更合約，請在 1 月 29 日（五）前與我們聯絡。`,closing:`今後也請多多指教。`},wish:`改短一點，語氣親切一些`,steps:[`讀完整篇通知`,`參考了先前兩份通知的語氣`,`整理出 8 處修改建議`],running:`正在閱讀通知`,ran:`已讀完並整理好建議`,answer:`我提了 8 處修改建議：把生硬的說法改得自然，並拿掉一段可有可無的內容。`,chat:`Agent`,askAgent:`請 Agent 修改`,close:`關閉`,placeholder:`想怎麼改？`,onlyHere:`在內文中選取想改的地方，我就只改那一處。`,short:`更短`,soft:`更親切`,how:`想怎麼改？`,passage:`選取內容的改寫`,asked:(e,t)=>`把「${e}」改得${t}`,rewritten:`改好了，請在內文中確認。`,rewrittenReason:`只改了您選取的地方。`,asItIs:`這裡已經很短了，再刪意思就會改變，所以保留原樣。`,open:e=>`${e} 則建議`,apart:e=>`您親手寫的 ${e} 句沒有更動。`,leaveAll:`全部保留原樣`,done:(e,t)=>t===0?`已採用 ${e} 處修改。`:`已採用 ${e} 處修改，${t} 處保留原樣。`,unchanged:`內文保持原樣。`,back:`還原成修改前的版本`,wentBack:`已還原成修改前的版本。`,versions:`版本紀錄`,original:`修改前`,revised:`更短、更親切`,returned:`還原成修改前`,looking:`正在檢視先前的版本`,toLatest:`回到最新版本`,bringBack:`還原這一版`},code:{writing:`import { History, MessagesSquare, Undo2 } from "lucide-react";
import {
  type CSSProperties,
  type FormEvent,
  type ReactNode,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
} from "react";
import { AgentIcon } from "./ui/agent-icons";
import { AgentSteps } from "./ui/agent-steps";
import { Button, IconButton } from "./ui/button";
import { ChatThread, ChatThreadItem } from "./ui/chat-thread";
import { Composer } from "./ui/composer";
import { ContentTransition } from "./ui/content-transition";
import {
  Drawer,
  DrawerClose,
  DrawerContent,
  DrawerHeader,
  DrawerTitle,
} from "./ui/drawer";
import { Icon } from "./ui/icon";
import { Input } from "./ui/input";
import { Message, MessageContent } from "./ui/message";
import { Page } from "./ui/page";
import { PageHeader, PageHeaderActions, PageTitle } from "./ui/page-header";
import {
  Popover,
  PopoverContent,
  PopoverTitle,
  PopoverTrigger,
} from "./ui/popover";
import { Prose } from "./ui/prose";
import { changeKeys, ChangeSlot, ProposedChanges } from "./ui/change-in-text";
import {
  ChangeList,
  ChangeSummary,
  type ChangeUnit,
  ProposedChange,
} from "./ui/proposed-change";
import {
  ResizableHandle,
  ResizablePanel,
  ResizablePanelGroup,
} from "./ui/resizable";
import { useRoundSelection } from "./ui/round-selection";
import { ScrollArea } from "./ui/scroll-area";
import { TextMorph } from "./ui/text-morph";
import { useNarrow } from "./ui/use-narrow";
import { VersionList } from "./ui/version-list";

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
              currentTarget.querySelector(\`[data-piece="\${id}"]\`)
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

export function Writing({ reviewed = false }: { readonly reviewed?: boolean }) {
  const isPhone = useNarrow(720);
  const proposed = (
    { id, pieces, unit }: (typeof plan)[number],
    words: Words,
    written: readonly string[],
  ): Change => {
    const planned = {
      title: {
        label: "標題",
        after: "客服時間延長了",
        reason: "只看標題就知道改了什麼。",
        again: "週六也能打電話找客服了",
      },
      greeting: {
        label: "開頭的問候",
        after: "謝謝您一直以來的支持。",
        reason: "把客套話換成平常說的話。",
        again: "謝謝您的支持。",
      },
      name: {
        label: "客服的稱呼（2 處）",
        after: "客服團隊",
        reason: "和官網上的稱呼一致。",
      },
      from: {
        label: "「茲訂於」改成「從」",
        after: "從",
        reason: "更接近口語。",
      },
      saturday: {
        label: "表格：週六那一格",
        after: "休息",
        reason: "和下一列「週日及國定假日」的寫法統一。",
      },
      detour: {
        label: "說明緣由的段落",
        after: "",
        reason: "這一段只說了「不說明」，拿掉也不影響理解。",
      },
      sorry: {
        label: "年底的致歉",
        after: "年底讓您在電話中久候，非常抱歉。",
        reason: "如果想縮短，可以這樣寫。",
        again: "年底讓您久等了，真的很抱歉。",
      },
      reply: {
        label: "聯絡方式",
        after: "有任何疑問，直接回覆這封信就可以，我們會在一個工作天內答覆。",
        reason: "讀完之後，就知道該問誰。",
        again: "有任何疑問，直接回覆這封信就可以。",
      },
    }[id];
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
    words: {
      title: "關於調整客戶服務受理時間之通知",
      greeting: "承蒙各位客戶長期以來之支持與愛護，謹此致上誠摯謝意。",
      why: "為因應詢問量增加，我們近期調整了",
      nameFirst: "客戶服務支援中心",
      whyEnd: "的運作方式。",
      hoursHeading: "調整內容",
      fromBefore: "",
      from: "茲訂於",
      fromAfter: " 2 月 3 日（三）起，受理時間延長一小時，週六也可來電洽詢。",
      saturday: "暫不提供受理服務",
      asksHeading: "貼心提醒",
      busy: "調整後的前三天，預期電話線路將較為忙碌。",
      urgent: "如有急事，請透過線上文字客服聯絡",
      nameSecond: "客戶服務支援中心",
      urgentEnd: "。",
      contract: "如需變更合約內容，請於 1 月 29 日（五）前提出申請。",
      detour:
        "另，有關本次調整之詳細緣由，因篇幅所限，恕不於本通知中逐一說明。",
      sorry: "年底讓大家在電話中久候，我們全體客服人員都感到非常抱歉。",
      reply: "",
      closing: "今後仍盼各位客戶一如既往給予支持與指教。",
    },
    changes: reviewed
      ? plan.map((place) =>
          proposed(
            place,
            {
              title: "關於調整客戶服務受理時間之通知",
              greeting: "承蒙各位客戶長期以來之支持與愛護，謹此致上誠摯謝意。",
              why: "為因應詢問量增加，我們近期調整了",
              nameFirst: "客戶服務支援中心",
              whyEnd: "的運作方式。",
              hoursHeading: "調整內容",
              fromBefore: "",
              from: "茲訂於",
              fromAfter:
                " 2 月 3 日（三）起，受理時間延長一小時，週六也可來電洽詢。",
              saturday: "暫不提供受理服務",
              asksHeading: "貼心提醒",
              busy: "調整後的前三天，預期電話線路將較為忙碌。",
              urgent: "如有急事，請透過線上文字客服聯絡",
              nameSecond: "客戶服務支援中心",
              urgentEnd: "。",
              contract: "如需變更合約內容，請於 1 月 29 日（五）前提出申請。",
              detour:
                "另，有關本次調整之詳細緣由，因篇幅所限，恕不於本通知中逐一說明。",
              sorry: "年底讓大家在電話中久候，我們全體客服人員都感到非常抱歉。",
              reply: "",
              closing: "今後仍盼各位客戶一如既往給予支持與指教。",
            },
            ownAtFirst,
          ),
        )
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
          { id: "wish", kind: "user", text: "改短一點，語氣親切一些" },
          { id: "run", kind: "run" },
          { id: "answer", kind: "answer" },
        ]
      : [],
  );
  const [wish, setWish] = useState(reviewed ? "" : "改短一點，語氣親切一些");
  const [step, setStep] = useState<number | undefined>(
    reviewed ? 3 : undefined,
  );
  const [versions, setVersions] = useState<readonly Version[]>(() =>
    reviewed
      ? [
          {
            id: "original",
            name: "修改前",
            at: Date.now(),
            byAgent: false,
            work: {
              words: {
                title: "關於調整客戶服務受理時間之通知",
                greeting:
                  "承蒙各位客戶長期以來之支持與愛護，謹此致上誠摯謝意。",
                why: "為因應詢問量增加，我們近期調整了",
                nameFirst: "客戶服務支援中心",
                whyEnd: "的運作方式。",
                hoursHeading: "調整內容",
                fromBefore: "",
                from: "茲訂於",
                fromAfter:
                  " 2 月 3 日（三）起，受理時間延長一小時，週六也可來電洽詢。",
                saturday: "暫不提供受理服務",
                asksHeading: "貼心提醒",
                busy: "調整後的前三天，預期電話線路將較為忙碌。",
                urgent: "如有急事，請透過線上文字客服聯絡",
                nameSecond: "客戶服務支援中心",
                urgentEnd: "。",
                contract: "如需變更合約內容，請於 1 月 29 日（五）前提出申請。",
                detour:
                  "另，有關本次調整之詳細緣由，因篇幅所限，恕不於本通知中逐一說明。",
                sorry:
                  "年底讓大家在電話中久候，我們全體客服人員都感到非常抱歉。",
                reply: "",
                closing: "今後仍盼各位客戶一如既往給予支持與指教。",
              },
              changes: [],
            },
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
  const isRunning = step !== undefined && step < 3;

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
    if (versions.length === 0) keep("修改前", false, now.current);
    for (const [index] of [
      "讀完整篇通知",
      "參考了先前兩份通知的語氣",
      "整理出 8 處修改建議",
    ].entries()) {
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
    setStep(3);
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
        keep("更短、更親切", true, next);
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
    keep("還原成修改前", false, version.work);
    setEntries((all) => [
      ...all.filter(({ kind }) => kind !== "done"),
      {
        id: crypto.randomUUID(),
        kind: "agent",
        text: "已還原成修改前的版本。",
      },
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
      text: \`把「\${before.trim()}」改得\${wanted}\`,
    });
    const id = \`passage-\${piece}\`;
    const change: Change = {
      id,
      pieces: [piece],
      unit: "sentence",
      label: "選取內容的改寫",
      before,
      after: before,
      reason: "只改了您選取的地方。",
      own: false,
      state: "open",
      working: true,
    };
    setWork((work) => ({
      ...work,
      changes: [...work.changes.filter((each) => each.id !== id), change],
    }));
    await wait(1600);
    const shorter: Partial<Words> = {
      busy: "調整後的前三天，電話可能比較難接通。",
      contract: "如需變更合約，請在 1 月 29 日（五）前與我們聯絡。",
      closing: "今後也請多多指教。",
    };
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
      text: isNew
        ? "改好了，請在內文中確認。"
        : "這裡已經很短了，再刪意思就會改變，所以保留原樣。",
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
    else
      say({
        id: crypto.randomUUID(),
        kind: "agent",
        text: "在內文中選取想改的地方，我就只改那一處。",
      });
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
  const count = letters.replaceAll(/\\s/g, "").length;

  const taken = work.changes.filter(({ state }) => state === "taken").length;
  const left = work.changes.filter(({ state }) => state === "left").length;

  const untouched = open.filter(({ own }) => own).length;

  const chat = (
    <ChatThread
      label="Agent"
      style={{ height: "100%" }}
      streaming={isRunning}
      footer={
        <Composer
          value={wish}
          onValueChange={setWish}
          placeholder="想怎麼改？"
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
              runningLabel="正在閱讀通知"
              doneLabel="已讀完並整理好建議"
              steps={[
                "讀完整篇通知",
                "參考了先前兩份通知的語氣",
                "整理出 8 處修改建議",
              ]
                .slice(0, (step ?? 0) + 1)
                .map((text, index) => ({
                  id: text,
                  text,
                  state: index === step ? "running" : "done",
                }))}
            />
          ) : entry.kind === "answer" ? (
            <Message from="agent">
              <MessageContent>
                我提了 8
                處修改建議：把生硬的說法改得自然，並拿掉一段可有可無的內容。
              </MessageContent>
              <ChangeList
                aria-label="改短一點，語氣親切一些"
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
                {taken === 0
                  ? "內文保持原樣。"
                  : left === 0
                    ? \`已採用 \${taken} 處修改。\`
                    : \`已採用 \${taken} 處修改，\${left} 處保留原樣。\`}
                {untouched > 0 && ""}
                {untouched > 0 && \`您親手寫的 \${untouched} 句沒有更動。\`}
              </MessageContent>
              {taken > 0 && (
                <div>
                  <Button
                    tone="secondary"
                    size="small"
                    leading={<Icon icon={Undo2} />}
                    onClick={() => returnTo(versions.at(-1))}
                  >
                    還原成修改前的版本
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
          正在檢視先前的版本
        </span>
        <Button tone="quiet" onClick={() => setShown(undefined)}>
          回到最新版本
        </Button>
        <Button tone="primary" onClick={() => returnTo(old)}>
          還原這一版
        </Button>
      </div>
    ),
    open: (
      <ChangeSummary
        form="bar"
        showsKeys
        title={\`\${ready.length} 則建議\`}
        places={ready}
        current={current}
        onCurrentChange={setCurrent}
        leaveAllLabel="全部保留原樣"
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
        <TextMorph text={\`全文 \${count} 字\`} />
        {isPhone && (
          <Button
            tone="secondary"
            leading={<Icon icon={AgentIcon} />}
            onClick={() => setChatIsOpen(true)}
          >
            請 Agent 修改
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
                aria-label="服務時間"
                style={isPhone ? { fontSize: "var(--text-note)" } : undefined}
              >
                <thead>
                  <tr>
                    <th scope="col">日期</th>
                    <th scope="col">2 月 2 日前</th>
                    <th scope="col">2 月 3 日起</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <th scope="row" style={whole}>
                      週一至週五
                    </th>
                    <td style={whole}>9:00–18:00</td>
                    <td style={whole}>9:00–19:00</td>
                  </tr>
                  <tr>
                    <th scope="row" style={whole}>
                      週六
                    </th>
                    <td>{piece("saturday")}</td>
                    <td style={whole}>10:00–17:00</td>
                  </tr>
                  <ChangeSlot of="saturday" colSpan={3} />
                  <tr>
                    <th scope="row" style={whole}>
                      週日及國定假日
                    </th>
                    <td>休息</td>
                    <td>休息</td>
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
          <PageTitle title="服務時間調整通知" />
          <PageHeaderActions>
            {versions.length > 1 && (
              <Popover>
                <PopoverTrigger
                  render={
                    isPhone ? (
                      <IconButton label="版本紀錄">
                        <Icon icon={History} />
                      </IconButton>
                    ) : (
                      <Button tone="quiet" leading={<Icon icon={History} />}>
                        版本紀錄
                      </Button>
                    )
                  }
                />
                <PopoverContent padded align="end">
                  <PopoverTitle>版本紀錄</PopoverTitle>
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
                label="Agent"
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
                  <DrawerTitle>Agent</DrawerTitle>
                  <DrawerClose label="關閉" />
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
          aria-label="選取內容的改寫"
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
              onClick={() => void askFor("更短")}
            >
              更短
            </Button>
            <Button
              tone="plain"
              size="small"
              onClick={() => void askFor("更親切")}
            >
              更親切
            </Button>
            <Input
              size="small"
              aria-label="想怎麼改？"
              placeholder="想怎麼改？"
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
}`,reviewing:`import { History, MessagesSquare, Undo2 } from "lucide-react";
import {
  type CSSProperties,
  type FormEvent,
  type ReactNode,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
} from "react";
import { AgentIcon } from "./ui/agent-icons";
import { AgentSteps } from "./ui/agent-steps";
import { Button, IconButton } from "./ui/button";
import { ChatThread, ChatThreadItem } from "./ui/chat-thread";
import { Composer } from "./ui/composer";
import { ContentTransition } from "./ui/content-transition";
import {
  Drawer,
  DrawerClose,
  DrawerContent,
  DrawerHeader,
  DrawerTitle,
} from "./ui/drawer";
import { Icon } from "./ui/icon";
import { Input } from "./ui/input";
import { Message, MessageContent } from "./ui/message";
import { Page } from "./ui/page";
import { PageHeader, PageHeaderActions, PageTitle } from "./ui/page-header";
import {
  Popover,
  PopoverContent,
  PopoverTitle,
  PopoverTrigger,
} from "./ui/popover";
import { Prose } from "./ui/prose";
import { changeKeys, ChangeSlot, ProposedChanges } from "./ui/change-in-text";
import {
  ChangeList,
  ChangeSummary,
  type ChangeUnit,
  ProposedChange,
} from "./ui/proposed-change";
import {
  ResizableHandle,
  ResizablePanel,
  ResizablePanelGroup,
} from "./ui/resizable";
import { useRoundSelection } from "./ui/round-selection";
import { ScrollArea } from "./ui/scroll-area";
import { TextMorph } from "./ui/text-morph";
import { useNarrow } from "./ui/use-narrow";
import { VersionList } from "./ui/version-list";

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
              currentTarget.querySelector(\`[data-piece="\${id}"]\`)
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

function Writing({ reviewed = false }: { readonly reviewed?: boolean }) {
  const isPhone = useNarrow(720);
  const proposed = (
    { id, pieces, unit }: (typeof plan)[number],
    words: Words,
    written: readonly string[],
  ): Change => {
    const planned = {
      title: {
        label: "標題",
        after: "客服時間延長了",
        reason: "只看標題就知道改了什麼。",
        again: "週六也能打電話找客服了",
      },
      greeting: {
        label: "開頭的問候",
        after: "謝謝您一直以來的支持。",
        reason: "把客套話換成平常說的話。",
        again: "謝謝您的支持。",
      },
      name: {
        label: "客服的稱呼（2 處）",
        after: "客服團隊",
        reason: "和官網上的稱呼一致。",
      },
      from: {
        label: "「茲訂於」改成「從」",
        after: "從",
        reason: "更接近口語。",
      },
      saturday: {
        label: "表格：週六那一格",
        after: "休息",
        reason: "和下一列「週日及國定假日」的寫法統一。",
      },
      detour: {
        label: "說明緣由的段落",
        after: "",
        reason: "這一段只說了「不說明」，拿掉也不影響理解。",
      },
      sorry: {
        label: "年底的致歉",
        after: "年底讓您在電話中久候，非常抱歉。",
        reason: "如果想縮短，可以這樣寫。",
        again: "年底讓您久等了，真的很抱歉。",
      },
      reply: {
        label: "聯絡方式",
        after: "有任何疑問，直接回覆這封信就可以，我們會在一個工作天內答覆。",
        reason: "讀完之後，就知道該問誰。",
        again: "有任何疑問，直接回覆這封信就可以。",
      },
    }[id];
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
    words: {
      title: "關於調整客戶服務受理時間之通知",
      greeting: "承蒙各位客戶長期以來之支持與愛護，謹此致上誠摯謝意。",
      why: "為因應詢問量增加，我們近期調整了",
      nameFirst: "客戶服務支援中心",
      whyEnd: "的運作方式。",
      hoursHeading: "調整內容",
      fromBefore: "",
      from: "茲訂於",
      fromAfter: " 2 月 3 日（三）起，受理時間延長一小時，週六也可來電洽詢。",
      saturday: "暫不提供受理服務",
      asksHeading: "貼心提醒",
      busy: "調整後的前三天，預期電話線路將較為忙碌。",
      urgent: "如有急事，請透過線上文字客服聯絡",
      nameSecond: "客戶服務支援中心",
      urgentEnd: "。",
      contract: "如需變更合約內容，請於 1 月 29 日（五）前提出申請。",
      detour:
        "另，有關本次調整之詳細緣由，因篇幅所限，恕不於本通知中逐一說明。",
      sorry: "年底讓大家在電話中久候，我們全體客服人員都感到非常抱歉。",
      reply: "",
      closing: "今後仍盼各位客戶一如既往給予支持與指教。",
    },
    changes: reviewed
      ? plan.map((place) =>
          proposed(
            place,
            {
              title: "關於調整客戶服務受理時間之通知",
              greeting: "承蒙各位客戶長期以來之支持與愛護，謹此致上誠摯謝意。",
              why: "為因應詢問量增加，我們近期調整了",
              nameFirst: "客戶服務支援中心",
              whyEnd: "的運作方式。",
              hoursHeading: "調整內容",
              fromBefore: "",
              from: "茲訂於",
              fromAfter:
                " 2 月 3 日（三）起，受理時間延長一小時，週六也可來電洽詢。",
              saturday: "暫不提供受理服務",
              asksHeading: "貼心提醒",
              busy: "調整後的前三天，預期電話線路將較為忙碌。",
              urgent: "如有急事，請透過線上文字客服聯絡",
              nameSecond: "客戶服務支援中心",
              urgentEnd: "。",
              contract: "如需變更合約內容，請於 1 月 29 日（五）前提出申請。",
              detour:
                "另，有關本次調整之詳細緣由，因篇幅所限，恕不於本通知中逐一說明。",
              sorry: "年底讓大家在電話中久候，我們全體客服人員都感到非常抱歉。",
              reply: "",
              closing: "今後仍盼各位客戶一如既往給予支持與指教。",
            },
            ownAtFirst,
          ),
        )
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
          { id: "wish", kind: "user", text: "改短一點，語氣親切一些" },
          { id: "run", kind: "run" },
          { id: "answer", kind: "answer" },
        ]
      : [],
  );
  const [wish, setWish] = useState(reviewed ? "" : "改短一點，語氣親切一些");
  const [step, setStep] = useState<number | undefined>(
    reviewed ? 3 : undefined,
  );
  const [versions, setVersions] = useState<readonly Version[]>(() =>
    reviewed
      ? [
          {
            id: "original",
            name: "修改前",
            at: Date.now(),
            byAgent: false,
            work: {
              words: {
                title: "關於調整客戶服務受理時間之通知",
                greeting:
                  "承蒙各位客戶長期以來之支持與愛護，謹此致上誠摯謝意。",
                why: "為因應詢問量增加，我們近期調整了",
                nameFirst: "客戶服務支援中心",
                whyEnd: "的運作方式。",
                hoursHeading: "調整內容",
                fromBefore: "",
                from: "茲訂於",
                fromAfter:
                  " 2 月 3 日（三）起，受理時間延長一小時，週六也可來電洽詢。",
                saturday: "暫不提供受理服務",
                asksHeading: "貼心提醒",
                busy: "調整後的前三天，預期電話線路將較為忙碌。",
                urgent: "如有急事，請透過線上文字客服聯絡",
                nameSecond: "客戶服務支援中心",
                urgentEnd: "。",
                contract: "如需變更合約內容，請於 1 月 29 日（五）前提出申請。",
                detour:
                  "另，有關本次調整之詳細緣由，因篇幅所限，恕不於本通知中逐一說明。",
                sorry:
                  "年底讓大家在電話中久候，我們全體客服人員都感到非常抱歉。",
                reply: "",
                closing: "今後仍盼各位客戶一如既往給予支持與指教。",
              },
              changes: [],
            },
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
  const isRunning = step !== undefined && step < 3;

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
    if (versions.length === 0) keep("修改前", false, now.current);
    for (const [index] of [
      "讀完整篇通知",
      "參考了先前兩份通知的語氣",
      "整理出 8 處修改建議",
    ].entries()) {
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
    setStep(3);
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
        keep("更短、更親切", true, next);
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
    keep("還原成修改前", false, version.work);
    setEntries((all) => [
      ...all.filter(({ kind }) => kind !== "done"),
      {
        id: crypto.randomUUID(),
        kind: "agent",
        text: "已還原成修改前的版本。",
      },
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
      text: \`把「\${before.trim()}」改得\${wanted}\`,
    });
    const id = \`passage-\${piece}\`;
    const change: Change = {
      id,
      pieces: [piece],
      unit: "sentence",
      label: "選取內容的改寫",
      before,
      after: before,
      reason: "只改了您選取的地方。",
      own: false,
      state: "open",
      working: true,
    };
    setWork((work) => ({
      ...work,
      changes: [...work.changes.filter((each) => each.id !== id), change],
    }));
    await wait(1600);
    const shorter: Partial<Words> = {
      busy: "調整後的前三天，電話可能比較難接通。",
      contract: "如需變更合約，請在 1 月 29 日（五）前與我們聯絡。",
      closing: "今後也請多多指教。",
    };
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
      text: isNew
        ? "改好了，請在內文中確認。"
        : "這裡已經很短了，再刪意思就會改變，所以保留原樣。",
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
    else
      say({
        id: crypto.randomUUID(),
        kind: "agent",
        text: "在內文中選取想改的地方，我就只改那一處。",
      });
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
  const count = letters.replaceAll(/\\s/g, "").length;

  const taken = work.changes.filter(({ state }) => state === "taken").length;
  const left = work.changes.filter(({ state }) => state === "left").length;

  const untouched = open.filter(({ own }) => own).length;

  const chat = (
    <ChatThread
      label="Agent"
      style={{ height: "100%" }}
      streaming={isRunning}
      footer={
        <Composer
          value={wish}
          onValueChange={setWish}
          placeholder="想怎麼改？"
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
              runningLabel="正在閱讀通知"
              doneLabel="已讀完並整理好建議"
              steps={[
                "讀完整篇通知",
                "參考了先前兩份通知的語氣",
                "整理出 8 處修改建議",
              ]
                .slice(0, (step ?? 0) + 1)
                .map((text, index) => ({
                  id: text,
                  text,
                  state: index === step ? "running" : "done",
                }))}
            />
          ) : entry.kind === "answer" ? (
            <Message from="agent">
              <MessageContent>
                我提了 8
                處修改建議：把生硬的說法改得自然，並拿掉一段可有可無的內容。
              </MessageContent>
              <ChangeList
                aria-label="改短一點，語氣親切一些"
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
                {taken === 0
                  ? "內文保持原樣。"
                  : left === 0
                    ? \`已採用 \${taken} 處修改。\`
                    : \`已採用 \${taken} 處修改，\${left} 處保留原樣。\`}
                {untouched > 0 && ""}
                {untouched > 0 && \`您親手寫的 \${untouched} 句沒有更動。\`}
              </MessageContent>
              {taken > 0 && (
                <div>
                  <Button
                    tone="secondary"
                    size="small"
                    leading={<Icon icon={Undo2} />}
                    onClick={() => returnTo(versions.at(-1))}
                  >
                    還原成修改前的版本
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
          正在檢視先前的版本
        </span>
        <Button tone="quiet" onClick={() => setShown(undefined)}>
          回到最新版本
        </Button>
        <Button tone="primary" onClick={() => returnTo(old)}>
          還原這一版
        </Button>
      </div>
    ),
    open: (
      <ChangeSummary
        form="bar"
        showsKeys
        title={\`\${ready.length} 則建議\`}
        places={ready}
        current={current}
        onCurrentChange={setCurrent}
        leaveAllLabel="全部保留原樣"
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
        <TextMorph text={\`全文 \${count} 字\`} />
        {isPhone && (
          <Button
            tone="secondary"
            leading={<Icon icon={AgentIcon} />}
            onClick={() => setChatIsOpen(true)}
          >
            請 Agent 修改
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
                aria-label="服務時間"
                style={isPhone ? { fontSize: "var(--text-note)" } : undefined}
              >
                <thead>
                  <tr>
                    <th scope="col">日期</th>
                    <th scope="col">2 月 2 日前</th>
                    <th scope="col">2 月 3 日起</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <th scope="row" style={whole}>
                      週一至週五
                    </th>
                    <td style={whole}>9:00–18:00</td>
                    <td style={whole}>9:00–19:00</td>
                  </tr>
                  <tr>
                    <th scope="row" style={whole}>
                      週六
                    </th>
                    <td>{piece("saturday")}</td>
                    <td style={whole}>10:00–17:00</td>
                  </tr>
                  <ChangeSlot of="saturday" colSpan={3} />
                  <tr>
                    <th scope="row" style={whole}>
                      週日及國定假日
                    </th>
                    <td>休息</td>
                    <td>休息</td>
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
          <PageTitle title="服務時間調整通知" />
          <PageHeaderActions>
            {versions.length > 1 && (
              <Popover>
                <PopoverTrigger
                  render={
                    isPhone ? (
                      <IconButton label="版本紀錄">
                        <Icon icon={History} />
                      </IconButton>
                    ) : (
                      <Button tone="quiet" leading={<Icon icon={History} />}>
                        版本紀錄
                      </Button>
                    )
                  }
                />
                <PopoverContent padded align="end">
                  <PopoverTitle>版本紀錄</PopoverTitle>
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
                label="Agent"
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
                  <DrawerTitle>Agent</DrawerTitle>
                  <DrawerClose label="關閉" />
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
          aria-label="選取內容的改寫"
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
              onClick={() => void askFor("更短")}
            >
              更短
            </Button>
            <Button
              tone="plain"
              size="small"
              onClick={() => void askFor("更親切")}
            >
              更親切
            </Button>
            <Input
              size="small"
              aria-label="想怎麼改？"
              placeholder="想怎麼改？"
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

export function Reviewing() {
  return <Writing reviewed />;
}`}};export{e as default};