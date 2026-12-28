import { Collapsible as BaseCollapsible } from "@base-ui/react/collapsible";
import { PreviewCard as BasePreviewCard } from "@base-ui/react/preview-card";
import { Radio as BaseRadio } from "@base-ui/react/radio";
import { RadioGroup as BaseRadioGroup } from "@base-ui/react/radio-group";
import { Select as BaseSelect } from "@base-ui/react/select";
import { Hotel, TrainFront } from "lucide-react";
import type { ReactNode } from "react";
import { AgentField } from "../registry/ui/agent-field";
import { AgentSteps } from "../registry/ui/agent-steps";
import { Alternatives } from "../registry/ui/alternatives";
import { Approval } from "../registry/ui/approval";
import { Attachment } from "../registry/ui/attachment";
import { AttendeeList } from "../registry/ui/attendee-list";
import { Availability } from "../registry/ui/availability";
import { BookingCard } from "../registry/ui/booking-card";
import { AudioVisualizer } from "../registry/ui/audio-visualizer";
import { ChatThread, ChatThreadItem } from "../registry/ui/chat-thread";
import { Checkpoint } from "../registry/ui/checkpoint";
import { InlineCitation } from "../registry/ui/citation";
import { Composer } from "../registry/ui/composer";
import { ContextMeter } from "../registry/ui/context-meter";
import { Dictation } from "../registry/ui/dictation";
import {
  DocumentPage,
  DocumentPlace,
  DocumentView,
} from "../registry/ui/document-view";
import { FindingList } from "../registry/ui/finding-list";
import { FileChanges } from "../registry/ui/file-changes";
import { Conversation, Message, MessageContent } from "../registry/ui/message";
import { EditableContent } from "../registry/ui/message-editor";
import { MessageQueue } from "../registry/ui/message-queue";
import { ModelPicker } from "../registry/ui/model-picker";
import { Plan } from "../registry/ui/plan";
import { ProposedChange } from "../registry/ui/proposed-change";
import { Questionnaire } from "../registry/ui/questionnaire";
import { Comparison } from "../registry/ui/comparison";
import { OrderSummary } from "../registry/ui/order-summary";
import { StepTrack } from "../registry/ui/step-track";
import { Price } from "../registry/ui/price";
import { PriceOffers } from "../registry/ui/price-offers";
import { RankedChoice } from "../registry/ui/ranked-choice";
import { ReadAloud } from "../registry/ui/read-aloud";
import { Reasoning } from "../registry/ui/reasoning";
import { Recording } from "../registry/ui/recording";
import { type ReviewItem, ReviewStrip } from "../registry/ui/review-strip";
import { SourceConflict } from "../registry/ui/source-conflict";
import { SubAgent } from "../registry/ui/sub-agent";
import { Suggestion, SuggestionList } from "../registry/ui/suggestion";
import { Terminal } from "../registry/ui/terminal";
import {
  Statement,
  StatementSource,
  TracedText,
} from "../registry/ui/traced-text";
import { TripTimeline } from "../registry/ui/trip-timeline";
import { ToolCall } from "../registry/ui/tool-call";
import { VersionList } from "../registry/ui/version-list";
import { VoiceAvatar } from "../registry/ui/voice-avatar";
import { VoiceConversation } from "../registry/ui/voice-conversation";
import type { Cases } from "./case";

const nothing = () => undefined;
const quiet = () => 0;
const steps = [
  { id: "export", state: "done", text: "Exported 48 rows", durationMs: 6200 },
  { id: "compare", state: "done", text: "Compared them", durationMs: 14_300 },
  { id: "find", state: "done", text: "Found two gaps", durationMs: 4100 },
] as const;
const models = [
  { value: "standard", label: "Standard", note: "For most things" },
  { value: "fast", label: "Fast", note: "Short answers" },
  { value: "deep", label: "Deep", note: "Thinks longer" },
] as const;

function Opens({
  title,
  open = false,
  children,
}: {
  readonly title: string;
  readonly open?: boolean;
  readonly children: ReactNode;
}) {
  return (
    <BaseCollapsible.Root defaultOpen={open}>
      <BaseCollapsible.Trigger>{title}</BaseCollapsible.Trigger>
      <BaseCollapsible.Panel>{children}</BaseCollapsible.Panel>
    </BaseCollapsible.Root>
  );
}

