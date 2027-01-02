"use client";

import { MessageSquare } from "lucide-react";
import { type ReactNode, useState } from "react";
import { Avatar, AvatarGroup } from "@/registry/mochi/ui/avatar";
import { Button } from "@/registry/mochi/ui/button";
import { Card, CardLink, CardMedia, CardTitle } from "@/registry/mochi/ui/card";
import {
  Carousel,
  CarouselContent,
  CarouselControls,
  CarouselItem,
} from "@/registry/mochi/ui/carousel";
import { ContentTransition } from "@/registry/mochi/ui/content-transition";
import { CopyButton } from "@/registry/mochi/ui/copy-button";
import { FeedbackButton, useFeedback } from "@/registry/mochi/ui/feedback";
import { Field, FieldLabel, FieldMessage } from "@/registry/mochi/ui/field";
import { Icon } from "@/registry/mochi/ui/icon";
import { Input } from "@/registry/mochi/ui/input";
import { InlineMeta } from "@/registry/mochi/ui/metadata";
import { Page } from "@/registry/mochi/ui/page";
import { PageContents } from "@/registry/mochi/ui/page-contents";
import { Progress } from "@/registry/mochi/ui/progress";
import { Prose } from "@/registry/mochi/ui/prose";
import { ScrollArea } from "@/registry/mochi/ui/scroll-area";
import { TextMorph } from "@/registry/mochi/ui/text-morph";
import { Surface } from "@/registry/mochi/ui/surface";
import { useNarrow } from "@/registry/mochi/ui/use-narrow";
import {
  useReadingBar,
  useReadingShare,
} from "@/registry/mochi/ui/use-reading";

function Picture({ children }: { readonly children: ReactNode }) {
  return (
    <svg viewBox="0 0 320 180" preserveAspectRatio="xMidYMid slice" aria-hidden>
      {children}
    </svg>
  );
}

function Street({ bright = false }: { readonly bright?: boolean }) {
  const sky = bright ? "#6b7788" : "#2c3b52";
  const house = bright ? "#465262" : "#1c2738";
  return (
    <Picture>
      <path fill={sky} d="M0 0h320v180H0Z" />
      {bright ? (
        <circle cx="192" cy="68" r="86" fill="#fff6d8" opacity="0.36" />
      ) : (
        <path
          fill="none"
          stroke="#f3e3bd"
          strokeWidth="3"
          strokeLinecap="round"
          d="M34 28h0M70 48h0M104 20h0M138 42h0M172 18h0M250 30h0M284 52h0M300 18h0M22 70h0M122 66h0M268 74h0"
        />
      )}
      <path
        fill={house}
        d="M0 180v-62h20V96l24-18 24 18v22h22v-16h36v78ZM246 180v-72l24-18 24 18v14h26v58Z"
      />
      <path
        fill="#f3c969"
        d="M36 104h7v10h-7ZM47 104h7v10h-7ZM102 114h8v11h-8ZM264 114h7v10h-7ZM276 114h7v10h-7Z"
      />
      {!bright && (
        <path fill="#f0c664" opacity="0.26" d="M172 76h36l44 104H128Z" />
      )}
      <path
        fill="none"
        stroke="#121a26"
        strokeWidth="5"
        strokeLinecap="round"
        d="M218 178V72q0-14-14-14h-14"
      />
      {bright ? (
        <circle cx="190" cy="68" r="17" fill="#fffdf2" />
      ) : (
        <path fill="#f6dc93" d="M180 60h20l8 16h-36Z" />
      )}
      <path fill="#121a26" d="M0 172h320v8H0Z" />
    </Picture>
  );
}

