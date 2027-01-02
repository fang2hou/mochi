var e={texts:{exampleOverview:`La boutique en un coup d’œil`,exampleStates:`Chargement, état vide et échec`,title:`Vue d’ensemble`,period:`Période`,days7:`7 jours`,days30:`30 jours`,days90:`90 jours`,dates:`Dates`,sales:`Ventes`,orders:`Commandes`,returns:`Retours`,since:`vs précédent`,needsYou:`À traiter`,nothing:`Rien en attente`,refund:e=>`Retour de ${e}`,refundText:`Le bol bleu est arrivé fêlé`,refundName:`Lena Fischer`,refundDo:e=>`Rembourser ${e}`,parcel:`Colis bloqué depuis 4 jours`,parcelText:`Commande 2841, en douane`,parcelDo:`Contacter le transporteur`,stock:`Plus que 3 tasses en grès`,stockText:`9 vendues la semaine dernière`,stockDo:`En commander 40`,addedUp:`Ventes cumulées`,now:`Cette période`,before:`Période précédente`,bestSellers:`Meilleures ventes`,bowl:`Bol bleu`,cup:`Tasse en grès`,plate:`Grande assiette`,sold:e=>`${e} vendus`,trend:e=>`Ventes de ${e}`,state:`État`,stateLoading:`Chargement`,stateEmpty:`Vide`,stateFailed:`Échec`,emptyTitle:`Aucune commande pour le moment`,emptyText:`Vos chiffres s’afficheront dès la première commande.`,copyLink:`Copier le lien`,failedTitle:`Impossible de charger les chiffres`,failedText:`Les commandes continuent d’arriver normalement.`,tryAgain:`Réessayer`,currency:`EUR`,rate:1},code:{overview:`import {
  CircleCheckBig,
  type LucideIcon,
  Package,
  PackageOpen,
  Undo2,
} from "lucide-react";
import { type ReactNode, useState } from "react";
import { dayOf, isoOf, type DayRange, parseIso } from "./ui/calendar-days";
import { Card, CardTitle } from "./ui/card";
import { LineChart, Sparkline } from "./ui/chart";
import { ContentTransition } from "./ui/content-transition";
import { DatePicker } from "./ui/date-picker";
import { EmptyState } from "./ui/empty-state";
import { FeedbackButton, useFeedback } from "./ui/feedback";
import { Icon } from "./ui/icon";
import { List, ListItem, listLeaveMs, ListRow, ListText } from "./ui/list";
import { formatMoney } from "./ui/money-format";
import { Page } from "./ui/page";
import { ScrollArea } from "./ui/scroll-area";
import { SegmentedControl } from "./ui/segmented-control";
import { StatChange } from "./ui/stat-change";
import { StatGroup, StatTile } from "./ui/stat-tile";
import { TextMorph } from "./ui/text-morph";
import { useUiLocale } from "./ui/ui-text";
import { useNarrow } from "./ui/use-narrow";

const column = {
  display: "flex",
  flexDirection: "column",
  gap: "var(--space-8)",
} as const;

const lastDay = "2026-12-18";

const timeOf = (iso: string) => {
  const { year, month, day } = parseIso(iso) ?? dayOf(new Date());
  return new Date(year, month, day);
};

const movedBy = (iso: string, days: number) => {
  const date = timeOf(iso);
  date.setDate(date.getDate() + days);
  return isoOf(dayOf(date));
};

const daysUntil = ({ from, to }: DayRange) =>
  Math.round((timeOf(to).getTime() - timeOf(from).getTime()) / 86_400_000) + 1;

const latest = (days: number): DayRange => ({
  from: movedBy(lastDay, 1 - days),
  to: lastDay,
});

interface DayFigures {
  readonly date: Date;
  readonly orders: number;
  readonly sales: number;
  readonly returns: number;
}

function figuresOf(range: DayRange): readonly DayFigures[] {
  return Array.from({ length: daysUntil(range) }, (_, index) => {
    const date = timeOf(movedBy(range.from, index));
    const day = Math.round(date.getTime() / 86_400_000);
    const chance = (salt: number) =>
      Math.abs(Math.sin(day * 12.9898 + salt * 78.233) * 43758.5453) % 1;
    const isWeekend = date.getDay() === 0 || date.getDay() === 6;
    const season = 1 + Math.max(0, day - 20_700) / 260;
    const orders = Math.round(
      (11 + chance(1) * 3 + (isWeekend ? 3 : 0)) * season,
    );
    return {
      date,
      orders,
      sales: Math.round(orders * (45 + chance(2) * 5)),
      returns: chance(3) > 0.62 ? 1 : 0,
    };
  });
}

const sumOf = (
  days: readonly DayFigures[],
  key: keyof Omit<DayFigures, "date">,
) => days.reduce((sum, day) => sum + day[key], 0);

function addedUp(days: readonly DayFigures[]) {
  let sum = 0;
  return days.map(({ sales }) => (sum += sales));
}

function pointsOf(days: readonly DayFigures[], size: number) {
  return Array.from({ length: Math.ceil(days.length / size) }, (_, index) =>
    sumOf(days.slice(index * size, (index + 1) * size), "sales"),
  );
}

interface FiguresProps {
  // undefined while they load.
  readonly days: readonly DayFigures[] | undefined;
  readonly earlier: readonly DayFigures[];
}

function Figures({ days, earlier }: FiguresProps) {
  const locale = useUiLocale();
  const isPhone = useNarrow(600);
  const money = (amount: number) =>
    formatMoney(Math.round(amount) * 1, {
      currency: "EUR",
      locale,
      short: true,
    });
  const totalsOf = (all: readonly DayFigures[]) => {
    const orders = sumOf(all, "orders");
    const sales = sumOf(all, "sales");
    return {
      sales,
      orders,
      returns: sumOf(all, "returns"),
    };
  };
  const now = totalsOf(days ?? earlier);
  const then = totalsOf(earlier);
  const tile = (
    key: keyof typeof now,
    label: string,
    write: (value: number) => string,
    better?: "up" | "down",
  ) => (
    <StatTile
      label={label}
      primary={key === "sales"}
      style={key === "sales" && isPhone ? { gridColumn: "1 / -1" } : undefined}
      value={
        days === undefined ? undefined : <TextMorph text={write(now[key])} />
      }
      change={
        <StatChange
          value={then[key] === 0 ? 0 : now[key] / then[key] - 1}
          better={better}
          format={{ style: "percent", maximumFractionDigits: 0 }}
          note={isPhone && key !== "sales" ? undefined : "vs précédent"}
        />
      }
    />
  );
  const count = (value: number) => value.toLocaleString(locale);
  return (
    <StatGroup
      style={
        isPhone
          ? { gridAutoFlow: "row", gridTemplateColumns: "repeat(2, 1fr)" }
          : // A figure of eight digits needs more room than a count.
            { gridTemplateColumns: "1.4fr 1fr 1fr" }
      }
    >
      {tile("sales", "Ventes", money, "up")}
      {tile("orders", "Commandes", count, "up")}
      {tile("returns", "Retours", count, "down")}
    </StatGroup>
  );
}

interface Task {
  readonly id: string;
  readonly icon: LucideIcon;
  readonly title: string;
  readonly text: string;
  readonly action: string;
}

interface TaskRowProps {
  readonly task: Task;
  // The first of them has the main button of the page.
  readonly isNext: boolean;
  readonly onDone: () => void;
}

function TaskRow({ task, isNext, onDone }: TaskRowProps) {
  const { state, run } = useFeedback();
  const [isLeaving, setIsLeaving] = useState(false);
  return (
    <ListItem leaving={isLeaving}>
      <ListRow render={<div />}>
        <Icon icon={task.icon} sign />
        <ListText
          title={task.title}
          description={task.text}
          status={
            <FeedbackButton
              tone={isNext ? "primary" : "secondary"}
              size="compact"
              feedback={state}
              onClick={() =>
                void run(async () => {
                  await new Promise((resolve) => {
                    window.setTimeout(resolve, 1000);
                  });
                  window.setTimeout(() => setIsLeaving(true), 900);
                  window.setTimeout(onDone, 900 + listLeaveMs);
                })
              }
            >
              {task.action}
            </FeedbackButton>
          }
        />
      </ListRow>
    </ListItem>
  );
}

function NeedsYou() {
  const locale = useUiLocale();
  const [done, setDone] = useState<readonly string[]>([]);
  const refund = formatMoney(48 * 1, {
    currency: "EUR",
    locale,
    short: true,
  });
  const tasks: readonly Task[] = [
    {
      id: "refund",
      icon: Undo2,
      title: \`Retour de \${"Lena Fischer"}\`,
      text: "Le bol bleu est arrivé fêlé",
      action: \`Rembourser \${refund}\`,
    },
    {
      id: "parcel",
      icon: Package,
      title: "Colis bloqué depuis 4 jours",
      text: "Commande 2841, en douane",
      action: "Contacter le transporteur",
    },
    {
      id: "stock",
      icon: PackageOpen,
      title: "Plus que 3 tasses en grès",
      text: "9 vendues la semaine dernière",
      action: "En commander 40",
    },
  ];
  const open = tasks.filter(({ id }) => !done.includes(id));
  return (
    <Card>
      <CardTitle>À traiter</CardTitle>
      <ContentTransition value={open.length === 0}>
        {open.length === 0 ? (
          <EmptyState icon={CircleCheckBig} title="Rien en attente" />
        ) : (
          <List style={{ marginInline: "calc(var(--space-6) * -1)" }}>
            {open.map((task, index) => (
              <TaskRow
                key={task.id}
                task={task}
                isNext={index === 0}
                onDone={() => setDone((now) => [...now, task.id])}
              />
            ))}
          </List>
        )}
      </ContentTransition>
    </Card>
  );
}

function Ware({ kind }: { readonly kind: "bowl" | "cup" | "plate" }) {
  return (
    <svg viewBox="0 0 40 40" width="36" height="36" aria-hidden>
      <rect width="40" height="40" rx="9" fill="#efe6d6" />
      {kind === "bowl" && (
        <>
          <path
            fill="#5f7f9c"
            d="M7 17h26a13 12 0 0 1-9 12h-8a13 12 0 0 1-9-12Z"
          />
          <path fill="#466481" d="M16 29h8v3h-8Z" />
        </>
      )}
      {kind === "cup" && (
        <>
          <path fill="#9a8f80" d="M12 11h16l-1.5 20h-13Z" />
          <path fill="#7d7264" d="M12 11h16l-.4 5H12.4Z" />
        </>
      )}
      {kind === "plate" && (
        <>
          <ellipse cx="20" cy="21" rx="15" ry="8" fill="#c98a5e" />
          <ellipse cx="20" cy="20" rx="9" ry="4.4" fill="#e0b08a" />
        </>
      )}
    </svg>
  );
}

interface SellerProps {
  readonly picture: ReactNode;
  readonly name: string;
  readonly share: number;
  readonly days: readonly DayFigures[];
}

function Seller({ picture, name, share, days }: SellerProps) {
  const locale = useUiLocale();
  const size = Math.max(1, Math.round(days.length / 10));
  const sold = pointsOf(days, size).map((sales, index) =>
    Math.round((sales / 48) * (share + Math.sin(index * share * 60) * 0.05)),
  );
  const total = sold.reduce((sum, each) => sum + each, 0);
  return (
    <ListItem>
      <ListRow render={<div />}>
        {picture}
        <ListText
          title={name}
          description={
            <TextMorph text={\`\${total.toLocaleString(locale)} vendus\`} />
          }
        />
        <Sparkline
          data={sold}
          label={\`Ventes de \${name}\`}
          style={{ flex: "none", width: 96 }}
        />
      </ListRow>
    </ListItem>
  );
}

export function Overview() {
  const isPhone = useNarrow(600);
  const [range, setRange] = useState(() => latest(30));
  const length = daysUntil(range);
  const days = figuresOf(range);
  const earlier = figuresOf({
    from: movedBy(range.from, -length),
    to: movedBy(range.from, -1),
  });
  const before = addedUp(earlier);
  const preset =
    range.to === lastDay && [7, 30, 90].includes(length)
      ? String(length)
      : undefined;
  return (
    <div style={{ height: "100dvh" }}>
      <Page>
        <ScrollArea style={{ flex: 1 }}>
          <main
            style={{
              ...column,
              // The scroll bar has its own 16 px at the end.
              padding: "var(--space-12) 0 var(--space-12) var(--space-8)",
            }}
          >
            <div
              style={{
                display: "flex",
                flexWrap: "wrap",
                alignItems: "center",
                gap: "var(--group-gap)",
              }}
            >
              <h2
                style={{
                  flex: isPhone ? "1 0 100%" : 1,
                  margin: 0,
                  color: "var(--color-text-strong)",
                  fontSize: "var(--text-page)",
                  lineHeight: "var(--leading-page)",
                }}
              >
                Vue d’ensemble
              </h2>
              <SegmentedControl
                label="Période"
                options={[
                  { value: "7", label: "7 jours" },
                  { value: "30", label: "30 jours" },
                  { value: "90", label: "90 jours" },
                ]}
                value={preset}
                onValueChange={(next) => setRange(latest(Number(next)))}
                fill={isPhone}
                style={{ width: isPhone ? "100%" : undefined }}
              />
              <DatePicker
                label="Dates"
                mode="range"
                clearable={false}
                max={lastDay}
                value={range}
                onValueChange={setRange}
                style={{ width: isPhone ? "100%" : 232 }}
              />
            </div>
            <Card>
              <Figures days={days} earlier={earlier} />
            </Card>
            <div
              style={{
                display: "grid",
                gridTemplateColumns: isPhone
                  ? "minmax(0, 1fr)"
                  : "minmax(0, 1fr) 304px",
                alignItems: "start",
                gap: "var(--space-8)",
              }}
            >
              <div style={{ ...column, order: isPhone ? 1 : 0 }}>
                <Card>
                  <CardTitle>Ventes cumulées</CardTitle>
                  <LineChart
                    height={208}
                    xKey="date"
                    xFormat={{ month: "short", day: "numeric" }}
                    valueFormat={{
                      style: "currency",
                      currency: "EUR",
                      maximumFractionDigits: 0,
                    }}
                    config={{
                      now: { label: "Cette période" },
                      before: { label: "Période précédente" },
                    }}
                    data={addedUp(days).map((sales, index) => ({
                      date: days[index]?.date,
                      now: sales * 1,
                      before: (before[index] ?? 0) * 1,
                    }))}
                  />
                </Card>
                <Card>
                  <CardTitle>Meilleures ventes</CardTitle>
                  <List style={{ marginInline: "calc(var(--space-6) * -1)" }}>
                    <Seller
                      picture={<Ware kind="cup" />}
                      name="Tasse en grès"
                      share={0.42}
                      days={days}
                    />
                    <Seller
                      picture={<Ware kind="bowl" />}
                      name="Bol bleu"
                      share={0.31}
                      days={days}
                    />
                    <Seller
                      picture={<Ware kind="plate" />}
                      name="Grande assiette"
                      share={0.18}
                      days={days}
                    />
                  </List>
                </Card>
              </div>
              <NeedsYou />
            </div>
          </main>
        </ScrollArea>
      </Page>
    </div>
  );
}`,"before-the-figures":`import { Store } from "lucide-react";
import { useEffect, useState } from "react";
import { Button } from "./ui/button";
import { dayOf, isoOf, type DayRange, parseIso } from "./ui/calendar-days";
import { Card } from "./ui/card";
import { ContentTransition } from "./ui/content-transition";
import { EmptyState } from "./ui/empty-state";
import { ErrorBanner } from "./ui/notice";
import { FeedbackButton, useFeedback } from "./ui/feedback";
import { formatMoney } from "./ui/money-format";
import { SegmentedControl } from "./ui/segmented-control";
import { StatChange } from "./ui/stat-change";
import { StatGroup, StatTile } from "./ui/stat-tile";
import { TextMorph } from "./ui/text-morph";
import { useUiLocale } from "./ui/ui-text";
import { useNarrow } from "./ui/use-narrow";

const column = {
  display: "flex",
  flexDirection: "column",
  gap: "var(--space-8)",
} as const;

const lastDay = "2026-12-18";

const timeOf = (iso: string) => {
  const { year, month, day } = parseIso(iso) ?? dayOf(new Date());
  return new Date(year, month, day);
};

const movedBy = (iso: string, days: number) => {
  const date = timeOf(iso);
  date.setDate(date.getDate() + days);
  return isoOf(dayOf(date));
};

const daysUntil = ({ from, to }: DayRange) =>
  Math.round((timeOf(to).getTime() - timeOf(from).getTime()) / 86_400_000) + 1;

const latest = (days: number): DayRange => ({
  from: movedBy(lastDay, 1 - days),
  to: lastDay,
});

interface DayFigures {
  readonly date: Date;
  readonly orders: number;
  readonly sales: number;
  readonly returns: number;
}

function figuresOf(range: DayRange): readonly DayFigures[] {
  return Array.from({ length: daysUntil(range) }, (_, index) => {
    const date = timeOf(movedBy(range.from, index));
    const day = Math.round(date.getTime() / 86_400_000);
    const chance = (salt: number) =>
      Math.abs(Math.sin(day * 12.9898 + salt * 78.233) * 43758.5453) % 1;
    const isWeekend = date.getDay() === 0 || date.getDay() === 6;
    const season = 1 + Math.max(0, day - 20_700) / 260;
    const orders = Math.round(
      (11 + chance(1) * 3 + (isWeekend ? 3 : 0)) * season,
    );
    return {
      date,
      orders,
      sales: Math.round(orders * (45 + chance(2) * 5)),
      returns: chance(3) > 0.62 ? 1 : 0,
    };
  });
}

const sumOf = (
  days: readonly DayFigures[],
  key: keyof Omit<DayFigures, "date">,
) => days.reduce((sum, day) => sum + day[key], 0);

interface FiguresProps {
  // undefined while they load.
  readonly days: readonly DayFigures[] | undefined;
  readonly earlier: readonly DayFigures[];
}

function Figures({ days, earlier }: FiguresProps) {
  const locale = useUiLocale();
  const isPhone = useNarrow(600);
  const money = (amount: number) =>
    formatMoney(Math.round(amount) * 1, {
      currency: "EUR",
      locale,
      short: true,
    });
  const totalsOf = (all: readonly DayFigures[]) => {
    const orders = sumOf(all, "orders");
    const sales = sumOf(all, "sales");
    return {
      sales,
      orders,
      returns: sumOf(all, "returns"),
    };
  };
  const now = totalsOf(days ?? earlier);
  const then = totalsOf(earlier);
  const tile = (
    key: keyof typeof now,
    label: string,
    write: (value: number) => string,
    better?: "up" | "down",
  ) => (
    <StatTile
      label={label}
      primary={key === "sales"}
      style={key === "sales" && isPhone ? { gridColumn: "1 / -1" } : undefined}
      value={
        days === undefined ? undefined : <TextMorph text={write(now[key])} />
      }
      change={
        <StatChange
          value={then[key] === 0 ? 0 : now[key] / then[key] - 1}
          better={better}
          format={{ style: "percent", maximumFractionDigits: 0 }}
          note={isPhone && key !== "sales" ? undefined : "vs précédent"}
        />
      }
    />
  );
  const count = (value: number) => value.toLocaleString(locale);
  return (
    <StatGroup
      style={
        isPhone
          ? { gridAutoFlow: "row", gridTemplateColumns: "repeat(2, 1fr)" }
          : // A figure of eight digits needs more room than a count.
            { gridTemplateColumns: "1.4fr 1fr 1fr" }
      }
    >
      {tile("sales", "Ventes", money, "up")}
      {tile("orders", "Commandes", count, "up")}
      {tile("returns", "Retours", count, "down")}
    </StatGroup>
  );
}

export function BeforeTheFigures() {
  const { state: copied, run } = useFeedback();
  const [state, setState] = useState("loading");
  useEffect(() => {
    if (state !== "retrying") return undefined;
    const timer = window.setTimeout(() => setState("ready"), 1600);
    return () => window.clearTimeout(timer);
  }, [state]);
  const isLoading = state === "loading" || state === "retrying";
  const range = latest(30);
  return (
    <div style={{ ...column, alignItems: "center", width: "100%" }}>
      <SegmentedControl
        label="État"
        options={[
          { value: "loading", label: "Chargement" },
          { value: "empty", label: "Vide" },
          { value: "failed", label: "Échec" },
        ]}
        value={isLoading ? "loading" : state}
        onValueChange={setState}
      />
      <Card style={{ justifyContent: "center", width: "100%", minHeight: 264 }}>
        <ContentTransition
          value={isLoading || state === "ready" ? "figures" : state}
        >
          {state === "failed" ? (
            <ErrorBanner
              title="Impossible de charger les chiffres"
              actions={
                <Button
                  tone="danger"
                  size="compact"
                  onClick={() => setState("retrying")}
                >
                  Réessayer
                </Button>
              }
            >
              Les commandes continuent d’arriver normalement.
            </ErrorBanner>
          ) : state === "empty" ? (
            <EmptyState
              icon={Store}
              title="Aucune commande pour le moment"
              description="Vos chiffres s’afficheront dès la première commande."
              actions={
                <FeedbackButton
                  tone="primary"
                  feedback={copied}
                  onClick={() =>
                    void run(() =>
                      navigator.clipboard.writeText(window.location.origin),
                    )
                  }
                >
                  Copier le lien
                </FeedbackButton>
              }
            />
          ) : (
            <Figures
              days={isLoading ? undefined : figuresOf(range)}
              earlier={figuresOf({
                from: movedBy(range.from, -30),
                to: movedBy(range.from, -1),
              })}
            />
          )}
        </ContentTransition>
      </Card>
    </div>
  );
}`}};export{e as default};