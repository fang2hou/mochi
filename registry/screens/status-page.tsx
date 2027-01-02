"use client";

import { Activity, Bell, BellRing } from "lucide-react";
import { useState } from "react";
import {
  Accordion,
  AccordionItem,
  AccordionPanel,
  AccordionTrigger,
} from "@/registry/mochi/ui/accordion";
import { Badge } from "@/registry/mochi/ui/badge";
import { Button, IconButton } from "@/registry/mochi/ui/button";
import { Card, CardHeader, CardTitle } from "@/registry/mochi/ui/card";
import { Checkbox, CheckboxGroup } from "@/registry/mochi/ui/checkbox";
import {
  Dialog,
  DialogBody,
  DialogClose,
  DialogCloseButton,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/registry/mochi/ui/dialog";
import { Notice } from "@/registry/mochi/ui/notice";
import { FeedbackButton } from "@/registry/mochi/ui/feedback";
import {
  Field,
  FieldLabel,
  FieldMessage,
  Fieldset,
  FieldsetLegend,
} from "@/registry/mochi/ui/field";
import { FormControlLabel } from "@/registry/mochi/ui/form-control-label";
import { Icon } from "@/registry/mochi/ui/icon";
import { Input } from "@/registry/mochi/ui/input";
import { Page, PageBody, PageColumn } from "@/registry/mochi/ui/page";
import {
  PageHeader,
  PageHeaderActions,
  PageTitle,
} from "@/registry/mochi/ui/page-header";
import { ScrollArea } from "@/registry/mochi/ui/scroll-area";
import { StateStrip, type StripDay } from "@/registry/mochi/ui/state-strip";
import { type StateTone } from "@/registry/mochi/ui/state-sign";
import { Timeline, TimelineItem } from "@/registry/mochi/ui/timeline";
import { useNarrow } from "@/registry/mochi/ui/use-narrow";

type ServiceId = "signIn" | "sync" | "messages" | "payments" | "api";

type ServiceState = "up" | "slow" | "down" | "planned";

interface Trouble {
  // Days before today.
  readonly ago: number;
  readonly state: ServiceState;
  readonly note: string;
}

interface Service {
  readonly id: ServiceId;
  readonly name: string;
  readonly troubles: readonly Trouble[];
}

const tones: Readonly<Record<ServiceState, StateTone>> = {
  up: "success",
  slow: "warning",
  down: "danger",
  planned: "neutral",
};

function useServices(): readonly Service[] {
  return [
    {
      id: "sync",
      name: "File sync",
      troubles: [{ ago: 0, state: "slow", note: "Slow since 09:32" }],
    },
    {
      id: "signIn",
      name: "Sign-in",
      troubles: [{ ago: 48, state: "slow", note: "Slow for 2 hr 10 min" }],
    },
    {
      id: "messages",
      name: "Messages",
      troubles: [{ ago: 69, state: "slow", note: "Slow for 2 hr 10 min" }],
    },
    {
      id: "payments",
      name: "Payments",
      troubles: [{ ago: 26, state: "down", note: "Down for 42 min" }],
    },
    { id: "api", name: "API", troubles: [] },
  ];
}

const lastDays = (troubles: readonly Trouble[]): readonly StripDay[] =>
  Array.from({ length: 90 }, (_, index) => {
    const ago = 89 - index;
    const day = new Date(Date.UTC(2026, 11, 17 - ago))
      .toISOString()
      .slice(0, 10);
    const trouble = troubles.find((each) => each.ago === ago);
    return trouble === undefined
      ? { day, state: "up" }
      : { day, state: trouble.state, note: trouble.note };
  });

const column = {
  display: "flex",
  flexDirection: "column",
  gap: "var(--space-8)",
} as const;

function useStates() {
  return {
    up: { label: "Operational", tone: tones.up },
    slow: { label: "Slow", tone: tones.slow },
    down: { label: "Down", tone: tones.down },
    planned: { label: "Maintenance", tone: tones.planned },
  };
}

interface FollowDialogProps {
  readonly open: boolean;
  readonly onOpenChange: (open: boolean) => void;
  readonly followed: readonly ServiceId[];
  readonly onFollow: (services: readonly ServiceId[]) => void;
}

function FollowDialog({
  open,
  onOpenChange,
  followed,
  onFollow,
}: FollowDialogProps) {
  const services = useServices();
  const all = services.map(({ id }) => id);
  const [mail, setMail] = useState<string>("dana@example.com");
  const [chosen, setChosen] = useState<readonly ServiceId[]>(all);
  const [isSending, setIsSending] = useState(false);
  const [isChecked, setIsChecked] = useState(false);
  const isRight = /^\S+@\S+\.\S+$/.test(mail);
  const isFollowing = followed.length > 0;
  const subscribe = async () => {
    setIsChecked(true);
    if (!isRight) return;
    setIsSending(true);
    await new Promise((resolve) => {
      window.setTimeout(resolve, 900);
    });
    setIsSending(false);
    onFollow(chosen);
    onOpenChange(false);
  };
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Get updates by email</DialogTitle>
          <DialogCloseButton />
        </DialogHeader>
        <DialogBody style={column}>
          <Field invalid={isChecked && !isRight}>
            <FieldLabel>Email</FieldLabel>
            <Input
              type="email"
              autoComplete="email"
              value={mail}
              onChange={(event) => setMail(event.target.value)}
            />
            <FieldMessage
              error={
                isChecked && !isRight
                  ? "Enter a valid email address"
                  : undefined
              }
            />
          </Field>
          <Fieldset>
            <FieldsetLegend>Notify me about</FieldsetLegend>
            <CheckboxGroup
              value={[...chosen]}
              onValueChange={(values) =>
                setChosen(all.filter((id) => values.includes(id)))
              }
            >
              {services.map(({ id, name }) => (
                <FormControlLabel
                  key={id}
                  control={<Checkbox name={id} value={id} />}
                >
                  {name}
                </FormControlLabel>
              ))}
            </CheckboxGroup>
          </Fieldset>
        </DialogBody>
        <DialogFooter>
          {isFollowing ? (
            <DialogClose
              render={<Button tone="ghost" />}
              onClick={() => onFollow([])}
            >
              Unsubscribe
            </DialogClose>
          ) : (
            <DialogClose render={<Button tone="ghost" />}>Cancel</DialogClose>
          )}
          <FeedbackButton
            tone="primary"
            disabled={chosen.length === 0}
            feedback={isSending ? "working" : "idle"}
            onClick={() => void subscribe()}
          >
            {isFollowing ? "Save" : "Subscribe"}
          </FeedbackButton>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

function Days() {
  const services = useServices();
  const states = useStates();
  return (
    <Card>
      <CardHeader>
        <CardTitle>Last 90 days</CardTitle>
      </CardHeader>
      <div style={{ ...column, gap: "var(--space-12)" }}>
        {services.map(({ id, name, troubles }) => {
          const now =
            states[troubles.find(({ ago }) => ago === 0)?.state ?? "up"];
          return (
            <section
              key={id}
              style={{
                display: "flex",
                flexDirection: "column",
                gap: "var(--space-4)",
              }}
            >
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  gap: "var(--space-6)",
                }}
              >
                <strong>{name}</strong>
                <Badge tone={now.tone}>{now.label}</Badge>
              </div>
              <StateStrip
                label={name}
                data={lastDays(troubles)}
                config={states}
              />
            </section>
          );
        })}
      </div>
    </Card>
  );
}