const ferry = (
  <Picture>
    <path fill="#c9dedb" d="M0 0h320v180H0Z" />
    <circle cx="238" cy="70" r="26" fill="#f8e5b0" />
    <path fill="#3d7a83" d="M0 124h320v56H0Z" />
    <path fill="#f8f4ea" d="M112 92h72v20h-72ZM128 76h34v16h-34Z" />
    <path fill="#d86a4b" d="M140 56h14v20h-14Z" />
    <path fill="#27474e" d="M84 110h136l-18 30H102Z" />
    <path
      fill="#27474e"
      d="M120 98h9v8h-9ZM136 98h9v8h-9ZM152 98h9v8h-9ZM168 98h9v8h-9Z"
    />
    <path
      fill="none"
      stroke="#8fbabd"
      strokeWidth="4"
      strokeLinecap="round"
      d="M28 150h34M74 164h46M182 158h40M246 146h42M270 166h26"
    />
  </Picture>
);

const library = (
  <Picture>
    <path fill="#efe0c0" d="M0 0h320v180H0Z" />
    <path fill="#8b5e3f" d="M0 82h320v10H0ZM0 170h320v10H0Z" />
    <path
      fill="#35506b"
      d="M24 18h16v64H24ZM98 26h18v56H98ZM196 14h14v68h-14ZM60 106h18v64H60ZM230 112h16v58h-16Z"
    />
    <path
      fill="#c9583d"
      d="M42 28h12v54H42ZM150 20h20v62h-20ZM250 24h16v58h-16ZM104 102h14v68h-14ZM168 116h20v54h-20Z"
    />
    <path
      fill="#7b9a58"
      d="M56 22h18v60H56ZM212 28h16v54h-16ZM24 114h16v56H24ZM190 104h14v66h-14ZM270 110h20v60h-20Z"
    />
    <path
      fill="#e3a94b"
      d="M118 34h12v48h-12ZM172 28h12v54h-12ZM80 118h12v52H80ZM138 108h16v62h-16Z"
    />
  </Picture>
);

const bridge = (
  <Picture>
    <path fill="#f4dba6" d="M0 0h320v180H0Z" />
    <path fill="#8db4b7" d="M0 138h320v42H0Z" />
    <path
      fill="none"
      stroke="#4a5b69"
      strokeWidth="9"
      d="M0 126c80-40 240-40 320 0"
    />
    <path
      fill="none"
      stroke="#4a5b69"
      strokeWidth="5"
      d="M60 104v60M160 96v68M260 104v60"
    />
    <g fill="none" stroke="#c9583d" strokeWidth="5" strokeLinecap="round">
      <circle cx="134" cy="74" r="17" />
      <circle cx="188" cy="74" r="17" />
      <path d="m134 74 14-28h30l10 28M148 46l16 28 14-28M134 74h30M142 40h12M178 46l-3-10h10" />
    </g>
  </Picture>
);

interface FaceProps {
  readonly ground: string;
  readonly skin: string;
  readonly hair: string;
  readonly shirt: string;
  // The hair behind the head, and what of it falls over the forehead.
  readonly behind?: string;
  readonly over: string;
}

function Face({ ground, skin, hair, shirt, behind, over }: FaceProps) {
  return (
    <svg
      viewBox="0 0 32 32"
      aria-hidden
      style={{ width: "100%", height: "100%" }}
    >
      <path fill={ground} d="M0 0h32v32H0Z" />
      {behind !== undefined && <path fill={hair} d={behind} />}
      <path fill={shirt} d="M4 32c0-6 5-9 12-9s12 3 12 9Z" />
      <path fill={skin} d="M13 18h6v5a3 3 0 0 1-6 0Z" />
      <circle cx="16" cy="14.5" r="6.5" fill={skin} />
      <path fill={hair} d={over} />
    </svg>
  );
}

const nora = (
  <Face
    ground="#d9e4dc"
    skin="#efc9a4"
    hair="#7a4a2b"
    shirt="#3d7a83"
    behind="M8 15c0-6 3-9.5 8-9.5s8 3.5 8 9.5v9H8Z"
    over="M9 14.5C8.5 9 12 6.5 16 6.5s7.5 2.5 7 8c-1.5-1-2.5-2.5-3-4-2 1.5-6 2-8 1.5-.5 1-1.5 2-3 2.5Z"
  />
);

