"use client";

import { BellPlus, Check } from "lucide-react";
import { type ReactNode, useState } from "react";
import { Badge } from "@/registry/mochi/ui/badge";
import { Button } from "@/registry/mochi/ui/button";
import { CodeVersions } from "@/registry/mochi/ui/code-versions";
import { ContentTransition } from "@/registry/mochi/ui/content-transition";
import { DateLabel } from "@/registry/mochi/ui/date-label";
import { FeedbackButton, useFeedback } from "@/registry/mochi/ui/feedback";
import { Icon } from "@/registry/mochi/ui/icon";
import { InlineMeta } from "@/registry/mochi/ui/metadata";
import { Page } from "@/registry/mochi/ui/page";
import { Prose } from "@/registry/mochi/ui/prose";
import { ScrollArea } from "@/registry/mochi/ui/scroll-area";
import { Separator } from "@/registry/mochi/ui/separator";
import { Surface } from "@/registry/mochi/ui/surface";
import { Timeline, TimelineItem } from "@/registry/mochi/ui/timeline";
import { Toggle, ToggleGroup } from "@/registry/mochi/ui/toggle";
import { useNarrow } from "@/registry/mochi/ui/use-narrow";

type Product = "api" | "dashboard" | "app";

function AmountChange() {
  const [shown, setShown] = useState("after");
  return (
    <CodeVersions
      label="Before and after"
      value={shown}
      onValueChange={setShown}
      versions={[
        { value: "before", label: "Before", code: `"total": "124.00"` },
        { value: "after", label: "After", code: `"total": 12400` },
      ]}
    />
  );
}

interface Update {
  readonly at: Date;
  readonly product: Product;
  readonly name: string;
  readonly version: string;
  readonly title: string;
  readonly points: readonly string[];
  readonly trailing?: ReactNode;
  readonly code?: ReactNode;
}

const lastVisit = new Date(2026, 11, 1);

function useUpdates(): readonly Update[] {
  return [
    {
      at: new Date(2026, 11, 14),
      product: "api",
      name: "API",
      version: "4.2",
      title: "Webhooks retry for a full day",
      points: [
        "If your server is down, we now retry five times over 24 hours.",
        "Failed events stay in the dashboard for 30 days so you can resend them.",
      ],
    },
    {
      at: new Date(2026, 11, 3),
      product: "dashboard",
      name: "Dashboard",
      version: "7.1",
      title: "Find invoices by customer",
      points: [
        "Search now covers names, email addresses, and customer numbers.",
        "Save a search to open it again from the sidebar.",
      ],
    },
    {
      at: new Date(2026, 10, 19),
      product: "api",
      name: "API",
      version: "4.0",
      title: "Amounts use whole numbers",
      points: [
        "The API now takes and returns amounts in each currency’s smallest unit, avoiding rounding errors.",
        "Version 3 continues working until March 31, 2027.",
      ],
      trailing: <Badge tone="warning">Action needed by March 31</Badge>,
      code: <AmountChange />,
    },
    {
      at: new Date(2026, 10, 5),
      product: "app",
      name: "Mobile app",
      version: "3.4",
      title: "Approve invoices on your phone",
      points: [
        "Get a notification as soon as an invoice is waiting for your review.",
        "Approve or return it straight from the lock screen.",
      ],
    },
    {
      at: new Date(2026, 9, 22),
      product: "dashboard",
      name: "Dashboard",
      version: "7.0",
      title: "Dark mode",
      points: [
        "The dashboard follows your system setting, or you can pick light or dark yourself.",
      ],
    },
    {
      at: new Date(2026, 9, 8),
      product: "api",
      name: "API",
      version: "3.9",
      title: "Correct an invoice after sending",
      points: [
        "A correction refers to the original invoice, and both stay on record.",
      ],
    },
    {
      at: new Date(2026, 8, 17),
      product: "app",
      name: "Mobile app",
      version: "3.3",
      title: "Scan paper receipts",
      points: [
        "The app reads the date, amount, and tax for you to check before saving.",
      ],
    },
  ];
}

const wait = (ms: number) =>
  new Promise((resolve) => {
    window.setTimeout(resolve, ms);
  });

