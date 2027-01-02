var e={texts:{exampleArticle:`목차와 읽기 진행률이 있는 기사`,exampleLetter:`뉴스레터 구독`,name:`골목수첩`,copyLink:`링크 복사`,read:`기사 읽은 비율`,left:e=>`${e}분 남음`,finished:`다 읽음`,topic:`도시`,title:`가로등 불빛을 낮춘 항구 마을`,lead:`작은 항구 마을이 한겨울 동안 가로등 밝기를 줄였어요. 예전 불빛으로 돌아가고 싶어 하는 사람은 아무도 없어요.`,by1:`윤서하`,and:`, `,by2:`류선우`,date:`2026년 12월 13일`,minutes:`5분 읽기`,caption1:`가로등을 바꾼 뒤 밤 11시의 부두길 모습이에요.`,h1:`잠들기엔 너무 밝은 밤`,p1:`수년 동안 부두길 가로등은 밤새 침실 안까지 환하게 비췄어요. 주민들은 창문에 담요를 걸었고, 새벽 두 시에 일어나는 빵집 주인은 어두운 아침을 본 적이 없다고 말했어요.`,p2:`누군가 일부러 그렇게 정한 건 아니었어요. 전등이 고장 날 때마다 이전보다 더 밝은 등으로 교체했을 뿐이었죠.`,h2:`한겨울 동안의 실험`,p3:`11월에 마을은 가로등 212개를 바꿨어요. 새 가로등은 따뜻한 색으로 아래쪽만 비추고, 밤 10시가 넘으면 밝기가 3분의 1로 줄어들어요.`,p3b:` 전기 요금은 거의 절반으로 줄었어요.`,note1:`보도에서 측정한 밝기는 9룩스에서 3룩스로 낮아졌어요. 보름달이 비추는 밤은 약 0.2룩스예요.`,caption2:`교체 전과 후의 모습이에요. 같은 거리, 같은 가로등 기둥이에요.`,h3:`반대했던 사람들`,p4:`택시 기사들은 반대했고 호텔 주인도 같은 생각이었어요. 사고가 늘고 밤거리가 썰렁해질까 봐 걱정한 거예요.`,quote:`어두운 도로 사진을 찍어서 그 사람들이 틀렸다는 걸 보여 주려 했어요. 그런데 사진이 참 아름답게 나왔지 뭐예요.`,quoteBy:`택시 기사 문정숙 씨`,p5:`2월이 되었을 때 사고 건수는 지난겨울보다 늘지 않았어요.`,note2:`마을 자체 집계로 두 겨울 모두 네 건이었어요.`,h4:`아이들이 올려다본 밤하늘`,p6:`1월에는 학교의 한 학급이 부두에서 별을 세었어요. 전해에는 31개를 세었는데 이번에는 400개에서 멈췄어요. 돌아갈 버스가 출발할 시간이 되었거든요.`,p7:`3월에 마을은 새 가로등을 그대로 유지하기로 표결했어요. 걸린 시간은 딱 9분이었어요.`,notes:`각주`,backToText:`본문으로 돌아가기`,comments:e=>`댓글 ${e}개`,next:`도시 이야기 더 보기`,ferry:`오전 6시 10분 연락선`,library:`밤 10시까지 여는 도서관`,bridge:`자전거만 건너는 다리`,readFor:e=>`${e}분 읽기`,letterTitle:`매주 일요일에 만나는 이야기 하나`,letterText:`무료이며 언제든 구독을 해지할 수 있어요.`,email:`이메일 주소`,emailHint:`name@example.com`,subscribe:`구독하기`,emailWrong:`name@example.com 같은 형식으로 입력해 주세요.`,sentTitle:`메일함을 확인해 주세요`,sentText:e=>`${e} 주소로 보낸 링크를 열면 구독이 확인돼요.`,otherAddress:`다른 주소 쓰기`,knownTitle:`이미 구독하고 있어요`,knownText:e=>`매주 일요일 ${e} 주소로 보내드리고 있어요.`,state:`결과`,stateWrong:`잘못된 주소`,stateSent:`메일 발송됨`,stateKnown:`이미 구독 중`},code:{"article-page":`import { MessageSquare } from "lucide-react";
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
            <CardTitle>매주 일요일에 만나는 이야기 하나</CardTitle>
            <Field invalid={isWrong}>
              <FieldLabel>이메일 주소</FieldLabel>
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
                  구독하기
                </FeedbackButton>
              </div>
              <FieldMessage
                error={
                  isWrong
                    ? "name@example.com 같은 형식으로 입력해 주세요."
                    : undefined
                }
              >
                무료이며 언제든 구독을 해지할 수 있어요.
              </FieldMessage>
            </Field>
          </form>
        ) : (
          <div style={{ ...column, alignItems: "start" }}>
            <CardTitle>
              {stage === "sent"
                ? "메일함을 확인해 주세요"
                : "이미 구독하고 있어요"}
            </CardTitle>
            <span style={{ overflowWrap: "anywhere" }}>
              {stage === "sent"
                ? \`\${email.trim()} 주소로 보낸 링크를 열면 구독이 확인돼요.\`
                : \`매주 일요일 \${email.trim()} 주소로 보내드리고 있어요.\`}
            </span>
            <Button
              tone="surface"
              onClick={() => {
                setEmail("");
                setIsWrong(false);
                setStage("ask");
              }}
            >
              다른 주소 쓰기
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
        도시
      </span>
      <h1 style={{ marginTop: "var(--space-2)" }}>
        가로등 불빛을 낮춘 항구 마을
      </h1>
      <p>
        <strong>
          작은 항구 마을이 한겨울 동안 가로등 밝기를 줄였어요. 예전 불빛으로
          돌아가고 싶어 하는 사람은 아무도 없어요.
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
            <span style={{ whiteSpace: "nowrap" }}>윤서하</span>
            {", "}
            <span style={{ whiteSpace: "nowrap" }}>류선우</span>
          </strong>
          <InlineMeta uniform items={["2026년 12월 13일", "5분 읽기"]} />
        </span>
      </div>
      <figure>
        <Card size="small">
          <CardMedia ratio={16 / 9}>
            <Street />
          </CardMedia>
        </Card>
        <figcaption>가로등을 바꾼 뒤 밤 11시의 부두길 모습이에요.</figcaption>
      </figure>
      <h2 id="too-bright">잠들기엔 너무 밝은 밤</h2>
      <p>
        수년 동안 부두길 가로등은 밤새 침실 안까지 환하게 비췄어요. 주민들은
        창문에 담요를 걸었고, 새벽 두 시에 일어나는 빵집 주인은 어두운 아침을 본
        적이 없다고 말했어요.
      </p>
      <p>
        누군가 일부러 그렇게 정한 건 아니었어요. 전등이 고장 날 때마다 이전보다
        더 밝은 등으로 교체했을 뿐이었죠.
      </p>
      <h2 id="one-winter">한겨울 동안의 실험</h2>
      <p>
        11월에 마을은 가로등 212개를 바꿨어요. 새 가로등은 따뜻한 색으로
        아래쪽만 비추고, 밤 10시가 넘으면 밝기가 3분의 1로 줄어들어요.
        <sup>
          <a id="ref-1" href="#note-1">
            1
          </a>
        </sup>
        {" 전기 요금은 거의 절반으로 줄었어요."}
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
          교체 전과 후의 모습이에요. 같은 거리, 같은 가로등 기둥이에요.
        </figcaption>
      </figure>
      <h2 id="against-it">반대했던 사람들</h2>
      <p>
        택시 기사들은 반대했고 호텔 주인도 같은 생각이었어요. 사고가 늘고
        밤거리가 썰렁해질까 봐 걱정한 거예요.
      </p>
      <blockquote>
        <p>
          어두운 도로 사진을 찍어서 그 사람들이 틀렸다는 걸 보여 주려 했어요.
          그런데 사진이 참 아름답게 나왔지 뭐예요.
        </p>
        <footer>택시 기사 문정숙 씨</footer>
      </blockquote>
      <p>
        2월이 되었을 때 사고 건수는 지난겨울보다 늘지 않았어요.
        <sup>
          <a id="ref-2" href="#note-2">
            2
          </a>
        </sup>
      </p>
      <h2 id="stars">아이들이 올려다본 밤하늘</h2>
      <p>
        1월에는 학교의 한 학급이 부두에서 별을 세었어요. 전해에는 31개를
        세었는데 이번에는 400개에서 멈췄어요. 돌아갈 버스가 출발할 시간이
        되었거든요.
      </p>
      <p>
        3월에 마을은 새 가로등을 그대로 유지하기로 표결했어요. 걸린 시간은 딱
        9분이었어요.
      </p>
      <section data-footnotes aria-label="각주">
        <ol>
          <li id="note-1">
            보도에서 측정한 밝기는 9룩스에서 3룩스로 낮아졌어요. 보름달이 비추는
            밤은 약 0.2룩스예요.{" "}
            <a href="#ref-1" aria-label="본문으로 돌아가기">
              ↩
            </a>
          </li>
          <li id="note-2">
            마을 자체 집계로 두 겨울 모두 네 건이었어요.{" "}
            <a href="#ref-2" aria-label="본문으로 돌아가기">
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
          {\`\${length}분 읽기\`}
        </span>
      </Card>
    </CarouselItem>
  );
}

export function ArticlePage() {
  const isNarrow = useNarrow(1400);
  const isPhone = useNarrow(600);
  const parts = [
    { id: "too-bright", label: "잠들기엔 너무 밝은 밤" },
    { id: "one-winter", label: "한겨울 동안의 실험" },
    { id: "against-it", label: "반대했던 사람들" },
    { id: "stars", label: "아이들이 올려다본 밤하늘" },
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
            골목수첩
          </strong>
          <TextMorph
            text={left === 0 ? "다 읽음" : \`\${left}분 남음\`}
            variants={["5분 남음", "다 읽음"]}
            align="end"
            style={{
              color: "var(--color-text-2)",
              fontSize: "var(--text-note)",
            }}
          />
          <CopyButton
            label="링크 복사"
            text="https://example.com/lights-turned-down"
          />
          <Progress
            label="기사 읽은 비율"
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
                  댓글 6개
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
                    도시 이야기 더 보기
                  </h2>
                  <Carousel label="도시 이야기 더 보기" itemWidth={200}>
                    <CarouselContent>
                      <NextStory title="오전 6시 10분 연락선" length={9}>
                        {ferry}
                      </NextStory>
                      <NextStory title="밤 10시까지 여는 도서관" length={8}>
                        {library}
                      </NextStory>
                      <NextStory title="자전거만 건너는 다리" length={5}>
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
            <CardTitle>매주 일요일에 만나는 이야기 하나</CardTitle>
            <Field invalid={isWrong}>
              <FieldLabel>이메일 주소</FieldLabel>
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
                  구독하기
                </FeedbackButton>
              </div>
              <FieldMessage
                error={
                  isWrong
                    ? "name@example.com 같은 형식으로 입력해 주세요."
                    : undefined
                }
              >
                무료이며 언제든 구독을 해지할 수 있어요.
              </FieldMessage>
            </Field>
          </form>
        ) : (
          <div style={{ ...column, alignItems: "start" }}>
            <CardTitle>
              {stage === "sent"
                ? "메일함을 확인해 주세요"
                : "이미 구독하고 있어요"}
            </CardTitle>
            <span style={{ overflowWrap: "anywhere" }}>
              {stage === "sent"
                ? \`\${email.trim()} 주소로 보낸 링크를 열면 구독이 확인돼요.\`
                : \`매주 일요일 \${email.trim()} 주소로 보내드리고 있어요.\`}
            </span>
            <Button
              tone="surface"
              onClick={() => {
                setEmail("");
                setIsWrong(false);
                setStage("ask");
              }}
            >
              다른 주소 쓰기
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
        label="결과"
        widths="own"
        options={[
          { value: "wrong", label: "잘못된 주소" },
          { value: "sent", label: "메일 발송됨" },
          { value: "known", label: "이미 구독 중" },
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