const samuel = (
  <Face
    ground="#f1ddb4"
    skin="#8d5a3c"
    hair="#2b211d"
    shirt="#c9583d"
    over="M9.2 13C9 8.5 12 6.5 16 6.5s7 2 6.8 6.5c-1.5-2.5-3-3.5-6.8-3.5S10.7 10.5 9.2 13Z"
  />
);

const column = {
  display: "flex",
  flexDirection: "column",
  gap: "var(--space-8)",
} as const;

type LetterStage = "ask" | "sent" | "known";

interface LetterProps {
  readonly stage?: LetterStage;
  readonly address?: string;
}

function Letter({ stage: first = "ask", address = "" }: LetterProps) {
  const [stage, setStage] = useState(first);
  const [email, setEmail] = useState(address);
  const [isWrong, setIsWrong] = useState(address !== "" && first === "ask");
  const { state, run } = useFeedback();
  const send = () => {
    const isRight = /^\S+@\S+\.\S+$/.test(email.trim());
    setIsWrong(!isRight);
    if (!isRight || state !== "idle") return;
    void run(async () => {
      await new Promise((resolve) => {
        window.setTimeout(resolve, 1000);
      });
      window.setTimeout(() => setStage("sent"), 1100);
    });
  };
  return (
    <Card tone="accent">
      <ContentTransition value={stage}>
        {stage === "ask" ? (
          <form
            noValidate
            style={column}
            onSubmit={(event) => {
              event.preventDefault();
              send();
            }}
          >
            <CardTitle>One story every Sunday</CardTitle>
            <Field invalid={isWrong}>
              <FieldLabel>Email address</FieldLabel>
              <div
                style={{
                  display: "flex",
                  flexWrap: "wrap",
                  gap: "var(--space-4)",
                }}
              >
                <Input
                  type="email"
                  autoComplete="email"
                  placeholder="name@example.com"
                  value={email}
                  onChange={(event) => {
                    setEmail(event.target.value);
                    setIsWrong(false);
                  }}
                  style={{ flex: "1 1 200px" }}
                />
                <FeedbackButton
                  type="submit"
                  tone="primary"
                  feedback={state}
                  style={{ flex: "0 1 auto" }}
                >
                  Subscribe
                </FeedbackButton>
              </div>
              <FieldMessage
                error={isWrong ? "Enter a valid email address" : undefined}
              >
                Free, and you can leave anytime
              </FieldMessage>
            </Field>
          </form>
        ) : (
          <div style={{ ...column, alignItems: "start" }}>
            <CardTitle>
              {stage === "sent"
                ? "Check your inbox"
                : "You are already subscribed"}
            </CardTitle>
            <span style={{ overflowWrap: "anywhere" }}>
              {stage === "sent"
                ? `Open the link we sent to ${email.trim()} to confirm.`
                : `We send it to ${email.trim()} every Sunday.`}
            </span>
            <Button
              tone="surface"
              onClick={() => {
                setEmail("");
                setIsWrong(false);
                setStage("ask");
              }}
            >
              Change address
            </Button>
          </div>
        )}
      </ContentTransition>
    </Card>
  );
}