function Earlier() {
  const past = [
    {
      id: "payments",
      title: "Payments unavailable",
      when: "November 21, 42 minutes",
      text: "A certificate had expired. We now renew it a month ahead.",
    },
    {
      id: "signIn",
      title: "Sign-in codes delayed",
      when: "October 30, 2 hours 10 minutes",
      text: "Our email provider was overloaded. We’ve added a second provider as backup.",
    },
    {
      id: "messages",
      title: "Messages arrived late",
      when: "October 9, 35 minutes",
      text: "An update slowed down the message queue. We rolled it back.",
    },
  ];
  return (
    <Card>
      <CardHeader>
        <CardTitle>Past incidents</CardTitle>
      </CardHeader>
      <Accordion variant="lines">
        {past.map(({ id, title, when, text }) => (
          <AccordionItem key={id} value={id}>
            <AccordionTrigger>
              <span style={{ display: "block" }}>{title}</span>
              <span
                style={{
                  display: "block",
                  color: "var(--color-text-2)",
                  fontSize: "var(--text-note)",
                  lineHeight: "var(--leading-note)",
                  fontWeight: 400,
                }}
              >
                {when}
              </span>
            </AccordionTrigger>
            <AccordionPanel>{text}</AccordionPanel>
          </AccordionItem>
        ))}
      </Accordion>
    </Card>
  );
}

export function Now() {
  const isPhone = useNarrow(600);
  const [isAsking, setIsAsking] = useState(false);
  const [followed, setFollowed] = useState<readonly ServiceId[]>([]);
  const isFollowing = followed.length > 0;
  return (
    <div style={{ width: "100%", height: "100dvh" }}>
      <Page>
        <PageHeader>
          <PageTitle icon={Activity} title="Service status" />
          <PageHeaderActions>
            {isPhone ? (
              <IconButton
                label={isFollowing ? "Updates on" : "Get updates"}
                tone={isFollowing ? "secondary" : "primary"}
                onClick={() => setIsAsking(true)}
              >
                <Icon icon={isFollowing ? BellRing : Bell} />
              </IconButton>
            ) : (
              <Button
                tone={isFollowing ? "secondary" : "primary"}
                leading={<Icon icon={isFollowing ? BellRing : Bell} />}
                onClick={() => setIsAsking(true)}
              >
                {isFollowing ? "Updates on" : "Get updates"}
              </Button>
            )}
          </PageHeaderActions>
        </PageHeader>
        <PageBody
          columns="minmax(0, 640px)"
          style={{ justifyContent: "center" }}
        >
          <ScrollArea>
            <PageColumn>
              <Notice
                tone="warning"
                emphasis="strong"
                title="File sync is running slow"
              >
                Everything else is working normally.
              </Notice>
              <Card>
                <CardHeader>
                  <CardTitle>Current incident</CardTitle>
                </CardHeader>
                <Timeline>
                  <TimelineItem
                    title="Fix rolling out"
                    at={new Date(2026, 11, 17, 11, 5).getTime()}
                    tone="warning"
                  >
                    Half of all accounts are back to normal speed. We expect the
                    rest by noon.
                  </TimelineItem>
                  <TimelineItem
                    title="Cause identified"
                    at={new Date(2026, 11, 17, 10, 20).getTime()}
                  >
                    A full disk is slowing down large files. We’re adding
                    storage capacity.
                  </TimelineItem>
                  <TimelineItem
                    title="Slow uploads reported"
                    at={new Date(2026, 11, 17, 9, 41).getTime()}
                  >
                    Files over 10 MB are taking several minutes. No files have
                    been lost.
                  </TimelineItem>
                </Timeline>
              </Card>
              <Days />
              <Earlier />
            </PageColumn>
          </ScrollArea>
        </PageBody>
      </Page>
      <FollowDialog
        open={isAsking}
        onOpenChange={setIsAsking}
        followed={followed}
        onFollow={setFollowed}
      />
    </div>
  );
}
