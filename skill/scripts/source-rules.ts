// What breaks the design and can be seen in one file alone. `review.ts` runs it, and so does `check` of the setup.
import { basename } from "node:path";

export interface Finding {
  readonly file: string;
  readonly line: number;
  readonly rule: string;
  readonly found: string;
  readonly instead: string;
}

type Report = (
  at: number,
  rule: string,
  found: string,
  instead: string,
) => void;

const blank = (text: string) => text.replace(/[^\n]/g, " ");

// Comments become spaces of the same length, so places in the text stay true.
export function withoutComments(source: string, css: boolean): string {
  const pattern = css
    ? /"(?:\\.|[^"\\\n])*"|'(?:\\.|[^'\\\n])*'|\/\*[\s\S]*?\*\//g
    : /"(?:\\.|[^"\\\n])*"|`(?:\\.|[^`\\])*`|\/\*[\s\S]*?\*\/|(?<=^|[\s;,{}()])\/\/.*/gm;
  return source.replace(pattern, (match) =>
    match.startsWith("/") ? blank(match) : match,
  );
}

const colourValue =
  /#(?:[0-9a-f]{8}|[0-9a-f]{6}|[0-9a-f]{3,4})\b|\b(?:rgba?|hsla?|hwb|oklch|oklab|lab|lch)\(\s*[\d.]/i;
const colourName =
  /(?<![\w-])(?:white|black|gr[ae]y|red|blue|green|yellow|orange|gold|purple|pink|silver)(?![\w-])/i;
const colourProperty =
  /^(?:color|background(?:-color|-image)?|border(?:-(?:top|right|bottom|left|block|inline))?(?:-(?:start|end))?(?:-color)?|outline(?:-color)?|box-shadow|text-shadow|fill|stroke|caret-color|accent-color|text-decoration(?:-color)?)$/;

interface Declaration {
  readonly property: string;
  readonly value: string;
  readonly at: number;
}

interface Block {
  readonly selector: string;
  readonly at: number;
  readonly declarations: readonly Declaration[];
}

export function blocksOf(css: string): readonly Block[] {
  const blocks: Block[] = [];
  const open: {
    selector: string;
    at: number;
    declarations: Declaration[];
  }[] = [];
  let start = 0;
  let quote = "";
  let round = 0;
  const declare = (end: number) => {
    const text = css.slice(start, end);
    const match = /^\s*([\w-]+)\s*:\s*([\s\S]+?)\s*$/.exec(text);
    if (match !== null)
      open.at(-1)?.declarations.push({
        property: (match[1] ?? "").toLowerCase(),
        value: match[2] ?? "",
        at: start + text.search(/\S/),
      });
  };
  for (let index = 0; index < css.length; index++) {
    const char = css[index] ?? "";
    if (quote !== "") {
      if (char === "\\") index++;
      else if (char === quote) quote = "";
    } else if (char === '"' || char === "'") quote = char;
    else if (char === "(") round++;
    else if (char === ")") round--;
    else if (round > 0) continue;
    else if (char === "{") {
      const text = css.slice(start, index);
      open.push({
        selector: text.trim(),
        at: start + Math.max(text.search(/\S/), 0),
        declarations: [],
      });
      start = index + 1;
    } else if (char === ";" || char === "}") {
      declare(index);
      start = index + 1;
      if (char === "}") {
        const block = open.pop();
        if (block !== undefined) blocks.push(block);
      }
    }
  }
  return blocks;
}

const textSizes: Readonly<Record<string, string>> = {
  11: "tiny",
  12: "label",
  13: "note",
  14: "body",
  15: "heading",
  16: "lead",
  18: "subtitle",
  20: "title",
  24: "page",
  28: "figure",
};
const durations: Readonly<Record<string, string>> = {
  80: "press",
  100: "pop-out",
  140: "pop-in",
  150: "fade-in",
  240: "screen",
  360: "release",
  540: "gentle",
  720: "lively",
};

const pixels = (value: string) => {
  const [, number, unit] = /^([\d.]+)(px|rem)?$/.exec(value) ?? [];
  return number === undefined
    ? undefined
    : Number(number) * (unit === "rem" ? 16 : 1);
};

function sizeInstead(value: string): string | undefined {
  const size = pixels(value);
  if (size === undefined || size === 0) return undefined;
  const role = textSizes[size];
  return role === undefined
    ? "the size of a role: var(--text-body), var(--text-note), var(--text-title)"
    : `var(--text-${role}), which grows under a finger, with var(--leading-${role === "lead" ? "heading" : role})`;
}