function ArticleText() {
  return (
    <Prose>
      <span
        className="ui-label"
        style={{ display: "block", color: "var(--color-text-2)" }}
      >
        City
      </span>
      <h1 style={{ marginTop: "var(--space-2)" }}>
        The town that dimmed its lights
      </h1>
      <p>
        <strong>
          A small harbor town tried softer street lamps for one winter. Nobody
          wants the old ones back.
        </strong>
      </p>
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: "var(--space-5)",
          fontSize: "var(--text-note)",
          lineHeight: "var(--leading-note)",
        }}
      >
        <AvatarGroup style={{ flex: "none" }}>
          <Avatar size="small" aria-hidden>
            {nora}
          </Avatar>
          <Avatar size="small" aria-hidden>
            {samuel}
          </Avatar>
        </AvatarGroup>
        <span className="ui-ink-box">
          <strong style={{ display: "block" }}>
            <span style={{ whiteSpace: "nowrap" }}>Nora Lindgren</span>
            {" and "}
            <span style={{ whiteSpace: "nowrap" }}>Samuel Okafor</span>
          </strong>
          <InlineMeta uniform items={["December 13, 2026", "5 min read"]} />
        </span>
      </div>
      <figure>
        <Card size="small">
          <CardMedia ratio={16 / 9}>
            <Street />
          </CardMedia>
        </Card>
        <figcaption>
          Harbor Street at eleven in the evening, after the change.
        </figcaption>
      </figure>
      <h2 id="too-bright">Too bright to sleep</h2>
      <p>
        For years, the lamps on Harbor Street shone into bedrooms all night.
        People hung blankets over their windows, and the baker, who gets up at
        two, said he had never seen a dark morning.
      </p>
      <p>
        Nobody had planned it that way. Each time a lamp burned out, a brighter
        one took its place.
      </p>
      <h2 id="one-winter">One winter as a test</h2>
      <p>
        In November, the town replaced 212 lamps. The new ones shine only
        downward, in a warmer color, and dim to a third after ten.
        <sup>
          <a id="ref-1" href="#note-1">
            1
          </a>
        </sup>
        {" The power bill fell by almost half."}
      </p>
      <figure>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(2, minmax(0, 1fr))",
            gap: "var(--space-6)",
          }}
        >
          <Card size="small">
            <CardMedia ratio={1}>
              <Street bright />
            </CardMedia>
          </Card>
          <Card size="small">
            <CardMedia ratio={1}>
              <Street />
            </CardMedia>
          </Card>
        </div>
        <figcaption>
          Before and after: the same street, the same lamp post.
        </figcaption>
      </figure>
      <h2 id="against-it">The people who said no</h2>
      <p>
        The taxi drivers were against it, and so was the owner of the hotel.
        They feared accidents and empty streets.
      </p>
      <blockquote>
        <p>
          I wanted to prove them wrong with a photo of the dark road. The photo
          was beautiful.
        </p>
        <footer>Marta Quinn, taxi driver</footer>
      </blockquote>
      <p>
        By February there had been no more accidents than in the winter before.
        <sup>
          <a id="ref-2" href="#note-2">
            2
          </a>
        </sup>
      </p>
      <h2 id="stars">What the children saw</h2>
      <p>
        In January, a school class counted stars from the pier. The year before,
        they had found 31. This time they stopped at 400 because the bus was
        leaving.
      </p>
      <p>In March, the town voted to keep the lamps. It took nine minutes.</p>
      <section data-footnotes aria-label="Notes">
        <ol>
          <li id="note-1">
            Measured on the sidewalk: 3 lux instead of 9. A full moon gives
            about 0.2 lux.{" "}
            <a href="#ref-1" aria-label="Back to text">
              ↩
            </a>
          </li>
          <li id="note-2">
            Four in each winter, according to the town’s own count.{" "}
            <a href="#ref-2" aria-label="Back to text">
              ↩
            </a>
          </li>
        </ol>
      </section>
    </Prose>
  );
}

interface NextStoryProps {
  readonly title: string;
  readonly length: number;
  readonly children: ReactNode;
}

function NextStory({ title, length, children }: NextStoryProps) {
  return (
    <CarouselItem>
      <Card size="small" outlined style={{ height: "100%" }}>
        <CardMedia ratio={16 / 9}>{children}</CardMedia>
        <CardTitle render={<h3 />}>
          <CardLink href="#/magazine">{title}</CardLink>
        </CardTitle>
        <span
          style={{
            marginTop: "auto",
            color: "var(--color-text-2)",
            fontSize: "var(--text-note)",
          }}
        >
          {`${length} min read`}
        </span>
      </Card>
    </CarouselItem>
  );
}

