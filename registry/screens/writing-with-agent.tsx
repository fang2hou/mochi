"use client";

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
import { AgentIcon } from "@/registry/mochi/ui/agent-icons";
import { AgentSteps } from "@/registry/mochi/ui/agent-steps";
import { Button, IconButton } from "@/registry/mochi/ui/button";
import { ChatThread, ChatThreadItem } from "@/registry/mochi/ui/chat-thread";
import { Composer } from "@/registry/mochi/ui/composer";
import { ContentTransition } from "@/registry/mochi/ui/content-transition";
import {
  Drawer,
  DrawerClose,
  DrawerContent,
  DrawerHeader,
  DrawerTitle,
} from "@/registry/mochi/ui/drawer";
import { Icon } from "@/registry/mochi/ui/icon";
import { Input } from "@/registry/mochi/ui/input";
import { Message, MessageContent } from "@/registry/mochi/ui/message";
import { Page } from "@/registry/mochi/ui/page";
import {
  PageHeader,
  PageHeaderActions,
  PageTitle,
} from "@/registry/mochi/ui/page-header";
import {
  Popover,
  PopoverContent,
  PopoverTitle,
  PopoverTrigger,
} from "@/registry/mochi/ui/popover";
import { Prose } from "@/registry/mochi/ui/prose";
import {
  changeKeys,
  ChangeSlot,
  ProposedChanges,
} from "@/registry/mochi/ui/change-in-text";
import {
  ChangeList,
  ChangeSummary,
  type ChangeUnit,
  ProposedChange,
} from "@/registry/mochi/ui/proposed-change";
import {
  ResizableHandle,
  ResizablePanel,
  ResizablePanelGroup,
} from "@/registry/mochi/ui/resizable";
import { useRoundSelection } from "@/registry/mochi/ui/round-selection";
import { ScrollArea } from "@/registry/mochi/ui/scroll-area";
import { TextMorph } from "@/registry/mochi/ui/text-morph";
import { useNarrow } from "@/registry/mochi/ui/use-narrow";
import { VersionList } from "@/registry/mochi/ui/version-list";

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

