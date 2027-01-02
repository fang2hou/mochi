"use client";

import { CalendarDays, RotateCw } from "lucide-react";
import { useEffect, useState } from "react";
import {
  AgentStepList,
  type AgentStepState,
} from "@/registry/mochi/ui/agent-steps";
import { Approval, type Decision } from "@/registry/mochi/ui/approval";
import { Button, IconButton } from "@/registry/mochi/ui/button";
import { ChatThread, ChatThreadItem } from "@/registry/mochi/ui/chat-thread";
import { Composer } from "@/registry/mochi/ui/composer";
import { Icon } from "@/registry/mochi/ui/icon";
import { Marker } from "@/registry/mochi/ui/marker";
import { Message, MessageContent } from "@/registry/mochi/ui/message";
import {
  PageHeader,
  PageHeaderActions,
  PageTitle,
} from "@/registry/mochi/ui/page-header";

type Stage =
  | "asks"
  | "refused"
  | "signingIn"
  | "cancelled"
  | "connected"
  | "looking"
  | "answered";

const next: Readonly<Partial<Record<Stage, readonly [Stage, number]>>> = {
  signingIn: ["connected", 2600],
  connected: ["looking", 900],
  looking: ["answered", 2000],
};

const chatFrame = {
  display: "flex",
  flexDirection: "column",
  width: "100%",
  height: "100dvh",
} as const;

export function ConnectWhileWorking() {
  const [stage, setStage] = useState<Stage>("asks");
  const [decision, setDecision] = useState<Decision>();
  const [round, setRound] = useState(0);
  useEffect(() => {
    const following = next[stage];
    if (following === undefined) return undefined;
    const [then, after] = following;
    const timer = window.setTimeout(() => setStage(then), after);
    return () => window.clearTimeout(timer);
  }, [stage]);
  const isConnected = ["connected", "looking", "answered"].includes(stage);
  const looks: AgentStepState =
    stage === "looking" ? "running" : stage === "answered" ? "done" : "waiting";
  return (
    <div style={chatFrame}>
      <PageHeader>
        <PageTitle title="Meeting with Owen" />
        <PageHeaderActions>
          <IconButton
            label="Start over"
            tooltipAlign="end"
            onClick={() => {
              setStage("asks");
              setDecision(undefined);
              setRound(round + 1);
            }}
          >
            <Icon icon={RotateCw} size={20} />
          </IconButton>
        </PageHeaderActions>
      </PageHeader>
      <ChatThread
        key={round}
        streaming={stage === "looking"}
        footer={
          <Composer onSend={() => undefined} placeholder="Write a message" />
        }
      >
        <ChatThreadItem message="question" startsTurn>
          <Message from="user">
            <MessageContent>
              Find an hour with Owen this week and book a room.
            </MessageContent>
          </Message>
        </ChatThreadItem>
        <ChatThreadItem message="request">
          <Approval
            request="To check when you’re both free, I need access to your calendar."
            facts={[
              ["Can see", "Events, guests, and rooms"],
              ["Can change", "Create events after asking you"],
              ["Applies", "Until you disconnect it"],
            ]}
            hideReply
            allowLabel="Connect"
            refuseLabel="Not now"
            allowedText="Approved"
            refusedText="Not connected"
            decision={decision}
            onDecide={(answer) => {
              setDecision(answer);
              setStage(answer === "refused" ? "refused" : "signingIn");
            }}
          />
        </ChatThreadItem>
        {stage === "refused" && (
          <ChatThreadItem message="without">
            <Message from="agent">
              <MessageContent>
                Sure. Tell me two or three times that work for you, and I’ll
                write to Owen.
              </MessageContent>
            </Message>
          </ChatThreadItem>
        )}
        {decision === "allowed" && (
          <ChatThreadItem message="sign-in">
            {isConnected ? (
              <Marker tone="success">
                Calendar connected as maya@example.com
              </Marker>
            ) : stage === "cancelled" ? (
              <Marker
                tone="neutral"
                action={
                  <Button
                    tone="secondary"
                    size="compact"
                    onClick={() => setStage("signingIn")}
                  >
                    Try again
                  </Button>
                }
              >
                Sign-in canceled
              </Marker>
            ) : (
              <Marker
                working
                icon={CalendarDays}
                action={
                  <Button
                    tone="quiet"
                    size="compact"
                    onClick={() => setStage("cancelled")}
                  >
                    Cancel
                  </Button>
                }
              >
                Waiting for you to sign in
              </Marker>
            )}
          </ChatThreadItem>
        )}
        {(stage === "looking" || stage === "answered") && (
          <ChatThreadItem message="work">
            <AgentStepList
              steps={[
                { id: "days", state: looks, text: "Compare both calendars" },
                {
                  id: "room",
                  state: stage === "answered" ? "done" : "waiting",
                  text: "Find an open room",
                },
              ]}
            />
          </ChatThreadItem>
        )}
        {stage === "answered" && (
          <ChatThreadItem message="answer">
            <Message from="agent">
              <MessageContent>
                Thursday from 2:00 to 3:00 PM works for both of you, and the Oak
                room is open. Want me to send the invite?
              </MessageContent>
            </Message>
          </ChatThreadItem>
        )}
      </ChatThread>
    </div>
  );
}
