import { ArrowDown, ArrowUp, ArrowUpDown } from "lucide-react";
import { motion } from "motion/react";
import { type CSSProperties, useState } from "react";
import { Badge, type BadgeTone } from "../../registry/ui/badge";
import { Button } from "../../registry/ui/button";
import { Checkbox } from "../../registry/ui/checkbox";
import { FormControlLabel } from "../../registry/ui/form-control-label";
import { InlineCounts } from "../../registry/ui/metadata";
import { TextMorph } from "../../registry/ui/text-morph";
import { ContentTransition } from "../../registry/ui/content-transition";
import { FeedbackButton, useFeedback } from "../../registry/ui/feedback";
import { still } from "../../registry/ui/glide";
import { Icon } from "../../registry/ui/icon";
import { Input } from "../../registry/ui/input";
import { ScrollArea } from "../../registry/ui/scroll-area";
import { SegmentedControl } from "../../registry/ui/segmented-control";
import { SimpleSelect } from "../../registry/ui/simple-select";
import { Slider } from "../../registry/ui/slider";
import { StableWidthText } from "../../registry/ui/stable-width-text";
import { Switch } from "../../registry/ui/switch";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "../../registry/ui/table";
import { useLanguage, useTexts } from "./language";
import { Piece, wait } from "./wall";
import { wallTexts, type Role, type Status } from "./wall-texts";

const toneOf: Readonly<Record<Status, BadgeTone>> = {
  waiting: "warning",
  approved: "success",
  returned: "danger",
};

const firstStates: readonly Status[] = [
  "waiting",
  "approved",
  "waiting",
  "returned",
];

const MovingRow = motion.create(TableRow);

type Order = "none" | "up" | "down";

const orderIcons = { none: ArrowUpDown, up: ArrowUp, down: ArrowDown } as const;

export function ClaimsPiece() {
  const t = useTexts(wallTexts);
  const [states, setStates] = useState(firstStates);
  const [chosen, setChosen] = useState<ReadonlySet<number>>(new Set([0]));
  const [order, setOrder] = useState<Order>("none");
  const approving = useFeedback();
  const claims = t.claimList.map((claim, id) => ({
    ...claim,
    id,
    state: states[id] ?? "waiting",
  }));
  const sorted =
    order === "none"
      ? claims
      : claims.toSorted(
          (a, b) => (a.amount - b.amount) * (order === "up" ? 1 : -1),
        );
  const waiting = claims.filter(({ state }) => state === "waiting");
  const choose = (id: number, on: boolean) =>
    setChosen((now) => {
      const next = new Set(now);
      if (on) next.add(id);
      else next.delete(id);
      return next;
    });
  const approve = () =>
    approving.run(async () => {
      await wait(800);
      setStates((now) =>
        now.map((state, id) => (chosen.has(id) ? "approved" : state)),
      );
      setChosen(new Set());
    });
  const total = claims.reduce(
    (sum, { id, amount }) => sum + (chosen.has(id) ? amount : 0),
    0,
  );
  return (
    <Piece name="claims" label={t.claims}>
      <h2>{t.claims}</h2>
      <Table fixed className="pv-claims">
        <TableHeader>
          <TableRow>
            <TableHead>
              <Checkbox
                label={t.chooseAll}
                disabled={waiting.length === 0}
                checked={waiting.length > 0 && chosen.size === waiting.length}
                indeterminate={chosen.size > 0 && chosen.size < waiting.length}
                onCheckedChange={(on) =>
                  setChosen(new Set(on ? waiting.map(({ id }) => id) : []))
                }
              />
            </TableHead>
            <TableHead>{t.content}</TableHead>
            <TableHead className="pv-claims__state">{t.state}</TableHead>
            <TableHead
              numeric
              aria-sort={
                order === "none"
                  ? "none"
                  : order === "up"
                    ? "ascending"
                    : "descending"
              }
            >
              <Button
                tone="ghost"
                size="tiny"
                trailing={<Icon icon={orderIcons[order]} size={12} />}
                onClick={() => setOrder(order === "down" ? "up" : "down")}
              >
                {t.amount}
              </Button>
            </TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {sorted.map(({ id, title, person, amount, state }) => {
            const badge = (
              <Badge tone={toneOf[state]}>
                <StableWidthText
                  align="center"
                  current={t.status[state]}
                  variants={Object.values(t.status)}
                />
              </Badge>
            );
            return (
              <MovingRow
                key={id}
                layout="position"
                layoutDependency={order}
                transition={{ duration: still() ? 0 : 0.24 }}
              >
                <TableCell>
                  <Checkbox
                    label={t.choose(title)}
                    disabled={state !== "waiting"}
                    checked={chosen.has(id)}
                    onCheckedChange={(on) => choose(id, on)}
                  />
                </TableCell>
                <TableCell>
                  <span className="pv-claims__title">{title}</span>
                  <span className="pv-claims__person">{person}</span>
                </TableCell>
                <TableCell className="pv-claims__state">{badge}</TableCell>
                <TableCell numeric>
                  {t.money(amount)}
                  <span className="pv-claims__below">{badge}</span>
                </TableCell>
              </MovingRow>
            );
          })}
        </TableBody>
      </Table>
      <div className="pv-claims__foot">
        <InlineCounts
          items={[
            [
              <TextMorph key="count" text={t.chosen(chosen.size)} />,
              <TextMorph key="sum" text={t.money(total)} />,
            ],
          ]}
        />
        <FeedbackButton
          tone="secondary"
          size="small"
          disabled={chosen.size === 0 && approving.state === "idle"}
          feedback={approving.state}
          workingLabel={t.approving}
          doneLabel={t.approved}
          onClick={() => void approve()}
        >
          {t.approve}
        </FeedbackButton>
      </div>
    </Piece>
  );
}

