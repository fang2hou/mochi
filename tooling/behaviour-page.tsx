import { Bed } from "lucide-react";
import {
  type ComponentType,
  type ReactNode,
  StrictMode,
  useRef,
  useState,
} from "react";
import { createPortal } from "react-dom";
import { createRoot, hydrateRoot, type Root } from "react-dom/client";
import { Availability } from "../registry/ui/availability";
import { Badge } from "../registry/ui/badge";
import { Button } from "../registry/ui/button";
import {
  Card,
  CardActions,
  CardFooter,
  CardHeader,
  CardTitle,
} from "../registry/ui/card";
import { CodeInput } from "../registry/ui/code-input";
import {
  Message,
  MessageContent,
  MessageCopyButton,
} from "../registry/ui/message";
import { ProseCitations } from "../registry/ui/prose";
import { MemberLink } from "../registry/ui/member-link";
import { PaymentCardForm } from "../registry/ui/payment-card-fields";
import { PostalCodeField } from "../registry/ui/postal-code-field";
import { Calendar } from "../registry/ui/calendar";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
} from "../registry/ui/carousel";
import { BarChart } from "../registry/ui/chart";
import { ChipRemove } from "../registry/ui/chip-remove";
import { CodeBlock } from "../registry/ui/code-block";
import { CodeChanges } from "../registry/ui/code-changes";
import { DataTable } from "../registry/ui/data-table";
import { DateLabel } from "../registry/ui/date-label";
import {
  Command,
  CommandDialog,
  CommandInput,
  CommandItem,
  CommandList,
} from "../registry/ui/command";
import { Dialog, DialogContent, DialogTitle } from "../registry/ui/dialog";
import {
  Drawer,
  DrawerBody,
  DrawerContent,
  DrawerTitle,
} from "../registry/ui/drawer";
import { FeedbackButton, useFeedback } from "../registry/ui/feedback";
import { InlineEdit } from "../registry/ui/inline-edit";
import {
  ChatThread,
  type ChatThreadActions,
  ChatThreadItem,
  ChatThreadQuestions,
} from "../registry/ui/chat-thread";
import { Input } from "../registry/ui/input";
import {
  List,
  ListItem,
  ListRow,
  ListRowActions,
  ListText,
} from "../registry/ui/list";
import { Menu, MenuContent, MenuItem, MenuTrigger } from "../registry/ui/menu";
import { MessageQueue } from "../registry/ui/message-queue";
import { PageContents } from "../registry/ui/page-contents";
import { Pagination } from "../registry/ui/pagination";
import { Popover, PopoverContent } from "../registry/ui/popover";
import { RadioGroup, RadioTile } from "../registry/ui/radio-group";
import { Questionnaire } from "../registry/ui/questionnaire";
import { ScrollArea } from "../registry/ui/scroll-area";
import { SearchField } from "../registry/ui/search-field";
import { SecretField } from "../registry/ui/secret-field";
import { SidebarSearch } from "../registry/ui/sidebar";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "../registry/ui/select";
import { type ClockRange, TimePicker } from "../registry/ui/time-picker";
import { TimeRangePicker } from "../registry/ui/time-range-picker";
import { Slider } from "../registry/ui/slider";
import { SortableList } from "../registry/ui/sortable-list";
import { Tabs, TabsList, TabsTab } from "../registry/ui/tabs";
import { Avatar } from "../registry/ui/avatar";
import { Timeline, TimelineItem } from "../registry/ui/timeline";
import {
  Statement,
  StatementSource,
  TracedText,
} from "../registry/ui/traced-text";
import { TransitTrips } from "../registry/ui/transit-card";
import { TripTimeline } from "../registry/ui/trip-timeline";
import { UiTextProvider } from "../registry/ui/ui-text";
import { VersionList } from "../registry/ui/version-list";
import { fillers, fillField, shareOut } from "./field-fillers";
import { heldParts } from "./held-page";
import { tell, told } from "./told";
import "../registry/ui/tokens.css";
import "../registry/ui/base.css";
import { ChangeBar } from "../registry/ui/change-bar";
import { changeKeys, ProposedChanges } from "../registry/ui/change-in-text";
import { ProposedChange } from "../registry/ui/proposed-change";