function durationInstead(value: string): string | undefined {
  const [, number, unit] = /^([\d.]+)(ms|s)$/.exec(value) ?? [];
  if (number === undefined) return undefined;
  const role =
    durations[Math.round(Number(number) * (unit === "s" ? 1000 : 1))];
  return role === undefined ? undefined : `var(--duration-${role})`;
}

// In each item of a list the first time is the duration, and a delay is a matter of the place.
const durationsIn = (value: string): readonly string[] =>
  value
    .replace(/\([^()]*(?:\([^()]*\)[^()]*)*\)/g, (each) =>
      each.replace(/,/g, " "),
    )
    .split(",")
    .flatMap((item) => {
      const first = /var\(--(?:duration|fade)-|(?<![\w.-])[\d.]+m?s\b/.exec(
        item,
      );
      return first === null || first[0].startsWith("var") ? [] : first[0];
    });

// The two sides of a page, where a project sets its tokens and those of its other libraries.
const wholePage = /:root|:host|\bhtml\b|\.(?:dark|light)\b|^@theme/;
const ofGround = /var\(--color-(?:surface|desk|subtle|sunken)\)/;

const focusSelector = /:focus|\[data-(?:focused|highlighted|popup-open)/;
const pressed =
  /(?:^|[-_.\s])(?:button|btn|tab|chip|badge|tag)s?(?:$|[-_.\s:,[>])/i;

function reviewCss(css: string, report: Report): void {
  const blocks = blocksOf(css);
  const hasFocusStyle = blocks.some(
    (block) =>
      focusSelector.test(block.selector) && block.declarations.length > 0,
  );
  for (const { selector, declarations } of blocks) {
    // The parts scroll, outline and round in ways of their own; what they paint with is checked all the same.
    const ofPart = /\.ui-/.test(selector);
    const holdsSquircle = blocks.some(
      (each) =>
        each.selector === selector &&
        each.declarations.some(({ property }) => property === "corner-shape"),
    );
    for (const { property, value, at } of declarations) {
      const text = `${property}: ${value}`;
      if (
        colourProperty.test(property) &&
        (colourValue.test(value) ||
          colourName.test(value.replace(/url\([^)]*\)/g, "")))
      )
        report(
          at,
          "color",
          text,
          "a token of tokens.css: var(--color-…), var(--shadow-…)",
        );
      if (
        property.startsWith("--") &&
        !/^--(?:color|shadow|glow)-/.test(property) &&
        !wholePage.test(selector) &&
        colourValue.test(value)
      )
        report(at, "color", text, "a token, which has a light and a dark side");
      if (property === "color" && ofGround.test(value))
        report(
          at,
          "dark",
          text,
          "var(--color-on-solid): the color of a ground turns dark with the page",
        );
      if (
        /^(?:color|fill|stroke)$/.test(property) &&
        /var\(--color-accent-line\)/.test(value)
      )
        report(
          at,
          "gold",
          text,
          "var(--color-accent-ink): gold is a ground or a line, never text",
        );
      if (property === "font-size") {
        const instead = sizeInstead(value);
        if (instead !== undefined) report(at, "text-size", text, instead);
      }
      if (/^(?:transition|animation)(?:-duration)?$/.test(property))
        for (const each of durationsIn(value)) {
          const instead = durationInstead(each);
          if (instead !== undefined)
            report(at, "duration", `${property}: … ${each}`, instead);
        }
      if (/^border(?:-[a-z]+)*-radius$/.test(property)) {
        const full =
          /var\(--radius-full\)|\b\d{3,}px|\b\d{2,}(?:rem|em|vh|vw)\b/.test(
            value,
          );
        const clickable =
          pressed.test(selector) ||
          declarations.some(
            (each) => each.property === "cursor" && each.value === "pointer",
          );
        if (full && clickable && !ofPart)
          report(
            at,
            "pill",
            text,
            "a radius by height: 32 to 36 px var(--radius-button), 28 var(--radius-button-compact), smaller var(--radius-button-tiny)",
          );
        else if (
          !/--squircle-(?:extent|offset)/.test(value) &&
          /(?:^|\s)(?:[2-9]|\d{2,}|\d*\.\d+)(?:px|r?em)\b/.test(value)
        )
          report(
            at,
            "radius",
            text,
            "var(--radius-button…) or var(--surface-radius-…), with corner-shape: squircle",
          );
        else if (
          /var\(--(?:surface-radius|radius-button)/.test(value) &&
          !holdsSquircle &&
          !ofPart
        )
          report(
            at,
            "corner-shape",
            text,
            "corner-shape: squircle in the same rule; these radii are drawn for it",
          );
      }
      if (
        !ofPart &&
        /^overflow(?:-[xy]|-block|-inline)?$/.test(property) &&
        /\b(?:auto|scroll)\b/.test(value)
      )
        report(at, "scrollbar", text, "ScrollArea");
      if (property === "scrollbar-width" && value !== "none")
        report(at, "scrollbar", text, "ScrollArea");
      if (
        !ofPart &&
        property === "outline" &&
        /^(?:none|0)\b/.test(value) &&
        !hasFocusStyle
      )
        report(
          at,
          "focus",
          text,
          "a :focus-visible rule: outline: 2px solid var(--color-accent-ink)",
        );
      if (
        /^transition(?:-property)?$/.test(property) &&
        /(?:^|[\s,])all\b/.test(value)
      )
        report(
          at,
          "transition",
          text,
          "the properties by name; all moves the layout too",
        );
      if (property === "content" && /^["']\s*[·・•|/]\s*["']$/.test(value))
        report(at, "separator", text, "space, a second colour or a column");
    }
  }
  for (const match of css.matchAll(/::-webkit-scrollbar[\w-]*/g))
    report(match.index, "scrollbar", match[0], "ScrollArea");
}

const palette =
  "slate|gray|zinc|neutral|stone|red|orange|amber|yellow|lime|green|emerald|teal|cyan|sky|blue|indigo|violet|purple|fuchsia|pink|rose";
const utility = (body: string) =>
  new RegExp(`(?<=^|[\\s"'\`:!])(?:${body})(?=$|[\\s"'\`!])`, "g");
const utilities: readonly (readonly [string, RegExp, string])[] = [
  [
    "color",
    utility(
      `(?:bg|text|border|ring|fill|stroke|from|via|to|outline|shadow)-(?:(?:${palette})-\\d{2,3}(?:/\\d+)?|(?:white|black)(?:/\\d+)?|\\[(?:#|rgb|hsl|oklch)[^\\]]*\\])`,
    ),
    "a token: bg-[var(--color-…)]",
  ],
  [
    "dark",
    utility(
      "text-\\[(?:color:)?var\\(--color-(?:surface|desk|subtle|sunken)\\)\\]",
    ),
    "text-[var(--color-on-solid)]: the color of a ground turns dark with the page",
  ],
  [
    "radius",
    utility(
      "rounded(?:-(?:[trbl]|[tb][lr]|[se]{1,2}))?(?:-(?:xs|sm|md|lg|xl|[234]xl|\\[\\d[^\\]]*\\]))?",
    ),
    "a part with its own corners, or a token with corner-shape: squircle",
  ],
  [
    "text-size",
    utility("text-\\[[\\d.]+(?:px|rem)\\]"),
    "text-body, text-note, text-title or another role, which grows under a finger",
  ],
  ["scrollbar", utility("overflow(?:-[xy])?-(?:auto|scroll)"), "ScrollArea"],
  [
    "transition",
    utility("transition-all"),
    "transition-colors, transition-opacity or transition-transform",
  ],
];

const styleColour =
  /\b(?:color|background(?:Color|Image)?|border(?:Top|Right|Bottom|Left)?(?:Color)?|boxShadow|outline(?:Color)?|fill|stroke)\s*:\s*(["'`])([^"'`\n]*)\1/g;

const separatorAdvice =
  "InlineMeta or InlineCounts, a badge, a column or space";

function reviewCode(code: string, report: Report): void {
  for (const match of code.matchAll(styleColour))
    if (
      colourValue.test(match[2] ?? "") ||
      /^(?:white|black|red|blue|green|gr[ae]y|gold|orange)$/.test(
        match[2] ?? "",
      )
    )
      report(match.index, "color", match[0], "a token: var(--color-…)");
  for (const match of code.matchAll(
    /\bborderRadius\s*:\s*(?:["'`]\d[^"'`]*["'`]|(?:[2-9]|\d{2,})\b)/g,
  ))
    report(
      match.index,
      "radius",
      match[0],
      "a class with var(--radius-button…) or var(--surface-radius-…) and corner-shape: squircle",
    );
  for (const match of code.matchAll(
    /\bfontSize\s*:\s*(?:(["'`])([\d.]+(?:px|rem))\1|([\d.]+)\b)/g,
  )) {
    const instead = sizeInstead(match[2] ?? match[3] ?? "");
    if (instead !== undefined)
      report(match.index, "text-size", match[0], instead);
  }
  for (const match of code.matchAll(
    /\boverflow[XY]?\s*:\s*["'`](?:auto|scroll)["'`]/g,
  ))
    report(match.index, "scrollbar", match[0], "ScrollArea");

  // A class list is a string in className, or in the arguments of a helper such as cn().
  for (const list of code.matchAll(
    /\bclassName=(?:"[^"]*"|\{[^}]*\})|\b(?:cn|clsx|cva|classes|twMerge)\([^;]*?\)/g,
  )) {
    for (const [rule, pattern, instead] of utilities)
      for (const match of list[0].matchAll(pattern))
        report(list.index + match.index, rule, match[0], instead);
    const outline = utility("outline-(?:none|hidden)|outline-0").exec(list[0]);
    if (
      outline !== null &&
      !/focus(?:-visible|-within)?:|data-\[?focus/.test(list[0])
    )
      report(
        list.index + outline.index,
        "focus",
        outline[0],
        "focus-visible:outline-2 focus-visible:outline-[var(--color-accent-ink)]",
      );
  }
  for (const tag of code.matchAll(
    /<(?:button|Button|IconButton|Badge|Chip)\b(?:[^>"{]|"[^"]*"|\{[^}]*\})*>/g,
  )) {
    const at = tag[0].search(/\brounded-full\b/);
    if (at >= 0)
      report(
        tag.index + at,
        "pill",
        "rounded-full",
        "no radius of your own; Button takes it from its height",
      );
  }

  for (const button of code.matchAll(
    /<(?:Icon)?Button\b(?:(?!<\/?(?:Icon)?Button\b)[\s\S])*/g,
  )) {
    const tone = /\btone="(?:plain|ghost)"/.exec(button[0]);
    if (tone !== null && button[0].includes("<StopGlyph"))
      report(
        button.index + tone.index,
        "stop",
        tone[0],
        'tone="secondary", or "primary" when it is the one thing to press',
      );
  }

  if (!code.includes("isComposing"))
    for (const match of code.matchAll(
      /<(?:input|textarea|Input|Textarea|SearchField|ComboboxInput)\b[^<]*?\.key === "Enter"/g,
    ))
      report(
        match.index + match[0].lastIndexOf('"Enter"'),
        "input-method",
        'key === "Enter"',
        "onEnter of Input, onSubmit of Textarea, or ask isComposing(event) first",
      );

  // A dot in a name (レオナルド・ダ・ヴィンチ) is spelling: only one between spaces, values, tags or after a figure counts.
  const dots = [
    /(?<=[ \t}>])[·・•](?=[ \t\n{<])/g,
    /(?<=[}>])\s*[·・•]|[·・•](?=\s*[{<])/g,
    /&(?:middot|bull|#183|#xb7);/gi,
    /(?<=\d(?:分|時間|秒|件|人|名|日|円|%|px|min|個)?)[·・](?=\S)/g,
  ];
  for (const pattern of dots)
    for (const match of code.matchAll(pattern)) {
      const at = match.index + (match[0].length - match[0].trimStart().length);
      report(
        at,
        "separator",
        code
          .slice(Math.max(code.lastIndexOf("\n", at) + 1, at - 16), at + 16)
          .split("\n")[0]
          ?.trim() ?? "",
        separatorAdvice,
      );
    }
  for (const match of code.matchAll(
    /<(?!kbd|code|Kbd)(\w+)[^<>]*>\s*(?:[|/]|\{["'][|/ ]+["']\})\s*<\/\1>|\.join\(\s*(["'`])\s*[·・•|/]\s*\2\s*\)/g,
  ))
    if (!/\.join\((["'`])\/\1\)/.test(match[0]))
      report(match.index, "separator", match[0], separatorAdvice);

  for (const match of code.matchAll(
    /\bwindow\.(?:alert|confirm|prompt)\(|(?<=[;{}=(!&|\s])(?:alert|confirm)\((?=\s*["'`])/g,
  ))
    report(
      match.index,
      "browser-dialog",
      match[0],
      "ConfirmDialog, or a toast",
    );
}

export function review(name: string, source: string): readonly Finding[] {
  const findings: Finding[] = [];
  const css = name.endsWith(".css");
  // The tokens are the one place where values are written.
  if (basename(name) === "tokens.css") return findings;
  const text = withoutComments(source, css);
  const report: Report = (at, rule, found, instead) =>
    findings.push({
      file: name,
      line: text.slice(0, at).split("\n").length,
      rule,
      found: found.replace(/\s+/g, " ").slice(0, 80),
      instead,
    });
  if (css) reviewCss(text, report);
  else reviewCode(text, report);
  const said = new Set<string>();
  return findings
    .sort((a, b) => a.line - b.line)
    .filter(({ line, rule, found }) => {
      const key = `${line} ${rule === "separator" ? rule : found}`;
      return !said.has(key) && said.add(key);
    });
}
