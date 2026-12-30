import { MessageSquare } from "lucide-react";
import { type ReactNode, useState } from "react";
import { Avatar, AvatarGroup } from "../../registry/ui/avatar";
import { Button } from "../../registry/ui/button";
import { Card, CardLink, CardMedia, CardTitle } from "../../registry/ui/card";
import {
  Carousel,
  CarouselContent,
  CarouselControls,
  CarouselItem,
} from "../../registry/ui/carousel";
import { ContentTransition } from "../../registry/ui/content-transition";
import { CopyButton } from "../../registry/ui/copy-button";
import { FeedbackButton, useFeedback } from "../../registry/ui/feedback";
import { Field, FieldLabel, FieldMessage } from "../../registry/ui/field";
import { Icon } from "../../registry/ui/icon";
import { Input } from "../../registry/ui/input";
import { InlineMeta } from "../../registry/ui/metadata";
import { Page } from "../../registry/ui/page";
import { PageContents } from "../../registry/ui/page-contents";
import { Progress } from "../../registry/ui/progress";
import { Prose } from "../../registry/ui/prose";
import { ScrollArea } from "../../registry/ui/scroll-area";
import { SegmentedControl } from "../../registry/ui/segmented-control";
import { TextMorph } from "../../registry/ui/text-morph";
import { Surface } from "../../registry/ui/surface";
import { useNarrow } from "../../registry/ui/use-narrow";
import { useReadingBar, useReadingShare } from "../../registry/ui/use-reading";
import {
  type DemoMeta,
  defineTexts,
  Example,
  Examples,
  useTexts,
} from "../src/demo";

export const meta: DemoMeta = {
  title: { ja: "記事", zh: "文章", en: "Article" },
  group: "screens",
  topic: "reading",
};

