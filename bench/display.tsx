import { Meter as BaseMeter } from "@base-ui/react/meter";
import { Progress as BaseProgress } from "@base-ui/react/progress";
import { ScrollArea as BaseScrollArea } from "@base-ui/react/scroll-area";
import { Tabs as BaseTabs } from "@base-ui/react/tabs";
import { BookOpen, FileText } from "lucide-react";
import { useState } from "react";
import { CodeBlock } from "../registry/ui/code-block";
import { CodeVersions } from "../registry/ui/code-versions";
import { ContentTransition } from "../registry/ui/content-transition";
import { DateLabel } from "../registry/ui/date-label";
import { ElapsedTime } from "../registry/ui/elapsed-time";
import { EmptyState } from "../registry/ui/empty-state";
import { ErrorBanner } from "../registry/ui/error-banner";
import { ErrorBoundary } from "../registry/ui/error-boundary";
import { Marker } from "../registry/ui/marker";
import { InlineMeta } from "../registry/ui/metadata";
import { Meter } from "../registry/ui/meter";
import { Notice } from "../registry/ui/notice";
import { Page, PageBody } from "../registry/ui/page";
import { PageContents } from "../registry/ui/page-contents";
import { PageHeader, PageTitle } from "../registry/ui/page-header";
import { PortalHost } from "../registry/ui/portal-host";
import { presenceProps, usePresence } from "../registry/ui/presence";
import { Progress } from "../registry/ui/progress";
import {
  ResizableHandle,
  ResizablePanel,
  ResizablePanelGroup,
} from "../registry/ui/resizable";
import { ResizableFrame } from "../registry/ui/resizable-frame";
import { ScrollArea } from "../registry/ui/scroll-area";
import { ShimmerText } from "../registry/ui/shimmer-text";
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarItem,
  SidebarProvider,
} from "../registry/ui/sidebar";
import { Skeleton } from "../registry/ui/skeleton";
import { SkeletonGroup, SkeletonShape } from "../registry/ui/skeleton-shape";
import { Spinner } from "../registry/ui/spinner";
import { StatGroup, StatTile } from "../registry/ui/stat-tile";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "../registry/ui/table";
import { Tabs, TabsList, TabsPanel, TabsTab } from "../registry/ui/tabs";
import { Timeline, TimelineItem } from "../registry/ui/timeline";
import { useUiText } from "../registry/ui/ui-text";
import type { Cases, Turn } from "./case";

const isOdd = (turn: number) => turn % 2 === 1;
const nothing = () => undefined;
const people = ["Sato", "Suzuki", "Takahashi"] as const;
const tabs = ["list", "digest", "talk"] as const;
const tabAt = (turn: number) => tabs[turn % 3] ?? "list";
const monday = new Date(2026, 11, 7).getTime();
const paragraphs = Array.from(
  { length: 8 },
  (_, index) => `Paragraph ${index} says what was decided about the event.`,
);
const command = '{\n  "schedule": "0 9 * * 1",\n  "remindAfterDays": 30\n}';

function Present({ turn }: Turn) {
  const { mounted, closing } = usePresence(!isOdd(turn));
  return mounted ? <div {...presenceProps(closing)}>Shown</div> : null;
}

function OwnWords({ turn }: Turn) {
  const text = useUiText(
    {
      ja: { close: "閉じる" },
      zh: { close: "关闭" },
      ko: { close: "닫기" },
      fr: { close: "Fermer" },
      en: { close: "Close" },
    },
    { close: isOdd(turn) ? "Done" : undefined },
  );
  return <span>{text.close}</span>;
}

function Clock() {
  const [now] = useState(Date.now);
  return <span>{new Date(now - monday).getSeconds()}</span>;
}

// Counted from its mount, so that no second ends in the middle of it.
function Elapsed({ turn }: Turn) {
  const [now] = useState(Date.now);
  return <ElapsedTime since={now - 65_000 - turn * 1000} />;
}

