import { Play } from "lucide-react";
import {
  type ReactNode,
  type RefObject,
  useLayoutEffect,
  useRef,
  useState,
} from "react";
import { Badge } from "../../registry/ui/badge";
import { Button } from "../../registry/ui/button";
import { InlineCounts } from "../../registry/ui/metadata";
import { Icon } from "../../registry/ui/icon";
import { ScrollArea } from "../../registry/ui/scroll-area";
import { SegmentedControl } from "../../registry/ui/segmented-control";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "../../registry/ui/table";
import type { UiLanguage } from "../../registry/ui/ui-text";
import { coloursOf, contrast, grade, hexOf, over, parseColour } from "./colour";
import { timeInMs } from "./css-time";
import {
  Code,
  Wide,
  DemoCompare,
  DemoDo,
  DemoDont,
  DemoSection,
  uiLanguages,
} from "./demo";
import { type FontInUse, FontSample, FontsNear } from "./font-sample";
import { useTexts } from "./language";
import { Later } from "./later";
import { useLookVersion } from "./look-passage";
import { PageEnd } from "./page-end";
import { useRoom } from "./room";
import { frameTexts } from "./texts";
import { ThemesSection } from "./themes-section";
import { tokenTexts } from "./token-texts";
import "./tokens-page.css";

type Tokens = ReadonlyMap<string, string>;

function readTokens(page: Element): Tokens {
  const names = new Set<string>();
  const visit = (rules: CSSRuleList) => {
    for (const rule of rules) {
      if (rule instanceof CSSStyleRule) {
        if (!rule.selectorText.includes(":root")) continue;
        for (const property of rule.style)
          if (property.startsWith("--")) names.add(property);
      } else if (rule instanceof CSSGroupingRule) visit(rule.cssRules);
    }
  };
  for (const sheet of document.styleSheets) {
    try {
      visit(sheet.cssRules);
    } catch {
      // A sheet from another origin cannot be read and holds no token of ours.
    }
  }
  const all = [...names];
  // Read before the probes for the colours change the page.
  const computed = getComputedStyle(document.documentElement);
  const tokens = new Map(
    all.map((name) => [name, computed.getPropertyValue(name).trim()]),
  );
  const colourNames = all.filter((name) => name.startsWith("--color-"));
  // Within the new page: at the root the probes would have the styles of the old one worked out too.
  for (const [index, colour] of coloursOf(colourNames, page).entries())
    tokens.set(colourNames[index]!, hexOf(colour));
  return tokens;
}

function useTokens(page: RefObject<Element | null>): Tokens {
  const [tokens, setTokens] = useState<Tokens>(new Map());
  const look = useLookVersion();
  useLayoutEffect(() => {
    if (page.current !== null) setTokens(readTokens(page.current));
  }, [page, look]);
  return tokens;
}

const withPrefix = (tokens: Tokens, prefix: string) =>
  [...tokens].filter(([name]) => name.startsWith(prefix));

interface TokensProps {
  readonly tokens: Tokens;
}

const families = [
  ["ink", /^--color-(text|on-)/],
  ["accent", /^--color-(accent|hit)/],
  ["danger", /^--color-danger/],
  ["warning", /^--color-warning/],
  ["success", /^--color-success/],
  ["ai", /^--color-ai/],
  ["code", /^--color-code/],
  ["series", /^--color-series/],
  ["lines", /^--color-(border|check|scrollbar)/],
  [
    "controls",
    /^--color-(control|fill|track|thumb|knob|switch|tag|row|field|tooltip|ink|selection|skeleton)/,
  ],
  ["surfaces", /^--color-/],
] as const;

const linePattern =
  /^--color-(border|check|scrollbar|knob|switch|skeleton)|-line$|-border$/;
const inkPattern =
  /^--color-(text|code|(accent|danger|warning|success|ai)(-ink|-strong|-pressed)?$)/;
const semanticPattern = /^--color-(accent|danger|warning|success|ai)/;

// Grounds with letters of their own.
const lettersOn: Readonly<Record<string, string>> = {
  "--color-thumb": "--color-on-thumb",
  "--color-accent-ink": "--color-on-solid",
  "--color-danger-solid": "--color-on-danger-solid",
  "--color-accent-tint": "--color-on-accent-tint",
  "--color-accent-chip": "--color-on-accent-fill",
  "--color-accent-fill": "--color-on-accent-fill",
  "--color-hit": "--color-on-hit",
  "--color-hit-current": "--color-on-hit",
  "--color-ink": "--color-on-ink",
  "--color-tooltip": "--color-on-tooltip",
  "--color-selection": "--color-on-selection",
};