const byMonth = [860, 942, 1010, 1075, 1146, 1284] as const;
const byTeam = [512, 436, 198, 138] as const;
const answeredByAgent = 873;
const total = 1284;

function lastMonths(count: number, language: string): readonly string[] {
  const now = new Date();
  const name = new Intl.DateTimeFormat(language, { month: "short" });
  return Array.from({ length: count }, (_, index) =>
    name.format(
      new Date(now.getFullYear(), now.getMonth() - count + 1 + index, 1),
    ),
  );
}

type View = "month" | "team";

interface BarsProps {
  readonly bars: readonly (readonly [name: string, value: number])[];
  // The bar the card is about.
  readonly main: number;
}

const barHeight = 88;
const mostBars = byMonth.length;

// One chart turns into the other: each bar goes on from where it is, and one too many leaves with its neighbours.
function Bars({ bars, main }: BarsProps) {
  const t = useTexts(wallTexts);
  const language = useLanguage();
  const [last, setLast] = useState(bars);
  if (bars.some((bar, index) => bar[0] !== last[index]?.[0]))
    setLast([...bars, ...last.slice(bars.length)]);
  const most = Math.max(...bars.map(([, value]) => value));
  return (
    <ol
      className="pv-figures__bars ui-chrome"
      style={{ "--bars": bars.length } as CSSProperties}
    >
      {Array.from({ length: mostBars }, (_, index) => {
        const [name, value] = bars[index] ?? last[index] ?? ["", 0];
        const written = value.toLocaleString(language);
        const extra = index >= bars.length;
        return (
          <li
            key={index}
            data-extra={extra || undefined}
            data-main={index === main || undefined}
            aria-hidden={extra || undefined}
            aria-label={`${name} ${t.enquiriesOf(written)}`}
            style={
              {
                "--at": index,
                "--tall": `${Math.round(Math.min(value / most, 1) * barHeight)}px`,
              } as CSSProperties
            }
          >
            <TextMorph text={written} />
            <i />
            <TextMorph text={name} />
          </li>
        );
      })}
    </ol>
  );
}

