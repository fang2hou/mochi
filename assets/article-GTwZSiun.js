var e={texts:{exampleArticle:`含目錄與閱讀進度的文章`,exampleLetter:`訂閱電子報`,name:`後巷手記`,copyLink:`複製連結`,read:`文章閱讀進度`,left:e=>`還剩${e}分鐘`,finished:`已讀完`,topic:`城市`,title:`把路燈調暗的海港小鎮`,lead:`一座小漁港試著把街燈調暗了一個冬天，如今沒有人想換回從前的燈光。`,by1:`林宥彤`,and:`、`,by2:`陳柏翰`,date:`2026年12月13日`,minutes:`閱讀約5分鐘`,caption1:`改裝後的海港街，晚上十一點。`,h1:`亮得睡不著覺`,p1:`好幾年來，海港街的路燈整晚照進居民臥室。大家只好在窗上掛起毛毯，凌晨兩點起床的麵包師傅說，他從沒見過天色是暗著的清晨。`,p2:`其實沒有人刻意做過這個決定，只是每次壞了一盞燈，換上的總是更亮的那一款。`,h2:`試行一個冬天`,p3:`十一月，鎮上換掉了212盞路燈。新路燈只朝下照明，色溫更暖，晚上十點過後還會調降到三分之一。`,p3b:`電費幾乎少了一半。`,note1:`人行道實測照度從9勒克斯降為3勒克斯。滿月夜晚大約是0.2勒克斯。`,caption2:`改裝前後對照：同一條街，同一支燈桿。`,h3:`起初反對的人`,p4:`計程車司機們起初反對，旅館老闆也不贊成。他們擔心車禍變多，也怕夜裡街上冷清。`,quote:`我本來想拍張黑漆漆的馬路照片證明他們錯了，結果拍出來美極了。`,quoteBy:`計程車司機郭淑芬`,p5:`到了二月，交通事故並沒有比前一個冬天多。`,note2:`根據鎮公所統計，兩個冬天皆為4件。`,h4:`孩子們看到的夜空`,p6:`一月時，學校有個班級到碼頭數星星。前一年他們只數到31顆，這一次數到400顆才停下來，因為回程的公車要開了。`,p7:`三月，鎮上表決保留這批路燈，整個過程只花了九分鐘。`,notes:`註解`,backToText:`返回內文`,comments:e=>`${e}則留言`,next:`更多城市文章`,ferry:`清晨6點10分的渡輪`,library:`開到晚上十點的圖書館`,bridge:`只給單車通行的那座橋`,readFor:e=>`閱讀約${e}分鐘`,letterTitle:`每週日讀一篇故事`,letterText:`完全免費，隨時可以取消訂閱。`,email:`電子信箱`,emailHint:`name@example.com`,subscribe:`訂閱`,emailWrong:`請輸入如name@example.com的信箱格式。`,sentTitle:`請查看收件匣`,sentText:e=>`開啟寄到${e}的連結即可完成確認。`,otherAddress:`改用其他信箱`,knownTitle:`您已訂閱電子報`,knownText:e=>`每週日都會寄送到${e}。`,state:`結果`,stateWrong:`信箱格式有誤`,stateSent:`已寄出確認信`,stateKnown:`已訂閱`},code:{"article-page":`import { MessageSquare } from "lucide-react";
import { type ReactNode, useState } from "react";
import { Avatar, AvatarGroup } from "./ui/avatar";
import { Button } from "./ui/button";
import { Card, CardLink, CardMedia, CardTitle } from "./ui/card";
import {
  Carousel,
  CarouselContent,
  CarouselControls,
  CarouselItem,
} from "./ui/carousel";
import { ContentTransition } from "./ui/content-transition";
import { CopyButton } from "./ui/copy-button";
import { FeedbackButton, useFeedback } from "./ui/feedback";
import { Field, FieldLabel, FieldMessage } from "./ui/field";
import { Icon } from "./ui/icon";
import { Input } from "./ui/input";
import { InlineMeta } from "./ui/metadata";
import { Page } from "./ui/page";
import { PageContents } from "./ui/page-contents";
import { Progress } from "./ui/progress";
import { Prose } from "./ui/prose";
import { ScrollArea } from "./ui/scroll-area";
import { TextMorph } from "./ui/text-morph";
import { Surface } from "./ui/surface";
import { useNarrow } from "./ui/use-narrow";
import { useReadingBar, useReadingShare } from "./ui/use-reading";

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
    const isRight = /^\\S+@\\S+\\.\\S+$/.test(email.trim());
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
            <CardTitle>每週日讀一篇故事</CardTitle>
            <Field invalid={isWrong}>
              <FieldLabel>電子信箱</FieldLabel>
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
                  訂閱
                </FeedbackButton>
              </div>
              <FieldMessage
                error={
                  isWrong ? "請輸入如name@example.com的信箱格式。" : undefined
                }
              >
                完全免費，隨時可以取消訂閱。
              </FieldMessage>
            </Field>
          </form>
        ) : (
          <div style={{ ...column, alignItems: "start" }}>
            <CardTitle>
              {stage === "sent" ? "請查看收件匣" : "您已訂閱電子報"}
            </CardTitle>
            <span style={{ overflowWrap: "anywhere" }}>
              {stage === "sent"
                ? \`開啟寄到\${email.trim()}的連結即可完成確認。\`
                : \`每週日都會寄送到\${email.trim()}。\`}
            </span>
            <Button
              tone="surface"
              onClick={() => {
                setEmail("");
                setIsWrong(false);
                setStage("ask");
              }}
            >
              改用其他信箱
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
        城市
      </span>
      <h1 style={{ marginTop: "var(--space-2)" }}>把路燈調暗的海港小鎮</h1>
      <p>
        <strong>
          一座小漁港試著把街燈調暗了一個冬天，如今沒有人想換回從前的燈光。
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
            <span style={{ whiteSpace: "nowrap" }}>林宥彤</span>、
            <span style={{ whiteSpace: "nowrap" }}>陳柏翰</span>
          </strong>
          <InlineMeta uniform items={["2026年12月13日", "閱讀約5分鐘"]} />
        </span>
      </div>
      <figure>
        <Card size="small">
          <CardMedia ratio={16 / 9}>
            <Street />
          </CardMedia>
        </Card>
        <figcaption>改裝後的海港街，晚上十一點。</figcaption>
      </figure>
      <h2 id="too-bright">亮得睡不著覺</h2>
      <p>
        好幾年來，海港街的路燈整晚照進居民臥室。大家只好在窗上掛起毛毯，凌晨兩點起床的麵包師傅說，他從沒見過天色是暗著的清晨。
      </p>
      <p>
        其實沒有人刻意做過這個決定，只是每次壞了一盞燈，換上的總是更亮的那一款。
      </p>
      <h2 id="one-winter">試行一個冬天</h2>
      <p>
        十一月，鎮上換掉了212盞路燈。新路燈只朝下照明，色溫更暖，晚上十點過後還會調降到三分之一。
        <sup>
          <a id="ref-1" href="#note-1">
            1
          </a>
        </sup>
        電費幾乎少了一半。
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
        <figcaption>改裝前後對照：同一條街，同一支燈桿。</figcaption>
      </figure>
      <h2 id="against-it">起初反對的人</h2>
      <p>
        計程車司機們起初反對，旅館老闆也不贊成。他們擔心車禍變多，也怕夜裡街上冷清。
      </p>
      <blockquote>
        <p>我本來想拍張黑漆漆的馬路照片證明他們錯了，結果拍出來美極了。</p>
        <footer>計程車司機郭淑芬</footer>
      </blockquote>
      <p>
        到了二月，交通事故並沒有比前一個冬天多。
        <sup>
          <a id="ref-2" href="#note-2">
            2
          </a>
        </sup>
      </p>
      <h2 id="stars">孩子們看到的夜空</h2>
      <p>
        一月時，學校有個班級到碼頭數星星。前一年他們只數到31顆，這一次數到400顆才停下來，因為回程的公車要開了。
      </p>
      <p>三月，鎮上表決保留這批路燈，整個過程只花了九分鐘。</p>
      <section data-footnotes aria-label="註解">
        <ol>
          <li id="note-1">
            人行道實測照度從9勒克斯降為3勒克斯。滿月夜晚大約是0.2勒克斯。{" "}
            <a href="#ref-1" aria-label="返回內文">
              ↩
            </a>
          </li>
          <li id="note-2">
            根據鎮公所統計，兩個冬天皆為4件。{" "}
            <a href="#ref-2" aria-label="返回內文">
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
          {\`閱讀約\${length}分鐘\`}
        </span>
      </Card>
    </CarouselItem>
  );
}

export function ArticlePage() {
  const isNarrow = useNarrow(1400);
  const isPhone = useNarrow(600);
  const parts = [
    { id: "too-bright", label: "亮得睡不著覺" },
    { id: "one-winter", label: "試行一個冬天" },
    { id: "against-it", label: "起初反對的人" },
    { id: "stars", label: "孩子們看到的夜空" },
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
    <div style={{ height: 760 }}>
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
            後巷手記
          </strong>
          <TextMorph
            text={left === 0 ? "已讀完" : \`還剩\${left}分鐘\`}
            variants={["還剩5分鐘", "已讀完"]}
            align="end"
            style={{
              color: "var(--color-text-2)",
              fontSize: "var(--text-note)",
            }}
          />
          <CopyButton
            label="複製連結"
            text="https://example.com/lights-turned-down"
          />
          <Progress
            label="文章閱讀進度"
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
                  : \`\${isNarrow ? "var(--space-5)" : "var(--space-12)"} var(--space-12) var(--space-12)\`,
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
                  6則留言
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
                    更多城市文章
                  </h2>
                  <Carousel label="更多城市文章" itemWidth={200}>
                    <CarouselContent>
                      <NextStory title="清晨6點10分的渡輪" length={9}>
                        {ferry}
                      </NextStory>
                      <NextStory title="開到晚上十點的圖書館" length={8}>
                        {library}
                      </NextStory>
                      <NextStory title="只給單車通行的那座橋" length={5}>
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
}`,"letter-results":`import { useState } from "react";
import { Button } from "./ui/button";
import { Card, CardTitle } from "./ui/card";
import { ContentTransition } from "./ui/content-transition";
import { FeedbackButton, useFeedback } from "./ui/feedback";
import { Field, FieldLabel, FieldMessage } from "./ui/field";
import { Input } from "./ui/input";
import { SegmentedControl } from "./ui/segmented-control";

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
    const isRight = /^\\S+@\\S+\\.\\S+$/.test(email.trim());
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
            <CardTitle>每週日讀一篇故事</CardTitle>
            <Field invalid={isWrong}>
              <FieldLabel>電子信箱</FieldLabel>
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
                  訂閱
                </FeedbackButton>
              </div>
              <FieldMessage
                error={
                  isWrong ? "請輸入如name@example.com的信箱格式。" : undefined
                }
              >
                完全免費，隨時可以取消訂閱。
              </FieldMessage>
            </Field>
          </form>
        ) : (
          <div style={{ ...column, alignItems: "start" }}>
            <CardTitle>
              {stage === "sent" ? "請查看收件匣" : "您已訂閱電子報"}
            </CardTitle>
            <span style={{ overflowWrap: "anywhere" }}>
              {stage === "sent"
                ? \`開啟寄到\${email.trim()}的連結即可完成確認。\`
                : \`每週日都會寄送到\${email.trim()}。\`}
            </span>
            <Button
              tone="surface"
              onClick={() => {
                setEmail("");
                setIsWrong(false);
                setStage("ask");
              }}
            >
              改用其他信箱
            </Button>
          </div>
        )}
      </ContentTransition>
    </Card>
  );
}

export function LetterResults() {
  const [result, setResult] = useState("wrong");
  return (
    <div style={{ ...column, alignItems: "center", width: 480 }}>
      <SegmentedControl
        label="結果"
        widths="own"
        options={[
          { value: "wrong", label: "信箱格式有誤" },
          { value: "sent", label: "已寄出確認信" },
          { value: "known", label: "已訂閱" },
        ]}
        value={result}
        onValueChange={setResult}
      />
      <div style={{ width: "100%" }}>
        {result === "wrong" ? (
          <Letter key="wrong" address="maya@example" />
        ) : result === "sent" ? (
          <Letter key="sent" stage="sent" address="maya@example.com" />
        ) : (
          <Letter key="known" stage="known" address="maya@example.com" />
        )}
      </div>
    </div>
  );
}`}};export{e as default};