const groundOf = (letters: string) =>
  Object.keys(lettersOn).findLast((ground) => lettersOn[ground] === letters);

const shortName = (token: string) => token.replace("--color-", "");

interface Measure {
  readonly label: string;
  readonly ratio: number;
}

interface SwatchProps extends TokensProps {
  readonly name: string;
  readonly value: string;
}

function Swatch({ name, value, tokens }: SwatchProps) {
  const t = useTexts(tokenTexts);
  const valueOf = (token: string) => parseColour(tokens.get(token) ?? "#fff");
  const surface = valueOf("--color-surface");
  const desk = over(valueOf("--color-desk"), surface);
  const colour = parseColour(value);
  const onSurface = over(colour, surface);
  const isLine = linePattern.test(name);
  const isInk = inkPattern.test(name);
  const ground = groundOf(name);
  const letters = lettersOn[name];
  const family = semanticPattern.exec(name)?.[0];
  const against = (ink: string) =>
    contrast(over(valueOf(ink), onSurface), onSurface);
  const measures: readonly Measure[] = isLine
    ? [{ label: t.onSurface, ratio: contrast(onSurface, surface) }]
    : ground !== undefined
      ? [
          {
            label: shortName(ground),
            ratio: contrast(colour, over(valueOf(ground), surface)),
          },
        ]
      : isInk
        ? [
            { label: t.onSurface, ratio: contrast(onSurface, surface) },
            { label: t.onDesk, ratio: contrast(over(colour, desk), desk) },
          ]
        : letters !== undefined
          ? [{ label: shortName(letters), ratio: against(letters) }]
          : [
              { label: t.withText, ratio: against("--color-text") },
              ...(family === undefined
                ? []
                : [{ label: t.withInk, ratio: against(family) }]),
            ];
  const level = grade(Math.min(...measures.map((each) => each.ratio)));
  return (
    <figure className="pv-swatch">
      <div
        className="pv-swatch__chip"
        style={{ background: `var(${ground ?? name})` }}
      >
        {isLine ? null : (
          <span
            style={{
              color: `var(${
                ground !== undefined
                  ? name
                  : (letters ??
                    (isInk
                      ? "--color-on-solid"
                      : (family ?? "--color-text-strong")))
              })`,
            }}
          >
            Aa
          </span>
        )}
      </div>
      <figcaption>
        <strong>{shortName(name)}</strong>
        <span className="pv-swatch__value">
          <code>{value}</code>
          {isLine ? null : (
            <Badge
              size="row"
              tone={
                level === "AAA" || level === "AA"
                  ? "success"
                  : level === "large"
                    ? "warning"
                    : "neutral"
              }
            >
              {level === "large" ? t.large : level === "low" ? t.low : level}
            </Badge>
          )}
        </span>
        <InlineCounts
          aria-label={t.contrast}
          className="pv-swatch__contrast"
          items={measures.map(({ label, ratio }) => [label, ratio.toFixed(1)])}
        />
      </figcaption>
    </figure>
  );
}

const heightOf = (swatches: number, inRow: number) =>
  Math.ceil(swatches / inRow) * 166 + 32;

function Colours({ tokens }: TokensProps) {
  const t = useTexts(tokenTexts);
  const rest = new Map(withPrefix(tokens, "--color-"));
  return (
    <DemoSection title={t.colours} note={t.coloursNote}>
      {families.map(([family, pattern]) => {
        const members = [...rest].filter(([name]) => pattern.test(name));
        for (const [name] of members) rest.delete(name);
        return (
          <Later
            key={family}
            height={heightOf(members.length, 5)}
            narrow={heightOf(members.length, 2)}
          >
            <div className="pv-tokens__family">
              <h4 className="ui-chrome">{t[family]}</h4>
              <div className="pv-swatches">
                {members.map(([name, value]) => (
                  <Swatch
                    key={name}
                    name={name}
                    value={value}
                    tokens={tokens}
                  />
                ))}
              </div>
            </div>
          </Later>
        );
      })}
    </DemoSection>
  );
}

const typeSamples: Readonly<
  Record<
    UiLanguage | "zh-Hant",
    {
      readonly font: string;
      readonly words: ReactNode;
      readonly plain: string;
      readonly text: string;
    }
  >