export function Writing({ reviewed = false }: { readonly reviewed?: boolean }) {
  const isPhone = useNarrow(720);
  const proposed = (
    { id, pieces, unit }: (typeof plan)[number],
    words: Words,
    written: readonly string[],
  ): Change => {
    const planned = {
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
    changes: reviewed
      ? plan.map((place) =>
          proposed(
            place,
            {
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
          { id: "wish", kind: "user", text: "Make it shorter and friendlier" },
          { id: "run", kind: "run" },
          { id: "answer", kind: "answer" },
        ]
      : [],
  );
  const [wish, setWish] = useState(
    reviewed ? "" : "Make it shorter and friendlier",
  );
  const [step, setStep] = useState<number | undefined>(
    reviewed ? 3 : undefined,
  );
  const [versions, setVersions] = useState<readonly Version[]>(() =>
    reviewed
      ? [
          {
            id: "original",
            name: "Before the changes",
            at: Date.now(),
            byAgent: false,
            work: {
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
    if (versions.length === 0) keep("Before the changes", false, now.current);
    for (const [index] of [
      "Read the whole notice",
      "Checked the tone of two earlier notices",
      "Put together 8 changes",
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
        keep("Shorter and friendlier", true, next);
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
    keep("Back to before", false, version.work);
    setEntries((all) => [
      ...all.filter(({ kind }) => kind !== "done"),
      {
        id: crypto.randomUUID(),
        kind: "agent",
        text: "The notice is back to how it was before.",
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
      text: `“${before.trim()}” – ${wanted}`,
    });
    const id = `passage-${piece}`;
    const change: Change = {
      id,
      pieces: [piece],
      unit: "sentence",
      label: "Passage you selected",
      before,
      after: before,
      reason: "Only the passage you selected has changed.",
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
      busy: "Expect longer waits in the first three days.",
      contract: "To change your contract, write to us by Friday, January 29.",
      closing: "We look forward to hearing from you.",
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
        ? "Done. Have a look at it in the text."
        : "This is already short. Cutting more would change what it says, so I left it.",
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
        text: "Select a passage in the text and I’ll rewrite just that.",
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
  const count = letters.split(/\s+/).filter(Boolean).length;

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
          placeholder="What should change?"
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
              runningLabel="Reading the notice"
              doneLabel="Changes are ready"
              steps={[
                "Read the whole notice",
                "Checked the tone of two earlier notices",
                "Put together 8 changes",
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
                I suggest 8 changes: plainer wording throughout, and one
                paragraph gone that nobody will miss.
              </MessageContent>
              <ChangeList
                aria-label="Make it shorter and friendlier"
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
                  ? "The text is as it was."
                  : left === 0
                    ? `${taken} ${taken === 1 ? "change" : "changes"} made.`
                    : `${taken} ${taken === 1 ? "change" : "changes"} made, ${left} left as it was.`}
                {untouched > 0 && " "}
                {untouched > 0 && untouched === 1
                  ? "The sentence you wrote yourself is untouched."
                  : `The ${untouched} sentences you wrote yourself are untouched.`}
              </MessageContent>
              {taken > 0 && (
                <div>
                  <Button
                    tone="secondary"
                    size="small"
                    leading={<Icon icon={Undo2} />}
                    onClick={() => returnTo(versions.at(-1))}
                  >
                    Go back to the version before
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
          You are looking at an earlier version
        </span>
        <Button tone="quiet" onClick={() => setShown(undefined)}>
          Back to latest
        </Button>
        <Button tone="primary" onClick={() => returnTo(old)}>
          Restore this version
        </Button>
      </div>
    ),
    open: (
      <ChangeSummary
        form="bar"
        showsKeys
        title={
          ready.length === 1 ? "1 suggestion" : `${ready.length} suggestions`
        }
        places={ready}
        current={current}
        onCurrentChange={setCurrent}
        leaveAllLabel="Keep all as is"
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
        <TextMorph text={`${count} words`} />
        {isPhone && (
          <Button
            tone="secondary"
            leading={<Icon icon={AgentIcon} />}
            onClick={() => setChatIsOpen(true)}
          >
            Ask the agent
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
                aria-label="Phone hours"
                style={isPhone ? { fontSize: "var(--text-note)" } : undefined}
              >
                <thead>
                  <tr>
                    <th scope="col">Day</th>
                    <th scope="col">Until Feb 2</th>
                    <th scope="col">From Feb 3</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <th scope="row" style={whole}>
                      Mon–Fri
                    </th>
                    <td style={whole}>9 AM–6 PM</td>
                    <td style={whole}>9 AM–7 PM</td>
                  </tr>
                  <tr>
                    <th scope="row" style={whole}>
                      Saturday
                    </th>
                    <td>{piece("saturday")}</td>
                    <td style={whole}>10 AM–5 PM</td>
                  </tr>
                  <ChangeSlot of="saturday" colSpan={3} />
                  <tr>
                    <th scope="row" style={whole}>
                      Sunday
                    </th>
                    <td>Closed</td>
                    <td>Closed</td>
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
          <PageTitle title="Support hours notice" />
          <PageHeaderActions>
            {versions.length > 1 && (
              <Popover>
                <PopoverTrigger
                  render={
                    isPhone ? (
                      <IconButton label="Versions">
                        <Icon icon={History} />
                      </IconButton>
                    ) : (
                      <Button tone="quiet" leading={<Icon icon={History} />}>
                        Versions
                      </Button>
                    )
                  }
                />
                <PopoverContent padded align="end">
                  <PopoverTitle>Versions</PopoverTitle>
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
                  <DrawerClose label="Close" />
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
          aria-label="Passage you selected"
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
              onClick={() => void askFor("Shorter")}
            >
              Shorter
            </Button>
            <Button
              tone="plain"
              size="small"
              onClick={() => void askFor("Friendlier")}
            >
              Friendlier
            </Button>
            <Input
              size="small"
              aria-label="What should change?"
              placeholder="What should change?"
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