export const texts = defineTexts({
  ja: {
    exampleArticle: "目次と読了率つきの記事",
    exampleLetter: "ニュースレター登録",
    name: "路地だより",
    copyLink: "リンクをコピー",
    read: "記事の読了率",
    left: (n: number) => `残り${n}分`,
    finished: "読了",
    topic: "街",
    title: "街灯を落とした港町",
    lead: "小さな港町がひと冬だけ街灯の明かりを絞りました。元の明るさに戻したい人はもういません。",
    by1: "佐伯のぞみ",
    and: "、",
    by2: "田村航平",
    date: "2026年12月13日",
    minutes: "読了5分",
    caption1: "街灯を変えたあとの夜11時の港通りです。",
    h1: "明るすぎて眠れない夜",
    p1: "何年ものあいだ、港通りの街灯は一晩中寝室まで照らし続けていました。住民は窓に毛布を掛け、朝2時に起きるパン屋の主人は暗い朝を見たことがないと言っていました。",
    p2: "誰かがそう決めたわけではありません。電球が切れるたび、前より明るいものに替えられていただけでした。",
    h2: "ひと冬だけの試験導入",
    p3: "11月、町は212基の街灯を取り替えました。新しい灯りは温かみのある色で真下だけを照らし、夜10時を過ぎると明るさが3分の1になります。",
    p3b: "電気代はほぼ半分に下がりました。",
    note1:
      "歩道での計測値は9ルクスから3ルクスになりました。満月の夜はおよそ0.2ルクスです。",
    caption2: "変更前と変更後で、同じ通りの同じ街灯を写しています。",
    h3: "反対した人たち",
    p4: "タクシーの運転手たちは反対し、ホテルの経営者も同調しました。事故が増え、夜の通りから人が消えるのを心配したのです。",
    quote:
      "暗い道の写真を撮って反対の証拠にするつもりでした。撮れたのはきれいな写真でした。",
    quoteBy: "タクシー運転手の藤井真紀さん",
    p5: "2月になっても、事故の件数は前の冬より増えませんでした。",
    note2: "町の集計では、どちらの冬も4件でした。",
    h4: "子どもたちが見た空",
    p6: "1月、小学校のクラスが桟橋から星を数えました。前の年は31個でしたが、今回は400個でやめました。帰りのバスが出る時間になったからです。",
    p7: "3月、町は新しい街灯をそのまま使うことを議決しました。採決にかかった時間は9分でした。",
    notes: "注記",
    backToText: "本文に戻る",
    comments: (n: number) => `コメント${n}件`,
    next: "街のほかの記事",
    ferry: "6時10分の連絡船",
    library: "夜10時まで開く図書館",
    bridge: "自転車だけが通れる橋",
    readFor: (n: number) => `読了${n}分`,
    letterTitle: "毎週日曜日に1本の記事を",
    letterText: "無料で読めて、いつでも解除できます。",
    email: "メールアドレス",
    emailHint: "name@example.com",
    subscribe: "購読する",
    emailWrong: "name@example.comの形式で入力してください。",
    sentTitle: "確認メールを送りました",
    sentText: (email: string) =>
      `${email}に送ったリンクを開いて登録を確認してください。`,
    otherAddress: "別のアドレスを使う",
    knownTitle: "すでに購読中です",
    knownText: (email: string) => `毎週日曜日に${email}へお届けしています。`,
    state: "結果",
    stateWrong: "形式エラー",
    stateSent: "送信済み",
    stateKnown: "購読済み",
  },
  zh: {
    exampleArticle: "带目录与阅读进度的文章",
    exampleLetter: "邮件订阅",
    name: "横街手记",
    copyLink: "复制链接",
    read: "文章阅读进度",
    left: (n: number) => `还剩${n}分钟`,
    finished: "已读完",
    topic: "城市",
    title: "把路灯调暗的海边小镇",
    lead: "一座海港小镇试着把路灯调暗了一个冬天，如今没人想换回从前的灯光。",
    by1: "林知夏",
    and: "、",
    by2: "周明远",
    date: "2026年12月13日",
    minutes: "5分钟读完",
    caption1: "改造后的海港路，晚上十一点。",
    h1: "亮得睡不着觉",
    p1: "好些年来，海港路的路灯整夜照进居民卧室。大家只好拿毛毯遮住窗户，凌晨两点起床的面包师傅说，他从来没见过黑着天的大清早。",
    p2: "其实谁也没打算弄成这样，只是每次坏了一盏灯，换上的总是更亮的那款。",
    h2: "试行一个冬天",
    p3: "十一月，镇上换掉了212盏路灯。新路灯只朝下照，光色更暖，晚上十点以后还会调暗到原来的三分之一。",
    p3b: "电费几乎降了一半。",
    note1: "人行道实测照度从9勒克斯降到了3勒克斯。满月夜大约是0.2勒克斯。",
    caption2: "改造前后对比：同一条街，同一根灯杆。",
    h3: "最初反对的人",
    p4: "出租车司机们起初反对，旅馆老板也不赞成。他们担心事故变多，也怕晚上街上冷清。",
    quote: "我本来想拍张黑漆漆的马路照片证明他们错了，结果拍出来好看极了。",
    quoteBy: "出租车司机赵敏",
    p5: "到了二月，交通事故并没有比前一个冬天多。",
    note2: "据镇政府统计，两个冬天都是4起。",
    h4: "孩子们看到的夜空",
    p6: "一月里，学校有个班去码头数星星。头一年他们只数出31颗，这一回数到400颗才停下，因为返程的班车要开了。",
    p7: "三月，镇上投票决定保留这批路灯，全程只花了九分钟。",
    notes: "注释",
    backToText: "返回正文",
    comments: (n: number) => `${n}条评论`,
    next: "更多城市文章",
    ferry: "清晨6点10分的渡轮",
    library: "开到晚上十点的图书馆",
    bridge: "只给自行车走的那座桥",
    readFor: (n: number) => `${n}分钟读完`,
    letterTitle: "每周日读一篇故事",
    letterText: "完全免费，随时可以退订。",
    email: "电子邮箱",
    emailHint: "name@example.com",
    subscribe: "订阅",
    emailWrong: "请输入类似name@example.com的邮箱地址。",
    sentTitle: "请查收确认邮件",
    sentText: (email: string) => `打开我们发往${email}的链接即可完成确认。`,
    otherAddress: "换个邮箱",
    knownTitle: "您已订阅这份通讯",
    knownText: (email: string) => `每周日都会发送到${email}。`,
    state: "结果",
    stateWrong: "邮箱无效",
    stateSent: "邮件已发",
    stateKnown: "已订阅",
  },
  en: {
    exampleArticle: "Article with contents and progress",
    exampleLetter: "Newsletter signup",
    name: "Side Streets",
    copyLink: "Copy link",
    read: "Reading progress",
    left: (n: number) => `${n} min left`,
    finished: "Finished",
    topic: "City",
    title: "The town that dimmed its lights",
    lead: "A small harbor town tried softer street lamps for one winter. Nobody wants the old ones back.",
    by1: "Nora Lindgren",
    and: " and ",
    by2: "Samuel Okafor",
    date: "December 13, 2026",
    minutes: "5 min read",
    caption1: "Harbor Street at eleven in the evening, after the change.",
    h1: "Too bright to sleep",
    p1: "For years, the lamps on Harbor Street shone into bedrooms all night. People hung blankets over their windows, and the baker, who gets up at two, said he had never seen a dark morning.",
    p2: "Nobody had planned it that way. Each time a lamp burned out, a brighter one took its place.",
    h2: "One winter as a test",
    p3: "In November, the town replaced 212 lamps. The new ones shine only downward, in a warmer color, and dim to a third after ten.",
    p3b: " The power bill fell by almost half.",
    note1:
      "Measured on the sidewalk: 3 lux instead of 9. A full moon gives about 0.2 lux.",
    caption2: "Before and after: the same street, the same lamp post.",
    h3: "The people who said no",
    p4: "The taxi drivers were against it, and so was the owner of the hotel. They feared accidents and empty streets.",
    quote:
      "I wanted to prove them wrong with a photo of the dark road. The photo was beautiful.",
    quoteBy: "Marta Quinn, taxi driver",
    p5: "By February there had been no more accidents than in the winter before.",
    note2: "Four in each winter, according to the town’s own count.",
    h4: "What the children saw",
    p6: "In January, a school class counted stars from the pier. The year before, they had found 31. This time they stopped at 400 because the bus was leaving.",
    p7: "In March, the town voted to keep the lamps. It took nine minutes.",
    notes: "Notes",
    backToText: "Back to text",
    comments: (n: number) => `${n} comments`,
    next: "More from the city",
    ferry: "The 6:10 ferry",
    library: "The library is open until ten",
    bridge: "A bridge just for bicycles",
    readFor: (n: number) => `${n} min read`,
    letterTitle: "One story every Sunday",
    letterText: "Free to read, and you can leave whenever you like.",
    email: "Email address",
    emailHint: "name@example.com",
    subscribe: "Subscribe",
    emailWrong: "Enter an address such as name@example.com.",
    sentTitle: "Check your inbox",
    sentText: (email: string) =>
      `Open the link we sent to ${email} to confirm.`,
    otherAddress: "Change address",
    knownTitle: "You are already subscribed",
    knownText: (email: string) => `We send it to ${email} every Sunday.`,
    state: "Result",
    stateWrong: "Invalid address",
    stateSent: "Email sent",
    stateKnown: "Already subscribed",
  },
});