> = {
  ja: {
    font: "--font-body",
    words: (
      <>
        会議の<b>要点</b>
      </>
    ),
    plain: "会議の要点",
    text: "打ち合わせで決まったことを、その場で短くまとめます。あとから読み返しても、誰が何をいつまでに進めるのかがすぐにわかります。",
  },
  zh: {
    font: "--font-body-zh",
    words: (
      <>
        会议<b>要点</b>
      </>
    ),
    plain: "会议要点",
    text: "会上定下的事项当场整理成简短纪要，日后翻阅时，负责人与截止时间一目了然。",
  },
  "zh-Hant": {
    font: "--font-body-zh-hant",
    words: (
      <>
        會議<b>紀錄</b>
      </>
    ),
    plain: "會議紀錄",
    text: "開會時用幾行字把重要決議寫清楚。會後看紀錄的人馬上就能知道每項工作由誰負責，什麼時候到期。",
  },
  ko: {
    font: "--font-body-ko",
    words: (
      <>
        회의 <b>요점</b>
      </>
    ),
    plain: "회의 요점",
    text: "회의에서 정한 내용을 그 자리에서 짧게 정리합니다. 나중에 다시 읽어도 누가 무엇을 언제까지 하는지 바로 알 수 있습니다.",
  },
  fr: {
    font: "--font-body-latin",
    words: (
      <>
        Point <b>clé</b>
      </>
    ),
    plain: "Point clé",
    text: "Notez l’essentiel dès la réunion : décisions prises, tâches prévues et échéances. À la relecture, chacun perçoit aussitôt qui s’occupe de chaque sujet.",
  },
  en: {
    font: "--font-body-latin",
    words: (
      <>
        Due <b>dates</b>
      </>
    ),
    plain: "Meeting notes",
    text: "Write down key decisions during the meeting in a few clear lines. Anyone reading later can see right away who owns each task and when it’s due.",
  },
};

type SampleLanguage = keyof typeof typeSamples;

const specimens: readonly (readonly [
  language: SampleLanguage,
  weights: readonly number[],
])[] = [
  ["en", [400, 500, 700]],
  ["ja", [400, 500, 700]],
  ["zh", [400, 500, 700]],
  ["zh-Hant", [400, 500, 700]],
  ["ko", [400, 700]],
];

/** In a language with a script of its own, the font of that script and not the one of the Latin letters. */
function fontName(language: SampleLanguage, tokens: Tokens) {
  const names = (tokens.get(typeSamples[language].font) ?? "")
    .split(",")
    .map((name) => name.trim().replaceAll('"', ""))
    .filter((name) => name !== "Outfit Punctuation");
  const latin = language === "en" || language === "fr";
  return names[latin ? 0 : 1] ?? "";
}

const fontInUse = (
  language: SampleLanguage,
  tokens: Tokens,
  weights: readonly number[],
  text: string,
): FontInUse => ({
  lang: language,
  family: fontName(language, tokens),
  stack: tokens.get(typeSamples[language].font) ?? "",
  weights,
  text,
});

function Specimens({ tokens }: TokensProps) {
  return (
    <FontsNear
      className="pv-fonts"
      fonts={specimens.map(([language, weights]) =>
        fontInUse(language, tokens, weights, typeSamples[language].plain),
      )}
    >
      {specimens.map(([language, weights]) => (
        <figure key={language} className="pv-font">
          <figcaption>{fontName(language, tokens)}</figcaption>
          {weights.map((weight) => (
            <div key={weight} className="pv-font__weight" data-weight={weight}>
              <span className="pv-token__value">{weight}</span>
              <FontSample lang={language} style={{ fontWeight: weight }}>
                {typeSamples[language].plain}
              </FontSample>
            </div>
          ))}
        </figure>
      ))}
    </FontsNear>
  );
}

