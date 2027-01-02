var e={texts:{example:`안내문을 더 짧고 친근하게 다듬기`,exampleReviewing:`제안을 하나씩 검토하기`,file:`상담 시간 변경 안내`,gap:` `,byWords:!1,count:e=>`전체 ${e}자`,words:{title:`고객 상담 운영 시간 변경에 관한 안내`,greeting:`평소 저희 서비스에 보내 주시는 각별한 성원에 깊이 감사드립니다.`,why:`문의 증가에 대응하고자 `,nameFirst:`고객상담지원센터`,whyEnd:` 운영 방식을 개편하였습니다.`,hoursHeading:`변경 내용`,fromBefore:`2월 3일(수)`,from:`부로`,fromAfter:` 상담 시간이 1시간 늘어나며, 토요일에도 전화 상담이 가능합니다.`,saturday:`운영하지 않음`,asksHeading:`이용 안내`,busy:`변경 직후 3일간은 전화 연결이 지연될 것으로 예상됩니다.`,urgent:`급하신 경우 `,nameSecond:`고객상담지원센터`,urgentEnd:` 채팅을 이용해 주십시오.`,contract:`계약 내용 변경을 희망하시는 경우 1월 29일(금)까지 신청하여 주시기 바랍니다.`,detour:`아울러 이번 개편에 이르게 된 상세 경위는 지면 관계상 본 안내문에서 생략함을 양해하여 주시기 바랍니다.`,sorry:`연말에 전화를 오래 기다리시게 한 점, 담당자 모두 정말 죄송하게 생각하고 있습니다.`,reply:``,closing:`앞으로도 변함없는 관심과 성원을 부탁드립니다.`},table:`상담 시간`,day:`요일`,until:`2월 2일까지`,since:`2월 3일부터`,weekdays:`월–금`,weekdaysUntil:`9:00–18:00`,weekdaysSince:`9:00–19:00`,saturdays:`토`,saturdaysSince:`10:00–17:00`,sundays:`일·공휴일`,closed:`휴무`,changes:{title:{label:`제목`,after:`상담 시간이 길어집니다`,reason:`제목만 보아도 무엇이 바뀌는지 알 수 있습니다.`,again:`이제 토요일에도 전화 주세요`},greeting:{label:`첫인사`,after:`늘 이용해 주셔서 감사합니다.`,reason:`틀에 박힌 인사를 평소 쓰는 말로 바꿨습니다.`,again:`늘 감사합니다.`},name:{label:`상담 창구 이름(2곳)`,after:`고객센터`,reason:`고객용 페이지에서 쓰는 이름과 맞췄습니다.`},from:{label:`‘부로’를 ‘부터’로`,after:`부터`,reason:`말할 때 쓰는 표현에 더 가깝습니다.`},saturday:{label:`표: 토요일 칸`,after:`휴무`,reason:`바로 아래 ‘일·공휴일’과 표기를 맞췄습니다.`},detour:{label:`경위 생략을 알리는 단락`,after:``,reason:`생략한다는 말만 있는 단락이라 없어도 괜찮습니다.`},sorry:{label:`연말 사과`,after:`연말에 전화를 오래 기다리시게 해서 죄송합니다.`,reason:`줄인다면 이렇게 쓸 수 있습니다.`,again:`연말에 오래 기다리셨지요. 죄송합니다.`},reply:{label:`문의 방법 단락`,after:`궁금한 점은 이 메일에 바로 답장해 주세요. 영업일 기준 하루 안에 답변드리겠습니다.`,reason:`다 읽고 나서 어디에 물어보면 되는지 알 수 있습니다.`,again:`궁금한 점은 이 메일에 답장해 주세요.`}},shorter:{busy:`변경 후 3일 동안은 전화 연결이 늦어질 수 있습니다.`,contract:`계약을 변경하시려면 1월 29일(금)까지 연락해 주세요.`,closing:`앞으로도 잘 부탁드립니다.`},wish:`더 짧고 친근하게 고쳐 줘`,steps:[`안내문을 끝까지 읽었습니다`,`지난 안내문 2건의 말투를 확인했습니다`,`고칠 곳 8곳을 정리했습니다`],running:`안내문을 읽는 중`,ran:`다 읽고 제안을 정리했습니다`,answer:`8곳의 수정을 제안했습니다. 딱딱한 표현을 풀고, 없어도 되는 단락 하나를 뺐습니다.`,chat:`에이전트`,askAgent:`에이전트에게 맡기기`,close:`닫기`,placeholder:`고치고 싶은 점을 입력하세요`,onlyHere:`본문에서 고칠 곳을 선택하시면 그 부분만 다시 쓰겠습니다.`,short:`더 짧게`,soft:`더 부드럽게`,how:`어떻게 고칠까요?`,passage:`선택한 부분 다시 쓰기`,asked:(e,t)=>`‘${e}’ ${t}`,rewritten:`다시 썼습니다. 본문에서 확인해 주세요.`,rewrittenReason:`선택하신 부분만 고쳤습니다.`,asItIs:`이미 충분히 짧습니다. 더 줄이면 뜻이 달라져서 그대로 두었습니다.`,open:e=>`제안 ${e}개`,apart:e=>`직접 쓰신 문장 ${e}개는 바꾸지 않았습니다.`,leaveAll:`모두 그대로 두기`,done:(e,t)=>t===0?`${e}곳을 반영했습니다.`:`${e}곳을 반영하고 ${t}곳은 그대로 두었습니다.`,unchanged:`본문은 그대로입니다.`,back:`수정 전으로 되돌리기`,wentBack:`수정 전 본문으로 되돌렸습니다.`,versions:`버전 기록`,original:`수정 전`,revised:`더 짧고 친근하게`,returned:`수정 전으로 되돌림`,looking:`이전 버전을 보고 있습니다`,toLatest:`최신 버전으로`,bringBack:`이 버전 복원`},code:{writing:`import { History, MessagesSquare, Undo2 } from "lucide-react";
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
        label: "제목",
        after: "상담 시간이 길어집니다",
        reason: "제목만 보아도 무엇이 바뀌는지 알 수 있습니다.",
        again: "이제 토요일에도 전화 주세요",
      },
      greeting: {
        label: "첫인사",
        after: "늘 이용해 주셔서 감사합니다.",
        reason: "틀에 박힌 인사를 평소 쓰는 말로 바꿨습니다.",
        again: "늘 감사합니다.",
      },
      name: {
        label: "상담 창구 이름(2곳)",
        after: "고객센터",
        reason: "고객용 페이지에서 쓰는 이름과 맞췄습니다.",
      },
      from: {
        label: "‘부로’를 ‘부터’로",
        after: "부터",
        reason: "말할 때 쓰는 표현에 더 가깝습니다.",
      },
      saturday: {
        label: "표: 토요일 칸",
        after: "휴무",
        reason: "바로 아래 ‘일·공휴일’과 표기를 맞췄습니다.",
      },
      detour: {
        label: "경위 생략을 알리는 단락",
        after: "",
        reason: "생략한다는 말만 있는 단락이라 없어도 괜찮습니다.",
      },
      sorry: {
        label: "연말 사과",
        after: "연말에 전화를 오래 기다리시게 해서 죄송합니다.",
        reason: "줄인다면 이렇게 쓸 수 있습니다.",
        again: "연말에 오래 기다리셨지요. 죄송합니다.",
      },
      reply: {
        label: "문의 방법 단락",
        after:
          "궁금한 점은 이 메일에 바로 답장해 주세요. 영업일 기준 하루 안에 답변드리겠습니다.",
        reason: "다 읽고 나서 어디에 물어보면 되는지 알 수 있습니다.",
        again: "궁금한 점은 이 메일에 답장해 주세요.",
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
      title: "고객 상담 운영 시간 변경에 관한 안내",
      greeting:
        "평소 저희 서비스에 보내 주시는 각별한 성원에 깊이 감사드립니다.",
      why: "문의 증가에 대응하고자 ",
      nameFirst: "고객상담지원센터",
      whyEnd: " 운영 방식을 개편하였습니다.",
      hoursHeading: "변경 내용",
      fromBefore: "2월 3일(수)",
      from: "부로",
      fromAfter:
        " 상담 시간이 1시간 늘어나며, 토요일에도 전화 상담이 가능합니다.",
      saturday: "운영하지 않음",
      asksHeading: "이용 안내",
      busy: "변경 직후 3일간은 전화 연결이 지연될 것으로 예상됩니다.",
      urgent: "급하신 경우 ",
      nameSecond: "고객상담지원센터",
      urgentEnd: " 채팅을 이용해 주십시오.",
      contract:
        "계약 내용 변경을 희망하시는 경우 1월 29일(금)까지 신청하여 주시기 바랍니다.",
      detour:
        "아울러 이번 개편에 이르게 된 상세 경위는 지면 관계상 본 안내문에서 생략함을 양해하여 주시기 바랍니다.",
      sorry:
        "연말에 전화를 오래 기다리시게 한 점, 담당자 모두 정말 죄송하게 생각하고 있습니다.",
      reply: "",
      closing: "앞으로도 변함없는 관심과 성원을 부탁드립니다.",
    },
    changes: reviewed
      ? plan.map((place) =>
          proposed(
            place,
            {
              title: "고객 상담 운영 시간 변경에 관한 안내",
              greeting:
                "평소 저희 서비스에 보내 주시는 각별한 성원에 깊이 감사드립니다.",
              why: "문의 증가에 대응하고자 ",
              nameFirst: "고객상담지원센터",
              whyEnd: " 운영 방식을 개편하였습니다.",
              hoursHeading: "변경 내용",
              fromBefore: "2월 3일(수)",
              from: "부로",
              fromAfter:
                " 상담 시간이 1시간 늘어나며, 토요일에도 전화 상담이 가능합니다.",
              saturday: "운영하지 않음",
              asksHeading: "이용 안내",
              busy: "변경 직후 3일간은 전화 연결이 지연될 것으로 예상됩니다.",
              urgent: "급하신 경우 ",
              nameSecond: "고객상담지원센터",
              urgentEnd: " 채팅을 이용해 주십시오.",
              contract:
                "계약 내용 변경을 희망하시는 경우 1월 29일(금)까지 신청하여 주시기 바랍니다.",
              detour:
                "아울러 이번 개편에 이르게 된 상세 경위는 지면 관계상 본 안내문에서 생략함을 양해하여 주시기 바랍니다.",
              sorry:
                "연말에 전화를 오래 기다리시게 한 점, 담당자 모두 정말 죄송하게 생각하고 있습니다.",
              reply: "",
              closing: "앞으로도 변함없는 관심과 성원을 부탁드립니다.",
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
          { id: "wish", kind: "user", text: "더 짧고 친근하게 고쳐 줘" },
          { id: "run", kind: "run" },
          { id: "answer", kind: "answer" },
        ]
      : [],
  );
  const [wish, setWish] = useState(reviewed ? "" : "더 짧고 친근하게 고쳐 줘");
  const [step, setStep] = useState<number | undefined>(
    reviewed ? 3 : undefined,
  );
  const [versions, setVersions] = useState<readonly Version[]>(() =>
    reviewed
      ? [
          {
            id: "original",
            name: "수정 전",
            at: Date.now(),
            byAgent: false,
            work: {
              words: {
                title: "고객 상담 운영 시간 변경에 관한 안내",
                greeting:
                  "평소 저희 서비스에 보내 주시는 각별한 성원에 깊이 감사드립니다.",
                why: "문의 증가에 대응하고자 ",
                nameFirst: "고객상담지원센터",
                whyEnd: " 운영 방식을 개편하였습니다.",
                hoursHeading: "변경 내용",
                fromBefore: "2월 3일(수)",
                from: "부로",
                fromAfter:
                  " 상담 시간이 1시간 늘어나며, 토요일에도 전화 상담이 가능합니다.",
                saturday: "운영하지 않음",
                asksHeading: "이용 안내",
                busy: "변경 직후 3일간은 전화 연결이 지연될 것으로 예상됩니다.",
                urgent: "급하신 경우 ",
                nameSecond: "고객상담지원센터",
                urgentEnd: " 채팅을 이용해 주십시오.",
                contract:
                  "계약 내용 변경을 희망하시는 경우 1월 29일(금)까지 신청하여 주시기 바랍니다.",
                detour:
                  "아울러 이번 개편에 이르게 된 상세 경위는 지면 관계상 본 안내문에서 생략함을 양해하여 주시기 바랍니다.",
                sorry:
                  "연말에 전화를 오래 기다리시게 한 점, 담당자 모두 정말 죄송하게 생각하고 있습니다.",
                reply: "",
                closing: "앞으로도 변함없는 관심과 성원을 부탁드립니다.",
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
    if (versions.length === 0) keep("수정 전", false, now.current);
    for (const [index] of [
      "안내문을 끝까지 읽었습니다",
      "지난 안내문 2건의 말투를 확인했습니다",
      "고칠 곳 8곳을 정리했습니다",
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
        keep("더 짧고 친근하게", true, next);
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
    keep("수정 전으로 되돌림", false, version.work);
    setEntries((all) => [
      ...all.filter(({ kind }) => kind !== "done"),
      {
        id: crypto.randomUUID(),
        kind: "agent",
        text: "수정 전 본문으로 되돌렸습니다.",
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
      text: \`‘\${before.trim()}’ \${wanted}\`,
    });
    const id = \`passage-\${piece}\`;
    const change: Change = {
      id,
      pieces: [piece],
      unit: "sentence",
      label: "선택한 부분 다시 쓰기",
      before,
      after: before,
      reason: "선택하신 부분만 고쳤습니다.",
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
      busy: "변경 후 3일 동안은 전화 연결이 늦어질 수 있습니다.",
      contract: "계약을 변경하시려면 1월 29일(금)까지 연락해 주세요.",
      closing: "앞으로도 잘 부탁드립니다.",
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
        ? "다시 썼습니다. 본문에서 확인해 주세요."
        : "이미 충분히 짧습니다. 더 줄이면 뜻이 달라져서 그대로 두었습니다.",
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
        text: "본문에서 고칠 곳을 선택하시면 그 부분만 다시 쓰겠습니다.",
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
      label="에이전트"
      style={{ height: "100%" }}
      streaming={isRunning}
      footer={
        <Composer
          value={wish}
          onValueChange={setWish}
          placeholder="고치고 싶은 점을 입력하세요"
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
              runningLabel="안내문을 읽는 중"
              doneLabel="다 읽고 제안을 정리했습니다"
              steps={[
                "안내문을 끝까지 읽었습니다",
                "지난 안내문 2건의 말투를 확인했습니다",
                "고칠 곳 8곳을 정리했습니다",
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
                8곳의 수정을 제안했습니다. 딱딱한 표현을 풀고, 없어도 되는 단락
                하나를 뺐습니다.
              </MessageContent>
              <ChangeList
                aria-label="더 짧고 친근하게 고쳐 줘"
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
                  ? "본문은 그대로입니다."
                  : left === 0
                    ? \`\${taken}곳을 반영했습니다.\`
                    : \`\${taken}곳을 반영하고 \${left}곳은 그대로 두었습니다.\`}
                {untouched > 0 && " "}
                {untouched > 0 &&
                  \`직접 쓰신 문장 \${untouched}개는 바꾸지 않았습니다.\`}
              </MessageContent>
              {taken > 0 && (
                <div>
                  <Button
                    tone="secondary"
                    size="small"
                    leading={<Icon icon={Undo2} />}
                    onClick={() => returnTo(versions.at(-1))}
                  >
                    수정 전으로 되돌리기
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
          이전 버전을 보고 있습니다
        </span>
        <Button tone="quiet" onClick={() => setShown(undefined)}>
          최신 버전으로
        </Button>
        <Button tone="primary" onClick={() => returnTo(old)}>
          이 버전 복원
        </Button>
      </div>
    ),
    open: (
      <ChangeSummary
        form="bar"
        showsKeys
        title={\`제안 \${ready.length}개\`}
        places={ready}
        current={current}
        onCurrentChange={setCurrent}
        leaveAllLabel="모두 그대로 두기"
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
        <TextMorph text={\`전체 \${count}자\`} />
        {isPhone && (
          <Button
            tone="secondary"
            leading={<Icon icon={AgentIcon} />}
            onClick={() => setChatIsOpen(true)}
          >
            에이전트에게 맡기기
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
                {piece("greeting")} {piece("why")}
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
                aria-label="상담 시간"
                style={isPhone ? { fontSize: "var(--text-note)" } : undefined}
              >
                <thead>
                  <tr>
                    <th scope="col">요일</th>
                    <th scope="col">2월 2일까지</th>
                    <th scope="col">2월 3일부터</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <th scope="row" style={whole}>
                      월–금
                    </th>
                    <td style={whole}>9:00–18:00</td>
                    <td style={whole}>9:00–19:00</td>
                  </tr>
                  <tr>
                    <th scope="row" style={whole}>
                      토
                    </th>
                    <td>{piece("saturday")}</td>
                    <td style={whole}>10:00–17:00</td>
                  </tr>
                  <ChangeSlot of="saturday" colSpan={3} />
                  <tr>
                    <th scope="row" style={whole}>
                      일·공휴일
                    </th>
                    <td>휴무</td>
                    <td>휴무</td>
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
          <PageTitle title="상담 시간 변경 안내" />
          <PageHeaderActions>
            {versions.length > 1 && (
              <Popover>
                <PopoverTrigger
                  render={
                    isPhone ? (
                      <IconButton label="버전 기록">
                        <Icon icon={History} />
                      </IconButton>
                    ) : (
                      <Button tone="quiet" leading={<Icon icon={History} />}>
                        버전 기록
                      </Button>
                    )
                  }
                />
                <PopoverContent padded align="end">
                  <PopoverTitle>버전 기록</PopoverTitle>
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
                label="에이전트"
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
                  <DrawerTitle>에이전트</DrawerTitle>
                  <DrawerClose label="닫기" />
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
          aria-label="선택한 부분 다시 쓰기"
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
              onClick={() => void askFor("더 짧게")}
            >
              더 짧게
            </Button>
            <Button
              tone="plain"
              size="small"
              onClick={() => void askFor("더 부드럽게")}
            >
              더 부드럽게
            </Button>
            <Input
              size="small"
              aria-label="어떻게 고칠까요?"
              placeholder="어떻게 고칠까요?"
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
        label: "제목",
        after: "상담 시간이 길어집니다",
        reason: "제목만 보아도 무엇이 바뀌는지 알 수 있습니다.",
        again: "이제 토요일에도 전화 주세요",
      },
      greeting: {
        label: "첫인사",
        after: "늘 이용해 주셔서 감사합니다.",
        reason: "틀에 박힌 인사를 평소 쓰는 말로 바꿨습니다.",
        again: "늘 감사합니다.",
      },
      name: {
        label: "상담 창구 이름(2곳)",
        after: "고객센터",
        reason: "고객용 페이지에서 쓰는 이름과 맞췄습니다.",
      },
      from: {
        label: "‘부로’를 ‘부터’로",
        after: "부터",
        reason: "말할 때 쓰는 표현에 더 가깝습니다.",
      },
      saturday: {
        label: "표: 토요일 칸",
        after: "휴무",
        reason: "바로 아래 ‘일·공휴일’과 표기를 맞췄습니다.",
      },
      detour: {
        label: "경위 생략을 알리는 단락",
        after: "",
        reason: "생략한다는 말만 있는 단락이라 없어도 괜찮습니다.",
      },
      sorry: {
        label: "연말 사과",
        after: "연말에 전화를 오래 기다리시게 해서 죄송합니다.",
        reason: "줄인다면 이렇게 쓸 수 있습니다.",
        again: "연말에 오래 기다리셨지요. 죄송합니다.",
      },
      reply: {
        label: "문의 방법 단락",
        after:
          "궁금한 점은 이 메일에 바로 답장해 주세요. 영업일 기준 하루 안에 답변드리겠습니다.",
        reason: "다 읽고 나서 어디에 물어보면 되는지 알 수 있습니다.",
        again: "궁금한 점은 이 메일에 답장해 주세요.",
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
      title: "고객 상담 운영 시간 변경에 관한 안내",
      greeting:
        "평소 저희 서비스에 보내 주시는 각별한 성원에 깊이 감사드립니다.",
      why: "문의 증가에 대응하고자 ",
      nameFirst: "고객상담지원센터",
      whyEnd: " 운영 방식을 개편하였습니다.",
      hoursHeading: "변경 내용",
      fromBefore: "2월 3일(수)",
      from: "부로",
      fromAfter:
        " 상담 시간이 1시간 늘어나며, 토요일에도 전화 상담이 가능합니다.",
      saturday: "운영하지 않음",
      asksHeading: "이용 안내",
      busy: "변경 직후 3일간은 전화 연결이 지연될 것으로 예상됩니다.",
      urgent: "급하신 경우 ",
      nameSecond: "고객상담지원센터",
      urgentEnd: " 채팅을 이용해 주십시오.",
      contract:
        "계약 내용 변경을 희망하시는 경우 1월 29일(금)까지 신청하여 주시기 바랍니다.",
      detour:
        "아울러 이번 개편에 이르게 된 상세 경위는 지면 관계상 본 안내문에서 생략함을 양해하여 주시기 바랍니다.",
      sorry:
        "연말에 전화를 오래 기다리시게 한 점, 담당자 모두 정말 죄송하게 생각하고 있습니다.",
      reply: "",
      closing: "앞으로도 변함없는 관심과 성원을 부탁드립니다.",
    },
    changes: reviewed
      ? plan.map((place) =>
          proposed(
            place,
            {
              title: "고객 상담 운영 시간 변경에 관한 안내",
              greeting:
                "평소 저희 서비스에 보내 주시는 각별한 성원에 깊이 감사드립니다.",
              why: "문의 증가에 대응하고자 ",
              nameFirst: "고객상담지원센터",
              whyEnd: " 운영 방식을 개편하였습니다.",
              hoursHeading: "변경 내용",
              fromBefore: "2월 3일(수)",
              from: "부로",
              fromAfter:
                " 상담 시간이 1시간 늘어나며, 토요일에도 전화 상담이 가능합니다.",
              saturday: "운영하지 않음",
              asksHeading: "이용 안내",
              busy: "변경 직후 3일간은 전화 연결이 지연될 것으로 예상됩니다.",
              urgent: "급하신 경우 ",
              nameSecond: "고객상담지원센터",
              urgentEnd: " 채팅을 이용해 주십시오.",
              contract:
                "계약 내용 변경을 희망하시는 경우 1월 29일(금)까지 신청하여 주시기 바랍니다.",
              detour:
                "아울러 이번 개편에 이르게 된 상세 경위는 지면 관계상 본 안내문에서 생략함을 양해하여 주시기 바랍니다.",
              sorry:
                "연말에 전화를 오래 기다리시게 한 점, 담당자 모두 정말 죄송하게 생각하고 있습니다.",
              reply: "",
              closing: "앞으로도 변함없는 관심과 성원을 부탁드립니다.",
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
          { id: "wish", kind: "user", text: "더 짧고 친근하게 고쳐 줘" },
          { id: "run", kind: "run" },
          { id: "answer", kind: "answer" },
        ]
      : [],
  );
  const [wish, setWish] = useState(reviewed ? "" : "더 짧고 친근하게 고쳐 줘");
  const [step, setStep] = useState<number | undefined>(
    reviewed ? 3 : undefined,
  );
  const [versions, setVersions] = useState<readonly Version[]>(() =>
    reviewed
      ? [
          {
            id: "original",
            name: "수정 전",
            at: Date.now(),
            byAgent: false,
            work: {
              words: {
                title: "고객 상담 운영 시간 변경에 관한 안내",
                greeting:
                  "평소 저희 서비스에 보내 주시는 각별한 성원에 깊이 감사드립니다.",
                why: "문의 증가에 대응하고자 ",
                nameFirst: "고객상담지원센터",
                whyEnd: " 운영 방식을 개편하였습니다.",
                hoursHeading: "변경 내용",
                fromBefore: "2월 3일(수)",
                from: "부로",
                fromAfter:
                  " 상담 시간이 1시간 늘어나며, 토요일에도 전화 상담이 가능합니다.",
                saturday: "운영하지 않음",
                asksHeading: "이용 안내",
                busy: "변경 직후 3일간은 전화 연결이 지연될 것으로 예상됩니다.",
                urgent: "급하신 경우 ",
                nameSecond: "고객상담지원센터",
                urgentEnd: " 채팅을 이용해 주십시오.",
                contract:
                  "계약 내용 변경을 희망하시는 경우 1월 29일(금)까지 신청하여 주시기 바랍니다.",
                detour:
                  "아울러 이번 개편에 이르게 된 상세 경위는 지면 관계상 본 안내문에서 생략함을 양해하여 주시기 바랍니다.",
                sorry:
                  "연말에 전화를 오래 기다리시게 한 점, 담당자 모두 정말 죄송하게 생각하고 있습니다.",
                reply: "",
                closing: "앞으로도 변함없는 관심과 성원을 부탁드립니다.",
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
    if (versions.length === 0) keep("수정 전", false, now.current);
    for (const [index] of [
      "안내문을 끝까지 읽었습니다",
      "지난 안내문 2건의 말투를 확인했습니다",
      "고칠 곳 8곳을 정리했습니다",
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
        keep("더 짧고 친근하게", true, next);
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
    keep("수정 전으로 되돌림", false, version.work);
    setEntries((all) => [
      ...all.filter(({ kind }) => kind !== "done"),
      {
        id: crypto.randomUUID(),
        kind: "agent",
        text: "수정 전 본문으로 되돌렸습니다.",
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
      text: \`‘\${before.trim()}’ \${wanted}\`,
    });
    const id = \`passage-\${piece}\`;
    const change: Change = {
      id,
      pieces: [piece],
      unit: "sentence",
      label: "선택한 부분 다시 쓰기",
      before,
      after: before,
      reason: "선택하신 부분만 고쳤습니다.",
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
      busy: "변경 후 3일 동안은 전화 연결이 늦어질 수 있습니다.",
      contract: "계약을 변경하시려면 1월 29일(금)까지 연락해 주세요.",
      closing: "앞으로도 잘 부탁드립니다.",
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
        ? "다시 썼습니다. 본문에서 확인해 주세요."
        : "이미 충분히 짧습니다. 더 줄이면 뜻이 달라져서 그대로 두었습니다.",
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
        text: "본문에서 고칠 곳을 선택하시면 그 부분만 다시 쓰겠습니다.",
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
      label="에이전트"
      style={{ height: "100%" }}
      streaming={isRunning}
      footer={
        <Composer
          value={wish}
          onValueChange={setWish}
          placeholder="고치고 싶은 점을 입력하세요"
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
              runningLabel="안내문을 읽는 중"
              doneLabel="다 읽고 제안을 정리했습니다"
              steps={[
                "안내문을 끝까지 읽었습니다",
                "지난 안내문 2건의 말투를 확인했습니다",
                "고칠 곳 8곳을 정리했습니다",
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
                8곳의 수정을 제안했습니다. 딱딱한 표현을 풀고, 없어도 되는 단락
                하나를 뺐습니다.
              </MessageContent>
              <ChangeList
                aria-label="더 짧고 친근하게 고쳐 줘"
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
                  ? "본문은 그대로입니다."
                  : left === 0
                    ? \`\${taken}곳을 반영했습니다.\`
                    : \`\${taken}곳을 반영하고 \${left}곳은 그대로 두었습니다.\`}
                {untouched > 0 && " "}
                {untouched > 0 &&
                  \`직접 쓰신 문장 \${untouched}개는 바꾸지 않았습니다.\`}
              </MessageContent>
              {taken > 0 && (
                <div>
                  <Button
                    tone="secondary"
                    size="small"
                    leading={<Icon icon={Undo2} />}
                    onClick={() => returnTo(versions.at(-1))}
                  >
                    수정 전으로 되돌리기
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
          이전 버전을 보고 있습니다
        </span>
        <Button tone="quiet" onClick={() => setShown(undefined)}>
          최신 버전으로
        </Button>
        <Button tone="primary" onClick={() => returnTo(old)}>
          이 버전 복원
        </Button>
      </div>
    ),
    open: (
      <ChangeSummary
        form="bar"
        showsKeys
        title={\`제안 \${ready.length}개\`}
        places={ready}
        current={current}
        onCurrentChange={setCurrent}
        leaveAllLabel="모두 그대로 두기"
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
        <TextMorph text={\`전체 \${count}자\`} />
        {isPhone && (
          <Button
            tone="secondary"
            leading={<Icon icon={AgentIcon} />}
            onClick={() => setChatIsOpen(true)}
          >
            에이전트에게 맡기기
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
                {piece("greeting")} {piece("why")}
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
                aria-label="상담 시간"
                style={isPhone ? { fontSize: "var(--text-note)" } : undefined}
              >
                <thead>
                  <tr>
                    <th scope="col">요일</th>
                    <th scope="col">2월 2일까지</th>
                    <th scope="col">2월 3일부터</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <th scope="row" style={whole}>
                      월–금
                    </th>
                    <td style={whole}>9:00–18:00</td>
                    <td style={whole}>9:00–19:00</td>
                  </tr>
                  <tr>
                    <th scope="row" style={whole}>
                      토
                    </th>
                    <td>{piece("saturday")}</td>
                    <td style={whole}>10:00–17:00</td>
                  </tr>
                  <ChangeSlot of="saturday" colSpan={3} />
                  <tr>
                    <th scope="row" style={whole}>
                      일·공휴일
                    </th>
                    <td>휴무</td>
                    <td>휴무</td>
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
          <PageTitle title="상담 시간 변경 안내" />
          <PageHeaderActions>
            {versions.length > 1 && (
              <Popover>
                <PopoverTrigger
                  render={
                    isPhone ? (
                      <IconButton label="버전 기록">
                        <Icon icon={History} />
                      </IconButton>
                    ) : (
                      <Button tone="quiet" leading={<Icon icon={History} />}>
                        버전 기록
                      </Button>
                    )
                  }
                />
                <PopoverContent padded align="end">
                  <PopoverTitle>버전 기록</PopoverTitle>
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
                label="에이전트"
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
                  <DrawerTitle>에이전트</DrawerTitle>
                  <DrawerClose label="닫기" />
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
          aria-label="선택한 부분 다시 쓰기"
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
              onClick={() => void askFor("더 짧게")}
            >
              더 짧게
            </Button>
            <Button
              tone="plain"
              size="small"
              onClick={() => void askFor("더 부드럽게")}
            >
              더 부드럽게
            </Button>
            <Input
              size="small"
              aria-label="어떻게 고칠까요?"
              placeholder="어떻게 고칠까요?"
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