function Picture({ children }: { readonly children: ReactNode }) {
  return (
    <svg viewBox="0 0 320 180" preserveAspectRatio="xMidYMid slice" aria-hidden>
      {children}
    </svg>
  );
}

// The same street under the old lamp, which lights everything, and under the new one.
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
  const t = useTexts(texts);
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
            <CardTitle>{t.letterTitle}</CardTitle>
            <Field invalid={isWrong}>
              <FieldLabel>{t.email}</FieldLabel>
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
                  placeholder={t.emailHint}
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
                  {t.subscribe}
                </FeedbackButton>
              </div>
              <FieldMessage error={isWrong ? t.emailWrong : undefined}>
                {t.letterText}
              </FieldMessage>
            </Field>
          </form>
        ) : (
          <div style={{ ...column, alignItems: "start" }}>
            <CardTitle>
              {stage === "sent" ? t.sentTitle : t.knownTitle}
            </CardTitle>
            <span style={{ overflowWrap: "anywhere" }}>
              {stage === "sent"
                ? t.sentText(email.trim())
                : t.knownText(email.trim())}
            </span>
            <Button
              tone="surface"
              onClick={() => {
                setEmail("");
                setIsWrong(false);
                setStage("ask");
              }}
            >
              {t.otherAddress}
            </Button>
          </div>
        )}
      </ContentTransition>
    </Card>
  );
}