function Steps() {
  return (
    <ol>
      {steps.map((step) => (
        <li key={step.id}>{step.text}</li>
      ))}
    </ol>
  );
}

function Card({
  name,
  children,
}: {
  readonly name: string;
  readonly children: ReactNode;
}) {
  return (
    <BasePreviewCard.Root>
      <BasePreviewCard.Trigger render={<button type="button" />}>
        {name}
      </BasePreviewCard.Trigger>
      <BasePreviewCard.Portal>
        <BasePreviewCard.Positioner>
          <BasePreviewCard.Popup>{children}</BasePreviewCard.Popup>
        </BasePreviewCard.Positioner>
      </BasePreviewCard.Portal>
    </BasePreviewCard.Root>
  );
}

const tripDay = new Date(2027, 0, 20).getTime();
const tripHour = 3_600_000;
const tripStops = (turn: number) => [
  {
    id: "train",
    icon: TrainFront,
    start: tripDay + (9 + (turn % 2)) * tripHour,
    end: tripDay + (11 + (turn % 2)) * tripHour,
    title: "Train",
  },
  {
    id: "hotel",
    icon: Hotel,
    start: tripDay + 13 * tripHour,
    end: tripDay + 16 * tripHour,
    title: "Hotel",
  },
];
const benchPeople = ["Ana", "Ben"].map((name, index) => ({
  id: name,
  name,
  busy: [
    {
      start: tripDay + (9 + index) * tripHour,
      end: tripDay + (12 + index) * tripHour,
    },
  ],
}));
const benchDays = [tripDay];

const benchLevels = Array.from({ length: 60 }, (_, index) => (index % 7) / 7);
const benchFindings = ["Eight pages", "Before May", "One contact"];
const benchVersions = ["Shorter", "First draft"].map((name, index) => ({
  id: String(index),
  name,
  at: tripDay + index,
}));

const reviewItems: readonly ReviewItem[] = [
  { id: "shop", asks: false },
  { id: "date", asks: true },
  { id: "total", asks: true },
];