// A ref with a clean-up of its own, as React lets a project write one.
const followed = (name: string) => () => {
  tell(`${name} came`);
  return () => tell(`${name} went`);
};
const follows = {
  area: followed("area"),
  edit: followed("edit"),
  day: followed("day"),
  dialog: followed("dialog"),
};

function Saving() {
  const { state, run } = useFeedback({ onError: () => tell("failed") });
  return (
    <FeedbackButton
      tone="primary"
      feedback={state}
      onClick={() => void run(() => Promise.reject(new Error("No connection")))}
    >
      Save
    </FeedbackButton>
  );
}

const line = "a line of code that is much wider than its box ".repeat(4);

// In Tokyo it is the first day of 2027, half past nine in the morning, and in Los Angeles still the last afternoon of 2026.
export const newYear = Date.UTC(2027, 0, 1, 0, 30);
const hour = 3_600_000;

const moments = (zone: { readonly timeZone?: string }) => () => (
  <UiTextProvider language="en">
    <Timeline {...zone}>
      <TimelineItem
        title="Opened"
        at={newYear}
        replies={<TimelineItem title="Seen" at={newYear + hour} />}
      />
    </Timeline>
    <BarChart
      {...zone}
      data={[{ day: new Date(newYear), sales: 4 }]}
      config={{ sales: { label: "Sales" } }}
      xKey="day"
    />
    <TransitTrips
      {...zone}
      currency="JPY"
      entries={[{ id: "a", kind: "shop", at: newYear, amount: -300 }]}
    />
    <DateLabel {...zone} at={newYear} />
    <VersionList
      {...zone}
      versions={[{ id: "a", name: "First", at: newYear }]}
      onShow={() => undefined}
    />
    <TripTimeline
      {...zone}
      days={[
        {
          id: "a",
          label: "Day",
          start: newYear,
          stops: [
            {
              id: "a",
              icon: Bed,
              start: newYear,
              end: newYear + hour,
              title: "Hotel",
            },
          ],
        },
      ]}
    />
    <Availability
      {...zone}
      days={[newYear]}
      people={[]}
      value={{ start: newYear, end: newYear + hour }}
    />
    <TimeRangePicker
      {...zone}
      name="time"
      value={{ start: newYear, end: newYear + hour }}
      onValueChange={() => undefined}
    />
    <DataTable
      {...zone}
      cardsBelow={0}
      columns={[{ id: "day", header: "Day" }]}
      data={[{ id: "a", day: new Date(newYear) }]}
    />
  </UiTextProvider>
);

// A panel without a trigger: the app opens it and says what it hangs on.
function Hanging({ stays = false }: { readonly stays?: boolean }) {
  const anchor = useRef<HTMLButtonElement>(null);
  const [open, setOpen] = useState(false);
  return (
    <>
      <button ref={anchor} onClick={() => setOpen(true)}>
        Open
      </button>
      <button style={{ marginLeft: 400 }}>Outside</button>
      <Popover
        open={open}
        disablePointerDismissal={stays}
        onOpenChange={(next) => {
          tell("closed");
          setOpen(next);
        }}
      >
        <PopoverContent anchor={anchor} aria-label="Panel">
          <button onClick={() => setOpen(false)}>Done</button>
        </PopoverContent>
      </Popover>
    </>
  );
}

function InAnotherWindow({ children }: { readonly children: ReactNode }) {
  const [body, setBody] = useState<HTMLElement>();
  return (
    <>
      <iframe
        title="Window"
        ref={(frame) => setBody(frame?.contentDocument?.body)}
      />
      {body !== undefined && createPortal(children, body)}
    </>
  );
}

const hours = Array.from({ length: 40 }, (_, index) => `Hour ${index}`);

const chose = ({ start, end }: ClockRange) => tell(`chose ${start} to ${end}`);

const writtenInPlace =
  "Launch の導入時期と開発チームの役割分担を先方に確認する。既存システムとの連携もあわせて聞いておく";

function LongPalette() {
  const [isOpen, setIsOpen] = useState(false);
  return (
    <div style={{ height: 3000 }}>
      <button onClick={() => setIsOpen(true)}>Open</button>
      <CommandDialog open={isOpen} onOpenChange={setIsOpen}>
        <Command>
          <CommandInput />
          <CommandList>
            {Array.from({ length: 40 }, (_, row) => (
              <CommandItem key={row} onSelect={() => tell(`ran ${row}`)}>
                Command {row}
              </CommandItem>
            ))}
          </CommandList>
        </Command>
      </CommandDialog>
    </div>
  );
}

