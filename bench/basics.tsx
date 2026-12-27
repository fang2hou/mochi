import { Avatar as BaseAvatar } from "@base-ui/react/avatar";
import { Button as BaseButton } from "@base-ui/react/button";
import { Separator as BaseSeparator } from "@base-ui/react/separator";
import { Toggle as BaseToggle } from "@base-ui/react/toggle";
import { ToggleGroup as BaseToggleGroup } from "@base-ui/react/toggle-group";
import { Toolbar as BaseToolbar } from "@base-ui/react/toolbar";
import { ArrowLeft, ArrowRight, Redo2, Search, Undo2 } from "lucide-react";
import { ActionBar, ActionBarText } from "../registry/ui/action-bar";
import { AgentIcon } from "../registry/ui/agent-icons";
import { Avatar } from "../registry/ui/avatar";
import { Badge } from "../registry/ui/badge";
import { Button } from "../registry/ui/button";
import { ButtonPair } from "../registry/ui/button-pair";
import { Card, CardHeader, CardTitle } from "../registry/ui/card";
import { Chip } from "../registry/ui/chip";
import { FeedbackButton } from "../registry/ui/feedback";
import { Icon } from "../registry/ui/icon";
import { Kbd } from "../registry/ui/kbd";
import { List, ListItem, ListRow, ListText } from "../registry/ui/list";
import { ListHighlight } from "../registry/ui/list-highlight";
import { pressClass } from "../registry/ui/press";
import { Separator } from "../registry/ui/separator";
import { StableWidthText } from "../registry/ui/stable-width-text";
import { Surface } from "../registry/ui/surface";
import { TextMorph } from "../registry/ui/text-morph";
import { Toggle } from "../registry/ui/toggle";
import { ToggleGroup } from "../registry/ui/toggle-group";
import {
  Toolbar,
  ToolbarButton,
  ToolbarIconButton,
  ToolbarSeparator,
} from "../registry/ui/toolbar";
import type { Cases } from "./case";

const isOdd = (turn: number) => turn % 2 === 1;
const names = ["Sato", "Suzuki", "Takahashi"] as const;