function ArticleText() {
  const t = useTexts(texts);
  return (
    <Prose>
      <span
        className="ui-label"
        style={{ display: "block", color: "var(--color-text-2)" }}
      >
        {t.topic}
      </span>
      <h1 style={{ marginTop: "var(--space-2)" }}>{t.title}</h1>
      <p>
        <strong>{t.lead}</strong>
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
            <span style={{ whiteSpace: "nowrap" }}>{t.by1}</span>
            {t.and}
            <span style={{ whiteSpace: "nowrap" }}>{t.by2}</span>
          </strong>
          <InlineMeta uniform items={[t.date, t.minutes]} />
        </span>
      </div>
      <figure>
        <Card size="small">
          <CardMedia ratio={16 / 9}>
            <Street />
          </CardMedia>
        </Card>
        <figcaption>{t.caption1}</figcaption>
      </figure>
      <h2 id="too-bright">{t.h1}</h2>
      <p>{t.p1}</p>
      <p>{t.p2}</p>
      <h2 id="one-winter">{t.h2}</h2>
      <p>
        {t.p3}
        <sup>
          <a id="ref-1" href="#note-1">
            1
          </a>
        </sup>
        {t.p3b}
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
        <figcaption>{t.caption2}</figcaption>
      </figure>
      <h2 id="against-it">{t.h3}</h2>
      <p>{t.p4}</p>
      <blockquote>
        <p>{t.quote}</p>
        <footer>{t.quoteBy}</footer>
      </blockquote>
      <p>
        {t.p5}
        <sup>
          <a id="ref-2" href="#note-2">
            2
          </a>
        </sup>
      </p>
      <h2 id="stars">{t.h4}</h2>
      <p>{t.p6}</p>
      <p>{t.p7}</p>
      <section data-footnotes aria-label={t.notes}>
        <ol>
          <li id="note-1">
            {t.note1}{" "}
            <a href="#ref-1" aria-label={t.backToText}>
              ↩
            </a>
          </li>
          <li id="note-2">
            {t.note2}{" "}
            <a href="#ref-2" aria-label={t.backToText}>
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
  const t = useTexts(texts);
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
          {t.readFor(length)}
        </span>
      </Card>
    </CarouselItem>
  );
}

function ArticlePage() {
  const t = useTexts(texts);
  const isNarrow = useNarrow(1400);
  const isPhone = useNarrow(600);
  const parts = [
    { id: "too-bright", label: t.h1 },
    { id: "one-winter", label: t.h2 },
    { id: "against-it", label: t.h3 },
    { id: "stars", label: t.h4 },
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
            {t.name}
          </strong>
          <TextMorph
            text={left === 0 ? t.finished : t.left(left)}
            variants={[t.left(5), t.finished]}
            align="end"
            style={{
              color: "var(--color-text-2)",
              fontSize: "var(--text-note)",
            }}
          />
          <CopyButton
            label={t.copyLink}
            text="https://example.com/lights-turned-down"
          />
          <Progress
            label={t.read}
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
                  {t.comments(6)}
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
                    {t.next}
                  </h2>
                  <Carousel label={t.next} itemWidth={200}>
                    <CarouselContent>
                      <NextStory title={t.ferry} length={9}>
                        {ferry}
                      </NextStory>
                      <NextStory title={t.library} length={8}>
                        {library}
                      </NextStory>
                      <NextStory title={t.bridge} length={5}>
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

function LetterResults() {
  const t = useTexts(texts);
  const [result, setResult] = useState("wrong");
  return (
    <div style={{ ...column, alignItems: "center", width: 480 }}>
      <SegmentedControl
        label={t.state}
        widths="own"
        options={[
          { value: "wrong", label: t.stateWrong },
          { value: "sent", label: t.stateSent },
          { value: "known", label: t.stateKnown },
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
}

export default function ArticleDemo() {
  const t = useTexts(texts);
  return (
    <Examples>
      <Example title={t.exampleArticle} flush of={ArticlePage} />
      <Example title={t.exampleLetter} of={LetterResults} />
    </Examples>
  );
}