function TwoCards() {
  return (
    <>
      <PaymentCardForm />
      <PaymentCardForm />
      <form>
        <PaymentCardForm />
      </form>
    </>
  );
}

function FilledFields() {
  const [member, setMember] = useState("");
  return (
    <>
      <PaymentCardForm />
      <PostalCodeField />
      <CodeInput source="authenticator" />
      <MemberLink
        name="Mochi"
        value={member}
        onValueChange={setMember}
        rule={{ digits: 16 }}
        state="idle"
        onCheck={() => undefined}
      />
    </>
  );
}

function ChangesInText() {
  const [current, setCurrent] = useState<string>();
  const [taken, setTaken] = useState<readonly string[]>([]);
  const ids = ["first", "second", "third"];
  const open = ids.filter((id) => !taken.includes(id));
  const take = (id: string) => {
    setTaken([...taken, id]);
    setCurrent(open[open.indexOf(id) + 1]);
  };
  return (
    <div
      onKeyDown={changeKeys({
        onNext: () => setCurrent(open[current ? open.indexOf(current) + 1 : 0]),
        onTake: () => current && take(current),
        onUndo: () => {
          setTaken(taken.slice(0, -1));
          setCurrent(taken.at(-1));
        },
      })}
    >
      <div style={{ height: 480, overflowY: "auto" }}>
        <ProposedChanges
          current={current}
          onCurrentChange={setCurrent}
          style={{ width: 320, padding: "40px 40px 400px" }}
        >
          {ids.map((id) => (
            <p key={id}>
              Before it.{" "}
              <ProposedChange
                key={String(taken.includes(id))}
                id={id}
                unit="sentence"
                before={`The ${id} sentence as it was, over more than one line.`}
                after={`The ${id} one.`}
                reason="Shorter."
                editable
                state={taken.includes(id) ? "taken" : "open"}
                onTake={() => take(id)}
                onLeave={() => setCurrent(undefined)}
              />{" "}
              After it.
            </p>
          ))}
        </ProposedChanges>
      </div>
    </div>
  );
}

function LongCard() {
  return (
    <ScrollArea style={{ width: 300, height: 300 }}>
      <Card>
        {Array.from({ length: 12 }, (_, at) => (
          <input key={at} aria-label={`Line ${at + 1}`} />
        ))}
        <CardFooter sticky>
          <button>Send</button>
        </CardFooter>
      </Card>
    </ScrollArea>
  );
}

const trip = [
  {
    id: "train",
    question: "Which train?",
    kind: "single",
    options: [{ value: "early", label: "The early one" }],
  },
  {
    id: "hotel",
    question: "What should the hotel have?",
    kind: "multiple",
    options: [
      { value: "near", label: "A short walk" },
      { value: "quiet", label: "A quiet room" },
    ],
  },
  { id: "wishes", question: "Anything else?", kind: "text", optional: true },
] as const;

const wide = Array.from(
  { length: 30 },
  (_, at) => `line ${at + 1}${" and on".repeat(at % 9 === 0 ? 12 : 1)}\n`,
);

function FoldsInChat() {
  const [isFolded, setFolded] = useState(false);
  const thread = useRef<ChatThreadActions>(null);
  return (
    <div style={{ height: 300 }}>
      <button type="button" onClick={() => setFolded(true)}>
        Fold
      </button>
      <button type="button" onClick={() => thread.current?.scrollToEnd()}>
        End
      </button>
      <ChatThread actionsRef={thread} openAt="end" style={{ height: "100%" }}>
        <ChatThreadItem message="steps">
          <div style={{ height: isFolded ? 40 : 900 }}>Steps</div>
        </ChatThreadItem>
        <ChatThreadItem message="answer">
          <p id="answer" style={{ margin: 0, height: 200 }}>
            Answer
          </p>
        </ChatThreadItem>
      </ChatThread>
    </div>
  );
}