export const basics = {
  "action-bar": {
    mochi: ({ turn }) => (
      <ActionBar framed open>
        <ActionBarText>{turn} chosen</ActionBarText>
        <Button tone="quiet" size="small">
          Move
        </Button>
      </ActionBar>
    ),
    bare: ({ turn }) => (
      <div>
        <span>{turn} chosen</span>
        <BaseButton>Move</BaseButton>
      </div>
    ),
  },
  "agent-icons": {
    mochi: ({ turn }) => <Icon icon={AgentIcon} size={isOdd(turn) ? 20 : 16} />,
    bare: ({ turn }) => <AgentIcon size={isOdd(turn) ? 20 : 16} />,
    act: "none",
  },
  avatar: {
    mochi: ({ turn }) => <Avatar name={names[turn % 3]} />,
    bare: ({ turn }) => (
      <BaseAvatar.Root>
        <BaseAvatar.Fallback>{names[turn % 3]?.[0]}</BaseAvatar.Fallback>
      </BaseAvatar.Root>
    ),
    act: "none",
  },
  badge: {
    mochi: ({ turn }) => <Badge tone="success">Done {turn}</Badge>,
    bare: ({ turn }) => <span>Done {turn}</span>,
    act: "none",
  },
  button: {
    mochi: ({ turn }) => <Button tone="primary">Save {turn}</Button>,
    bare: ({ turn }) => <BaseButton>Save {turn}</BaseButton>,
  },
  "button-pair": {
    mochi: ({ turn }) => (
      <ButtonPair
        first={{ label: "Back", icon: ArrowLeft, tone: "ghost" }}
        second={{ label: `Start ${turn}`, icon: ArrowRight, tone: "primary" }}
      />
    ),
    bare: ({ turn }) => (
      <div>
        <BaseButton>
          <ArrowLeft />
          Back
        </BaseButton>
        <BaseButton>
          <ArrowRight />
          Start {turn}
        </BaseButton>
      </div>
    ),
  },
  card: {
    mochi: ({ turn }) => (
      <Card>
        <CardHeader>
          <CardTitle>Minutes {turn}</CardTitle>
        </CardHeader>
        The room is booked.
      </Card>
    ),
    bare: ({ turn }) => (
      <section>
        <header>
          <h3>Minutes {turn}</h3>
        </header>
        The room is booked.
      </section>
    ),
    act: "none",
  },
  chip: {
    mochi: ({ turn }) => <Chip>The day before {turn}</Chip>,
    bare: ({ turn }) => <span>The day before {turn}</span>,
    act: "none",
  },
  feedback: {
    mochi: ({ turn }) => (
      <FeedbackButton
        tone="primary"
        feedback={isOdd(turn) ? "working" : "idle"}
      >
        Save
      </FeedbackButton>
    ),
    bare: ({ turn }) => <BaseButton disabled={isOdd(turn)}>Save</BaseButton>,
  },
  icon: {
    mochi: ({ turn }) => <Icon icon={Search} size={isOdd(turn) ? 20 : 16} />,
    bare: ({ turn }) => <Search size={isOdd(turn) ? 20 : 16} />,
    act: "none",
  },
  kbd: {
    mochi: ({ turn }) => <Kbd>{isOdd(turn) ? "Enter" : "Esc"}</Kbd>,
    bare: ({ turn }) => <kbd>{isOdd(turn) ? "Enter" : "Esc"}</kbd>,
    act: "none",
  },
  list: {
    mochi: ({ turn }) => (
      <List>
        {names.map((name) => (
          <ListItem key={name}>
            <ListRow render={<button type="button" />}>
              <ListText title={name} description={`Planning ${turn}`} />
            </ListRow>
          </ListItem>
        ))}
      </List>
    ),
    bare: ({ turn }) => (
      <ul>
        {names.map((name) => (
          <li key={name}>
            <button type="button">
              <strong>{name}</strong>
              <span>Planning {turn}</span>
            </button>
          </li>
        ))}
      </ul>
    ),
  },
  "list-highlight": {
    mochi: ({ turn }) => (
      <div role="group" style={{ position: "relative", display: "grid" }}>
        <ListHighlight />
        {names.map((name, index) => (
          <button
            key={name}
            type="button"
            className={`ui-highlight-row ${pressClass}`}
            aria-current={index === turn % 3 || undefined}
          >
            {name}
          </button>
        ))}
      </div>
    ),
    bare: ({ turn }) => (
      <div role="group" style={{ display: "grid" }}>
        {names.map((name, index) => (
          <button
            key={name}
            type="button"
            aria-current={index === turn % 3 || undefined}
          >
            {name}
          </button>
        ))}
      </div>
    ),
  },
  separator: {
    mochi: ({ turn }) => (
      <Separator orientation={isOdd(turn) ? "vertical" : "horizontal"} />
    ),
    bare: ({ turn }) => (
      <BaseSeparator orientation={isOdd(turn) ? "vertical" : "horizontal"} />
    ),
    act: "none",
  },
  "stable-width-text": {
    mochi: ({ turn }) => (
      <StableWidthText current={names[turn % 3] ?? ""} variants={names} />
    ),
    bare: ({ turn }) => <span>{names[turn % 3]}</span>,
    act: "none",
  },
  surface: {
    mochi: ({ turn }) => <Surface outlined>Party {turn}</Surface>,
    bare: ({ turn }) => <div>Party {turn}</div>,
    act: "none",
  },
  "text-morph": {
    mochi: ({ turn }) => <TextMorph text={`${12 + turn} are coming`} />,
    bare: ({ turn }) => <span>{12 + turn} are coming</span>,
    act: "none",
  },
  toggle: {
    mochi: ({ turn }) => <Toggle disabled={isOdd(turn)}>Unread</Toggle>,
    bare: ({ turn }) => <BaseToggle disabled={isOdd(turn)}>Unread</BaseToggle>,
  },
  "toggle-group": {
    mochi: ({ turn }) => (
      <ToggleGroup label="Kind" value={[names[turn % 3] ?? ""]}>
        {names.map((name) => (
          <Toggle key={name} value={name}>
            {name}
          </Toggle>
        ))}
      </ToggleGroup>
    ),
    bare: ({ turn }) => (
      <BaseToggleGroup aria-label="Kind" value={[names[turn % 3] ?? ""]}>
        {names.map((name) => (
          <BaseToggle key={name} value={name}>
            {name}
          </BaseToggle>
        ))}
      </BaseToggleGroup>
    ),
  },
  toolbar: {
    mochi: ({ turn }) => (
      <Toolbar aria-label="Format">
        <ToolbarIconButton icon={Undo2} label="Undo" />
        <ToolbarIconButton icon={Redo2} label="Redo" />
        <ToolbarSeparator />
        <ToolbarButton>Heading {turn}</ToolbarButton>
      </Toolbar>
    ),
    bare: ({ turn }) => (
      <BaseToolbar.Root aria-label="Format">
        <BaseToolbar.Button aria-label="Undo">
          <Undo2 />
        </BaseToolbar.Button>
        <BaseToolbar.Button aria-label="Redo">
          <Redo2 />
        </BaseToolbar.Button>
        <BaseToolbar.Separator />
        <BaseToolbar.Button>Heading {turn}</BaseToolbar.Button>
      </BaseToolbar.Root>
    ),
  },
} satisfies Cases;