export const agents = {
  "agent-steps": {
    mochi: ({ turn }) => (
      <AgentSteps durationMs={38_000 + turn * 1000} steps={steps} />
    ),
    bare: ({ turn }) => (
      <Opens title={`Worked for ${38 + turn} s`}>
        <Steps />
      </Opens>
    ),
  },
  approval: {
    mochi: ({ turn }) => (
      <Approval
        request={`Send the mail ${turn}?`}
        facts={[["To", "Sato"]]}
        onDecide={nothing}
      />
    ),
    bare: ({ turn }) => (
      <section>
        <p>Send the mail {turn}?</p>
        <dl>
          <dt>To</dt>
          <dd>Sato</dd>
        </dl>
        <input aria-label="Reply" />
        <button type="button">Deny</button>
        <button type="button">Allow</button>
      </section>
    ),
    act: "none",
  },
  attachment: {
    mochi: ({ turn }) => (
      <Attachment
        name="contract.pdf"
        bytes={842_000 + turn * 1000}
        onOpen={nothing}
      />
    ),
    bare: ({ turn }) => (
      <button type="button">
        <span>contract.pdf</span>
        <span>{842 + turn} KB</span>
      </button>
    ),
  },
  "audio-visualizer": {
    mochi: () => <AudioVisualizer level={quiet} style={{ width: 160 }} />,
    bare: () => <canvas width={160} height={32} />,
    act: "none",
  },
  "chat-thread": {
    mochi: ({ turn }) => (
      <div style={{ height: 280 }}>
        <ChatThread>
          <ChatThreadItem message="question" startsTurn>
            <p>When is it due?</p>
          </ChatThreadItem>
          <ChatThreadItem message="answer">
            <p>On the {turn + 1}st.</p>
          </ChatThreadItem>
        </ChatThread>
      </div>
    ),
    bare: ({ turn }) => (
      <div style={{ height: 280, overflow: "auto" }} role="log">
        <div>
          <p>When is it due?</p>
        </div>
        <div>
          <p>On the {turn + 1}st.</p>
        </div>
      </div>
    ),
    act: "none",
  },
  checkpoint: {
    mochi: ({ turn }) => (
      <Checkpoint name={`Draft ${turn}`} at="14:32" onReturn={nothing} />
    ),
    bare: ({ turn }) => (
      <div>
        <span>Draft {turn}</span>
        <span>14:32</span>
        <button type="button">Return</button>
      </div>
    ),
    act: "none",
  },
  citation: {
    mochi: ({ turn }) => (
      <InlineCitation
        number={turn + 1}
        source={{ title: "Travel policy", place: "Handbook" }}
      />
    ),
    bare: ({ turn }) => <Card name={`${turn + 1}`}>Travel policy</Card>,
    act: "hover",
  },
  composer: {
    mochi: ({ turn }) => (
      <Composer placeholder={`Write ${turn}`} onSend={nothing} />
    ),
    bare: ({ turn }) => (
      <form>
        <textarea aria-label="Message" placeholder={`Write ${turn}`} />
        <button type="submit">Send</button>
      </form>
    ),
    act: "type",
  },
  "context-meter": {
    mochi: ({ turn }) => (
      <ContextMeter
        used={84_000 + turn * 1000}
        limit={200_000}
        parts={[["Files", 32_000]]}
      />
    ),
    bare: ({ turn }) => (
      <Card name={`${42 + turn} %`}>
        <p>Files 32,000</p>
      </Card>
    ),
    act: "hover",
  },
  dictation: {
    mochi: ({ turn }) => (
      <Dictation
        phase="listening"
        level={quiet}
        hasText={turn % 2 === 1}
        onAccept={nothing}
        onCancel={nothing}
        onRetry={nothing}
      />
    ),
    bare: () => (
      <div>
        <button type="button">Cancel</button>
        <canvas width={320} height={32} />
        <button type="button">Accept</button>
      </div>
    ),
    act: "none",
  },
  "file-changes": {
    mochi: ({ turn }) => (
      <FileChanges
        files={[
          { path: "site/form.tsx", added: 38 + turn, removed: 12 },
          { path: "site/form.css", added: 9, removed: 4 },
        ]}
      />
    ),
    bare: ({ turn }) => (
      <Opens title="2 files" open>
        <ul>
          <li>site/form.tsx +{38 + turn} −12</li>
          <li>site/form.css +9 −4</li>
        </ul>
      </Opens>
    ),
  },
  message: {
    mochi: ({ turn }) => (
      <Conversation>
        <Message from="user">
          <MessageContent>When is it due? {turn}</MessageContent>
        </Message>
      </Conversation>
    ),
    bare: ({ turn }) => (
      <div role="log">
        <div>
          <p>When is it due? {turn}</p>
        </div>
      </div>
    ),
    act: "none",
  },
  "message-editor": {
    mochi: ({ turn }) => (
      <Message from="user">
        <EditableContent text={`When is it due? ${turn}`} onSend={nothing} />
      </Message>
    ),
    bare: ({ turn }) => (
      <div>
        <p>When is it due? {turn}</p>
        <button type="button">Edit</button>
      </div>
    ),
    act: "none",
  },
  "message-queue": {
    mochi: ({ turn }) => (
      <MessageQueue
        messages={[{ id: "1", text: `And the hotel? ${turn}` }]}
        onEdit={nothing}
        onRemove={nothing}
        onSendNow={nothing}
      />
    ),
    bare: ({ turn }) => (
      <ul>
        <li>
          And the hotel? {turn}
          <button type="button">Edit</button>
          <button type="button">Remove</button>
          <button type="button">Send now</button>
        </li>
      </ul>
    ),
    act: "none",
  },
  "model-picker": {
    mochi: ({ turn }) => (
      <ModelPicker
        models={models}
        model={turn % 2 === 1 ? "fast" : "standard"}
        onModelChange={nothing}
      />
    ),
    bare: ({ turn }) => (
      <BaseSelect.Root
        value={turn % 2 === 1 ? "fast" : "standard"}
        items={models}
        onValueChange={nothing}
      >
        <BaseSelect.Trigger aria-label="Model">
          <BaseSelect.Value />
        </BaseSelect.Trigger>
        <BaseSelect.Portal>
          <BaseSelect.Positioner>
            <BaseSelect.Popup>
              {models.map((model) => (
                <BaseSelect.Item key={model.value} value={model.value}>
                  <BaseSelect.ItemText>{model.label}</BaseSelect.ItemText>
                </BaseSelect.Item>
              ))}
            </BaseSelect.Popup>
          </BaseSelect.Positioner>
        </BaseSelect.Portal>
      </BaseSelect.Root>
    ),
  },
  plan: {
    mochi: ({ turn }) => <Plan title={`Plan ${turn}`} steps={steps} />,
    bare: ({ turn }) => (
      <Opens title={`Plan ${turn}`} open>
        <Steps />
      </Opens>
    ),
  },
  questionnaire: {
    mochi: ({ turn }) => (
      <Questionnaire
        questions={[
          {
            id: "format",
            question: `Which format? ${turn}`,
            kind: "single",
            options: [
              { value: "page", label: "A page" },
              { value: "slides", label: "Slides" },
            ],
          },
        ]}
        onSubmit={nothing}
      />
    ),
    bare: ({ turn }) => (
      <form>
        <fieldset>
          <legend>Which format? {turn}</legend>
          <label>
            <input type="radio" name="format" />A page
          </label>
          <label>
            <input type="radio" name="format" />
            Slides
          </label>
          <input aria-label="Something else" />
        </fieldset>
        <button type="submit">Send</button>
      </form>
    ),
    act: "none",
  },
  "read-aloud": {
    mochi: ({ turn }) => (
      <ReadAloud
        state={turn % 2 === 1 ? "playing" : "stopped"}
        onStateChange={nothing}
      />
    ),
    bare: ({ turn }) => (
      <button type="button">{turn % 2 === 1 ? "Pause" : "Read"}</button>
    ),
  },
  reasoning: {
    mochi: ({ turn }) => (
      <Reasoning durationMs={11_800 + turn * 1000}>Two gaps.</Reasoning>
    ),
    bare: ({ turn }) => (
      <Opens title={`Thought for ${11 + turn} s`}>Two gaps.</Opens>
    ),
  },
  "sub-agent": {
    mochi: ({ turn }) => (
      <SubAgent
        name="Venue"
        text={`Looked at ${turn} rooms`}
        state="done"
        durationMs={8700}
        steps={steps}
        result="Room 3 is free."
      />
    ),
    bare: ({ turn }) => (
      <Opens title={`Venue: looked at ${turn} rooms`}>
        <Steps />
        <p>Room 3 is free.</p>
      </Opens>
    ),
  },
  suggestion: {
    mochi: ({ turn }) => (
      <SuggestionList onSend={nothing}>
        <Suggestion>{`Who is late? ${turn}`}</Suggestion>
        <Suggestion>Remind them</Suggestion>
      </SuggestionList>
    ),
    bare: ({ turn }) => (
      <ul>
        <li>
          <button type="button">Who is late? {turn}</button>
        </li>
        <li>
          <button type="button">Remind them</button>
        </li>
      </ul>
    ),
  },
  terminal: {
    mochi: ({ turn }) => (
      <Terminal
        command="ledger import expenses.csv"
        output={`Imported ${turn} rows`}
        state="done"
        text="Imported the expenses"
        durationMs={5500}
        exitCode={0}
      />
    ),
    bare: ({ turn }) => (
      <Opens title="Imported the expenses">
        <pre>Imported {turn} rows</pre>
      </Opens>
    ),
  },
  "tool-call": {
    mochi: ({ turn }) => (
      <ToolCall
        state="done"
        text="Looked up the contacts"
        durationMs={1400 + turn * 1000}
        input={[["Company", "Aoba"]]}
        output="Two people"
      />
    ),
    bare: ({ turn }) => (
      <Opens title={`Looked up the contacts, ${1 + turn} s`}>
        <p>Company: Aoba</p>
        <p>Two people</p>
      </Opens>
    ),
  },
  "voice-avatar": {
    mochi: ({ turn }) => (
      <VoiceAvatar
        state={turn % 2 === 1 ? "thinking" : "listening"}
        level={quiet}
        size={96}
      />
    ),
    bare: () => (
      <svg width={96} viewBox="0 0 96 96">
        <circle cx="48" cy="48" r="40" />
      </svg>
    ),
    act: "none",
  },
  "voice-conversation": {
    mochi: ({ turn }) => (
      <VoiceConversation
        state="listening"
        level={quiet}
        muted={turn % 2 === 1}
        onMutedChange={nothing}
        onInterrupt={nothing}
        onEnd={nothing}
      />
    ),
    bare: ({ turn }) => (
      <section>
        <svg width={96} viewBox="0 0 96 96">
          <circle cx="48" cy="48" r="40" />
        </svg>
        <button type="button" aria-pressed={turn % 2 === 1}>
          Mute
        </button>
        <button type="button">End</button>
      </section>
    ),
    act: "none",
  },
  "agent-field": {
    mochi: ({ turn }) => (
      <AgentField
        label="Total"
        value={`$${40 + turn}.60`}
        asks="The two totals differ."
        readings={[{ value: "$43.60" }, { value: "$48.60" }]}
        onCheck={nothing}
      />
    ),
    bare: ({ turn }) => (
      <BaseCollapsible.Root>
        <BaseCollapsible.Trigger>
          Total <strong>{`$${40 + turn}.60`}</strong>
        </BaseCollapsible.Trigger>
        <BaseCollapsible.Panel>
          <p>The two totals differ.</p>
          <button type="button">$43.60</button>
          <button type="button">$48.60</button>
        </BaseCollapsible.Panel>
      </BaseCollapsible.Root>
    ),
  },
  "review-strip": {
    mochi: ({ turn }) => (
      <ReviewStrip
        items={reviewItems}
        checks={{}}
        current={turn % 2 === 0 ? "date" : "total"}
        onCurrentChange={nothing}
      />
    ),
    bare: ({ turn }) => (
      <div>
        {reviewItems.map(({ id }) => (
          <button
            key={id}
            type="button"
            aria-current={id === (turn % 2 === 0 ? "date" : "total")}
          >
            {id}
          </button>
        ))}
        <span>2 to check</span>
        <button type="button">Previous</button>
        <button type="button">Next</button>
      </div>
    ),
    act: "none",
  },
  "document-view": {
    mochi: ({ turn }) => (
      <div style={{ width: 320, height: 240 }}>
        <DocumentView label="Receipt" place={turn % 2 === 0 ? "date" : "total"}>
          <DocumentPage>
            <DocumentPlace id="date">4 March</DocumentPlace>
            <DocumentPlace id="total">$43.60</DocumentPlace>
          </DocumentPage>
        </DocumentView>
      </div>
    ),
    bare: ({ turn }) => (
      <div style={{ width: 320, height: 240, overflow: "hidden" }}>
        <article>
          <span data-shown={turn % 2 === 0}>4 March</span>
          <span data-shown={turn % 2 === 1}>$43.60</span>
        </article>
        <button type="button">Closer</button>
      </div>
    ),
    act: "none",
  },
  "trip-timeline": {
    mochi: ({ turn }) => (
      <TripTimeline
        days={[
          {
            id: "day",
            label: "Wednesday",
            start: tripDay + 8 * tripHour,
            stops: tripStops(turn),
          },
        ]}
      />
    ),
    bare: ({ turn }) => (
      <section aria-label="Wednesday">
        <ol>
          {tripStops(turn).map(({ id, start, title }) => (
            <li key={id}>
              <span>{new Date(start).getHours()}</span> {title}
            </li>
          ))}
        </ol>
      </section>
    ),
    act: "none",
  },
  "ranked-choice": {
    mochi: ({ turn }) => (
      <RankedChoice
        label="Lamps"
        counting={turn % 2 === 0 ? ["small"] : ["bright"]}
        onCountingChange={nothing}
        criteria={[
          { id: "bright", label: "Brighter" },
          { id: "small", label: "Smaller" },
        ]}
        items={[
          {
            value: "arm",
            label: "Long Arm",
            scores: { bright: 1, small: 0.2 },
          },
          { value: "clip", label: "Clip", scores: { bright: 0.2, small: 1 } },
        ]}
      />
    ),
    bare: ({ turn }) => (
      <div>
        <button type="button">Brighter</button>
        <button type="button">Smaller</button>
        <BaseRadioGroup aria-label="Lamps" value="arm">
          {(turn % 2 === 0 ? ["clip", "arm"] : ["arm", "clip"]).map((each) => (
            <BaseRadio.Root key={each} value={each}>
              {each}
            </BaseRadio.Root>
          ))}
        </BaseRadioGroup>
      </div>
    ),
    act: "none",
  },
  comparison: {
    mochi: ({ turn }) => (
      <Comparison
        label="Lamps"
        current={turn % 2 === 0 ? "arm" : "clip"}
        items={[
          { id: "arm", label: "Long Arm" },
          { id: "clip", label: "Clip" },
        ]}
        rows={[
          { id: "price", label: "Price", values: { arm: "$64", clip: "$29" } },
        ]}
      />
    ),
    bare: ({ turn }) => (
      <table>
        <tbody>
          <tr>
            <th>Price</th>
            <td data-current={turn % 2 === 0}>$64</td>
            <td data-current={turn % 2 === 1}>$29</td>
          </tr>
        </tbody>
      </table>
    ),
    act: "none",
  },
  "price-offers": {
    mochi: ({ turn }) => (
      <PriceOffers
        label="Shops"
        format={String}
        value={turn % 2 === 0 ? "a" : "b"}
        onValueChange={nothing}
        offers={[
          { value: "a", shop: "Homewell", price: 45 },
          { value: "b", shop: "Lamp Store", price: 42 },
        ]}
      />
    ),
    bare: ({ turn }) => (
      <BaseRadioGroup aria-label="Shops" value={turn % 2 === 0 ? "a" : "b"}>
        <BaseRadio.Root value="b">Lamp Store 42</BaseRadio.Root>
        <BaseRadio.Root value="a">Homewell 45</BaseRadio.Root>
      </BaseRadioGroup>
    ),
  },
  "order-summary": {
    mochi: ({ turn }) => (
      <OrderSummary
        items={[{ id: "lamp", name: "Lamp", amount: "$42" }]}
        parts={[["Shipping", "$3"]]}
        total={turn % 2 === 0 ? "$45" : "$51"}
      />
    ),
    bare: ({ turn }) => (
      <dl>
        <dt>Lamp</dt>
        <dd>$42</dd>
        <dt>Total</dt>
        <dd>{turn % 2 === 0 ? "$45" : "$51"}</dd>
      </dl>
    ),
    act: "none",
  },
  price: {
    mochi: ({ turn }) => (
      <Price amount={turn % 2 === 0 ? 68 : 72} before={85} currency="USD" />
    ),
    bare: ({ turn }) => (
      <span>
        <span>{turn % 2 === 0 ? "$68" : "$72"}</span> <s>$85</s>
      </span>
    ),
    act: "none",
  },
  "step-track": {
    mochi: ({ turn }) => (
      <StepTrack
        label="Parcel"
        current={turn % 2 === 0 ? "packed" : "way"}
        steps={[
          { id: "packed", label: "Packed" },
          { id: "way", label: "On its way" },
          { id: "there", label: "Delivered" },
        ]}
      />
    ),
    bare: ({ turn }) => (
      <ol>
        {["Packed", "On its way", "Delivered"].map((each, at) => (
          <li key={each} aria-current={at === turn % 2 ? "step" : undefined}>
            {each}
          </li>
        ))}
      </ol>
    ),
    act: "none",
  },
  alternatives: {
    mochi: ({ turn }) => (
      <Alternatives
        label="Train"
        value={turn % 2 === 0 ? "a" : "b"}
        onValueChange={nothing}
        items={[
          { value: "a", label: "09:33", differences: ["30 min earlier"] },
          { value: "b", label: "10:03", differences: ["30 min later"] },
        ]}
      />
    ),
    bare: ({ turn }) => (
      <BaseRadioGroup aria-label="Train" value={turn % 2 === 0 ? "a" : "b"}>
        <BaseRadio.Root value="a">
          09:33 <span>30 min earlier</span>
        </BaseRadio.Root>
        <BaseRadio.Root value="b">
          10:03 <span>30 min later</span>
        </BaseRadio.Root>
      </BaseRadioGroup>
    ),
    act: "none",
  },
  "attendee-list": {
    mochi: ({ turn }) => (
      <AttendeeList
        people={[
          {
            id: "ana",
            name: "Ana Reyes",
            state: turn % 2 === 0 ? "waiting" : "accepted",
          },
        ]}
      />
    ),
    bare: ({ turn }) => (
      <ul>
        <li>
          Ana Reyes <span>{turn % 2 === 0 ? "Waiting" : "Accepted"}</span>
        </li>
      </ul>
    ),
    act: "none",
  },
  "booking-card": {
    mochi: ({ turn }) => (
      <BookingCard
        icon={TrainFront}
        title="Train"
        from={{ time: "09:33", place: "New York" }}
        to={{ time: "11:59", place: "Baltimore" }}
        number={`NL-${100 + turn}`}
      />
    ),
    bare: ({ turn }) => (
      <article aria-label="Train">
        <strong>Train</strong>
        <p>09:33 New York, 11:59 Baltimore</p>
        <dl>
          <dt>Confirmation</dt>
          <dd>{`NL-${100 + turn}`}</dd>
        </dl>
        <button type="button">Copy</button>
      </article>
    ),
    act: "none",
  },
  availability: {
    mochi: ({ turn }) => (
      <Availability
        days={benchDays}
        people={benchPeople}
        value={{
          start: tripDay + (14 + (turn % 3)) * tripHour,
          end: tripDay + (15 + (turn % 3)) * tripHour,
        }}
        onValueChange={nothing}
      />
    ),
    bare: ({ turn }) => (
      <div role="group" aria-label="Availability">
        {benchPeople.map(({ id, busy }) =>
          busy.map(({ start }) => <span key={`${id} ${start}`}>{id}</span>),
        )}
        <div role="slider" aria-valuenow={14 + (turn % 3)} tabIndex={0} />
      </div>
    ),
    act: "none",
  },
  recording: {
    mochi: ({ turn }) => (
      <Recording
        label="Call"
        durationMs={24_000}
        levels={benchLevels}
        position={turn * 1000}
        words={[{ start: 0, text: "Twelve tables." }]}
        onSeek={nothing}
        onPlayingChange={nothing}
      />
    ),
    bare: ({ turn }) => (
      <div>
        <button type="button">Play</button>
        <input type="range" max={24} value={turn} onChange={nothing} />
        <span>00:{turn}</span>
        <ol>
          <li>Twelve tables.</li>
        </ol>
      </div>
    ),
  },
  "finding-list": {
    mochi: ({ turn }) => (
      <FindingList
        label="Findings"
        current={String(turn % 3)}
        onSelect={nothing}
        findings={benchFindings.map((text, index) => ({
          id: String(index),
          text,
          place: `Page ${index + 1}`,
        }))}
      />
    ),
    bare: ({ turn }) => (
      <ul>
        {benchFindings.map((text, index) => (
          <li key={text}>
            <button type="button" aria-pressed={index === turn % 3}>
              {text} <span>Page {index + 1}</span>
            </button>
          </li>
        ))}
      </ul>
    ),
  },
  "source-conflict": {
    mochi: ({ turn }) => (
      <SourceConflict
        title="How many?"
        onValueChange={nothing}
        sources={["list", "call"].map((value) => ({
          value,
          label: `${turn} guests`,
          source: "List",
          choose: "Use this",
        }))}
      />
    ),
    bare: ({ turn }) => (
      <section>
        <p>How many?</p>
        {["list", "call"].map((value) => (
          <div key={value}>
            <span>List</span>
            <strong>{turn} guests</strong>
            <button type="button">Use this</button>
          </div>
        ))}
      </section>
    ),
  },
  "traced-text": {
    mochi: ({ turn }) => (
      <TracedText>
        <Statement id="opening">We open on June {turn}.</Statement>
        <StatementSource
          of="opening"
          title="Meeting"
          before="All right, "
          words="June it is"
        />
      </TracedText>
    ),
    bare: ({ turn }) => (
      <BaseCollapsible.Root>
        <BaseCollapsible.Trigger>
          We open on June {turn}.
        </BaseCollapsible.Trigger>
        <BaseCollapsible.Panel>
          Meeting
          <blockquote>
            All right, <mark>June it is</mark>
          </blockquote>
        </BaseCollapsible.Panel>
      </BaseCollapsible.Root>
    ),
    target: ".ui-statement, button",
  },
  "proposed-change": {
    mochi: ({ turn }) => (
      <ProposedChange
        before={`On May ${turn} at nine.`}
        after={`On June ${turn} at nine.`}
        reason="Two are away."
        onTake={nothing}
        onLeave={nothing}
      />
    ),
    bare: ({ turn }) => (
      <div>
        <p>
          On <del>May</del> <ins>June</ins> {turn} at nine.
        </p>
        <span>Two are away.</span>
        <button type="button">Keep</button>
        <button type="button">Accept</button>
      </div>
    ),
  },
  "version-list": {
    mochi: ({ turn }) => (
      <VersionList
        versions={benchVersions}
        shown={String(turn % 2)}
        onShow={nothing}
        onReturn={nothing}
      />
    ),
    bare: ({ turn }) => (
      <ol>
        {benchVersions.map(({ id, name }) => (
          <li key={id}>
            <button type="button" aria-pressed={id === String(turn % 2)}>
              {name}
            </button>
          </li>
        ))}
      </ol>
    ),
  },
} satisfies Cases;