const asked = [
  ...Array.from({ length: 20 }, (_, at) => ({
    message: `early ${at}`,
    text: `Early question ${at + 1}`,
  })),
  { message: "first", text: "When does it open?" },
  { message: "second", text: "Is there parking?", heading: "Today" },
  { message: "third", text: "And a table for six?" },
];

function QuestionsInChat() {
  const [count, setCount] = useState(asked.length);
  const thread = useRef<ChatThreadActions>(null);
  return (
    <div style={{ height: 400 }}>
      <button type="button" onClick={() => setCount(1)}>
        One
      </button>
      <ChatThreadQuestions thread={thread} questions={asked.slice(0, count)} />
      <ChatThread actionsRef={thread} style={{ height: "100%" }}>
        {asked.map(({ message, text }) => (
          <ChatThreadItem key={message} message={message} startsTurn>
            <p style={{ margin: 0, height: 500 }}>{text}</p>
          </ChatThreadItem>
        ))}
      </ChatThread>
    </div>
  );
}

function CitedText() {
  const [sources, setSources] = useState([{ title: "Guide", place: "Files" }]);
  return (
    <Message from="agent">
      <button
        type="button"
        onClick={() =>
          setSources([...sources, { title: "Plan", place: "Mail" }])
        }
      >
        More
      </button>
      <MessageContent>
        <ProseCitations sources={sources}>
          <p>
            Two <strong>rooms [1]</strong> are free [1, 2]. <code>a[1]</code>
          </p>
          <ul>
            <li>
              <Said>Call first [7] [1</Said>
            </li>
          </ul>
        </ProseCitations>
      </MessageContent>
      <MessageCopyButton />
    </Message>
  );
}

// As a component of a Markdown renderer.
function Said({ children }: { readonly children: ReactNode }) {
  return <ProseCitations>{children}</ProseCitations>;
}

function ChangesInCode() {
  const [current, setCurrent] = useState<string>();
  const [taken, setTaken] = useState<readonly string[]>([]);
  const stateOf = (id: string) => (taken.includes(id) ? "taken" : "open");
  const take = (id: string) => {
    setTaken([...taken, id]);
    setCurrent(id === "long" ? "short" : undefined);
  };
  return (
    <ScrollArea style={{ width: 480, height: 300 }}>
      <CodeChanges
        code={["top\n", ...wide, "middle\n", "old end\n"].join("")}
        changes={[
          {
            id: "long",
            state: stateOf("long"),
            reason: "Says it anew.",
            edits: [{ line: 2, remove: 2, add: wide.slice(2, 28).join("") }],
            earlier: [
              {
                edits: [{ line: 2, remove: 1, add: "first try\n" }],
                outcome: "Its test failed.",
              },
            ],
          },
          {
            id: "short",
            state: stateOf("short"),
            reason: "Ends it.",
            edits: [{ line: 33, remove: 1, add: "new end\n" }],
          },
        ]}
        current={current}
        onCurrentChange={setCurrent}
        onTake={take}
        onLeave={() => setCurrent(undefined)}
      />
    </ScrollArea>
  );
}

function BarOverText() {
  const [places, setPlaces] = useState([
    { id: "a", label: "Opening" },
    { id: "b", label: "Closing" },
  ]);
  const [current, setCurrent] = useState<string>();
  return (
    <ScrollArea
      style={{ height: 300 }}
      foot={
        <ChangeBar
          title={`${places.length} suggestions`}
          places={places}
          current={current}
          onCurrentChange={setCurrent}
          onTakeAll={() => setPlaces([])}
          onLeaveAll={() => setPlaces([])}
        />
      }
    >
      <p style={{ height: 600 }}>A long letter</p>
      <p id="last">Kind regards</p>
    </ScrollArea>
  );
}

function Errands() {
  const [errands, setErrands] = useState(["Post", "Bank", "Baker", "Florist"]);
  return (
    <SortableList
      label="Errands"
      items={errands}
      itemKey={(name) => name}
      itemName={(name) => name}
      isFixed={(name) => name === "Bank"}
      onItemsChange={(next) => {
        tell(next.join(" "));
        setErrands(next);
      }}
    >
      {(name) => <span id={name}>{name}</span>}
    </SortableList>
  );
}

export const cases = {
  "errands in order": Errands,
  "changes in code": () => <ChangesInCode />,
  "questions in chat": () => <QuestionsInChat />,
  "cited text": () => <CitedText />,
  "folds in chat": () => <FoldsInChat />,
  "bar over text": () => <BarOverText />,
  "long card": () => <LongCard />,
  "earlier answers": () => (
    <Questionnaire
      questions={trip}
      answers={{
        train: { chosen: [], text: "The night train" },
        hotel: { chosen: ["near", "quiet"], text: "" },
      }}
      onSubmit={() => {}}
    />
  ),
  "changes in text": () => <ChangesInText />,
  "cut title": () => (
    <Card size="small" style={{ width: 160 }}>
      <CardTitle lines={1} trailing={<Badge>New</Badge>}>
        A title that goes on for longer than its card
      </CardTitle>
      <CardTitle lines={1}>Short</CardTitle>
    </Card>
  ),
  "broken-picture": () => (
    <>
      <Avatar name="Emma Clark" identity="u-1" />
      <Avatar
        name="Emma Hughes"
        identity="u-1"
        src="data:image/png;base64,AAAA"
      />
    </>
  ),
  "time-range": () => (
    <TimePicker
      mode="range"
      label="Meeting"
      defaultValue={{ start: "10:00", end: "11:30" }}
      unavailable={(time) => time >= "12:00" && time < "13:00"}
      onValueChange={chose}
    />
  ),
  night: () => (
    <TimePicker
      mode="range"
      label="Shift"
      defaultValue={{ start: "21:00", end: "22:30" }}
      onValueChange={chose}
    />
  ),
  moments: moments({}),
  "moments-in-tokyo": moments({ timeZone: "Asia/Tokyo" }),
  "low-block": () => (
    <Availability
      timeZone="UTC"
      days={[newYear]}
      people={["Grace", "Daniel"].map((name) => ({
        id: name,
        name,
        busy: [{ start: newYear, end: newYear + 24 * hour }],
      }))}
      value={{ start: newYear + 9.5 * hour, end: newYear + 10 * hour }}
      onValueChange={() => undefined}
      style={{ width: 200 }}
    />
  ),
  "long-list": () => (
    <Select defaultOpen defaultValue="Hour 20">
      <SelectTrigger aria-label="Hour">
        <SelectValue />
      </SelectTrigger>
      <SelectContent>
        {hours.map((each) => (
          <SelectItem key={each} value={each}>
            {each}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  ),
  hanging: () => <Hanging />,
  "hanging-and-stays": () => <Hanging stays />,
  "hanging-in-a-dialog": () => (
    <dialog ref={(dialog) => dialog?.showModal()}>
      <Hanging />
    </dialog>
  ),
  "hanging-in-a-window": () => (
    <InAnotherWindow>
      <Hanging />
    </InAnotherWindow>
  ),
  proposals: () => (
    <RadioGroup aria-label="Train" defaultValue="early">
      <RadioTile
        value="early"
        note="Arrives 11:59"
        differences={["30 min earlier"]}
        reason="Leaves room"
        recommended="Best"
      >
        09:33
      </RadioTile>
      <RadioTile value="late" differences={["30 min later"]}>
        10:03
      </RadioTile>
    </RadioGroup>
  ),
  "way-out": () => (
    <>
      {[2, 3].map((count) =>
        [true, false].map((other) => (
          <RadioGroup
            key={`${count} ${other}`}
            aria-label={`${count} and ${other ? "another" : "one more"}`}
          >
            {["Home", "Office", "Studio"].slice(0, count).map((name) => (
              <RadioTile key={name} value={name} note="218 Maple St, Brooklyn">
                {name}
              </RadioTile>
            ))}
            <RadioTile value="last" other={other}>
              Last
            </RadioTile>
          </RadioGroup>
        )),
      )}
    </>
  ),
  ...heldParts,
  words: () => (
    <>
      <Pagination page={2} pageCount={9} onPageChange={() => undefined} />
      <Calendar value="2026-12-07" onChange={() => undefined} />
      <SearchField />
    </>
  ),
  japanese: () => (
    <UiTextProvider language="ja">
      <Pagination page={2} pageCount={9} onPageChange={() => undefined} />
      <Calendar value="2026-12-07" onChange={() => undefined} />
    </UiTextProvider>
  ),
  days: () => (
    <UiTextProvider language="en">
      <Calendar value="" onChange={() => undefined} />
    </UiTextProvider>
  ),
  edit: () => (
    <InlineEdit
      label="Title"
      initial="First"
      onSave={(value) => tell(`saved ${value}`)}
      onCancel={() => tell("cancelled")}
    />
  ),
  "row-menu": () => (
    <List>
      <ListItem>
        <ListRow render={<button />}>
          <ListText title="Lunch order" />
        </ListRow>
        <ListRowActions>
          <Menu>
            <MenuTrigger>More</MenuTrigger>
            <MenuContent>
              <MenuItem>Archive</MenuItem>
            </MenuContent>
          </Menu>
        </ListRowActions>
      </ListItem>
    </List>
  ),
  fields: () => (
    <>
      <Input aria-label="Mail" />
      <SearchField label="Search" ref={(field) => field?.focus()} />
      <SecretField aria-label="Key" ref={(field) => field?.focus()} />
      <SidebarSearch label="Pages" ref={(field) => field?.focus()} />
    </>
  ),
  saving: Saving,
  wide: () => (
    <div style={{ width: 300 }}>
      <CodeBlock fileName="wide" code={line} />
      <CodeBlock fileName="narrow" code="a line" />
      <ScrollArea horizontal>
        <div style={{ width: 900 }}>
          <button>Inside</button>
        </div>
      </ScrollArea>
    </div>
  ),
  // The second strip comes under the pointer once the page has scrolled.
  wheel: () => (
    <ScrollArea style={{ width: 300, height: 600 }}>
      <ScrollArea horizontal wheelSideways>
        <div style={{ width: 900, height: 100 }} />
      </ScrollArea>
      <Carousel itemWidth={200} style={{ marginTop: 200 }}>
        <CarouselContent>
          <CarouselItem style={{ height: 100 }} />
          <CarouselItem />
          <CarouselItem />
          <CarouselItem />
        </CarouselContent>
      </Carousel>
      <div dir="rtl" style={{ marginTop: 50 }}>
        <ScrollArea horizontal wheelSideways>
          <div style={{ width: 900, height: 100 }} />
        </ScrollArea>
      </div>
      <div style={{ height: 2000 }} />
    </ScrollArea>
  ),
  // One name twice, and only the first is where one reads. In these fonts its bold form is a fraction wider than Safari
  // makes a box as wide as its words.
  contents: () => (
    <div lang="zh" style={{ fontFamily: "Arial, PingFang SC" }}>
      <PageContents
        breakpoint={0}
        items={[
          { id: "first", label: "Schema 校验" },
          { id: "second", label: "Schema 校验" },
        ]}
      />
      <h2 id="first">Schema 校验</h2>
      <h2 id="second" style={{ marginTop: 2000 }}>
        Schema 校验
      </h2>
    </div>
  ),
  contentsLine: () => (
    <div id="scroller" style={{ width: 320, height: 300, overflow: "auto" }}>
      <div id="gutter" style={{ paddingInline: 20 }}>
        <PageContents
          breakpoint={100_000}
          items={[
            { id: "first", label: "Before" },
            { id: "second", label: "After" },
          ]}
        />
        <h2 id="first" style={{ margin: 0 }}>
          Before
        </h2>
        <h2 id="second" style={{ margin: "900px 0" }}>
          After
        </h2>
      </div>
    </div>
  ),
  refs: () => (
    <>
      <ScrollArea viewportRef={follows.area}>Words</ScrollArea>
      <InlineEdit label="Title" initial="First" ref={follows.edit} />
      <Calendar value="" onChange={() => undefined} dayRef={follows.day} />
      <Dialog open modal={false}>
        <DialogContent ref={follows.dialog}>
          <DialogTitle>Plan</DialogTitle>
        </DialogContent>
      </Dialog>
    </>
  ),
  presses: () => (
    <>
      <Carousel
        label="Rooms"
        onIndexChange={(at) => tell(`moved to ${at}`)}
        ref={() => tell("rooms came")}
      >
        <CarouselContent onKeyDown={() => tell("key")}>
          <CarouselItem>One</CarouselItem>
          <CarouselItem>Two</CarouselItem>
        </CarouselContent>
        <CarouselNext onClick={() => tell("next")} />
      </Carousel>
      <ChipRemove onRemove={() => tell("removed")} onClick={() => tell("x")} />
    </>
  ),
  editedInPlace: () => (
    <div
      lang="ja"
      style={{
        display: "grid",
        width: 420,
        fontSize: 18,
        lineHeight: "28px",
        overflowWrap: "anywhere",
      }}
    >
      <span
        id="resting"
        className="ui-typed"
        style={{ whiteSpace: "pre-wrap" }}
      >
        {writtenInPlace}
      </span>
      <InlineEdit label="Point" initial={writtenInPlace} selectAll />
    </div>
  ),
  "side drawer": () => (
    <main>
      <Drawer side="left" defaultOpen>
        <DrawerContent>
          <DrawerTitle>Pages</DrawerTitle>
          <DrawerBody>
            {Array.from({ length: 80 }, (_, row) => (
              <p key={row}>Row {row + 1}</p>
            ))}
          </DrawerBody>
        </DrawerContent>
      </Drawer>
    </main>
  ),
  "first places": () => (
    <div id="around" style={{ width: 300 }}>
      <Slider aria-label="Volume" defaultValue={70} />
      <MessageQueue
        messages={[{ id: "one", text: "And the invoice?" }]}
        onEdit={() => undefined}
        onRemove={() => undefined}
        onSendNow={() => undefined}
      />
    </div>
  ),
  "short names": () => (
    <div id="around" style={{ width: 600 }}>
      <Tabs defaultValue="list">
        <TabsList label="View" widths="own" shorten="auto">
          <TabsTab value="list" short={Bed}>
            Checklist
          </TabsTab>
          <TabsTab value="talk" short={Bed}>
            Transcript
          </TabsTab>
        </TabsList>
      </Tabs>
    </div>
  ),
  "card actions": () => (
    <Card style={{ width: "100%" }}>
      <CardHeader>
        <CardTitle>A question for the customer</CardTitle>
        <CardActions>
          <Button tone="secondary">Skip</Button>
          <Button tone="primary">Confirmed</Button>
        </CardActions>
      </CardHeader>
      <a href="#terms">Terms</a>
    </Card>
  ),
  "long palette": LongPalette,
  "pressed rows": () => (
    <ScrollArea style={{ height: 600 }}>
      {Array.from({ length: 80 }, (_, row) => (
        <Button key={row} tone="secondary" style={{ display: "flex" }}>
          Row {row + 1}
        </Button>
      ))}
    </ScrollArea>
  ),
  "filled fields": () => <FilledFields />,
  "two cards": () => <TwoCards />,
  traced: () => (
    <TracedText>
      <p>
        Words before it.{" "}
        <Statement id="a">The first sentence has a source.</Statement> Words
        between. <Statement id="b">So does the second.</Statement> Words after.
      </p>
      <StatementSource of={["a", "b"]} words="The words of the source." />
    </TracedText>
  ),
} satisfies Readonly<Record<string, ComponentType>>;

export type CaseName = keyof typeof cases;

declare global {
  interface Window {
    behaviour: {
      readonly told: readonly string[];
      readonly show: (name: CaseName, served?: string) => void;
      readonly leave: () => void;
      readonly fillField: typeof fillField;
      readonly fillers: typeof fillers;
      readonly shareOut: typeof shareOut;
    };
  }
}

if (typeof document !== "undefined") {
  const place = document.getElementById("root")!;
  let root: Root | undefined;
  window.behaviour = {
    told,
    show: (name, served) => {
      const Case = cases[name];
      if (served === undefined) {
        root = createRoot(place);
        // Between two fields, for one to see where the Tab key goes on.
        root.render(
          name in heldParts ? (
            <>
              <input aria-label="Before" />
              <Case />
              <input aria-label="After" />
            </>
          ) : (
            <Case />
          ),
        );
        return;
      }
      place.innerHTML = served;
      root = hydrateRoot(
        place,
        <StrictMode>
          <Case />
        </StrictMode>,
        { onRecoverableError: (error) => tell(String(error)) },
      );
    },
    leave: () => root?.unmount(),
    fillField,
    shareOut,
    fillers,
  };
}