export const display = {
  "code-block": {
    mochi: ({ turn }) => <CodeBlock code={`${command}\n// ${turn}`} />,
    bare: ({ turn }) => (
      <div>
        <pre>
          <code>{`${command}\n// ${turn}`}</code>
        </pre>
        <button type="button">Copy</button>
      </div>
    ),
  },
  "code-versions": {
    mochi: ({ turn }) => (
      <CodeVersions
        label="Settings"
        versions={[
          { value: "json", label: "JSON", code: `${command}\n// ${turn}` },
          { value: "yaml", label: "YAML", code: `schedule: ${turn}` },
        ]}
      />
    ),
    bare: ({ turn }) => (
      <BaseTabs.Root defaultValue="json">
        <BaseTabs.List>
          <BaseTabs.Tab value="json">JSON</BaseTabs.Tab>
          <BaseTabs.Tab value="yaml">YAML</BaseTabs.Tab>
        </BaseTabs.List>
        <BaseTabs.Panel value="json">
          <pre>{`${command}\n// ${turn}`}</pre>
        </BaseTabs.Panel>
        <BaseTabs.Panel value="yaml">
          <pre>{`schedule: ${turn}`}</pre>
        </BaseTabs.Panel>
      </BaseTabs.Root>
    ),
    target: "[role=radio]:last-of-type, [role=tab]:last-of-type",
  },
  "content-transition": {
    mochi: ({ turn }) => (
      <ContentTransition value={turn}>
        <p>Plan {turn}</p>
      </ContentTransition>
    ),
    bare: ({ turn }) => (
      <div>
        <p>Plan {turn}</p>
      </div>
    ),
    act: "none",
  },
  "date-label": {
    mochi: ({ turn }) => <DateLabel at={monday + turn * 86_400_000} />,
    bare: ({ turn }) => (
      <time>{new Date(monday + turn * 86_400_000).toDateString()}</time>
    ),
    act: "none",
  },
  "elapsed-time": {
    mochi: Elapsed,
    bare: Clock,
    act: "none",
  },
  "empty-state": {
    mochi: ({ turn }) => (
      <EmptyState
        icon={FileText}
        title={`Nothing yet ${turn}`}
        description="Write the first one."
      />
    ),
    bare: ({ turn }) => (
      <div>
        <FileText />
        <h3>Nothing yet {turn}</h3>
        <p>Write the first one.</p>
      </div>
    ),
    act: "none",
  },
  "error-banner": {
    mochi: ({ turn }) => <ErrorBanner>The usage is missing {turn}</ErrorBanner>,
    bare: ({ turn }) => <p role="alert">The usage is missing {turn}</p>,
    act: "none",
  },
  "error-boundary": {
    mochi: ({ turn }) => (
      <ErrorBoundary id="usage" name="Usage" frame="card">
        {() => <p>Usage {turn}</p>}
      </ErrorBoundary>
    ),
    bare: ({ turn }) => <p>Usage {turn}</p>,
    act: "none",
  },
  marker: {
    mochi: ({ turn }) => <Marker tone="success">Read {turn}</Marker>,
    bare: ({ turn }) => (
      <div>
        <FileText />
        Read {turn}
      </div>
    ),
    act: "none",
  },
  metadata: {
    mochi: ({ turn }) => (
      <InlineMeta items={["Sato", "Sales", `Room ${turn}`]} />
    ),
    bare: ({ turn }) => (
      <div>
        <span>Sato</span>
        <span>Sales</span>
        <span>Room {turn}</span>
      </div>
    ),
    act: "none",
  },
  meter: {
    mochi: ({ turn }) => <Meter value={60 + turn} label="Usage" />,
    bare: ({ turn }) => (
      <BaseMeter.Root value={60 + turn}>
        <BaseMeter.Label>Usage</BaseMeter.Label>
        <BaseMeter.Value />
        <BaseMeter.Track>
          <BaseMeter.Indicator />
        </BaseMeter.Track>
      </BaseMeter.Root>
    ),
    act: "none",
  },
  notice: {
    mochi: ({ turn }) => <Notice>Read only {turn}</Notice>,
    bare: ({ turn }) => <p role="status">Read only {turn}</p>,
    act: "none",
  },
  page: {
    mochi: ({ turn }) => (
      <div style={{ height: 200 }}>
        <Page>
          <PageBody>
            <p>Memo {turn}</p>
          </PageBody>
        </Page>
      </div>
    ),
    bare: ({ turn }) => (
      <div style={{ height: 200, overflow: "auto" }}>
        <p>Memo {turn}</p>
      </div>
    ),
    act: "none",
  },
  "page-header": {
    mochi: ({ turn }) => (
      <PageHeader>
        <PageTitle icon={BookOpen} title={`Knowledge ${turn}`} />
      </PageHeader>
    ),
    bare: ({ turn }) => (
      <header>
        <BookOpen />
        <h1>Knowledge {turn}</h1>
      </header>
    ),
    act: "none",
  },
  "portal-host": {
    mochi: ({ turn }) => (
      <PortalHost container={null}>
        <p>Window {turn}</p>
      </PortalHost>
    ),
    bare: ({ turn }) => <p>Window {turn}</p>,
    act: "none",
  },
  presence: {
    mochi: Present,
    bare: ({ turn }) => (isOdd(turn) ? null : <div>Shown</div>),
    act: "none",
  },
  progress: {
    mochi: ({ turn }) => <Progress value={40 + turn} label="Loading" />,
    bare: ({ turn }) => (
      <BaseProgress.Root value={40 + turn}>
        <BaseProgress.Label>Loading</BaseProgress.Label>
        <BaseProgress.Value />
        <BaseProgress.Track>
          <BaseProgress.Indicator />
        </BaseProgress.Track>
      </BaseProgress.Root>
    ),
    act: "none",
  },
  resizable: {
    mochi: ({ turn }) => (
      <ResizablePanelGroup style={{ height: 120 }}>
        <ResizablePanel defaultSize="30%" minSize={80}>
          Trips {turn}
        </ResizablePanel>
        <ResizableHandle />
        <ResizablePanel minSize={80}>To Kyoto</ResizablePanel>
      </ResizablePanelGroup>
    ),
    bare: ({ turn }) => (
      <div style={{ display: "flex", height: 120 }}>
        <div style={{ resize: "horizontal", overflow: "auto" }}>
          Trips {turn}
        </div>
        <div>To Kyoto</div>
      </div>
    ),
    act: "none",
  },
  "resizable-frame": {
    mochi: ({ turn }) => (
      <ResizableFrame nudge={false} defaultSize={{ width: 240 }}>
        Trips {turn}
      </ResizableFrame>
    ),
    bare: ({ turn }) => (
      <div style={{ width: 240, resize: "horizontal", overflow: "auto" }}>
        Trips {turn}
      </div>
    ),
    act: "none",
  },
  "scroll-area": {
    mochi: ({ turn }) => (
      <ScrollArea style={{ height: 120 }}>
        <p>{turn}</p>
        {paragraphs.map((text) => (
          <p key={text}>{text}</p>
        ))}
      </ScrollArea>
    ),
    bare: ({ turn }) => (
      <BaseScrollArea.Root style={{ height: 120 }}>
        <BaseScrollArea.Viewport style={{ height: "100%" }}>
          <p>{turn}</p>
          {paragraphs.map((text) => (
            <p key={text}>{text}</p>
          ))}
        </BaseScrollArea.Viewport>
        <BaseScrollArea.Scrollbar>
          <BaseScrollArea.Thumb />
        </BaseScrollArea.Scrollbar>
      </BaseScrollArea.Root>
    ),
    act: "none",
  },
  "shimmer-text": {
    mochi: ({ turn }) => <ShimmerText>Thinking {turn}</ShimmerText>,
    bare: ({ turn }) => <span>Thinking {turn}</span>,
    act: "none",
  },
  "page-contents": {
    mochi: ({ turn }) => (
      <PageContents
        breakpoint={0}
        items={people.map((name, index) => ({
          id: `part-${index}`,
          label: `${name} ${turn}`,
        }))}
      />
    ),
    bare: ({ turn }) => (
      <nav aria-label="On this page">
        <ul>
          {people.map((name, index) => (
            <li key={name}>
              <a href={`#part-${index}`}>
                {name} {turn}
              </a>
            </li>
          ))}
        </ul>
      </nav>
    ),
    act: "none",
  },
  sidebar: {
    mochi: ({ turn }) => (
      <SidebarProvider breakpoint={0}>
        <Sidebar label="Places">
          <SidebarContent>
            <SidebarGroup>
              {people.map((name, index) => (
                <SidebarItem
                  key={name}
                  icon={BookOpen}
                  current={index === turn % 3}
                  onClick={nothing}
                >
                  {name}
                </SidebarItem>
              ))}
            </SidebarGroup>
          </SidebarContent>
        </Sidebar>
      </SidebarProvider>
    ),
    bare: ({ turn }) => (
      <nav aria-label="Places">
        {people.map((name, index) => (
          <button
            key={name}
            type="button"
            aria-current={index === turn % 3 || undefined}
          >
            <BookOpen />
            {name}
          </button>
        ))}
      </nav>
    ),
  },
  timeline: {
    mochi: ({ turn }) => (
      <Timeline>
        {people.map((name, index) => (
          <TimelineItem
            key={name}
            by={name}
            title={`changed the plan ${turn}`}
            at={monday + index * 86_400_000}
          />
        ))}
      </Timeline>
    ),
    bare: ({ turn }) => (
      <ol>
        {people.map((name, index) => (
          <li key={name}>
            <strong>{name}</strong> changed the plan {turn}{" "}
            <time>{new Date(monday + index * 86_400_000).toDateString()}</time>
          </li>
        ))}
      </ol>
    ),
    act: "none",
  },
  skeleton: {
    mochi: ({ turn }) => <Skeleton width={180 + turn} height={12} line={22} />,
    bare: ({ turn }) => (
      <span style={{ display: "block", width: 180 + turn, height: 22 }} />
    ),
    act: "none",
  },
  "skeleton-shape": {
    mochi: ({ turn }) => (
      <SkeletonGroup>
        <SkeletonShape shape="row" count={isOdd(turn) ? 4 : 3} />
      </SkeletonGroup>
    ),
    bare: ({ turn }) => (
      <div aria-busy>
        {Array.from({ length: isOdd(turn) ? 4 : 3 }, (_, row) => (
          <div key={row}>
            <span />
            <span />
            <span />
          </div>
        ))}
      </div>
    ),
    act: "none",
  },
  spinner: {
    mochi: ({ turn }) => <Spinner size={isOdd(turn) ? 20 : 16} label="Loads" />,
    bare: ({ turn }) => (
      <svg
        role="progressbar"
        aria-label="Loads"
        width={isOdd(turn) ? 20 : 16}
        viewBox="0 0 24 24"
      >
        <circle cx="12" cy="12" r="9" />
        <circle cx="12" cy="12" r="9" />
      </svg>
    ),
    act: "none",
  },
  "stat-tile": {
    mochi: ({ turn }) => (
      <StatGroup>
        <StatTile label="Made" value={`${128 + turn}`} unit="pieces" />
        <StatTile label="Time" value="46.5" unit="hours" />
      </StatGroup>
    ),
    bare: ({ turn }) => (
      <dl>
        <dt>Made</dt>
        <dd>{128 + turn} pieces</dd>
        <dt>Time</dt>
        <dd>46.5 hours</dd>
      </dl>
    ),
    act: "none",
  },
  table: {
    mochi: ({ turn }) => (
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Name</TableHead>
            <TableHead>Place</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {people.map((name) => (
            <TableRow key={name}>
              <TableHead scope="row">{name}</TableHead>
              <TableCell>Room {turn}</TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    ),
    bare: ({ turn }) => (
      <table>
        <thead>
          <tr>
            <th>Name</th>
            <th>Place</th>
          </tr>
        </thead>
        <tbody>
          {people.map((name) => (
            <tr key={name}>
              <th scope="row">{name}</th>
              <td>Room {turn}</td>
            </tr>
          ))}
        </tbody>
      </table>
    ),
    act: "none",
  },
  tabs: {
    mochi: ({ turn }) => (
      <Tabs value={tabAt(turn)} onValueChange={nothing}>
        <TabsList label="Views">
          {tabs.map((tab) => (
            <TabsTab key={tab} value={tab}>
              {tab}
            </TabsTab>
          ))}
        </TabsList>
        {tabs.map((tab) => (
          <TabsPanel key={tab} value={tab}>
            The {tab}
          </TabsPanel>
        ))}
      </Tabs>
    ),
    bare: ({ turn }) => (
      <BaseTabs.Root value={tabAt(turn)} onValueChange={nothing}>
        <BaseTabs.List aria-label="Views">
          {tabs.map((tab) => (
            <BaseTabs.Tab key={tab} value={tab}>
              {tab}
            </BaseTabs.Tab>
          ))}
        </BaseTabs.List>
        {tabs.map((tab) => (
          <BaseTabs.Panel key={tab} value={tab}>
            The {tab}
          </BaseTabs.Panel>
        ))}
      </BaseTabs.Root>
    ),
  },
  "ui-text": {
    mochi: OwnWords,
    bare: ({ turn }) => <span>{isOdd(turn) ? "Done" : "Close"}</span>,
    act: "none",
  },
} satisfies Cases;