function Type({ tokens }: TokensProps) {
  const t = useTexts(tokenTexts);
  return (
    <DemoSection title={t.type} note={t.typeNote}>
      <Specimens tokens={tokens} />
      <FontsNear
        fonts={uiLanguages.map(([language, name]) =>
          fontInUse(
            language,
            tokens,
            [400, 700],
            name + typeSamples[language].plain,
          ),
        )}
      >
        <Wide>
          <Table className="pv-type">
            <colgroup>
              <col style={{ width: 136 }} />
            </colgroup>
            <TableHeader>
              <TableRow>
                <TableHead>{t.size}</TableHead>
                {uiLanguages.map(([language, name]) => (
                  <TableHead key={language}>
                    <FontSample lang={language}>{name}</FontSample>
                  </TableHead>
                ))}
              </TableRow>
            </TableHeader>
            <TableBody>
              {withPrefix(tokens, "--text-").map(([name, value]) => (
                <TableRow key={name}>
                  <TableHead scope="row">
                    <span className="pv-token">
                      <Code>{name.replace("--", "")}</Code>
                      <span className="pv-token__value">{value}</span>
                    </span>
                  </TableHead>
                  {uiLanguages.map(([language]) => (
                    <TableCell
                      key={language}
                      style={{ fontSize: `var(${name})` }}
                    >
                      <FontSample lang={language}>
                        {typeSamples[language].words}
                      </FontSample>
                    </TableCell>
                  ))}
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </Wide>
      </FontsNear>
      <FontsNear
        className="pv-type__texts"
        fonts={uiLanguages.map(([language]) =>
          fontInUse(language, tokens, [400], typeSamples[language].text),
        )}
      >
        {uiLanguages.map(([language]) => (
          <p key={language}>
            <FontSample lang={language} lines={2}>
              {typeSamples[language].text}
            </FontSample>
          </p>
        ))}
      </FontsNear>
    </DemoSection>
  );
}

function Space({ tokens }: TokensProps) {
  const t = useTexts(tokenTexts);
  return (
    <DemoSection title={t.space} note={t.spaceNote}>
      <div className="pv-spaces">
        {withPrefix(tokens, "--space-").map(([name, value]) => (
          <div key={name} className="pv-token">
            <Code>{name.replace("--", "")}</Code>
            <span className="pv-token__value">{value}</span>
            <i style={{ width: `var(${name})` }} />
          </div>
        ))}
      </div>
    </DemoSection>
  );
}

const radii = [
  "tag",
  "tool",
  "inside",
  "control",
  "section",
  "card",
  "dialog",
  "sheet",
] as const;

function Nested() {
  return (
    <div className="pv-parallel">
      <div className="pv-parallel__inner" />
    </div>
  );
}

function Corners({ tokens }: TokensProps) {
  const t = useTexts(tokenTexts);
  return (
    <>
      <DemoSection title={t.corners} note={t.cornersNote}>
        <div className="pv-corners">
          {radii.map((radius) => (
            <figure key={radius} className="pv-corner">
              <div
                style={{
                  borderRadius: `calc(var(--radius-${radius}) * var(--squircle-extent))`,
                }}
              />
              <figcaption>
                <span className="pv-token">
                  <Code>{`radius-${radius}`}</Code>
                  <span className="pv-token__value">
                    {tokens.get(`--radius-${radius}`)}
                  </span>
                </span>
                <span>{t[radius]}</span>
              </figcaption>
            </figure>
          ))}
        </div>
      </DemoSection>
      <DemoSection title={t.parallel} note={t.parallelNote}>
        <DemoCompare>
          <DemoDo note={t.parallelDo}>
            <Nested />
          </DemoDo>
          <DemoDont note={t.parallelDont}>
            <Nested />
          </DemoDont>
        </DemoCompare>
      </DemoSection>
    </>
  );
}

type Around =
  "field" | "chips" | "chip" | "segments" | "toolbar" | "row" | "switchThumb";

const nestedSizes: readonly (readonly [
  around: Around,
  size: string | undefined,
  height: number,
  inset: number,
  inner: number,
  icon?: number,
])[] = [
  ["field", "large", 40, 6, 28, 16],
  ["field", "regular", 36, 5, 26, 16],
  ["field", "small", 32, 4, 24, 14],
  ["field", "compact", 28, 4, 20, 12],
  ["chips", undefined, 40, 6, 28],
  ["chip", undefined, 28, 4, 20, 12],
  ["segments", "large", 40, 4, 32, 16],
  ["segments", "regular", 36, 4, 28, 16],
  ["segments", "compact", 32, 4, 24, 14],
  ["toolbar", undefined, 40, 4, 32, 16],
  ["row", "regular", 56, 14, 28, 16],
  ["row", "compact", 40, 6, 28, 16],
  ["switchThumb", "regular", 24, 2, 20],
  ["switchThumb", "small", 20, 2, 16],
];

function NestedSizes() {
  const t = useTexts(tokenTexts);
  return (
    <DemoSection
      title={t.nested}
      props={["control-inset", "control-gap"]}
      note={t.nestedNote}
    >
      <Wide>
        <Table fixed>
          <colgroup>
            <col style={{ width: "40%" }} />
          </colgroup>
          <TableHeader>
            <TableRow>
              <TableHead>{t.around}</TableHead>
              <TableHead numeric>{t.height}</TableHead>
              <TableHead numeric>{t.inset}</TableHead>
              <TableHead numeric>{t.inner}</TableHead>
              <TableHead numeric>{t.icon}</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {nestedSizes.map(([around, size, ...measures]) => (
              <TableRow key={`${around} ${size}`}>
                <TableHead scope="row">
                  <span className="pv-token">
                    {t[around]}
                    {size === undefined ? null : <Code>{size}</Code>}
                  </span>
                </TableHead>
                {[0, 1, 2, 3].map((column) => (
                  <TableCell key={column} numeric>
                    {measures[column]}
                  </TableCell>
                ))}
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </Wide>
    </DemoSection>
  );
}

function Shadows({ tokens }: TokensProps) {
  const t = useTexts(tokenTexts);
  return (
    <DemoSection title={t.shadows}>
      <div className="pv-shadows">
        {withPrefix(tokens, "--shadow-").map(([name]) => (
          <figure key={name} className="pv-corner">
            <div style={{ boxShadow: `var(${name})` }} />
            <figcaption>
              <Code>{name.replace("--", "")}</Code>
            </figcaption>
          </figure>
        ))}
      </div>
    </DemoSection>
  );
}

const curves = [
  "--ease",
  "--ease-arrive",
  "--ease-leave",
  "--ease-move",
  "--spring-snappy",
];

function curvePath(value: string): string | undefined {
  const numbers = /cubic-bezier\(([^)]+)\)/
    .exec(value)?.[1]
    ?.split(",")
    .map(Number);
  if (numbers?.length !== 4 || numbers.some(Number.isNaN)) return undefined;
  const [x1 = 0, y1 = 0, x2 = 1, y2 = 1] = numbers;
  return `M0,100 C${x1 * 100},${100 - y1 * 100} ${x2 * 100},${100 - y2 * 100} 100,0`;
}

function Motion({ tokens }: TokensProps) {
  const t = useTexts(tokenTexts);
  const [duration, setDuration] = useState("--duration-screen");
  const [moved, setMoved] = useState(false);
  return (
    <DemoSection title={t.motion} note={t.motionNote}>
      <div className="pv-motion__controls">
        <ScrollArea horizontal className="pv-wide pv-motion__durations">
          <SegmentedControl
            label={t.duration}
            options={withPrefix(tokens, "--duration-").map(([name, value]) => ({
              value: name,
              label: name.replace("--duration-", ""),
              count: timeInMs(value),
            }))}
            value={duration}
            onValueChange={setDuration}
          />
        </ScrollArea>
        <Button
          tone="primary"
          leading={<Icon icon={Play} size={16} />}
          onClick={() => setMoved((value) => !value)}
        >
          {t.play}
        </Button>
      </div>
      <div className="pv-motion" data-moved={moved || undefined}>
        {curves.map((name) => (
          <div key={name} className="pv-motion__row">
            <svg viewBox="-8 -8 116 116" aria-hidden>
              <path d="M0,100 L100,0" className="pv-motion__guide" />
              <path d={curvePath(tokens.get(name) ?? "")} />
            </svg>
            <Code>{name.replace("--", "")}</Code>
            <div className="pv-motion__track">
              <i
                style={{
                  transitionDuration: `var(${duration})`,
                  transitionTimingFunction: `var(${name})`,
                }}
              />
            </div>
          </div>
        ))}
      </div>
    </DemoSection>
  );
}

// Where the sheets of what stands on the page change.
const widths = [880, 600] as const;

export function TokensPage() {
  const t = useTexts(frameTexts);
  const page = useRef<HTMLElement>(null);
  const tokens = useTokens(page);
  useRoom(page, widths);
  return (
    <ScrollArea
      className="pv-main pv-ends"
      header={
        <header className="pv-top">
          <h1 className="pv-top__title">{t.tokens}</h1>
        </header>
      }
    >
      <article ref={page} className="pv-page">
        {tokens.size === 0 ? null : (
          <>
            <ThemesSection />
            <Colours tokens={tokens} />
            <Later height={1203} narrow={2308}>
              <Type tokens={tokens} />
            </Later>
            <Later height={317} narrow={477}>
              <Space tokens={tokens} />
            </Later>
            <Later height={971} narrow={1709}>
              <Corners tokens={tokens} />
            </Later>
            <Later height={787} narrow={849}>
              <NestedSizes />
            </Later>
            <Later height={239} narrow={393}>
              <Shadows tokens={tokens} />
            </Later>
            <Later height={425} narrow={675}>
              <Motion tokens={tokens} />
            </Later>
          </>
        )}
      </article>
      <PageEnd />
    </ScrollArea>
  );
}