function Entries({ updates }: { readonly updates: readonly Update[] }) {
  return (
    <Timeline>
      {updates.map((update) => (
        <TimelineItem
          key={update.version + update.product}
          title={<h3>{update.title}</h3>}
          at={
            <InlineMeta
              uniform
              items={[
                <DateLabel key="at" at={update.at.getTime()} size="small" />,
                update.name,
                update.version,
              ]}
            />
          }
          trailing={update.trailing}
        >
          <Prose size="compact">
            <ul>
              {update.points.map((point) => (
                <li key={point}>{point}</li>
              ))}
            </ul>
            {update.code}
          </Prose>
        </TimelineItem>
      ))}
    </Timeline>
  );
}

function SubscribeButton() {
  const { state, run } = useFeedback();
  const [isOn, setIsOn] = useState(false);
  return isOn ? (
    <Button
      tone="secondary"
      leading={<Icon icon={Check} />}
      onClick={() => setIsOn(false)}
    >
      Subscribed
    </Button>
  ) : (
    <FeedbackButton
      tone="primary"
      feedback={state}
      leading={<Icon icon={BellPlus} />}
      onClick={() =>
        void run(async () => {
          await wait(900);
          window.setTimeout(() => setIsOn(true), 1200);
        })
      }
    >
      Subscribe
    </FeedbackButton>
  );
}

export function Changelog() {
  const updates = useUpdates();
  const [products, setProducts] = useState<Product[]>([]);
  const [isWhole, setIsWhole] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const isPhone = useNarrow(600);
  const shown = updates
    .slice(0, isWhole ? undefined : 5)
    .filter(
      ({ product }) => products.length === 0 || products.includes(product),
    );
  const fresh = shown.filter(({ at }) => at > lastVisit);
  const seen = shown.filter(({ at }) => at <= lastVisit);
  return (
    <div style={{ height: "100dvh" }}>
      <Page>
        <header
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            gap: "var(--space-8)",
            padding: "var(--space-6) var(--space-8)",
          }}
        >
          <h1
            style={{
              margin: 0,
              fontSize: "var(--text-title)",
              lineHeight: "var(--leading-title)",
            }}
          >
            What’s new
          </h1>
          <SubscribeButton />
        </header>
        <Surface
          radius="section"
          render={<main />}
          style={{
            display: "flex",
            flex: 1,
            minHeight: 0,
            margin: "0 var(--space-4) var(--space-4)",
            overflow: "clip",
          }}
        >
          <ScrollArea style={{ flex: 1 }}>
            <div
              style={{
                display: "flex",
                flexDirection: "column",
                gap: "var(--space-12)",
                maxWidth: 576,
                margin: "0 auto",
                padding: isPhone
                  ? "var(--space-8) 0 var(--space-8) var(--space-8)"
                  : "var(--space-12)",
              }}
            >
              <ToggleGroup
                multiple
                label="Filter by product"
                value={products}
                onValueChange={setProducts}
              >
                <Toggle value="api">API</Toggle>
                <Toggle value="dashboard">Dashboard</Toggle>
                <Toggle value="app">Mobile app</Toggle>
              </ToggleGroup>
              <ContentTransition
                value={products.toSorted().join(" ")}
                animateHeight={false}
              >
                <div style={{ display: "grid", gap: "var(--space-12)" }}>
                  {fresh.length > 0 && <Entries updates={fresh} />}
                  {fresh.length > 0 && seen.length > 0 && (
                    <Separator>Your last visit was December 1</Separator>
                  )}
                  {seen.length > 0 && <Entries updates={seen} />}
                </div>
              </ContentTransition>
              {!isWhole && (
                <FeedbackButton
                  tone="secondary"
                  feedback={isLoading ? "working" : "idle"}
                  style={{ alignSelf: "center" }}
                  onClick={() => {
                    setIsLoading(true);
                    void wait(1000).then(() => {
                      setIsLoading(false);
                      setIsWhole(true);
                    });
                  }}
                >
                  Older updates
                </FeedbackButton>
              )}
            </div>
          </ScrollArea>
        </Surface>
      </Page>
    </div>
  );
}