export function ArticlePage() {
  const isNarrow = useNarrow(1400);
  const isPhone = useNarrow(600);
  const parts = [
    { id: "too-bright", label: "Too bright to sleep" },
    { id: "one-winter", label: "One winter as a test" },
    { id: "against-it", label: "The people who said no" },
    { id: "stars", label: "What the children saw" },
  ];
  const share = useReadingShare(parts);
  const bar = useReadingBar(parts);
  const left = Math.ceil((1 - share) * 5);
  const contents = (
    <PageContents
      breakpoint={1400}
      items={parts}
      style={
        isNarrow
          ? undefined
          : {
              flex: "none",
              width: 184,
              margin: "var(--space-12) var(--space-6) 0 0",
            }
      }
    />
  );
  return (
    <div style={{ height: "100dvh" }}>
      <Page>
        <header
          style={{
            display: "flex",
            flexWrap: "wrap",
            alignItems: "center",
            gap: "var(--space-4)",
            padding: "var(--space-5) var(--space-8) var(--space-6)",
          }}
        >
          <strong
            style={{
              marginInlineEnd: "auto",
              color: "var(--color-text-strong)",
              fontSize: "var(--text-subtitle)",
              lineHeight: "var(--leading-subtitle)",
            }}
          >
            Side Streets
          </strong>
          <TextMorph
            text={left === 0 ? "Finished" : `${left} min left`}
            variants={["5 min left", "Finished"]}
            align="end"
            style={{
              color: "var(--color-text-2)",
              fontSize: "var(--text-note)",
            }}
          />
          <CopyButton
            label="Copy link"
            text="https://example.com/lights-turned-down"
          />
          <Progress
            label="Reading progress"
            tone="accent"
            value={share * 100}
            fillRef={bar}
            style={{ flex: "1 0 100%" }}
          />
        </header>
        <Surface
          radius="section"
          render={<main />}
          style={{
            display: "flex",
            flex: 1,
            flexDirection: isNarrow ? "column" : "row-reverse",
            minHeight: 0,
            overflow: "clip",
            margin: "0 var(--space-4) var(--space-4)",
          }}
        >
          {!isNarrow && contents}
          <ScrollArea
            style={{ flex: 1 }}
            viewportProps={
              isPhone ? { style: { marginInlineEnd: 0 } } : undefined
            }
          >
            <div
              style={{
                maxWidth: 576,
                margin: "0 auto",
                padding: isPhone
                  ? "var(--space-5) var(--space-8) var(--space-8)"
                  : `${isNarrow ? "var(--space-5)" : "var(--space-12)"} var(--space-12) var(--space-12)`,
              }}
            >
              {isNarrow && contents}
              <div
                style={{
                  ...column,
                  gap: "var(--space-16)",
                }}
              >
                <article>
                  <ArticleText />
                </article>
                <Button
                  tone="secondary"
                  leading={<Icon icon={MessageSquare} />}
                  nativeButton={false}
                  render={<a href="#/comments" />}
                  style={{ alignSelf: "start" }}
                >
                  6 comments
                </Button>
                <Letter />
                <section style={{ ...column, minWidth: 0 }}>
                  <h2
                    style={{
                      margin: 0,
                      fontSize: "var(--text-title)",
                      lineHeight: "var(--leading-title)",
                    }}
                  >
                    More from the city
                  </h2>
                  <Carousel label="More from the city" itemWidth={200}>
                    <CarouselContent>
                      <NextStory title="The 6:10 ferry" length={9}>
                        {ferry}
                      </NextStory>
                      <NextStory
                        title="The library is open until ten"
                        length={8}
                      >
                        {library}
                      </NextStory>
                      <NextStory title="A bridge just for bicycles" length={5}>
                        {bridge}
                      </NextStory>
                    </CarouselContent>
                    <CarouselControls />
                  </Carousel>
                </section>
              </div>
            </div>
          </ScrollArea>
        </Surface>
      </Page>
    </div>
  );
}