export function FiguresPiece() {
  const t = useTexts(wallTexts);
  const language = useLanguage();
  const [view, setView] = useState<View>("month");
  const months = lastMonths(byMonth.length, language);
  const byView = {
    month: byMonth.map((value, index) => [months[index] ?? "", value] as const),
    team: byTeam.map(
      (value, index) => [t.enquiryTeams[index] ?? "", value] as const,
    ),
  };
  const written = (value: number) => value.toLocaleString(language);
  return (
    <Piece name="figures" label={t.enquiries} tone="cream">
      <div className="pv-piece__head">
        <h2>{t.enquiries}</h2>
        <Badge size="row" tone="success">
          {t.change}
        </Badge>
      </div>
      <p className="pv-figures__main ui-tabular">
        <strong>{written(total)}</strong>
        {t.unit}
      </p>
      <ContentTransition value={still() ? view : "both"}>
        <Bars
          bars={byView[view]}
          main={view === "month" ? byMonth.length - 1 : 0}
        />
      </ContentTransition>
      <InlineCounts
        className="pv-figures__split"
        items={[
          [t.byAgent, written(answeredByAgent)],
          [t.byPerson, written(total - answeredByAgent)],
        ]}
      />
      <SegmentedControl<View>
        label={t.view}
        fill
        options={[
          { value: "month", label: t.byMonth },
          { value: "team", label: t.byTeam },
        ]}
        value={view}
        onValueChange={setView}
      />
    </Piece>
  );
}

const firstRoles: readonly Role[] = ["admin", "editor", "editor", "viewer"];
const allRoles: readonly Role[] = ["admin", "editor", "viewer"];
const isAddress = (text: string) => /^\S+@\S+\.\S+$/.test(text.trim());

export function MembersPiece() {
  const t = useTexts(wallTexts);
  const [address, setAddress] = useState("");
  const [asked, setAsked] = useState<readonly string[]>([]);
  const [roles, setRoles] = useState<Readonly<Record<string, Role>>>({});
  const inviting = useFeedback();
  const members = [
    ...asked.map(
      (name) => ({ name, team: t.pending, role: "viewer" }) as const,
    ),
    ...firstRoles.flatMap((role, index) => {
      const person = t.people[index];
      return person === undefined ? [] : [{ ...person, role }];
    }),
  ];
  const invite = () => {
    const name = address.trim();
    if (!isAddress(name) || inviting.state !== "idle") return;
    void inviting.run(async () => {
      await wait(900);
      setAsked((now) => [name, ...now.filter((each) => each !== name)]);
      setAddress("");
    });
  };
  return (
    <Piece name="members" label={t.members}>
      <h2>{t.members}</h2>
      <Input
        size="large"
        type="email"
        aria-label={t.inviteMail}
        placeholder="name@example.com"
        value={address}
        onValueChange={setAddress}
        onEnter={invite}
        trailing={
          <FeedbackButton
            tone="secondary"
            size="compact"
            disabled={!isAddress(address) && inviting.state === "idle"}
            feedback={inviting.state}
            workingLabel={t.inviting}
            doneLabel={t.invited}
            onClick={invite}
          >
            {t.invite}
          </FeedbackButton>
        }
      />
      <ScrollArea className="pv-members">
        <ul>
          {members.map(({ name, team, role }) => (
            <li key={name}>
              <span>
                <strong>{name}</strong>
                {team}
              </span>
              <SimpleSelect<Role>
                label={t.roleOf(name)}
                size="small"
                value={roles[name] ?? role}
                options={allRoles.map((value) => ({
                  value,
                  label: t.roles[value],
                }))}
                onValueChange={(value) =>
                  setRoles((now) => ({ ...now, [name]: value }))
                }
              />
            </li>
          ))}
        </ul>
      </ScrollArea>
    </Piece>
  );
}

export function SettingsPiece() {
  const t = useTexts(wallTexts);
  const [sound, setSound] = useState(true);
  const [volume, setVolume] = useState(60);
  return (
    <Piece name="settings" label={t.settings} tone="cream">
      <FormControlLabel controlAtEnd control={<Switch defaultChecked />}>
        {t.finished}
      </FormControlLabel>
      <FormControlLabel controlAtEnd control={<Switch defaultChecked />}>
        {t.asked}
      </FormControlLabel>
      <FormControlLabel controlAtEnd control={<Switch />}>
        {t.digest}
      </FormControlLabel>
      <FormControlLabel
        controlAtEnd
        control={<Switch checked={sound} onCheckedChange={setSound} />}
      >
        {t.sound}
      </FormControlLabel>
      <Slider
        label={t.volume}
        showValue
        value={volume}
        onValueChange={setVolume}
        disabled={!sound}
      />
    </Piece>
  );
}
