#!/usr/bin/env node
var __defProp = Object.defineProperty;
var __export = (target, all) => {
  for (var name in all)
    __defProp(target, name, {
      get: all[name],
      enumerable: true,
      configurable: true
    });
};
var __esm = (fn, res, err) => () => {
  if (fn)
    try {
      res = fn(fn = 0);
    } catch (e) {
      err = [e];
    }
  if (err)
    throw err[0];
  return res;
};
var __promiseAll = (args) => {
  var started = [];
  try {
    for (var it of args)
      started.push(typeof it === "function" ? it() : it);
  } catch (e) {
    started.push(Promise.reject(e));
  }
  return Promise.all(started);
};

// registry/setup/command.ts
var packageName = "@fang2hou/mochi", runners, commandUnder = (distTag, manager, ...given) => [runners[manager], `${packageName}@${distTag}`, ...given].join(" "), mochiCommand = (manager, ...given) => commandUnder("latest", manager, ...given);
var init_command = __esm(() => {
  runners = {
    npm: "npx",
    pnpm: "pnpm dlx",
    bun: "bunx",
    yarn: "yarn dlx"
  };
});

// skill/scripts/source-rules.ts
import { basename } from "node:path";
function withoutComments(source, css) {
  const pattern = css ? /"(?:\\.|[^"\\\n])*"|'(?:\\.|[^'\\\n])*'|\/\*[\s\S]*?\*\//g : /"(?:\\.|[^"\\\n])*"|`(?:\\.|[^`\\])*`|\/\*[\s\S]*?\*\/|(?<=^|[\s;,{}()])\/\/.*/gm;
  return source.replace(pattern, (match) => match.startsWith("/") ? blank(match) : match);
}
function blocksOf(css) {
  const blocks = [];
  const open = [];
  let start = 0;
  let quote = "";
  let round = 0;
  const declare = (end) => {
    const text = css.slice(start, end);
    const match = /^\s*([\w-]+)\s*:\s*([\s\S]+?)\s*$/.exec(text);
    if (match !== null)
      open.at(-1)?.declarations.push({
        property: (match[1] ?? "").toLowerCase(),
        value: match[2] ?? "",
        at: start + text.search(/\S/)
      });
  };
  for (let index = 0;index < css.length; index++) {
    const char = css[index] ?? "";
    if (quote !== "") {
      if (char === "\\")
        index++;
      else if (char === quote)
        quote = "";
    } else if (char === '"' || char === "'")
      quote = char;
    else if (char === "(")
      round++;
    else if (char === ")")
      round--;
    else if (round > 0)
      continue;
    else if (char === "{") {
      const text = css.slice(start, index);
      open.push({
        selector: text.trim(),
        at: start + Math.max(text.search(/\S/), 0),
        declarations: []
      });
      start = index + 1;
    } else if (char === ";" || char === "}") {
      declare(index);
      start = index + 1;
      if (char === "}") {
        const block = open.pop();
        if (block !== undefined)
          blocks.push(block);
      }
    }
  }
  return blocks;
}
function sizeInstead(value) {
  const size = pixels(value);
  if (size === undefined || size === 0)
    return;
  const role = textSizes[size];
  return role === undefined ? "the size of a role: var(--text-body), var(--text-note), var(--text-title)" : `var(--text-${role}), which grows under a finger, with var(--leading-${role === "lead" ? "heading" : role})`;
}
function durationInstead(value) {
  const [, number, unit] = /^([\d.]+)(ms|s)$/.exec(value) ?? [];
  if (number === undefined)
    return;
  const role = durations[Math.round(Number(number) * (unit === "s" ? 1000 : 1))];
  return role === undefined ? undefined : `var(--duration-${role})`;
}
function reviewCss(css, report) {
  const blocks = blocksOf(css);
  const hasFocusStyle = blocks.some((block) => focusSelector.test(block.selector) && block.declarations.length > 0);
  for (const { selector, declarations } of blocks) {
    const ofPart = /\.ui-/.test(selector);
    const holdsSquircle = blocks.some((each) => each.selector === selector && each.declarations.some(({ property }) => property === "corner-shape"));
    for (const { property, value, at } of declarations) {
      const text = `${property}: ${value}`;
      if (colourProperty.test(property) && (colourValue.test(value) || colourName.test(value.replace(/url\([^)]*\)/g, ""))))
        report(at, "color", text, "a token of tokens.css: var(--color-…), var(--shadow-…)");
      if (property.startsWith("--") && !/^--(?:color|shadow|glow)-/.test(property) && !wholePage.test(selector) && colourValue.test(value))
        report(at, "color", text, "a token, which has a light and a dark side");
      if (property === "color" && ofGround.test(value))
        report(at, "dark", text, "var(--color-on-solid): the color of a ground turns dark with the page");
      if (/^(?:color|fill|stroke)$/.test(property) && /var\(--color-accent-line\)/.test(value))
        report(at, "gold", text, "var(--color-accent-ink): gold is a ground or a line, never text");
      if (property === "font-size") {
        const instead = sizeInstead(value);
        if (instead !== undefined)
          report(at, "text-size", text, instead);
      }
      if (/^(?:transition|animation)(?:-duration)?$/.test(property))
        for (const each of durationsIn(value)) {
          const instead = durationInstead(each);
          if (instead !== undefined)
            report(at, "duration", `${property}: … ${each}`, instead);
        }
      if (/^border(?:-[a-z]+)*-radius$/.test(property)) {
        const full = /var\(--radius-full\)|\b\d{3,}px|\b\d{2,}(?:rem|em|vh|vw)\b/.test(value);
        const clickable = pressed.test(selector) || declarations.some((each) => each.property === "cursor" && each.value === "pointer");
        if (full && clickable && !ofPart)
          report(at, "pill", text, "a radius by height: 32 to 36 px var(--radius-button), 28 var(--radius-button-compact), smaller var(--radius-button-tiny)");
        else if (!/--squircle-(?:extent|offset)/.test(value) && /(?:^|\s)(?:[2-9]|\d{2,}|\d*\.\d+)(?:px|r?em)\b/.test(value))
          report(at, "radius", text, "var(--radius-button…) or var(--surface-radius-…), with corner-shape: squircle");
        else if (/var\(--(?:surface-radius|radius-button)/.test(value) && !holdsSquircle && !ofPart)
          report(at, "corner-shape", text, "corner-shape: squircle in the same rule; these radii are drawn for it");
      }
      if (!ofPart && /^overflow(?:-[xy]|-block|-inline)?$/.test(property) && /\b(?:auto|scroll)\b/.test(value))
        report(at, "scrollbar", text, "ScrollArea");
      if (property === "scrollbar-width" && value !== "none")
        report(at, "scrollbar", text, "ScrollArea");
      if (!ofPart && property === "outline" && /^(?:none|0)\b/.test(value) && !hasFocusStyle)
        report(at, "focus", text, "a :focus-visible rule: outline: 2px solid var(--color-accent-ink)");
      if (/^transition(?:-property)?$/.test(property) && /(?:^|[\s,])all\b/.test(value))
        report(at, "transition", text, "the properties by name; all moves the layout too");
      if (property === "content" && /^["']\s*[·・•|/]\s*["']$/.test(value))
        report(at, "separator", text, "space, a second colour or a column");
    }
  }
  for (const match of css.matchAll(/::-webkit-scrollbar[\w-]*/g))
    report(match.index, "scrollbar", match[0], "ScrollArea");
}
function reviewCode(code, report) {
  for (const match of code.matchAll(styleColour))
    if (colourValue.test(match[2] ?? "") || /^(?:white|black|red|blue|green|gr[ae]y|gold|orange)$/.test(match[2] ?? ""))
      report(match.index, "color", match[0], "a token: var(--color-…)");
  for (const match of code.matchAll(/\bborderRadius\s*:\s*(?:["'`]\d[^"'`]*["'`]|(?:[2-9]|\d{2,})\b)/g))
    report(match.index, "radius", match[0], "a class with var(--radius-button…) or var(--surface-radius-…) and corner-shape: squircle");
  for (const match of code.matchAll(/\bfontSize\s*:\s*(?:(["'`])([\d.]+(?:px|rem))\1|([\d.]+)\b)/g)) {
    const instead = sizeInstead(match[2] ?? match[3] ?? "");
    if (instead !== undefined)
      report(match.index, "text-size", match[0], instead);
  }
  for (const match of code.matchAll(/\boverflow[XY]?\s*:\s*["'`](?:auto|scroll)["'`]/g))
    report(match.index, "scrollbar", match[0], "ScrollArea");
  for (const list of code.matchAll(/\bclassName=(?:"[^"]*"|\{[^}]*\})|\b(?:cn|clsx|cva|classes|twMerge)\([^;]*?\)/g)) {
    for (const [rule, pattern, instead] of utilities)
      for (const match of list[0].matchAll(pattern))
        report(list.index + match.index, rule, match[0], instead);
    const outline = utility("outline-(?:none|hidden)|outline-0").exec(list[0]);
    if (outline !== null && !/focus(?:-visible|-within)?:|data-\[?focus/.test(list[0]))
      report(list.index + outline.index, "focus", outline[0], "focus-visible:outline-2 focus-visible:outline-[var(--color-accent-ink)]");
  }
  for (const tag of code.matchAll(/<(?:button|Button|IconButton|Badge|Chip)\b(?:[^>"{]|"[^"]*"|\{[^}]*\})*>/g)) {
    const at = tag[0].search(/\brounded-full\b/);
    if (at >= 0)
      report(tag.index + at, "pill", "rounded-full", "no radius of your own; Button takes it from its height");
  }
  for (const button of code.matchAll(/<(?:Icon)?Button\b(?:(?!<\/?(?:Icon)?Button\b)[\s\S])*/g)) {
    const tone = /\btone="(?:plain|ghost)"/.exec(button[0]);
    if (tone !== null && button[0].includes("<StopGlyph"))
      report(button.index + tone.index, "stop", tone[0], 'tone="secondary", or "primary" when it is the one thing to press');
  }
  if (!code.includes("isComposing"))
    for (const match of code.matchAll(/<(?:input|textarea|Input|Textarea|SearchField|ComboboxInput)\b[^<]*?\.key === "Enter"/g))
      report(match.index + match[0].lastIndexOf('"Enter"'), "input-method", 'key === "Enter"', "onEnter of Input, onSubmit of Textarea, or ask isComposing(event) first");
  const dots = [
    /(?<=[ \t}>])[·・•](?=[ \t\n{<])/g,
    /(?<=[}>])\s*[·・•]|[·・•](?=\s*[{<])/g,
    /&(?:middot|bull|#183|#xb7);/gi,
    /(?<=\d(?:分|時間|秒|件|人|名|日|円|%|px|min|個)?)[·・](?=\S)/g
  ];
  for (const pattern of dots)
    for (const match of code.matchAll(pattern)) {
      const at = match.index + (match[0].length - match[0].trimStart().length);
      report(at, "separator", code.slice(Math.max(code.lastIndexOf(`
`, at) + 1, at - 16), at + 16).split(`
`)[0]?.trim() ?? "", separatorAdvice);
    }
  for (const match of code.matchAll(/<(?!kbd|code|Kbd)(\w+)[^<>]*>\s*(?:[|/]|\{["'][|/ ]+["']\})\s*<\/\1>|\.join\(\s*(["'`])\s*[·・•|/]\s*\2\s*\)/g))
    if (!/\.join\((["'`])\/\1\)/.test(match[0]))
      report(match.index, "separator", match[0], separatorAdvice);
  for (const match of code.matchAll(/\bwindow\.(?:alert|confirm|prompt)\(|(?<=[;{}=(!&|\s])(?:alert|confirm)\((?=\s*["'`])/g))
    report(match.index, "browser-dialog", match[0], "ConfirmDialog, or a toast");
}
function review(name, source) {
  const findings = [];
  const css = name.endsWith(".css");
  if (basename(name) === "tokens.css")
    return findings;
  const text = withoutComments(source, css);
  const report = (at, rule, found, instead) => findings.push({
    file: name,
    line: text.slice(0, at).split(`
`).length,
    rule,
    found: found.replace(/\s+/g, " ").slice(0, 80),
    instead
  });
  if (css)
    reviewCss(text, report);
  else
    reviewCode(text, report);
  const said = new Set;
  return findings.sort((a, b) => a.line - b.line).filter(({ line, rule, found }) => {
    const key = `${line} ${rule === "separator" ? rule : found}`;
    return !said.has(key) && said.add(key);
  });
}
var blank = (text) => text.replace(/[^\n]/g, " "), colourValue, colourName, colourProperty, textSizes, durations, pixels = (value) => {
  const [, number, unit] = /^([\d.]+)(px|rem)?$/.exec(value) ?? [];
  return number === undefined ? undefined : Number(number) * (unit === "rem" ? 16 : 1);
}, durationsIn = (value) => value.replace(/\([^()]*(?:\([^()]*\)[^()]*)*\)/g, (each) => each.replace(/,/g, " ")).split(",").flatMap((item) => {
  const first = /var\(--(?:duration|fade)-|(?<![\w.-])[\d.]+m?s\b/.exec(item);
  return first === null || first[0].startsWith("var") ? [] : first[0];
}), wholePage, ofGround, focusSelector, pressed, palette = "slate|gray|zinc|neutral|stone|red|orange|amber|yellow|lime|green|emerald|teal|cyan|sky|blue|indigo|violet|purple|fuchsia|pink|rose", utility = (body) => new RegExp(`(?<=^|[\\s"'\`:!])(?:${body})(?=$|[\\s"'\`!])`, "g"), utilities, styleColour, separatorAdvice = "InlineMeta or InlineCounts, a badge, a column or space";
var init_source_rules = __esm(() => {
  colourValue = /#(?:[0-9a-f]{8}|[0-9a-f]{6}|[0-9a-f]{3,4})\b|\b(?:rgba?|hsla?|hwb|oklch|oklab|lab|lch)\(\s*[\d.]/i;
  colourName = /(?<![\w-])(?:white|black|gr[ae]y|red|blue|green|yellow|orange|gold|purple|pink|silver)(?![\w-])/i;
  colourProperty = /^(?:color|background(?:-color|-image)?|border(?:-(?:top|right|bottom|left|block|inline))?(?:-(?:start|end))?(?:-color)?|outline(?:-color)?|box-shadow|text-shadow|fill|stroke|caret-color|accent-color|text-decoration(?:-color)?)$/;
  textSizes = {
    11: "tiny",
    12: "label",
    13: "note",
    14: "body",
    15: "heading",
    16: "lead",
    18: "subtitle",
    20: "title",
    24: "page",
    28: "figure"
  };
  durations = {
    80: "press",
    100: "pop-out",
    140: "pop-in",
    150: "fade-in",
    240: "screen",
    360: "release",
    540: "gentle",
    720: "lively"
  };
  wholePage = /:root|:host|\bhtml\b|\.(?:dark|light)\b|^@theme/;
  ofGround = /var\(--color-(?:surface|desk|subtle|sunken)\)/;
  focusSelector = /:focus|\[data-(?:focused|highlighted|popup-open)/;
  pressed = /(?:^|[-_.\s])(?:button|btn|tab|chip|badge|tag)s?(?:$|[-_.\s:,[>])/i;
  utilities = [
    [
      "color",
      utility(`(?:bg|text|border|ring|fill|stroke|from|via|to|outline|shadow)-(?:(?:${palette})-\\d{2,3}(?:/\\d+)?|(?:white|black)(?:/\\d+)?|\\[(?:#|rgb|hsl|oklch)[^\\]]*\\])`),
      "a token: bg-[var(--color-…)]"
    ],
    [
      "dark",
      utility("text-\\[(?:color:)?var\\(--color-(?:surface|desk|subtle|sunken)\\)\\]"),
      "text-[var(--color-on-solid)]: the color of a ground turns dark with the page"
    ],
    [
      "radius",
      utility("rounded(?:-(?:[trbl]|[tb][lr]|[se]{1,2}))?(?:-(?:xs|sm|md|lg|xl|[234]xl|\\[\\d[^\\]]*\\]))?"),
      "a part with its own corners, or a token with corner-shape: squircle"
    ],
    [
      "text-size",
      utility("text-\\[[\\d.]+(?:px|rem)\\]"),
      "text-body, text-note, text-title or another role, which grows under a finger"
    ],
    ["scrollbar", utility("overflow(?:-[xy])?-(?:auto|scroll)"), "ScrollArea"],
    [
      "transition",
      utility("transition-all"),
      "transition-colors, transition-opacity or transition-transform"
    ]
  ];
  styleColour = /\b(?:color|background(?:Color|Image)?|border(?:Top|Right|Bottom|Left)?(?:Color)?|boxShadow|outline(?:Color)?|fill|stroke)\s*:\s*(["'`])([^"'`\n]*)\1/g;
});

// registry/setup/known-names.ts
function homesOf(sheets) {
  const counts = new Map;
  const names = new Set(sheets.map(({ part }) => part ?? ""));
  for (const { text, part = "" } of sheets) {
    if (isShared(part))
      continue;
    for (const [, name = ""] of text.matchAll(/\.(ui-[\w-]+)/g)) {
      const block = blockOf(name);
      const own = counts.get(block) ?? new Map;
      own.set(part, (own.get(part) ?? 0) + 1);
      counts.set(block, own);
    }
  }
  return new Map([...counts].map(([block, own]) => {
    const name = block.slice(3);
    const most = [...own].sort((a, b) => b[1] - a[1])[0]?.[0] ?? name;
    return [block, names.has(name) ? name : most];
  }));
}
function valuesOf(parts) {
  const values = new Map;
  const code = new Map(parts.flatMap((each) => each.isSheet ? [] : [[each.part ?? "", each]]));
  for (const [name, given] of Object.entries(writtenByBaseUi))
    values.set(name, new Set(given.split(" ")));
  const add = (name, given) => {
    const known = values.get(name) ?? new Set;
    for (const each of given)
      known.add(each);
    values.set(name, known);
  };
  for (const { text, isSheet } of parts) {
    for (const [, name = "", value] of text.matchAll(/\[(data-[\w-]+)(?:[~^$*|]?=["']?([\w-]+)["']?)?\s*(?:i\s*)?\]/g))
      add(name, value === undefined ? [] : [value]);
    if (isSheet)
      continue;
    const written = [
      ...text.matchAll(/(?<![\w-])(data-[a-z][\w-]*)["'\]]*\s*[=:]/g)
    ].map(([, name = ""]) => name);
    if (written.length === 0)
      continue;
    const near = [...text.matchAll(/from\s*["']\.\/([\w-]+)["']/g)].flatMap(([, name = ""]) => stringsIn(code.get(name)?.text ?? ""));
    for (const name of new Set(written))
      add(name, [...stringsIn(text), ...near]);
  }
  return values;
}
function namesOf(sources, today = []) {
  const parts = sources.filter(({ part }) => part !== undefined);
  const classes = new Set;
  const handles = new Set;
  for (const { text, isSheet, part } of sources) {
    if (isSheet)
      for (const [, name, movement] of text.matchAll(/\.(ui-[\w-]+)|@(?:keyframes|container|utility)\s+(ui-[\w-]+)/g))
        classes.add(name ?? movement ?? "");
    else if (part !== undefined)
      for (const [name] of text.matchAll(/(?<![\w/@#-])ui-[a-z][\w-]*/g))
        handles.add(name);
  }
  for (const each of classes)
    handles.add(each);
  return {
    classes,
    handles,
    tokens: new Set(sources.flatMap(definedTokens)),
    ofMochi: new Set(parts.filter(({ part, isSheet }) => isSheet && part === "tokens").flatMap(definedTokens)),
    homes: homesOf(parts.filter(({ isSheet }) => isSheet)),
    values: valuesOf(parts),
    today: new Set(today)
  };
}
function distance(one, other) {
  let before = [];
  let row = Array.from({ length: other.length + 1 }, (_, at) => at);
  for (let i = 1;i <= one.length; i++) {
    const next = [i];
    for (let j = 1;j <= other.length; j++) {
      const isSwapped = i > 1 && j > 1 && one[i - 1] === other[j - 2] && one[i - 2] === other[j - 1];
      next[j] = Math.min((next[j - 1] ?? 0) + 1, (row[j] ?? 0) + 1, (row[j - 1] ?? 0) + (one[i - 1] === other[j - 1] ? 0 : 1), isSwapped ? (before[j - 2] ?? 0) + 1 : Infinity);
    }
    before = row;
    row = next;
  }
  return row[other.length] ?? 0;
}
function nearest(name, among) {
  let best;
  let least = Infinity;
  for (const each of among) {
    const rest = name.length - sharedStart(name, each);
    const most = Math.min(3, Math.max(1, Math.floor(rest / 3)));
    if (Math.abs(each.length - name.length) > most)
      continue;
    const apart = distance(name, each);
    if (apart > 0 && apart <= most && apart < least) {
      least = apart;
      best = each;
    }
  }
  return best;
}
var sourceOf = (path, text, part) => {
  const isSheet = /\.(?:css|scss|less)$/.test(path);
  return { path, text: withoutComments(text, isSheet), isSheet, part };
}, lineAt = (text, at) => text.slice(0, at).split(`
`).length, blockOf = (name) => name.replace(/(?:__|--).*$/, ""), isShared = (part) => part === "tailwind" || part === "parts-base", setByBaseUi, writtenByBaseUi, stringsIn = (code) => [...code.matchAll(/(["'`])([\w-]+)\1/g)].map(([, , text = ""]) => text), definedTokens = ({ text, isSheet }) => [
  ...text.matchAll(isSheet ? /(?:^|[\s;{(])(--[\w-]+)\s*:|@property\s+(--[\w-]+)/g : /["'`](--[\w-]+)["'`]/g)
].map(([, name, property]) => name ?? property ?? ""), isSetElsewhere = (token) => setByBaseUi.test(token), sharedStart = (one, other) => {
  let at = 0;
  while (at < one.length && one[at] === other[at])
    at++;
  return Math.max(...["-", "_"].map((mark) => one.lastIndexOf(mark, at))) + 1;
}, newNameOf = (token) => renamedTokens[token];
var init_known_names = __esm(async () => {
  init_source_rules();
  await init_mochi();
  setByBaseUi = /^--(?:accordion-panel|active-tab|anchor|available|collapsible-panel|drawer|nested|popup|positioner|scroll-area|toast|transform-origin)/;
  writtenByBaseUi = {
    "data-side": "top right bottom left inline-start inline-end none",
    "data-align": "start center end",
    "data-orientation": "horizontal vertical",
    "data-activation-direction": "left right up down none",
    "data-swipe-direction": "left right up down"
  };
});

// registry/setup/library.ts
import { execFileSync } from "node:child_process";
import { mkdtempSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
function run(args, input) {
  return execFileSync("git", args, {
    env: { ...process.env, GIT_TERMINAL_PROMPT: "0" },
    ...input === undefined ? {} : { input },
    maxBuffer: 1 << 29,
    stdio: ["pipe", "pipe", "pipe"]
  });
}
function openLibrary(from, wanted) {
  const folder = mkdtempSync(join(tmpdir(), "mochi-"));
  const close = () => rmSync(folder, { recursive: true, force: true });
  const git = (...args) => run(["--git-dir", folder, ...args]).toString("utf8");
  const attempt = (...args) => {
    try {
      return git(...args).trim();
    } catch {
      return;
    }
  };
  const isFar = /^(?:https?|ssh):/.test(from);
  const fetchAll = (ids) => run([
    ...["--git-dir", folder, "-c", "fetch.negotiationAlgorithm=noop"],
    ...["fetch", "--quiet", "--no-tags", "--no-write-fetch-head"],
    ...["--filter=blob:none", "--stdin", "origin"]
  ], `${ids.join(`
`)}
`);
  try {
    run([
      ...["clone", "--quiet", "--bare", "--single-branch"],
      ...isFar ? ["--filter=blob:none"] : [],
      ...[from, folder]
    ]);
  } catch (error) {
    close();
    throw new Refusal(error.code === "ENOENT" ? "This needs git, which is not here: https://git-scm.com" : `mochi cannot be fetched from ${from}: ${reasonOf(error)}`);
  }
  const has = (commit) => attempt("cat-file", "-e", `${commit}^{commit}`) !== undefined;
  const target = wanted ?? "HEAD";
  if (!has(target) && /^[\da-f]{40}$/.test(target))
    try {
      fetchAll([target]);
    } catch {}
  const commit = attempt("rev-parse", "--verify", `${target}^{commit}`);
  if (commit === undefined) {
    close();
    throw new Refusal(`mochi has no commit ${target}.`);
  }
  const history = new Map;
  let brought = "";
  for (const line of git(...["log", "--raw", "--no-abbrev", "--no-renames", "--diff-filter=AM"], ...["--format=@%H", "HEAD", commit, "--", partsFolder]).split(`
`)) {
    if (line.startsWith("@"))
      brought = line.slice(1);
    const [about = "", path = ""] = line.split("\t");
    const name = path.slice(partsFolder.length + 1);
    const id = about.split(" ")[3];
    if (id === undefined || name === "" || name.includes("/"))
      continue;
    history.set(name, [...history.get(name) ?? [], { id, commit: brought }]);
  }
  const known = new Map;
  const read = (ids) => {
    const asked = [...new Set(ids)];
    const missing = asked.filter((id) => !known.has(id));
    if (missing.length > 0) {
      if (isFar)
        fetchAll(missing);
      const answer = run(["--git-dir", folder, "cat-file", "--batch"], `${missing.join(`
`)}
`);
      let at = 0;
      for (const id of missing) {
        const end = answer.indexOf(10, at);
        const size = Number(answer.toString("utf8", at, end).split(" ")[2]);
        known.set(id, answer.toString("utf8", end + 1, end + 1 + size));
        at = end + size + 2;
      }
    }
    return new Map(asked.map((id) => [id, known.get(id) ?? ""]));
  };
  return {
    commit,
    date: git("log", "-1", "--format=%cs", commit).trim(),
    history,
    has,
    dateOf: (of) => git("log", "-1", "--format=%cs", of).trim(),
    subjectsTo: (of) => git("log", "--format=%s", of),
    filesAt: (of) => new Map((attempt("ls-tree", `${of}:${partsFolder}`) ?? "").split(`
`).flatMap((line) => {
      const [about = "", name = ""] = line.split("\t");
      const [, kind, id = ""] = about.split(" ");
      return kind === "blob" ? [[name, id]] : [];
    })),
    read,
    textAt: (of, path) => {
      const id = attempt("rev-parse", "--verify", `${of}:${path}`);
      return id === undefined ? undefined : read([id]).get(id);
    },
    close
  };
}
var repository = "https://github.com/fang2hou/mochi.git", partsFolder = "registry/ui", Refusal, reasonOf = (error) => String(error.stderr ?? "").split(`
`).find((line) => /^(?:fatal|error)/.test(line)) ?? String(error);
var init_library = __esm(() => {
  Refusal = class Refusal extends Error {
  };
});

// registry/setup/tarball.ts
import { gunzipSync } from "node:zlib";
function filesOfPackage(packed) {
  const tar = gunzipSync(packed);
  const files = new Map;
  for (let at = 0;at + block <= tar.length; ) {
    const header = tar.subarray(at, at + block);
    const name = textIn(header, 0, 100);
    if (name === "")
      break;
    const size = Number.parseInt(textIn(header, 124, 12).trim(), 8) || 0;
    const isFile = ["0", ""].includes(textIn(header, 156, 1));
    const folder = textIn(header, 345, 155);
    const from = at + block;
    if (isFile)
      files.set((folder === "" ? name : `${folder}/${name}`).replace(/^[^/]+\//, ""), tar.toString("utf8", from, from + size));
    at = from + Math.ceil(size / block) * block;
  }
  return files;
}
var block = 512, textIn = (header, from, length) => header.toString("utf8", from, from + length).replace(/\0[\s\S]*$/, "");
var init_tarball = () => {};

// registry/setup/packaged.ts
import { createHash } from "node:crypto";
import { existsSync, readFileSync } from "node:fs";
import { dirname, join as join2 } from "node:path";
import { fileURLToPath } from "node:url";
function editionOf(textAt) {
  const { version, source } = JSON.parse(textAt("package.json") ?? "{}");
  if (source === undefined)
    return;
  const { items } = JSON.parse(textAt("registry.json") ?? '{"items":[]}');
  const parts = items.flatMap(({ files = [] }) => files.flatMap(({ path }) => path.startsWith(`${partsFolder}/`) ? [path.slice(partsFolder.length + 1)] : []));
  return { version, ...source, textAt, parts: [...new Set(parts)] };
}
async function editionFromNpm(version) {
  const registry = process.env["npm_config_registry"] ?? "https://registry.npmjs.org/";
  try {
    const about = await fetch(new URL(`${packageName.replace("/", "%2f")}/${version}`, registry.replace(/\/*$/, "/")));
    const { dist } = await about.json();
    const packed = new Uint8Array(await (await fetch(dist.tarball)).arrayBuffer());
    const sum = createHash("sha512").update(packed).digest("base64");
    if (dist.integrity !== `sha512-${sum}`)
      return;
    const files = filesOfPackage(packed);
    return editionOf((path) => files.get(path));
  } catch {
    return;
  }
}
function libraryOf(own, earlier) {
  const editions = [own, ...earlier === undefined ? [] : [earlier]];
  const at = (commit) => editions.find((edition) => edition.commit === commit);
  const idOf = ({ commit }, name) => `${commit}:${name}`;
  const names = new Set(editions.flatMap(({ parts }) => parts));
  const read = (ids) => new Map([...ids].map((id) => {
    const [commit = "", name = ""] = id.split(":");
    return [id, at(commit)?.textAt(`${partsFolder}/${name}`) ?? ""];
  }));
  return {
    version: own.version,
    commit: own.commit,
    date: own.date,
    filesAt: (commit) => {
      const edition = at(commit);
      return new Map(edition?.parts.map((name) => [name, idOf(edition, name)]));
    },
    history: new Map([...names].map((name) => [
      name,
      editions.filter(({ parts }) => parts.includes(name)).map((edition) => ({
        id: idOf(edition, name),
        commit: edition.commit
      }))
    ])),
    has: (commit) => at(commit) !== undefined,
    dateOf: (commit) => at(commit)?.date ?? own.date,
    subjectsTo: () => "",
    read,
    textAt: (commit, path) => at(commit)?.textAt(path),
    close: () => {}
  };
}
var ownEdition = (folder = dirname(fileURLToPath(import.meta.url))) => editionOf((path) => {
  const file = join2(folder, path);
  return existsSync(file) ? readFileSync(file, "utf8") : undefined;
});
var init_packaged = __esm(() => {
  init_command();
  init_library();
  init_tarball();
});

// registry/setup/update.ts
import { spawnSync } from "node:child_process";
import { mkdtempSync as mkdtempSync2, rmSync as rmSync2, writeFileSync } from "node:fs";
import { tmpdir as tmpdir2 } from "node:os";
import { join as join3 } from "node:path";
function isCopyOf(copy, version) {
  if (copy === version)
    return true;
  const own = copy.trim();
  const forms = formsOf(version);
  if (forms.some((form) => form.trim() === own))
    return true;
  const short = plain(own);
  return forms.some((form) => plain(form.trim()) === short);
}
function linesApart(one, other) {
  const count = new Map;
  const add = (line, by) => count.set(line, (count.get(line) ?? 0) + by);
  for (const line of one)
    add(line, 1);
  for (const line of other)
    add(line, -1);
  return [...count.values()].reduce((sum, each) => sum + Math.abs(each), 0);
}
function beginningOf(copy, versions) {
  const linesOf = (text) => text.split(`
`).flatMap((line) => plain(line) || []);
  const own = linesOf(copy);
  let found;
  let least = Number.POSITIVE_INFINITY;
  versions.forEach((version, index) => {
    const lines = linesOf(version);
    const apart = linesApart(own, lines);
    if (apart >= least)
      return;
    least = apart;
    found = apart < (own.length + lines.length) / 2 ? index : undefined;
  });
  return found;
}
function merged(mine, base, theirs, name = "mochi") {
  const isBare = headOf(mine) === "" && headOf(base) !== "";
  const cut = (text) => isBare ? text.slice(headOf(text).length) : text;
  const folder = mkdtempSync2(join3(tmpdir2(), "mochi-merge-"));
  try {
    const paths = Object.entries({
      mine: cut(mine),
      base: cut(base),
      theirs: cut(theirs)
    }).map(([file, text]) => {
      const path = join3(folder, file);
      writeFileSync(path, text);
      return path;
    });
    const { status, stdout } = spawnSync("git", [
      ...["merge-file", "-p", "-L", "yours", "-L", "before", "-L", name],
      ...paths
    ], { encoding: "utf8", maxBuffer: 1 << 28 });
    if (status === null || status > 127)
      throw new Refusal("Files you changed have changed in mochi too, and merging them needs git: https://git-scm.com. Nothing was written.");
    return {
      text: (isBare ? headOf(theirs) : "") + stdout,
      conflicts: status
    };
  } finally {
    rmSync2(folder, { recursive: true, force: true });
  }
}
function reach(from, textOf) {
  const reached = new Set;
  const find = (name) => [name, `${name}.tsx`, `${name}.ts`].find((each) => textOf(each) !== undefined);
  const open = [...from];
  for (let name = open.pop();name !== undefined; name = open.pop()) {
    const file = find(name);
    if (file === undefined || reached.has(file))
      continue;
    reached.add(file);
    open.push(...importsOf(textOf(file) ?? ""));
  }
  return reached;
}
function decide({ mine, base, theirs }, name) {
  if (mine === undefined)
    return { kind: "add", text: theirs ?? "" };
  if (theirs !== undefined && isCopyOf(mine, theirs))
    return { kind: "keep", why: "current" };
  if (base === undefined)
    return { kind: "keep", why: "foreign" };
  if (theirs === undefined)
    return { kind: "keep", why: "gone" };
  if (isCopyOf(mine, base))
    return { kind: "replace", text: theirs };
  if (base === theirs)
    return { kind: "keep", why: "changed" };
  return { kind: "merge", ...merged(mine, base, theirs, name) };
}
function planOf({
  places,
  asked,
  project,
  name = "mochi"
}) {
  const steps = new Map([...places].map(([file, place]) => [file, decide(place, name)]));
  const before = (file) => places.get(file)?.mine;
  const after = (file) => {
    const step = steps.get(file);
    return step !== undefined && "text" in step ? step.text : before(file);
  };
  const inProject = new Set([...project].flatMap(pathsIn));
  const isInProject = (file) => inProject.has(file) || inProject.has(file.replace(/\.tsx?$/, ""));
  const present = [...places.keys()].filter((file) => before(file) !== undefined);
  const imported = new Set(present.flatMap((file) => importsOf(before(file) ?? "")));
  const isImported = (file) => imported.has(file) || imported.has(file.replace(/\.tsx?$/, ""));
  const isGone = (file) => places.get(file)?.theirs === undefined;
  const roots = present.filter((file) => isInProject(file) || !isImported(file) && !isGone(file));
  const neededBefore = reach(roots, before);
  const needed = reach([...roots, ...asked], after);
  const plan = new Map;
  for (const [file, step] of steps) {
    const { mine, base } = places.get(file) ?? {};
    const isNeeded = needed.has(file);
    if (step.kind === "add") {
      if (isNeeded)
        plan.set(file, step);
    } else if (!isNeeded && (neededBefore.has(file) || isGone(file)) && mine !== undefined && base !== undefined && isCopyOf(mine, base))
      plan.set(file, { kind: "remove" });
    else
      plan.set(file, step);
  }
  return plan;
}
function changesSince(page, earlier, parts) {
  const known = new Set(earlier.page?.split(`
`));
  return page.split(`
`).flatMap((line) => {
    const [, date = "", names = "", text = ""] = changeLine.exec(line) ?? [];
    if (date === "" || date < earlier.date || known.has(line))
      return [];
    const request = / \(#\d+\)$/.exec(text)?.[0] ?? "";
    if (request !== "" && earlier.subjects?.includes(request))
      return [];
    const own = [...names.matchAll(/[\w-]+/g)].map(([name]) => name);
    return own.some((name) => parts.has(name)) ? [
      {
        date,
        parts: own,
        text: text.slice(0, text.length - request.length)
      }
    ] : [];
  });
}
function packagesToAdd(needed, versionOf) {
  return [...new Set(needed)].sort().filter((each) => {
    const at = each.lastIndexOf("@");
    const own = versionOf(at > 0 ? each.slice(0, at) : each);
    if (own === undefined)
      return true;
    const [has, wants] = [
      numbersOf(own),
      numbersOf(at > 0 ? each.slice(at) : "")
    ];
    return has !== undefined && wants !== undefined && isOlder(has, wants);
  });
}
var lead, headOf = (text) => lead.exec(text)?.[0] ?? "", formsOf = (text) => [
  text,
  text.slice(headOf(text).length),
  text.replace(/^\s*(["'])use client\1;?\s*/, ""),
  text.replace(/^(?:\s*(?:\/\/[^\n]*|\/\*[\s\S]*?\*\/))+\s*/, "")
], strings, plain = (text) => text.split(strings).map((piece, index) => index % 2 === 1 ? piece.replace(/^'([^"']*)'$/, '"$1"') : piece.replace(/[\s;]+/g, " ").replace(/,\s*(?=[)\]}>])/g, "").replace(/ (?=\W|$)|(?<=\W|^) /g, "").replace(/\((?=<)|(?<=>)\)|(?<=[=:(<])\|(?!\|)/g, "")).join(""), isUndecided = (text) => /^<{7} yours$/m.test(text) && /^>{7} /m.test(text), importsOf = (text) => [...text.matchAll(/(?:from|import)\s*\(?\s*["']\.\/([\w.-]+)["']/g)].map(([, name = ""]) => name), pathsIn = (text) => [...text.matchAll(/["'(][^"'()\s]*\/([\w.-]+)["')]/g)].map(([, name = ""]) => name), changeLine, numbersOf = (version) => /(\d+)\.(\d+)\.(\d+)/.exec(version)?.slice(1).map(Number), isOlder = (one, other) => {
  const at = one.findIndex((each, index) => each !== other[index]);
  return at !== -1 && (one[at] ?? 0) < (other[at] ?? 0);
};
var init_update = __esm(() => {
  init_library();
  lead = /^(?:\s*(?:(["'])use client\1;?|\/\/[^\n]*|\/\*[\s\S]*?\*\/))*\s*/;
  strings = /("(?:[^"\\\n]|\\.)*"|'(?:[^'\\\n]|\\.)*'|`(?:[^`\\]|\\.)*`)/;
  changeLine = /^- (\d{4}-\d{2}-\d{2}) (`[\w-]+`(?:, `[\w-]+`)*): (.+)$/;
});

// registry/setup/pages-styles.ts
import { existsSync as existsSync2 } from "node:fs";
import { join as join4 } from "node:path";
function gatherPageStyles(folder, steps, source, previous) {
  if (previous !== undefined && !/^\/\* Generated by mochi for Next\.js Pages Router\. Do not edit\. \*\/\n(?:@import "\.\/[\w.-]+\.css";\n)*$/.test(previous))
    throw new Refusal(`${join4(folder, pagesSheet)} has local changes or is not from mochi. Rename it before setup can generate the Pages Router stylesheet.`);
  const sheets = new Set;
  const placed = new Map(steps);
  for (const [name, step] of steps) {
    if (!/\.tsx?$/.test(name) || step.kind === "remove" || step.kind === "keep" && (step.why === "foreign" || step.why === "gone"))
      continue;
    const before = source(name);
    const text = "text" in step ? step.text : inlineStyles(before ?? "");
    const adapted = text.replace(cssImport, (line, _quote, css) => {
      if (css.endsWith(".module.css"))
        return line;
      const dependency = steps.get(css);
      if (css === pagesSheet || dependency?.kind === "remove" || dependency === undefined && !existsSync2(join4(folder, css)))
        throw new Refusal(`${name} imports ${css}, which cannot be included in ${pagesSheet}.`);
      sheets.add(css);
      return marker + line;
    });
    if ("text" in step)
      placed.set(name, { ...step, text: adapted });
    else if (adapted !== before)
      placed.set(name, { kind: "replace", text: adapted });
  }
  return {
    steps: placed,
    sheet: [
      header,
      ...[...sheets].sort().map((name) => `@import "./${name}";`),
      ""
    ].join(`
`)
  };
}
var pagesSheet = "mochi-pages.css", header = "/* Generated by mochi for Next.js Pages Router. Do not edit. */", cssImport, marker = "// mochi-pages: ", inlineStyles = (text) => text.replace(/^\/\/ mochi-pages: (?=[ \t]*import\b)/gm, "");
var init_pages_styles = __esm(() => {
  init_library();
  cssImport = /^[ \t]*import[ \t]+(["'])\.\/([\w.-]+\.css)\1[ \t]*;?[ \t]*(?:\/\/[^\n]*)?$/gm;
});

// registry/setup/screens.ts
import { dirname as dirname2, relative } from "node:path";
function withPartsAt(code, file, parts) {
  const way = relative(dirname2(file), parts).replaceAll("\\", "/");
  return code.replaceAll(`"${partsAlias}`, `"${way.startsWith(".") ? way : `./${way}`}/`);
}
var partsAlias = "@/registry/mochi/ui/", place = "@components/", isScreenFile = (target) => target.startsWith(place), screenFileIn = (components, target) => `${components}/${target.slice(place.length)}`, componentIn = (code) => /^export function (\w+)/m.exec(code)?.[1] ?? "";
var init_screens = () => {};

// registry/setup/versions.ts
function orderOf(one, other) {
  if (one === other)
    return 0;
  if (one === undefined)
    return -1;
  if (other === undefined)
    return 1;
  if (isNumber(one) && isNumber(other))
    return Number(one) - Number(other);
  if (isNumber(one) !== isNumber(other))
    return isNumber(one) ? -1 : 1;
  return one < other ? -1 : 1;
}
function firstDifference(one, other) {
  const [ours, theirs] = [one.split("."), other.split(".")];
  for (let at = 0;at < Math.max(ours.length, theirs.length); at += 1) {
    const order = orderOf(ours[at], theirs[at]);
    if (order !== 0)
      return order;
  }
  return 0;
}
function isEarlier(version, other) {
  const [[ours = "", ourTest], [theirs = "", theirTest]] = [
    version.split(/-(.*)/),
    other.split(/-(.*)/)
  ];
  const order = firstDifference(ours, theirs);
  if (order !== 0)
    return order < 0;
  if (ourTest === undefined)
    return false;
  return theirTest === undefined || firstDifference(ourTest, theirTest) < 0;
}
var distTagOf = (version) => /-([a-z]+)/i.exec(version)?.[1] ?? "latest", isNumber = (part) => /^\d+$/.test(part);

// registry/setup/install.ts
import { spawnSync as spawnSync2 } from "node:child_process";
import {
  copyFileSync,
  existsSync as existsSync3,
  mkdirSync,
  readFileSync as readFileSync2,
  rmSync as rmSync3,
  writeFileSync as writeFileSync2
} from "node:fs";
import { basename as basename2, dirname as dirname3, join as join5 } from "node:path";
function recordIn(folder) {
  const path = join5(folder, recordName);
  if (!existsSync3(path))
    return;
  try {
    const record = JSON.parse(readFileSync2(path, "utf8"));
    if (typeof record.commit === "string" && Array.isArray(record.files))
      return record;
  } catch {}
  throw new Refusal(`${path} cannot be read. Mend it, or remove it.`);
}
function write(path, text) {
  const isWindows = existsSync3(path) && readFileSync2(path, "utf8").includes(`\r
`);
  mkdirSync(dirname3(path), { recursive: true });
  writeFileSync2(path, isWindows ? text.replaceAll(`
`, `\r
`) : text);
}
function copiesIn(folder, library, theirs, record) {
  const names = new Set([...library.history.keys(), ...record?.files ?? []]);
  const present = [...names].flatMap((name) => {
    const stored = read(join5(folder, name));
    return stored === undefined ? [] : [
      {
        name,
        stored,
        mine: /\.tsx?$/.test(name) ? inlineStyles(stored) : stored
      }
    ];
  });
  const undecided = present.filter(({ mine }) => isUndecided(mine));
  if (undecided.length > 0)
    throw new Refusal(`Decide what is marked with <<<<<<< first: ${undecided.map(({ name }) => join5(folder, name)).join(", ")}`);
  const then = record !== undefined && library.has(record.commit) ? library.filesAt(record.commit) : new Map;
  const pastOf = (name) => library.history.get(name) ?? [];
  const differing = present.filter(({ name, mine }) => mine !== theirs.get(name));
  library.read(differing.flatMap(({ name }) => [
    ...pastOf(name).map(({ id }) => id),
    ...then.has(name) ? [then.get(name) ?? ""] : []
  ]));
  return new Map(present.map(({ name, mine, stored }) => {
    const next = theirs.get(name);
    if (mine === next)
      return [name, { stored, place: { mine, base: next, theirs: next } }];
    const past = pastOf(name);
    const texts = [...library.read(past.map(({ id }) => id)).values()];
    const same = past.findIndex(({ id }) => isCopyOf(mine, library.read([id]).get(id) ?? ""));
    const recorded = then.get(name);
    const near = same !== -1 ? same : recorded !== undefined ? undefined : beginningOf(mine, texts);
    const id = near === undefined ? recorded : past[near]?.id;
    const base = id === undefined ? undefined : library.read([id]).get(id);
    return [
      name,
      {
        stored,
        place: { mine, base, theirs: next },
        left: near === undefined || near === 0 ? undefined : past[near - 1]?.commit
      }
    ];
  }));
}
function partsToAdd(from) {
  const own = from === undefined ? ownEdition() : undefined;
  const library = own === undefined ? openLibrary(from ?? repository) : libraryOf(own);
  try {
    return [...itemsAt(library).values()];
  } finally {
    library.close();
  }
}
function itemsAt(library) {
  const { items } = JSON.parse(library.textAt(library.commit, "registry.json") ?? '{"items":[]}');
  return new Map(items.map((item) => [item.name, item]));
}
function itemsAsked(names, items) {
  const asked = new Map;
  const open = [...names];
  for (let name = open.pop();name !== undefined; name = open.pop()) {
    if (asked.has(name))
      continue;
    const item = items.get(name);
    if (item === undefined) {
      if (name === "parts-base")
        continue;
      const close = nearest(name, items.keys());
      const near = close !== undefined ? [close] : [...items.keys()].filter((each) => each.includes(name) || name.includes(each));
      throw new Refusal(`mochi has no part or screen ${name}.${near.length === 0 ? ` ${mochiCommand("npm", "list")} shows all.` : ` Did you mean ${near.slice(0, 5).join(", ")}?`}`);
    }
    asked.set(name, item);
    open.push(...(item.registryDependencies ?? []).map((each) => basename2(each)));
  }
  return [...asked.values()];
}
function versionIn(manifest) {
  return (name) => {
    let wanted = manifest[name];
    let installed;
    for (let folder = process.cwd();; folder = dirname3(folder)) {
      installed ??= manifestIn(join5(folder, "node_modules", name))?.version;
      const { dependencies, devDependencies } = manifestIn(folder) ?? {};
      wanted ??= dependencies?.[name] ?? devDependencies?.[name];
      if (dirname3(folder) === folder || existsSync3(join5(folder, ".git")))
        break;
    }
    return wanted === undefined ? undefined : installed ?? wanted;
  };
}
function keepOriginals(paths) {
  const open = paths.filter((path) => !isCommitted(path));
  if (open.length === 0)
    return;
  const place = join5("node_modules/.cache/mochi", new Date().toISOString().replace(/[:.]/g, "-"));
  for (const path of open) {
    mkdirSync(dirname3(join5(place, path)), { recursive: true });
    copyFileSync(path, join5(place, path));
  }
  return place;
}
function earliest(library, commits) {
  const dates = commits.map((each) => ({ each, date: library.dateOf(each) }));
  return dates.sort((a, b) => a.date.localeCompare(b.date))[0]?.each;
}
function hasStrangers(folder, library, record) {
  if (record === undefined && !existsSync3(join5(folder, "tokens.css")))
    return false;
  const recorded = new Set(record !== undefined && library.has(record.commit) ? record.files : []);
  const theirs = library.filesAt(library.commit);
  return [...theirs].some(([name, id]) => {
    const mine = recorded.has(name) ? undefined : read(join5(folder, name));
    if (mine === undefined)
      return false;
    const text = library.read([id]).get(id) ?? "";
    return !isCopyOf(inlineStyles(mine), text) && beginningOf(mine, [text]) !== undefined;
  });
}
async function libraryFor({ from, commit, folder }) {
  const own = ownEdition();
  const fromGit = (wanted) => {
    console.log("Fetching mochi from GitHub…");
    return openLibrary(from ?? repository, wanted);
  };
  if (own === undefined || from !== undefined || commit !== undefined)
    return fromGit(commit);
  const record = recordIn(folder);
  if (record?.version !== undefined && isEarlier(own.version, record.version))
    throw new Refusal(`The parts here are of mochi ${record.version}, and this is ${own.version}. Run ${commandUnder(distTagOf(record.version), "npm", "update")}`);
  const isSame = record?.version === own.version;
  if (record?.version !== undefined && !isSame)
    console.log(`Fetching mochi ${record.version} from npm to compare…`);
  const library = libraryOf(own, record?.version === undefined || isSame ? undefined : await editionFromNpm(record.version));
  const isKnown = record === undefined || library.has(record.commit);
  return isKnown && !hasStrangers(folder, library, record) ? library : { ...fromGit(own.commit), version: own.version };
}
async function bring(wish) {
  const library = await libraryFor(wish);
  try {
    const ids = library.filesAt(library.commit);
    const texts = library.read(ids.values());
    const theirs = new Map([...ids].map(([name, id]) => [name, texts.get(id) ?? ""]));
    const items = itemsAt(library);
    const asked = itemsAsked(wish.asked, items);
    const askedFiles = asked.flatMap(({ files = [] }) => files.filter(({ target }) => target.startsWith("@ui/")).map(({ target }) => target.slice(4)));
    const plan = (folder) => {
      const record = recordIn(folder);
      const copies = copiesIn(folder, library, theirs, record);
      const places = new Map([...theirs].map(([name, text]) => [name, { theirs: text }]));
      for (const [name, { place }] of copies)
        places.set(name, place);
      const steps = planOf({
        places,
        asked: askedFiles,
        project: wish.project.flatMap(([path, text]) => dirname3(path) === join5(folder) && (copies.has(basename2(path)) || basename2(path) === pagesSheet) ? [] : [text]),
        name: nameOf(library)
      });
      return { folder, record, copies, steps };
    };
    let { folder, record, copies, steps } = plan(wish.folder);
    if (wish.otherFolder !== undefined && [...steps.values()].some((step) => step.kind === "keep" && step.why === "foreign"))
      ({ folder, record, copies, steps } = plan(wish.otherFolder));
    const screens = asked.flatMap(({ files = [] }) => files.filter(({ target }) => isScreenFile(target)).map(({ path, target }) => {
      const file = screenFileIn(wish.components ?? "components", target);
      const code = library.textAt(library.commit, path) ?? "";
      return {
        file,
        component: componentIn(code),
        isNew: !existsSync3(file),
        text: withPartsAt(code, file, folder)
      };
    }));
    const left = [...copies.values()].flatMap(({ left: each }) => each ?? []);
    const firstLeft = earliest(library, left);
    const since = record !== undefined && library.has(record.commit) ? record.commit : firstLeft === undefined ? undefined : `${firstLeft}^`;
    const stays = [...steps].flatMap(([name, step]) => step.kind === "remove" || step.kind === "keep" && (step.why === "foreign" || step.why === "gone") ? [] : [name]);
    const present = new Set([...copies.keys()].map((name) => name.replace(/\.\w+$/, "")));
    const changes = since === undefined ? [] : changesSince(library.textAt(library.commit, changesPage) ?? "", {
      date: library.dateOf(since),
      page: library.textAt(since, changesPage),
      subjects: library.subjectsTo(since)
    }, present);
    const kept = new Set(stays);
    const packages = packagesToAdd([...items.values()].flatMap((item) => item.files?.some(({ target }) => kept.has(target.slice(4))) === true || isScreen(item) && asked.includes(item) ? item.dependencies ?? [] : []), versionIn(wish.packages));
    const pagesStyles = wish.nextPages === true || record?.pagesStyles === true;
    const pagesPath = join5(folder, pagesSheet);
    let pages;
    if (pagesStyles) {
      const previousPages = read(pagesPath);
      const gathered = gatherPageStyles(folder, steps, (name) => copies.get(name)?.stored, previousPages);
      steps = gathered.steps;
      if (gathered.sheet !== previousPages)
        pages = gathered.sheet;
    }
    const written = {
      ...library.version === undefined ? {} : { version: library.version },
      commit: library.commit,
      files: stays.sort(),
      ...pagesStyles ? { pagesStyles } : {}
    };
    let originals;
    if (!wish.isTrial) {
      originals = keepOriginals([...steps].flatMap(([name, { kind }]) => kind === "merge" ? [join5(folder, name)] : []));
      for (const [name, step] of steps) {
        const path = join5(folder, name);
        if (step.kind === "remove")
          rmSync3(path);
        else if ("text" in step)
          write(path, step.text);
      }
      for (const { files = [] } of asked)
        for (const { path, target } of files)
          if (target.startsWith("~/") && !existsSync3(target.slice(2)))
            write(target.slice(2), library.textAt(library.commit, path) ?? "");
      for (const { file, text, isNew } of screens)
        if (isNew)
          write(file, text);
      if (pages !== undefined)
        write(pagesPath, pages);
      write(join5(folder, recordName), `${JSON.stringify(written, null, 2)}
`);
    }
    return {
      folder,
      version: library.version,
      commit: library.commit,
      date: library.date,
      since: since === undefined ? undefined : `${since.endsWith("^") ? "" : `${since.slice(0, 9)}, `}${library.dateOf(since)}`,
      steps,
      originals,
      changes,
      packages,
      screens,
      docs: asked.flatMap(({ docs }) => docs ?? []),
      pagesStyles,
      pagesStylesChanged: pages !== undefined
    };
  } finally {
    library.close();
  }
}
function reportOf({ folder, steps, screens, changes, since, originals }, isTrial) {
  const lines = [];
  const of = (kind) => [...steps].filter(([, step]) => step.kind === kind).map(([name]) => name);
  for (const [kind, words] of kinds) {
    const names = of(kind);
    if (names.length === 0)
      continue;
    lines.push(`  ${names.length} ${names.length === 1 ? "file" : "files"} ${words}${isTrial || names.length <= 6 ? `: ${names.join(", ")}` : ""}`);
  }
  const listPaths = (words, paths) => {
    if (paths.length > 0)
      lines.push(words, ...paths.map((each) => `    ${each}`));
  };
  const list = (words, names) => listPaths(words, names.map((each) => join5(folder, each)));
  const screensThat = (isNew) => screens.filter((each) => each.isNew === isNew).map(({ file }) => file);
  listPaths("  Screens added, yours from now on:", screensThat(true));
  listPaths("  Screens that are there already, left as they are:", screensThat(false));
  const merges = [...steps].flatMap(([name, step]) => step.kind === "merge" ? [{ name, conflicts: step.conflicts }] : []);
  const kept = (why) => [...steps].flatMap(([name, step]) => step.kind === "keep" && step.why === why ? [name] : []);
  list("  Changed by you, and the later version merged in:", merges.filter(({ conflicts }) => conflicts === 0).map(({ name }) => name));
  list("  Changed by you, nothing new in mochi, left as they are:", kept("changed"));
  list("  No longer in mochi and yours from now on:", kept("gone"));
  list("  Not from mochi, though it has a file of that name; left as they are:", kept("foreign"));
  const open = merges.filter(({ conflicts }) => conflicts > 0);
  if (open.length > 0)
    lines.push(`  NOT MERGED. ${isTrial ? "These would hold" : "These hold"} your lines and those of mochi between <<<<<<< and >>>>>>>, to decide by hand:`, ...open.map(({ name, conflicts }) => `    ${join5(folder, name)}  ${conflicts} ${conflicts === 1 ? "place" : "places"}`));
  if (originals !== undefined)
    lines.push(`  Your files as they were before the merge: ${originals}`);
  if (changes.length > 0)
    lines.push("", `Look at these in your own code; they changed since ${since}:`, ...changes.map(({ parts, text }) => `  - ${parts.join(", ")}: ${text}`));
  return lines;
}
var recordName = "mochi.json", changesPage = "skill/references/changes.md", read = (path) => existsSync3(path) ? readFileSync2(path, "utf8").replaceAll(`\r
`, `
`) : undefined, isScreen = ({ type }) => type === "registry:block", manifestIn = (folder) => {
  const path = join5(folder, "package.json");
  return existsSync3(path) ? JSON.parse(readFileSync2(path, "utf8")) : undefined;
}, isCommitted = (path) => {
  const { status, stdout } = spawnSync2("git", ["status", "--porcelain", path], {
    encoding: "utf8"
  });
  return status === 0 && stdout.trim() === "";
}, nameOf = ({
  version,
  commit
}) => `mochi ${version ?? commit.slice(0, 9)}`, kinds;
var init_install = __esm(async () => {
  init_command();
  init_library();
  init_packaged();
  init_update();
  init_pages_styles();
  init_screens();
  await init_known_names();
  kinds = [
    ["add", "added"],
    ["replace", "brought up to date"],
    ["remove", "removed, no longer used"]
  ];
});

// registry/setup/loose-rules.ts
function rulesOf(css) {
  const text = withoutComments(css, true);
  const rules = [];
  let depth = 0;
  let start = 0;
  let opened = 0;
  for (let at = 0;at < text.length; at++) {
    const char = text[at];
    if (char === "{" && depth++ === 0)
      opened = at;
    else if (char === ";" && depth === 0)
      start = at + 1;
    else if (char === "}" && --depth === 0) {
      const from = start + text.slice(start).search(/\S/);
      rules.push({
        from,
        to: at + 1,
        selectors: text.slice(from, opened).split(",").map((each) => each.trim()),
        body: text.slice(opened + 1, at)
      });
      start = at + 1;
    }
  }
  return rules;
}
function layered(css, isMeant) {
  return rulesOf(css).filter(isMeant).reduceRight((text, { from, to }) => {
    const rule = text.slice(from, to).replace(/^(?=.)/gm, "  ");
    return `${text.slice(0, from)}@layer base {
${rule}
}${text.slice(to)}`;
  }, css);
}
var everything, withLayeredReset = (css) => layered(css, ({ selectors, body }) => selectors.every((each) => everything.test(each)) && /[\w-]+\s*:/.test(body.replace(/box-sizing\s*:[^;]*/g, ""))), inParts, looseElements = (css) => [
  ...new Set(rulesOf(css).flatMap(({ selectors }) => selectors.filter((each) => inParts.test(each))))
], withLayeredElements = (css) => layered(css, ({ selectors, body }) => selectors.every((each) => inParts.test(each)) && !body.includes("!important"));
var init_loose_rules = __esm(() => {
  init_source_rules();
  everything = /^\*?(?:::?(?:before|after))?$/;
  inParts = /^(?:h[1-6]|p|a|ul|ol|li|dl|dt|dd|button|input|textarea|select|label|fieldset|legend|table|th|td|tr|img|svg|code|pre|kbd|small|strong)(?::[\w-]+)*$/;
});

// registry/setup/project.ts
import { readdirSync, readFileSync as readFileSync3, statSync } from "node:fs";
import { dirname as dirname4, join as join6 } from "node:path";
import { createInterface } from "node:readline/promises";
function filesNamedIn(page, tag, name) {
  return [
    ...read2(page).replace(/<!--[\s\S]*?-->/g, "").matchAll(tag)
  ].map(([source]) => attribute(source, name)?.split(/[?#]/, 1)[0]).flatMap((address) => address === undefined || /^(?:[a-z][\w+.-]*:|\/\/)/i.test(address) ? [] : [join6(dirname4(page), address.replace(/^\//, ""))]).filter(isFile);
}
function layoutsOfNext() {
  const apps = ["src/app", "app"];
  const direct = scriptsAt(apps.map((app) => join6(app, "layout")));
  return direct.length > 0 ? direct : scriptsAt(apps.flatMap(foldersIn).map((each) => join6(each, "layout")));
}
function entriesOf(isNext) {
  if (isNext)
    return [...layoutsOfNext(), ...scriptsAt(["src/pages/_app", "pages/_app"])];
  const started = pages().flatMap((page) => filesNamedIn(page, /<script\b[^>]*type=["']?module[^>]*>/gi, "src").filter((path) => /\.[cm]?[jt]sx?$/.test(path)));
  return started.length > 0 ? unique(started) : scriptsAt([
    "app/root",
    "src/root",
    "src/routes/__root",
    "src/main",
    "src/index"
  ]).slice(0, 1);
}
function sheetsOf(entry) {
  const imported = entry === undefined ? [] : [
    ...read2(entry).matchAll(/^[ \t]*import\s*["']([^"']+\.css)["']/gm)
  ].flatMap(([, path = ""]) => path.startsWith(".") ? [join6(dirname4(entry), path)] : /^[@~]\//.test(path) ? [join6("src", path.slice(2)), path.slice(2)] : []);
  return unique([
    ...imported,
    ...pages().flatMap((page) => filesNamedIn(page, /<link\b[^>]*rel=["']?stylesheet[^>]*>/gi, "href"))
  ]).filter((path) => isFile(path) && !path.endsWith(".module.css"));
}
async function chosenFrom(question, paths) {
  const io = createInterface({ input: process.stdin, output: process.stderr });
  const leaving = new AbortController;
  io.once("close", () => leaving.abort());
  console.error([question, ...paths.map((path, at) => `  ${at + 1}. ${path}`)].join(`
`));
  try {
    for (;; ) {
      const answer = await io.question(`1-${paths.length}: `, {
        signal: leaving.signal
      });
      const path = paths[Number(answer) - 1];
      if (path !== undefined)
        return path;
    }
  } catch {
    throw new Refusal("Stopped; nothing was changed.");
  } finally {
    io.close();
  }
}
async function theOne(paths, options, canAsk) {
  if (paths.length < 2)
    return paths[0];
  if (canAsk)
    return chosenFrom(options.question, paths);
  throw new Refusal(`${options.question} There are ${paths.join(" and ")}. Name one with ${options.flag}.`);
}
function named(path, end, flag) {
  if (isFile(path) && end.test(path))
    return join6(path);
  throw new Refusal(isFile(path) ? `${path} is not a file ${flag} can take.` : `${path}, given with ${flag}, is not there.`);
}
async function wiringOf(given, project, canAsk) {
  const isNext = "next" in project.packages;
  const entry = given.entry === undefined ? await theOne(entriesOf(isNext), { question: "Which file does the app start with?", flag: "--entry" }, canAsk) : named(given.entry, /\.[cm]?[jt]sx?$/, "--entry");
  const linked = sheetsOf(entry);
  const close = [project.configuredCss ?? "", ...linked].filter(isFile);
  const near = unique(close.map((path) => join6(path))).filter(startsTailwind);
  const sheet = given.css === undefined ? await theOne(near.length > 0 || !("tailwindcss" in project.packages) ? near.slice(0, 1) : [...project.allSheets()].filter(startsTailwind), { question: "Which sheet with Tailwind is it?", flag: "--css" }, canAsk) : named(given.css, /(?<!\.module)\.css$/, "--css");
  return {
    entry,
    sheet,
    hasTailwind: sheet !== undefined && startsTailwind(sheet),
    linked,
    isPagesRouter: isNext && (entry === undefined ? foldersIn(".").includes("pages") || foldersIn("src").includes("src/pages") : /(?:^|[\\/])_app\.\w+$/.test(entry))
  };
}
var read2 = (path) => readFileSync3(path, "utf8"), isFile = (path) => statSync(path, { throwIfNoEntry: false })?.isFile() === true, foldersIn = (path) => statSync(path, { throwIfNoEntry: false })?.isDirectory() === true ? readdirSync(path, { withFileTypes: true }).flatMap((each) => each.isDirectory() ? [join6(path, each.name)] : []) : [], scriptsAt = (paths) => paths.flatMap((path) => [".tsx", ".jsx", ".ts", ".js"].map((end) => path + end).filter(isFile)), unique = (paths) => [...new Set(paths)], attribute = (tag, name) => new RegExp(`\\s${name}\\s*=\\s*["']?([^"'\\s>]+)`, "i").exec(tag)?.[1], pages = () => ["index.html", "src/index.html"].filter(isFile), startsTailwind = (path) => /@import\s+(?:url\(\s*)?["']tailwindcss(?:["']|\/)/.test(read2(path).replace(/\/\*[\s\S]*?\*\//g, ""));
var init_project = __esm(() => {
  init_library();
});

// registry/setup/name-rules.ts
function closingOf(text, from) {
  let depth = 0;
  let quote = "";
  for (let at = from;at < text.length; at++) {
    const char = text[at] ?? "";
    if (quote !== "") {
      if (char === "\\")
        at++;
      else if (char === quote)
        quote = "";
    } else if (/["'`]/.test(char))
      quote = char;
    else if (/[({[]/.test(char))
      depth++;
    else if (/[)}\]]/.test(char) && --depth === 0)
      return at;
  }
  return text.length;
}
function classListsOf(code) {
  return [
    ...code.matchAll(/\b(?:className|class)=(?=["'{])|\b(?:cn|clsx|cva|classes|twMerge|cx)(?=\()/g)
  ].flatMap(({ index, 0: name }) => {
    const from = index + name.length;
    const opening = code[from] ?? "";
    const to = /["']/.test(opening) ? code.indexOf(opening, from + 1) : closingOf(code, from);
    return to < from ? [] : [{ text: code.slice(from, to + 1), at: from }];
  });
}
function classProblems(source, names) {
  const isOurs = source.part !== undefined;
  const places = source.isSheet ? [] : isOurs ? [{ text: source.text, at: 0 }] : [
    ...classListsOf(source.text),
    ...[
      ...source.text.matchAll(/\b(?:querySelector(?:All)?|closest|matches)\(\s*(["'`])[^"'`]*\1/g)
    ].map(({ 0: text, index }) => ({ text, at: index }))
  ];
  const known = isOurs ? names.classes : names.handles;
  const found = new Map;
  for (const { text, at } of places)
    for (const { 0: name, index } of text.matchAll(className)) {
      const isBegun = text.startsWith("${", index + name.length);
      if (isBegun ? startsOne(name, known) : known.has(name))
        continue;
      const isLater = names.today.has(name);
      const near = isLater ? undefined : nearest(name, known);
      found.set(at + index, {
        path: source.path,
        line: lineAt(source.text, at + index),
        rule: "class",
        isUnsure: near === undefined && !(isLater && !isOurs),
        found: `${name}${isBegun ? "…" : ""} is in no sheet`,
        instead: isLater ? `${olderCopy}, or a part that is not here` : near ?? "a class of the part, or one of your own without the prefix ui-"
      });
    }
  return [...found.values()];
}
function tokenProblems(source, names) {
  return [
    ...source.text.matchAll(/(?:var\(\s*|-\()(--[a-z][\w-]*)(\$\{)?(?=\s*([,)]?))/g)
  ].flatMap(({ 1: name = "", 2: goesOn, 3: next, index }) => {
    if (goesOn !== undefined || name.endsWith("-") || isSetElsewhere(name))
      return [];
    const later = names.tokens.has(name) ? undefined : newNameOf(name);
    if (names.tokens.has(name) || next === "," && later === undefined)
      return [];
    if (source.part === undefined && !families.test(name))
      return [];
    const isLater = later === undefined && names.today.has(name);
    const near = isLater ? olderCopy : later ?? nearest(name, names.ofMochi);
    return [
      {
        path: source.path,
        line: lineAt(source.text, index),
        rule: "token",
        isUnsure: near === undefined,
        found: `${name} is defined nowhere`,
        instead: near === undefined ? "a name of tokens.css" : `${near}${later === undefined ? "" : renameHint}`
      }
    ];
  });
}
function utilityProblems(source, names) {
  if (source.isSheet || source.part !== undefined)
    return [];
  return classListsOf(source.text).flatMap((list) => [
    ...list.text.matchAll(/(?<=["'`\s])[a-z][^\s"'`{}$]*(?=["'`\s])/g)
  ].flatMap(({ 0: written, index }) => {
    const word = written.replace(/^.*:(?![^[(]*[\])])/, "").replace(/^!|!$|\/[\w.[\]%]+$/g, "");
    for (const [shape, spaces] of utilityFamilies) {
      const [, kind = "", value = ""] = shape.exec(word) ?? [];
      if (value === "" || ofTailwind.test(value))
        continue;
      if (spaces.some((each) => names.tokens.has(each + value)))
        return [];
      if (names.classes.has(word))
        return [];
      const wanted = spaces.slice(0, kind === "text" ? 2 : kind === "shadow" ? 3 : 1);
      const later = wanted.map((each) => newNameOf(each + value)?.slice(each.length)).find((each) => each !== undefined);
      const isLater = later === undefined && wanted.some((each) => names.today.has(each + value));
      const near = later ?? nearest(value, wanted.flatMap((each) => [...names.tokens].flatMap((token) => token.startsWith(each) ? token.slice(each.length) : [])));
      if (near === undefined && !isLater)
        return [];
      return [
        {
          path: source.path,
          line: lineAt(source.text, list.at + index),
          rule: "utility",
          found: `${word} names no token`,
          instead: isLater ? olderCopy : `${kind}-${near}`
        }
      ];
    }
    return [];
  }));
}
function dataProblems(source, names) {
  const said = [];
  const judge = (name, value, at) => {
    const known = names.values.get(name);
    if (known === undefined || known.size === 0 || known.has(value))
      return;
    if (/^(?:true|false|\d+)$/.test(value))
      return;
    said.push({
      path: source.path,
      line: lineAt(source.text, at),
      rule: "value",
      found: `${name}="${value}" is known to no part`,
      instead: valueInstead(value, known)
    });
  };
  if (source.isSheet)
    for (const { 0: compound, index } of source.text.matchAll(/\.ui-[\w-]+(?:[.:][\w-]+|\[[^\]]*\])+/g))
      for (const {
        1: name = "",
        2: value = "",
        index: at
      } of compound.matchAll(/\[(data-[\w-]+)=["']?([\w-]+)["']?\]/g))
        judge(name, value, index + at);
  else
    for (const { 0: tag, index } of source.text.matchAll(/<[a-z]\w*\s(?:[^<>"{}]|"[^"]*"|\{[^{}]*\})*>/g)) {
      if (!/class(?:Name)?="(?:[^"]* )?ui-/.test(tag))
        continue;
      for (const { 1: name = "", 2: value = "", index: at } of tag.matchAll(/\s(data-[\w-]+)="([\w-]+)"/g))
        judge(name, value, index + at);
    }
  return said;
}
function variantsOf(sources) {
  const code = sources.filter((each) => !each.isSheet && each.part);
  const aliases = new Map;
  const twice = new Set;
  for (const { text } of code)
    for (const [, name = "", type = ""] of text.matchAll(/\btype (\w+)\s*=\s*([^;{}()<>]+);/g)) {
      if (aliases.has(name))
        twice.add(name);
      aliases.set(name, type);
    }
  for (const each of twice)
    aliases.delete(each);
  const variants = new Map;
  for (const { text, part = "" } of code)
    for (const { 1: name = "", index } of text.matchAll(/\binterface (\w+)Props\b[^{]*\{/g)) {
      if (!new RegExp(`function ${name}(?:<[^(]*>)?\\(`).test(text))
        continue;
      const from = text.indexOf("{", index);
      const body = text.slice(from + 1, closingOf(text, from));
      const props = new Map;
      for (const [, prop = "", type = ""] of body.matchAll(/(?:^|\n) {2}readonly (\w+)\??:\s*([^;{}()]+);/g)) {
        const union = unionOf(type, aliases);
        if (union !== undefined && union.length > 0)
          props.set(prop, new Set(union));
      }
      variants.set(`${part}/${name}`, props);
    }
  return variants;
}
function* wordsOf(code, from) {
  let at = from;
  while (at < code.length) {
    const rest = code.slice(at, at + 200);
    const word = /^\s*([\w-]+)=(?:"([^"]*)"|\{\s*"([^"]*)"\s*\})/.exec(rest);
    if (word !== null) {
      yield { name: word[1] ?? "", value: word[2] ?? word[3] ?? "", at };
      at += word[0].length;
    } else if (/[>]/.test(rest[0] ?? ""))
      return;
    else if (/[{"'`]/.test(rest[0] ?? "")) {
      const end = /[{]/.test(rest[0] ?? "") ? closingOf(code, at) : code.indexOf(rest[0] ?? "", at + 1);
      if (end < at)
        return;
      at = end + 1;
    } else
      at++;
  }
}
function variantProblems(source, variants, isPart) {
  if (source.isSheet)
    return [];
  const problems = [];
  for (const [, clause = "", specifier = ""] of source.text.matchAll(/import\s+\{([^}]*)\}\s*from\s*["']([^"']+)["']/g)) {
    if (!isPart(specifier, source.path))
      continue;
    const part = specifier.replace(/^.*\//, "");
    for (const each of clause.split(",")) {
      const [name = "", own = name] = each.trim().split(/\s+as\s+/);
      const props = variants.get(`${part}/${name}`);
      if (props === undefined || props.size === 0)
        continue;
      for (const { 0: tag, index } of source.text.matchAll(new RegExp(`<${own}(?=[\\s/>])`, "g")))
        for (const { name: prop, value, at } of wordsOf(source.text, index + tag.length)) {
          const known = props.get(prop);
          if (known === undefined || known.has(value))
            continue;
          problems.push({
            path: source.path,
            line: lineAt(source.text, at + 1),
            rule: "variant",
            found: `<${own} ${prop}="${value}">`,
            instead: [...known].map((word) => `"${word}"`).join(", ")
          });
        }
    }
  }
  return problems;
}
function nameProblems(sources, names, isPart) {
  const variants = variantsOf(sources);
  return sources.flatMap((source) => [
    ...classProblems(source, names),
    ...tokenProblems(source, names),
    ...utilityProblems(source, names),
    ...dataProblems(source, names),
    ...variantProblems(source, variants, isPart)
  ]);
}
var olderCopy = "this copy is older than the name; `update` of the setup brings it", renameHint = "; `rename` of the setup changes all old names", className, startsOne = (begun, known) => {
  for (const each of known)
    if (each.startsWith(begun))
      return true;
  return false;
}, families, colours = "bg|text|border(?:-[xytrblse])?|ring|fill|stroke|from|via|to|outline|shadow|decoration|accent|caret|divide", utilityFamilies, ofTailwind, valueInstead = (value, known) => {
  const near = nearest(value, known);
  return near === undefined ? "a value the part writes itself" : `"${near}"`;
}, unionOf = (type, aliases, depth = 0) => {
  if (depth > 4)
    return;
  const members = type.split("|").map((each) => each.trim()).filter((each) => each !== "" && each !== "undefined");
  const found = members.map((each) => {
    const [, text] = /^"([^"]*)"$/.exec(each) ?? [];
    if (text !== undefined)
      return [text];
    const alias = aliases.get(each);
    return alias === undefined ? undefined : unionOf(alias, aliases, depth + 1);
  });
  return found.some((each) => each === undefined) ? undefined : found.flatMap((each) => each ?? []);
};
var init_name_rules = __esm(async () => {
  await init_known_names();
  className = /(?<![\w/@#-])ui-[a-z][\w-]*/g;
  families = /^--(?:color|text|leading|radius|surface-radius|shadow|duration|ease|spring|space|layer|width-dialog|squircle|control|group-gap|fade|glow|menu-gap|size-sign)(?:-|$)/;
  utilityFamilies = [
    [
      new RegExp(`^(${colours})-([a-z][\\w-]*)$`),
      ["--color-", "--text-", "--shadow-"]
    ],
    [
      /^(rounded(?:-(?:[trblse]|[se]{2}|[tb][lr]))?)-([a-z][\w-]*)$/,
      ["--radius-"]
    ],
    [/^(duration)-([a-z][\w-]*)$/, ["--transition-duration-", "--duration-"]],
    [/^(ease)-([a-z][\w-]*)$/, ["--ease-"]],
    [/^(z)-([a-z][\w-]*)$/, ["--z-index-", "--layer-"]]
  ];
  ofTailwind = /^(?:left|right|center|justify|start|end|wrap|nowrap|balance|pretty|ellipsis|clip|base|current|transparent|inherit|white|black|fixed|local|scroll|origin|cover|contain|none|auto|solid|dashed|dotted|double|hidden|collapse|separate|linear|initial|full|inner|xs|sm|md|lg|xl|\d?xl|[tblrxyse]|[a-z]+-\d{2,3})$/;
});

// registry/setup/inside-rules.ts
function insideProblems(source, names) {
  if (isShared(source.part))
    return [];
  const homeOf = (name) => names.homes.get(blockOf(name));
  const isForeign = (name) => {
    const home = homeOf(name);
    return isInside(name) && home !== undefined && home !== source.part;
  };
  const isOwn = (name) => !name.startsWith("ui-") || homeOf(name) === undefined || homeOf(name) === source.part;
  const problem = (name, at, verb) => ({
    path: source.path,
    line: lineAt(source.text, at),
    rule: "inside",
    found: `${name} ${verb} ${homeOf(name)}`,
    instead: `className on that piece, or a prop or a token of ${homeOf(name)}`
  });
  if (source.isSheet)
    return blocksOf(source.text).flatMap(({ selector, at, declarations }) => selector.startsWith("@") || declarations.length === 0 ? [] : [
      ...new Set(paintedBy(selector).flatMap((classes) => classes.some(isOwn) ? [] : classes.filter(isForeign)))
    ].map((name) => problem(name, at, "is painted, an inside of")));
  const brings = new Set([...source.text.matchAll(/import\s*["']\.\/([\w-]+)\.css["']/g)].map(([, name = ""]) => name));
  const lists = source.part === undefined ? classListsOf(source.text) : [{ text: source.text, at: 0 }];
  const said = new Map;
  for (const list of lists)
    for (const { 0: name, index } of list.text.matchAll(/(?<![\w./@#-])ui-[a-z][\w-]*/g))
      if (isForeign(name) && !brings.has(homeOf(name) ?? "") && !said.has(name))
        said.set(name, problem(name, list.at + index, "is written, an inside of"));
  return [...said.values()];
}
var offered, splitAt = (selector, mark) => {
  const pieces = [""];
  let depth = 0;
  for (const char of selector) {
    if (/[([]/.test(char))
      depth++;
    if (/[)\]]/.test(char))
      depth--;
    if (depth === 0 && mark.test(char))
      pieces.push("");
    else
      pieces[pieces.length - 1] += char;
  }
  return pieces.map((each) => each.trim()).filter(Boolean);
}, withoutAsides = (selector) => {
  const at = selector.search(/:(?:has|not)\(/);
  if (at === -1)
    return selector;
  let depth = 0;
  let end = selector.indexOf("(", at);
  do {
    if (selector[end] === "(")
      depth++;
    if (selector[end] === ")")
      depth--;
    end++;
  } while (depth > 0 && end < selector.length);
  return withoutAsides(`${selector.slice(0, at)}${/^$|[\s>+~,(]$/.test(selector.slice(0, at)) ? "*" : ""}${selector.slice(end)}`);
}, paintedBy = (selector) => splitAt(withoutAsides(selector), /,/).flatMap((each) => {
  const last = splitAt(each, /[\s>+~]/).at(-1) ?? "";
  const inner = /:(?:is|where)\(/.test(last) ? [...last.matchAll(/:(?:is|where)\(((?:[^()]|\([^()]*\))*)\)/g)].flatMap(([, list = ""]) => paintedBy(list)) : [];
  const own = last.replace(/:(?:is|where)\((?:[^()]|\([^()]*\))*\)/g, "");
  return [
    [...own.matchAll(/\.([\w-]+)/g)].map(([, name = ""]) => name),
    ...inner
  ];
}), isInside = (name) => name.includes("__") && !offered.has(name);
var init_inside_rules = __esm(async () => {
  init_source_rules();
  await __promiseAll([
    init_known_names(),
    init_name_rules()
  ]);
  offered = new Set([
    "ui-collapsible__content",
    "ui-accordion__content",
    "ui-scroll-area__viewport"
  ]);
});

// tooling/aside-texts.ts
function asideTexts() {
  const allowed = 1.25;
  const almost = 6;
  const found = new Set;
  const range = document.createRange();
  for (const box of document.querySelectorAll("button, [role='button'], .ui-badge, .ui-chip")) {
    if (box.closest("[data-mochi-ok]") !== null)
      continue;
    if (!box.checkVisibility({ opacityProperty: true }))
      continue;
    if (box.querySelector("svg, img, canvas, input, .ui-spoken, .ui-text-morph"))
      continue;
    const elements = [box, ...box.querySelectorAll("*")];
    const isDrawnOn = elements.some((each) => ["::before", "::after"].some((pseudo) => {
      const { content, position } = getComputedStyle(each, pseudo);
      return !/^(?:none|normal)$/.test(content) && position !== "absolute";
    }));
    if (isDrawnOn)
      continue;
    const texts = elements.flatMap((each) => [...each.childNodes].filter((node) => node.nodeType === Node.TEXT_NODE && node.nodeValue?.trim() !== ""));
    const [text] = texts;
    if (text === undefined || texts.length !== 1)
      continue;
    range.selectNodeContents(text);
    const lines = [...range.getClientRects()].filter(({ width }) => width > 0);
    const [line] = lines;
    if (line === undefined || lines.length !== 1)
      continue;
    const edge = box.getBoundingClientRect();
    if (line.width > edge.width)
      continue;
    const style = getComputedStyle(box);
    const isMeant = /flex$/.test(style.display) ? style.justifyContent === "center" : style.textAlign === "center";
    const px = (value) => Number.parseFloat(value);
    const isFull = line.left - edge.left - px(style.paddingLeft) < 2 && edge.right - line.right - px(style.paddingRight) < 2;
    if (!isMeant && !isFull)
      continue;
    const off = (line.left + line.right - edge.left - edge.right) / 2;
    if (Math.abs(off) > allowed && Math.abs(off) < almost)
      found.add(`${box.classList[0] === undefined ? box.localName : `.${box.classList[0]}`}: "${text.nodeValue?.trim().slice(0, 24)}" stands ${Math.abs(off).toFixed(1)} px ${off < 0 ? "left" : "right"} of its middle`);
  }
  return [...found];
}

// tooling/bare-signs.ts
function bareSigns() {
  const least = 0.75;
  const most = 2.3;
  const menus = "[role='menu'], [role='listbox'], [role='menubar'], [role='toolbar'], [role='tablist']";
  const isClear = (colour) => /^(?:transparent|.*[,/] ?0\))$/.test(colour);
  const nameOf = (element) => element.classList[0] === undefined ? element.localName : `.${element.classList[0]}`;
  const linesOf = (box) => {
    const walker = document.createTreeWalker(box, NodeFilter.SHOW_TEXT);
    const range = document.createRange();
    const lines = [];
    while (walker.nextNode()) {
      const parent = walker.currentNode.parentElement;
      if (parent === null || walker.currentNode.nodeValue?.trim() === "")
        continue;
      if (parent.closest(".ui-spoken") !== null || !parent.checkVisibility({ opacityProperty: true }))
        continue;
      const size = Number.parseFloat(getComputedStyle(parent).fontSize);
      range.selectNodeContents(walker.currentNode);
      for (const { top, bottom, width } of range.getClientRects()) {
        if (width < 2)
          continue;
        const same = lines.find((line) => top < line.bottom - 4 && bottom > line.top + 4);
        if (same === undefined)
          lines.push({ top, bottom, size, parent });
        else {
          same.top = Math.min(same.top, top);
          same.bottom = Math.max(same.bottom, bottom);
          same.size = Math.max(same.size, size);
        }
      }
    }
    return lines;
  };
  const moving = document.getAnimations().flatMap(({ effect, playState }) => playState === "running" && effect instanceof KeyframeEffect && effect.getComputedTiming().endTime !== Infinity && effect.getKeyframes().some((frame) => ["transform", "scale", "rotate", "translate"].some((property) => property in frame)) ? [effect.target] : []);
  const found = new Set;
  for (const icon of document.querySelectorAll("svg.ui-icon")) {
    if (icon.closest(`${menus}, [data-mochi-ok]`) !== null)
      continue;
    if (!icon.checkVisibility({ opacityProperty: true }))
      continue;
    if (moving.some((element) => element?.contains(icon)))
      continue;
    const row = icon.parentElement;
    const words = icon.nextElementSibling;
    if (row === null || words === null)
      continue;
    if (!/flex$/.test(getComputedStyle(row).display))
      continue;
    const box = icon.getBoundingClientRect();
    if (words.getBoundingClientRect().left < box.right)
      continue;
    const lines = linesOf(words);
    const [first] = lines;
    if (first === undefined || box.height === 0)
      continue;
    const isBare = isClear(getComputedStyle(icon).backgroundColor);
    const about = `${nameOf(row)} "${words.textContent?.trim().slice(0, 24)}"`;
    if (lines.length === 1) {
      const share = box.height / first.size;
      if (isBare && (share < least || share > most))
        found.add(`${about}: an icon of ${box.height.toFixed(0)} px beside letters of ${first.size.toFixed(0)} px`);
      continue;
    }
    if (new Set(lines.map(({ parent }) => parent)).size < 2)
      continue;
    const middle = (Math.min(...lines.map(({ top }) => top)) + Math.max(...lines.map(({ bottom }) => bottom))) / 2;
    const isWhole = Math.abs((box.top + box.bottom) / 2 - middle) < 3;
    if (isBare && isWhole && icon.closest("li, [role='listitem']") !== null)
      found.add(`${about}: a bare icon beside ${lines.length} lines; in a list of things it takes sign`);
  }
  return [...found];
}

// tooling/clipped-texts.ts
async function clippedTexts() {
  const slack = 1;
  const highest = 72;
  const labels = "button, a, label, summary, th, [role='button'], [role='tab'], [role='radio'], [role='option'], [role='menuitem'], .ui-badge, .ui-chip";
  const nameOf = (element) => element.classList[0] === undefined ? element.localName : `.${element.classList[0]}`;
  const look = () => {
    const found = new Set;
    const range = document.createRange();
    for (const label of document.querySelectorAll(labels)) {
      if (label.closest("[data-mochi-ok]") !== null)
        continue;
      if (label.closest("[data-collapsed]") !== null)
        continue;
      if (label.getBoundingClientRect().height > highest)
        continue;
      const texts = document.createTreeWalker(label, NodeFilter.SHOW_TEXT);
      while (texts.nextNode()) {
        const text = texts.currentNode.nodeValue?.trim() ?? "";
        const parent = texts.currentNode.parentElement;
        if (text === "" || parent === null)
          continue;
        if (parent.closest(".ui-spoken, .ui-text-morph") !== null || !parent.checkVisibility({
          opacityProperty: true,
          visibilityProperty: true
        }))
          continue;
        let clip = parent;
        while (clip !== label && clip !== null && getComputedStyle(clip).overflowX === "visible")
          clip = clip.parentElement;
        if (clip === null)
          continue;
        const { overflowX, textOverflow } = getComputedStyle(clip);
        if (!/^(?:hidden|clip)$/.test(overflowX) || textOverflow === "ellipsis")
          continue;
        const edge = clip.getBoundingClientRect();
        range.selectNodeContents(texts.currentNode);
        const { left, right, width } = range.getBoundingClientRect();
        if (edge.width < 4 || width === 0)
          continue;
        if (left < edge.left - slack || right > edge.right + slack)
          found.add(`${nameOf(label)}: "${text.slice(0, 30)}" is cut off`);
      }
    }
    const page = document.scrollingElement;
    const room = document.documentElement.clientWidth;
    if (page !== null && page.scrollWidth > room + 1) {
      const canScroll = [document.documentElement, document.body].every((each) => !/hidden|clip/.test(getComputedStyle(each).overflowX));
      const widest = [...document.querySelectorAll("body *")].filter((each) => each.closest("[data-mochi-ok]") === null).map((each) => [each, each.getBoundingClientRect().right]).filter(([, right]) => right > room + 1).sort((a, b) => b[1] - a[1])[0];
      if (canScroll && widest !== undefined)
        found.add(`${nameOf(widest[0])} makes the page ${(widest[1] - room).toFixed(0)} px wider than the window`);
    }
    return found;
  };
  const first = look();
  if (first.size === 0)
    return [];
  await new Promise((done) => setTimeout(done, 400));
  const second = look();
  return [...first].filter((each) => second.has(each));
}

// tooling/crossing-words.ts
function crossingWords(others = "") {
  const boxes = `button, .ui-badge, .ui-chip, .ui-stat-tile, .ui-agent-field${others && `, ${others}`}`;
  const seen = { opacityProperty: true, visibilityProperty: true };
  const isCut = (from, box) => {
    for (let each = from;each; each = each.parentElement) {
      if (getComputedStyle(each).overflowX !== "visible")
        return true;
      if (each === box)
        return false;
    }
    return false;
  };
  const crossing = new Set;
  const range = document.createRange();
  for (const box of document.querySelectorAll(boxes)) {
    const edge = box.getBoundingClientRect();
    if (edge.width === 0 || box.closest("[data-mochi-ok]") !== null)
      continue;
    const words = document.createTreeWalker(box, NodeFilter.SHOW_TEXT);
    while (words.nextNode()) {
      const text = words.currentNode;
      const parent = text.parentElement;
      if (!parent || !text.textContent?.trim())
        continue;
      range.selectNodeContents(text);
      const { left, right } = range.getBoundingClientRect();
      if (left >= edge.left - 1 && right <= edge.right + 1)
        continue;
      if (parent.closest(".ui-spoken") || !parent.checkVisibility(seen))
        continue;
      if (isCut(parent, box))
        continue;
      crossing.add(`“${text.textContent.trim().slice(0, 30)}” passes over the edge of .${box.classList[0] ?? box.localName}`);
    }
  }
  return [...crossing];
}

// tooling/ink-centre.ts
function offCentre(sample) {
  const allowed = 0.75;
  const pen = document.createElement("canvas").getContext("2d");
  if (pen === null)
    return [];
  const shownTexts = (lines) => {
    const room = lines.getBoundingClientRect();
    const walker = document.createTreeWalker(lines, NodeFilter.SHOW_TEXT);
    const found = [];
    while (walker.nextNode()) {
      const parent = walker.currentNode.parentElement;
      if (parent === null || parent.closest(".ui-spoken") !== null)
        continue;
      if (getComputedStyle(parent).position === "fixed")
        continue;
      const range = document.createRange();
      range.selectNodeContents(walker.currentNode);
      const boxes = [...range.getClientRects()].filter(({ width, top }) => width > 0 && top < room.bottom);
      if (boxes.length > 0)
        found.push({ parent, boxes });
    }
    return found;
  };
  const measured = (parent) => {
    const { fontWeight, fontSize, fontFamily } = getComputedStyle(parent);
    pen.font = `${fontWeight} ${fontSize} ${fontFamily}`;
    return pen.measureText(sample);
  };
  return [...document.querySelectorAll(".ui-ink-box")].flatMap((lines) => {
    if (lines.closest("[data-mochi-ok]") !== null)
      return [];
    const sign = lines.previousElementSibling;
    const mark = sign?.getBoundingClientRect();
    const texts = shownTexts(lines);
    const first = texts[0];
    const onFirst = sign?.matches(".ui-line-sign") === true;
    const last = onFirst ? first : texts.at(-1);
    const top = first?.boxes[0]?.top;
    const bottom = last?.boxes.at(onFirst ? 0 : -1)?.bottom;
    if (!onFirst && last && !lines.lastElementChild?.contains(last.parent))
      return [];
    if (!mark?.height || !first || !last || !top || !bottom)
      return [];
    if (top >= mark.bottom)
      return [];
    const over = measured(first.parent);
    const inkTop = top + over.fontBoundingBoxAscent - over.actualBoundingBoxAscent;
    const under = measured(last.parent);
    const inkBottom = bottom - under.fontBoundingBoxDescent + under.actualBoundingBoxDescent;
    const begins = !onFirst && sign !== null && getComputedStyle(sign).alignSelf.endsWith("start") && inkBottom - inkTop > mark.height;
    const off = begins ? inkTop - mark.top : (inkTop + inkBottom - mark.top - mark.bottom) / 2;
    const place = `${begins ? "top" : "middle"} of its ${onFirst ? "sign" : "mark"}`;
    return Math.abs(off) > allowed ? [`${lines.textContent}: ${off.toFixed(2)} px off the ${place}`] : [];
  });
}

// tooling/parallel-corners.ts
function unparallelCorners(isAnyButton) {
  const allowed = 2.5;
  const near = 8;
  const nearInCard = 12;
  const inCard = ":is(.ui-button, .ui-icon-button, .ui-field-box)";
  const growing = ".ui-agent-field";
  const own = ".ui-press, .ui-touch, .ui-holder, .ui-badge, .ui-selection-indicator";
  const pieces = `:is(${own}${isAnyButton ? ", button, [role='button']" : ""}):not([role='radio'], [role='checkbox'], [role='switch'])`;
  const corners = [
    ["left", "top", "borderTopLeftRadius"],
    ["right", "top", "borderTopRightRadius"],
    ["right", "bottom", "borderBottomRightRadius"],
    ["left", "bottom", "borderBottomLeftRadius"]
  ];
  const shown = { opacityProperty: true, visibilityProperty: true };
  const growthOfSquircles = Number.parseFloat(getComputedStyle(document.documentElement).getPropertyValue("--squircle-offset"));
  const isSquircle = (element) => /squircle|superellipse\(2\)/.test(getComputedStyle(element).getPropertyValue("corner-top-left-shape"));
  const isSeen = (colour) => colour !== "transparent" && !/[,/] 0\)$/.test(colour);
  const measured = (element) => {
    const style = getComputedStyle(element);
    const box = element.getBoundingClientRect();
    const most = Math.min(box.width, box.height) / 2;
    const scene = element.closest(".pv-scene");
    const scale = scene === null ? 1 : scene.getBoundingClientRect().width / scene.offsetWidth;
    return {
      box,
      most,
      radii: corners.map(([, , name]) => Math.min(Number.parseFloat(style[name]) * scale, most)),
      pressed: style.cursor === "pointer",
      painted: isSeen(style.backgroundColor) || style.boxShadow !== "none" || Number.parseFloat(style.borderTopWidth) > 0 && isSeen(style.borderTopColor)
    };
  };
  const known = new Map;
  const measure = (element) => {
    const drawn = known.get(element) ?? measured(element);
    known.set(element, drawn);
    return drawn;
  };
  const holderOf = (element) => {
    for (let at = element.parentElement;at; at = at.parentElement) {
      const drawn = measure(at);
      if (drawn.painted && drawn.radii.some((radius) => radius > 0))
        return { at, ...drawn };
    }
    return;
  };
  const found = [...document.querySelectorAll(pieces)].flatMap((piece) => {
    if (!piece.checkVisibility(shown))
      return [];
    if (piece.closest("[data-mochi-ok]") !== null)
      return [];
    const inner = measure(piece);
    const outer = holderOf(piece);
    if (outer === undefined || !(inner.painted || inner.pressed))
      return [];
    const isDrawnSo = isSquircle(piece);
    if (isDrawnSo !== isSquircle(outer.at))
      return [];
    const growth = isDrawnSo ? growthOfSquircles : 1;
    const gap = (side) => Math.abs(inner.box[side] - outer.box[side]);
    const isInCorner = inner.painted && piece.matches(inCard) && !outer.at.matches(growing) && Math.abs(gap("top") - gap("bottom")) > 1;
    const reach = isInCorner ? nearInCard : near;
    const isWide = isInCorner && Math.abs(gap("left") - gap("right")) <= 1;
    return corners.flatMap(([side, edge], index) => {
      const radius = inner.radii[index] ?? 0;
      const around = outer.radii[index] ?? 0;
      const across = gap(side);
      const along = gap(edge);
      if (radius === 0 || around === 0)
        return [];
      if (Math.max(across, along) > reach)
        return [];
      if (Math.abs(across - along) > 1)
        return isWide ? [
          `.${piece.classList.value} in .${outer.at.classList.value}: ${across.toFixed(1)} px to the side, ${along.toFixed(1)} px to the ${edge}`
        ] : [];
      const distance = (across + along) / 2;
      const parallel = Math.max(0, around - distance * growth);
      const wanted = Math.min(parallel, inner.most);
      return Math.abs(radius - wanted) > allowed ? [
        `.${piece.classList.value} in .${outer.at.classList.value}: a corner of ${radius.toFixed(1)} px, parallel is ${wanted.toFixed(1)} px`
      ] : [];
    });
  });
  return [...new Set(found)];
}

// tooling/true-middle.ts
async function almostCentred(allowed) {
  const almost = 9;
  const allowedLoose = Math.max(allowed, 1.25);
  const highest = 120;
  await new Promise(requestAnimationFrame);
  for (const animation of document.getAnimations())
    if (animation.effect?.getComputedTiming().endTime !== Infinity)
      animation.finish();
  await new Promise(requestAnimationFrame);
  const pen = document.createElement("canvas").getContext("2d");
  if (pen === null)
    return [];
  const isClear = (colour) => /^(?:transparent|.*[,/] ?0\))$/.test(colour);
  const hasLine = (style) => Number.parseFloat(style.borderTopWidth) > 0 && Number.parseFloat(style.borderBottomWidth) > 0 && !isClear(style.borderTopColor);
  const styles = new Map;
  const styleOf = (element) => {
    const style = styles.get(element) ?? getComputedStyle(element);
    styles.set(element, style);
    return style;
  };
  const isPainted = (element) => {
    const style = styleOf(element);
    return !isClear(style.backgroundColor) || hasLine(style) || element.classList.contains("ui-lined");
  };
  const nameOf = (element) => element.classList[0] === undefined ? element.localName : `.${element.classList[0]}`;
  const edgesOf = ({ top, bottom }) => ({ top, bottom });
  const capitals = new Map;
  const measured = ({ fontWeight, fontSize, fontFamily }, zoom) => {
    const font = `${fontWeight} ${Number.parseFloat(fontSize) * zoom}px ${fontFamily}`;
    const known = capitals.get(font);
    if (known !== undefined)
      return known;
    pen.font = font;
    const isCode = fontFamily.includes("monospace");
    const {
      fontBoundingBoxAscent,
      actualBoundingBoxAscent,
      actualBoundingBoxDescent
    } = pen.measureText(isCode ? "dg" : "H");
    const found = [
      fontBoundingBoxAscent,
      actualBoundingBoxAscent,
      isCode ? actualBoundingBoxDescent : 0,
      isCode
    ];
    capitals.set(font, found);
    return found;
  };
  const itemsOf = (ground, room, scale) => {
    const items = [];
    const take = (parent) => {
      for (const node of parent.childNodes) {
        if (node instanceof Text) {
          if (node.data.trim() === "")
            continue;
          const range = document.createRange();
          range.selectNodeContents(node);
          const [ascent, over, under, isCode] = measured(styleOf(parent), parent.currentCSSZoom);
          for (const line of range.getClientRects()) {
            if (line.width < 1)
              continue;
            const baseline = line.top + ascent * scale;
            items.push({
              name: `"${node.data.trim().slice(0, 24)}"`,
              top: baseline - over * scale,
              bottom: baseline + under * scale,
              baseline,
              isCode
            });
          }
          continue;
        }
        if (!(node instanceof Element) || node.matches(".ui-spoken, script, style"))
          continue;
        const style = styleOf(node);
        if (style.display === "none" || style.visibility === "hidden" || style.opacity === "0")
          continue;
        if (style.position === "absolute" || style.position === "fixed")
          continue;
        const box = node.getBoundingClientRect();
        if (style.display !== "contents" && style.overflowY !== "visible" && box.height < 2)
          continue;
        const isPicture = node.matches("svg, img, canvas, video, input, textarea");
        if (isPicture || isPainted(node) && box.width < room.width * 0.6) {
          if (box.width < 1 || box.height < 1)
            continue;
          items.push({ name: nameOf(node), ...edgesOf(box) });
          continue;
        }
        const before = items.length;
        if (!take(node))
          return false;
        if (items.length === before && isPainted(node) && box.height >= 1)
          items.push({ name: nameOf(node), ...edgesOf(box) });
      }
      return items.length < 40;
    };
    return take(ground) ? items : undefined;
  };
  const found = new Set;
  for (const ground of document.querySelectorAll("body *")) {
    if (ground.closest("svg, .ui-spoken, [data-mochi-ok], [data-collapsed][inert]") !== null)
      continue;
    const room = ground.getBoundingClientRect();
    if (ground.getClientRects().length !== 1 || ground.matches(".pv-example__stage, .ui-trip-timeline__band"))
      continue;
    if (room.height < 16 || room.height > highest || room.width < 24)
      continue;
    if (!isPainted(ground) || ground.matches("mark, ins, del") || !ground.checkVisibility({ opacityProperty: true }))
      continue;
    const height = ground instanceof HTMLElement ? ground.offsetHeight : 0;
    const scale = height > 0 ? room.height / (height * ground.currentCSSZoom) : 1;
    const items = itemsOf(ground, room, scale);
    if (items === undefined || items.length === 0)
      continue;
    const top = Math.max(...items.map((item) => item.top));
    const bottom = Math.min(...items.map((item) => item.bottom));
    if (top >= bottom)
      continue;
    const { borderTopWidth, borderBottomWidth } = styleOf(ground);
    const middle = (room.top + Number.parseFloat(borderTopWidth) + room.bottom - Number.parseFloat(borderBottomWidth)) / 2;
    for (const item of items) {
      const mates = items.filter(({ baseline }) => baseline !== undefined && item.baseline !== undefined && Math.abs(baseline - item.baseline) < 0.6);
      const row = mates.length > 0 ? mates : [item];
      const centre = (Math.min(...row.map((each) => each.top)) + Math.max(...row.map((each) => each.bottom))) / 2;
      const off = (centre - middle) / scale;
      const isLoose = ground.closest(".pv-scene, .ui-avatar") !== null || row.some(({ isCode }) => isCode);
      if (Math.abs(off) > (isLoose ? allowedLoose : allowed) && Math.abs(off) < almost)
        found.add(`${nameOf(ground)}: ${item.name} stands ${Math.abs(off).toFixed(2)} px ${off < 0 ? "above" : "below"} its middle`);
    }
  }
  return [...found];
}

// tooling/uneven-lines.ts
function unevenLines() {
  const allowed = 1.75;
  const almost = 5;
  const pen = document.createElement("canvas").getContext("2d");
  if (pen === null)
    return [];
  const small = "svg, img, button, input, [role='checkbox'], [role='switch'], [role='radio'], .ui-badge, .ui-avatar";
  const nameOf = (element) => element.classList[0] === undefined ? element.localName : `.${element.classList[0]}`;
  const inkOf = (box) => {
    const walker = document.createTreeWalker(box, NodeFilter.SHOW_TEXT);
    const range = document.createRange();
    const lines = [];
    while (walker.nextNode()) {
      const parent = walker.currentNode.parentElement;
      if (parent === null || walker.currentNode.nodeValue?.trim() === "")
        continue;
      if (parent.closest(".ui-spoken") !== null || !parent.checkVisibility({ opacityProperty: true }))
        continue;
      const { fontWeight, fontSize, fontFamily } = getComputedStyle(parent);
      pen.font = `${fontWeight} ${fontSize} ${fontFamily}`;
      const { fontBoundingBoxAscent, actualBoundingBoxAscent } = pen.measureText("H");
      range.selectNodeContents(walker.currentNode);
      for (const { top, width } of range.getClientRects())
        if (width > 1)
          lines.push({
            top: top + fontBoundingBoxAscent - actualBoundingBoxAscent,
            base: top + fontBoundingBoxAscent
          });
    }
    if (lines.length === 0)
      return;
    const top = Math.min(...lines.map((line) => line.top));
    const base = Math.max(...lines.map((line) => line.base));
    const first = Math.min(...lines.map((line) => line.base));
    return base - first > 8 ? { top, base } : undefined;
  };
  const found = new Set;
  for (const row of document.querySelectorAll("body *")) {
    if (row.closest("svg, [data-mochi-ok], .ui-ink-box") !== null)
      continue;
    const style = getComputedStyle(row);
    if (!/flex$/.test(style.display) || style.flexDirection !== "row")
      continue;
    if (style.flexWrap !== "nowrap")
      continue;
    const pieces = [...row.children].filter((each) => !/absolute|fixed/.test(getComputedStyle(each).position) && each.getBoundingClientRect().height > 0);
    const lines = pieces.filter((each) => !each.matches(small) && !each.matches(".ui-ink-box"));
    const [box] = lines;
    if (lines.length !== 1 || box === undefined || pieces.length < 2)
      continue;
    if (box.querySelector("input, textarea, svg, img, button, canvas") !== null)
      continue;
    const ink = inkOf(box);
    if (ink === undefined)
      continue;
    for (const each of pieces) {
      if (each === box)
        continue;
      const { top, bottom, height } = each.getBoundingClientRect();
      if (height > (ink.base - ink.top) * 1.6)
        continue;
      const off = (top + bottom - ink.top - ink.base) / 2;
      if (Math.abs(off) > allowed && Math.abs(off) < almost)
        found.add(`${nameOf(row)}: ${nameOf(each)} stands ${Math.abs(off).toFixed(1)} px ${off < 0 ? "above" : "below"} the middle of the lines beside it, "${box.textContent?.trim().slice(0, 24)}"`);
    }
  }
  return [...found];
}

// registry/setup/browser.ts
import { spawn } from "node:child_process";
import { existsSync as existsSync4, mkdtempSync as mkdtempSync3, rmSync as rmSync4 } from "node:fs";
import { createRequire } from "node:module";
import { homedir, tmpdir as tmpdir3 } from "node:os";
import { delimiter, join as join7 } from "node:path";
function installed() {
  if (process.platform === "darwin")
    return ["/Applications", join7(homedir(), "Applications")].flatMap((folder) => onMac.map((name) => `${folder}/${name}.app/Contents/MacOS/${name}`));
  if (process.platform === "win32")
    return ["PROGRAMFILES", "PROGRAMFILES(X86)", "LOCALAPPDATA"].flatMap((name) => {
      const folder = process.env[name];
      return folder === undefined ? [] : onWindows.map((path) => join7(folder, path));
    });
  return (process.env["PATH"] ?? "").split(delimiter).flatMap((folder) => onLinux.map((name) => join7(folder, name)));
}
function ofPlaywright(root) {
  const ask = createRequire(join7(root, "package.json"));
  return ["playwright", "playwright-core", "@playwright/test"].flatMap((name) => {
    try {
      const { chromium } = ask(name);
      return [chromium.executablePath()];
    } catch {
      return [];
    }
  });
}
function startBrowser(path) {
  const folder = mkdtempSync3(join7(tmpdir3(), "mochi-look-"));
  const child = spawn(path, [...flags, `--user-data-dir=${folder}`, "about:blank"], { stdio: ["ignore", "ignore", "ignore", "pipe", "pipe"] });
  const to = child.stdio[3];
  const from = child.stdio[4];
  const waiting = new Map;
  let last = 0;
  let begun = "";
  const stop = (error) => {
    for (const [, fail] of waiting.values())
      fail(error);
    waiting.clear();
  };
  child.once("error", stop);
  child.once("exit", () => stop(new Error("The browser has ended")));
  to.on("error", stop);
  from.setEncoding("utf8");
  from.on("data", (piece) => {
    const messages = (begun + piece).split("\x00");
    begun = messages.pop() ?? "";
    for (const each of messages) {
      const { id, result, error } = JSON.parse(each);
      const [done, fail] = waiting.get(id ?? -1) ?? [];
      waiting.delete(id ?? -1);
      if (error !== undefined)
        fail?.(new Error(error.message));
      else
        done?.(result ?? {});
    }
  });
  const ask = (method, params = {}, sessionId) => new Promise((done, fail) => {
    last += 1;
    waiting.set(last, [done, fail]);
    to.write(`${JSON.stringify({ id: last, method, params, sessionId })}\x00`);
  });
  return {
    async open() {
      const { targetId } = await ask("Target.createTarget", {
        url: "about:blank",
        newWindow: true
      });
      const { sessionId } = await ask("Target.attachToTarget", {
        targetId,
        flatten: true
      });
      const own = (method, params) => ask(method, params, sessionId);
      await own("Emulation.setFocusEmulationEnabled", { enabled: true });
      return {
        ask: own,
        async run(task, ...given) {
          const { result, exceptionDetails } = await own("Runtime.evaluate", {
            expression: `(${task.toString()})(...${JSON.stringify(given)})`,
            awaitPromise: true,
            returnByValue: true
          });
          if (exceptionDetails !== undefined)
            throw new Error(exceptionDetails.exception?.description ?? exceptionDetails.text);
          return result?.value;
        }
      };
    },
    async close() {
      const isGone = ended(child);
      ask("Browser.close").catch(() => {
        return;
      });
      const timer = setTimeout(() => child.kill("SIGKILL"), 3000);
      await isGone;
      clearTimeout(timer);
      rmSync4(folder, { recursive: true, force: true, maxRetries: 5 });
    }
  };
}
var onMac, onLinux, onWindows, findBrowser = (root) => [
  ...process.env["CHROME_PATH"] ? [process.env["CHROME_PATH"]] : [],
  ...installed(),
  ...ofPlaywright(root)
].find((path) => existsSync4(path)), flags, ended = (child) => child.exitCode === null && child.signalCode === null ? new Promise((done) => child.once("exit", () => done())) : Promise.resolve();
var init_browser = __esm(() => {
  onMac = ["Google Chrome", "Chromium", "Microsoft Edge", "Brave Browser"];
  onLinux = [
    "google-chrome",
    "google-chrome-stable",
    "chromium",
    "chromium-browser",
    "microsoft-edge"
  ];
  onWindows = [
    "Google\\Chrome\\Application\\chrome.exe",
    "Microsoft\\Edge\\Application\\msedge.exe"
  ];
  flags = [
    "--headless=new",
    "--remote-debugging-pipe",
    "--no-first-run",
    "--no-default-browser-check",
    "--no-pings",
    "--disable-background-networking",
    "--disable-background-timer-throttling",
    "--disable-backgrounding-occluded-windows",
    "--disable-renderer-backgrounding",
    "--disable-component-update",
    "--disable-default-apps",
    "--disable-domain-reliability",
    "--disable-extensions",
    "--disable-sync",
    "--metrics-recording-only",
    "--password-store=basic",
    "--use-mock-keychain",
    "--hide-scrollbars",
    "--mute-audio"
  ];
});

// registry/setup/look.ts
async function settle(patience) {
  const until = performance.now() + patience;
  let last = performance.now();
  const watch = new MutationObserver(() => {
    last = performance.now();
  });
  watch.observe(document, { childList: true, subtree: true });
  while (performance.now() < until && (document.readyState !== "complete" || performance.now() - last < 400))
    await new Promise((done) => setTimeout(done, 50));
  watch.disconnect();
  await document.fonts.ready;
  return {
    address: location.href,
    elements: document.body.childElementCount,
    language: document.documentElement.lang
  };
}
async function measure(tab, language) {
  return [
    ...await tab.run(almostCentred, allowed),
    ...await tab.run(offCentre, sampleOf(language)),
    ...await tab.run(unevenLines),
    ...await tab.run(asideTexts),
    ...await tab.run(unparallelCorners, true),
    ...await tab.run(bareSigns),
    ...await tab.run(clippedTexts),
    ...await tab.run(crossingWords)
  ];
}
async function lookAt(tab, address, width) {
  const isPhone = width < 600;
  await tab.ask("Emulation.setDeviceMetricsOverride", {
    width,
    height: isPhone ? 844 : 900,
    deviceScaleFactor: 2,
    mobile: isPhone
  });
  await tab.ask("Emulation.setTouchEmulationEnabled", { enabled: isPhone });
  await tab.ask("Emulation.setEmulatedMedia", {
    features: [{ name: "prefers-reduced-motion", value: "reduce" }]
  });
  const { errorText } = await tab.ask("Page.navigate", { url: address });
  if (typeof errorText === "string")
    throw new Error(errorText);
  const page = await tab.run(settle, patienceMs);
  if (page.address.startsWith("chrome-error:") || page.elements === 0)
    throw new Error("The page is empty");
  return measure(tab, page.language);
}
async function look(addresses) {
  if (addresses.length === 0 || !addresses.every(isAddress)) {
    console.error("Name the page to look at: check --page http://localhost:5173/");
    return 2;
  }
  const path = findBrowser(process.cwd());
  if (path === undefined) {
    console.error("No Chrome, Edge or Chromium here and no Playwright in the project, so nothing was measured. CHROME_PATH can name one.");
    return 3;
  }
  const browser = startBrowser(path);
  let faults = 0;
  try {
    for (const address of addresses) {
      const found = await Promise.all(widths.map((width) => inTime(browser.open().then((tab) => lookAt(tab, address, width)))));
      const places = new Map;
      found.forEach((lines, index) => {
        for (const line of lines) {
          const fault = line.replace(/[\d.]+ px/g, "");
          const known = places.get(fault) ?? { line, at: new Set };
          known.at.add(widths[index] ?? 0);
          places.set(fault, known);
        }
      });
      for (const { line, at } of places.values())
        console.log(`${address} at ${[...at].join(", ")} px  ${line}`);
      faults += places.size;
    }
  } catch (error) {
    console.error(`The page could not be measured: ${error instanceof Error ? error.message.split(`
`)[0] : String(error)}`);
    return 4;
  } finally {
    await browser.close();
  }
  console.log(`${faults} ${faults === 1 ? "fault" : "faults"}`);
  return faults > 0 ? 1 : 0;
}
var widths, patienceMs = 1e4, limitMs = 30000, allowed = 1, sampleOf = (language) => /^(?:ja|zh)/.test(language) ? "国" : /^ko/.test(language) ? "한" : "H", inTime = (work) => {
  let timer;
  const late = new Promise((_, fail) => {
    timer = setTimeout(() => fail(new Error(`Not done after ${limitMs / 1000} s`)), limitMs);
  });
  return Promise.race([work, late]).finally(() => clearTimeout(timer));
}, isAddress = (text) => /^(?:https?|file):\/\//.test(text);
var init_look = __esm(() => {
  init_browser();
  widths = [390, 768, 1280];
});

// registry/setup/part-excuses.ts
var isExcused = ({ path, rule, found }, excuses) => excuses.some((each) => each.rule === rule && (typeof each.in === "string" ? path === each.in || path.endsWith(`/${each.in}`) : each.in.test(path)) && (each.names === undefined || each.names.some((name) => found.startsWith(name)))), inside = (file, names, because) => ({ in: file, rule: "inside", names: names.split(" "), because }), excusedInParts;
var init_part_excuses = __esm(() => {
  excusedInParts = [
    {
      in: "avatar-mochi.css",
      rule: "color",
      because: "Drawings, which keep their colours in every theme."
    },
    {
      in: /\/(?:combobox|metadata|postal-code-field|address-postal-code)\.tsx$/,
      rule: "class",
      names: [
        "ui-combobox ",
        "ui-inline-meta ",
        "ui-inline-counts ",
        "ui-postal-code ",
        "ui-address-codes "
      ],
      because: "The name of a root, by which a page can place it."
    },
    {
      in: "context-meter.tsx",
      rule: "class",
      names: ["ui-context-meter__share "],
      because: "Its sheet comes with the composer, the only one to hide it."
    },
    {
      in: /\/(?:content-transition-layers|frame-nudge|sidebar-inset|portal-host)\.tsx?$/,
      rule: "class",
      because: "Names of an animation, an event, a memory and a kind of class."
    },
    {
      in: /\/(?:agent-field|date-label|gift-card|ranked-choice|segment-name)\.tsx$/,
      rule: "class",
      names: [
        "ui-agent-field__groups ",
        "ui-agent-field__pair ",
        "ui-date-label--… ",
        "ui-gift-card__of ",
        "ui-ranked-choice__reason ",
        "ui-segmented__label "
      ],
      because: "Copies from before these were taken out; they paint nothing."
    },
    {
      in: "payment-card.css",
      rule: "duration",
      because: "Copies from before it was a token, which has the same value."
    },
    inside("bar.css", "ui-meter__ ui-progress__", "The one sheet of a meter and a progress bar."),
    inside(/\/(?:address-places|combobox|input|number-field|postal-code-field|search-field|select)\.tsx$/, "ui-field-box__plate ui-field-box__control ui-field-trigger__", "The frame of all fields, which each of them fills itself."),
    inside(/\/(?:address-places|postal-code-field)\.css$/, "ui-field-box__side", "The frame of all fields; these two have more than one row or a sign in it."),
    inside(/\/(?:combobox|command|select)\.tsx$/, "ui-option-group__label ui-option__", "The list of options they share."),
    inside(/\/(?:segment-name|segmented-control)\.tsx$|\/segment-(?:layout|pointer)\.ts$/, "ui-segmented__ ui-text-morph__passage", "One row of segments in several files; its names change as a text does."),
    inside(/\/address-(?:movement\.ts|places\.tsx|places\.css|postal-code\.tsx|root\.css)$/, "ui-address-path__ ui-address-panel__notice ui-field__sign ui-field__message", "One address in several files."),
    inside(/\/(?:alert-dialog|card-actions|card-footer|context-menu|notice-close)\.tsx$/, "ui-card__ ui-dialog__backdrop ui-menu__positioner ui-notice__close", "The same part in a second form or file."),
    inside(/\/code-versions\.(?:tsx|css)$/, "ui-code-block__ ui-code-command__", "A block of code in several versions, in a file of its own for its weight."),
    inside("questionnaire.tsx", "ui-form-control-label__control", "The row is an option with a field in it, which the label cannot hold."),
    inside(/\/(?:composer|message-editor|questionnaire)\.css$/, "ui-textarea__", "The box around the field is its frame, so its text and its foot take their distances from there."),
    inside(/\/(?:code-block|data-table|time-column)\.css$/, "ui-scroll-area__", "A row of code, a head that stays and a wheel of times need no bar or no fade there."),
    inside("data-table.css", "ui-table__ ui-action-bar__text ui-panel-line__grip", "A table with columns to pull and to choose; the plain one knows nothing of it."),
    inside("sidebar.css", "ui-drawer__", "On a phone the sidebar is the drawer, with the room of its own rows."),
    inside(/\/(?:form-control-label|trip-timeline)\.css$/, "ui-collapsible__panel ui-drawer__body ui-dialog__scroll", "The ground of an option stands outside its line, and what clips makes room for it."),
    inside("chat-thread.css", "ui-message__content", "What a search has found is on gold for a moment."),
    inside("composer.css", "ui-context-meter__share", "In a narrow row the ring stands alone."),
    inside("option-list.css", "ui-scroll-area__", "The bar lies over the room at the end of the rows, so they are as far from both edges."),
    inside("option-list.css", "ui-icon__stop", "The colours of a mark go with the ground of the row."),
    inside("checkpoint.css", "ui-marker__leading", "A marker with a quieter sign."),
    inside(/\/(?:order-code|order-savings)\.css$/, "ui-order-saving__name ui-number-field__unit ui-redeem-code__remove", "Rows of one bill: a code has digits of equal width, a narrow field no unit."),
    inside("sub-agent.css", "ui-agent-steps__list", "The steps lie one level deeper, on the same line."),
    {
      in: "press.ts",
      rule: "class",
      names: ["ui-press-cover ", "ui-press-body "],
      because: "A mark for the script alone, which finds the body of a link."
    },
    {
      in: /\/(?:alternatives|stable-width-text|anchored-popover)\.tsx$/,
      rule: "class",
      names: [
        "ui-alternatives ",
        "ui-stable-width-text ",
        "ui-anchored-popover "
      ],
      because: "The former root, for the sheets of a project."
    },
    {
      in: "parcel-track.tsx",
      rule: "class",
      because: "The classes from before `step-track`, for the sheets of a project."
    },
    {
      in: "amount-choice.tsx",
      rule: "class",
      names: ["ui-amount-choice "],
      because: "The name of a root, by which a page can place it."
    },
    inside("transit-card.css", "ui-list__cells", "Trips in a narrow list.")
  ];
});

// registry/setup/check.ts
var exports_check = {};
__export(exports_check, {
  check: () => check,
  checkFolder: () => checkFolder,
  linesFor: () => linesFor,
  look: () => look,
  problemsOf: () => problemsOf,
  withoutExcused: () => withoutExcused
});
import { execFileSync as execFileSync2 } from "node:child_process";
import { existsSync as existsSync5, readdirSync as readdirSync2, readFileSync as readFileSync4, statSync as statSync2 } from "node:fs";
import { basename as basename3, dirname as dirname5, join as join8, relative as relative2, resolve } from "node:path";
function filesOf(root) {
  const walk = (folder) => readdirSync2(folder, { withFileTypes: true }).flatMap((entry) => {
    const path = join8(folder, entry.name);
    if (skipped.test(`${entry.name}/`))
      return [];
    return entry.isDirectory() ? walk(path) : entry.isFile() ? [path] : [];
  });
  let listed = [];
  try {
    listed = execFileSync2("git", ["ls-files", "-z", "--cached", "--others", "--exclude-standard"], {
      cwd: root,
      encoding: "utf8",
      maxBuffer: 1 << 28,
      stdio: ["ignore", "pipe", "ignore"]
    }).split("\x00").filter((path) => path !== "" && !skipped.test(path)).map((path) => join8(root, path));
  } catch {}
  return (listed.length > 0 ? listed : walk(root)).filter((path) => readable.test(path) && existsSync5(path) && statSync2(path).size < largest);
}
function sheetsOfPackages(root, texts) {
  const found = new Map;
  const missing = new Set;
  const take = (specifier, from) => {
    if (/^(?:https?:|\/|@\/|~|#|virtual:)/.test(specifier))
      return;
    const base = join8(from, "node_modules", specifier);
    const path = [base, `${base}.css`, join8(base, "index.css")].find((each) => each.endsWith(".css") && existsSync5(each));
    if (path === undefined) {
      missing.add(specifier);
      return;
    }
    if (found.has(path))
      return;
    const text = readFileSync4(path, "utf8");
    found.set(path, text);
    for (const each of quotedImports(text))
      take(each, from);
    for (const [, near = ""] of text.matchAll(/@import\s*["'](\.[^"']+\.css)["']/g)) {
      const beside = join8(dirname5(path), near);
      if (existsSync5(beside))
        found.set(beside, readFileSync4(beside, "utf8"));
    }
  };
  for (const text of texts)
    for (const each of quotedImports(text))
      if (/^@?[\w-]/.test(each))
        take(each, root);
  return { found, missing };
}
function problemsOf(sources, names, isPart, excuses) {
  const isPartFile = new Set(sources.filter(({ part }) => part !== undefined).map(({ path }) => path));
  const certain = [
    ...nameProblems(sources, names, isPart),
    ...sources.flatMap((source) => insideProblems(source, names))
  ].map((each) => ({ ...each, isHint: false }));
  const byHand = sources.flatMap(({ path, text }) => review(path, text).map(({ line, rule, found, instead }) => ({
    ...{ path, line, rule, found, instead },
    isHint: !isPartFile.has(path)
  })));
  return [...certain, ...byHand].filter((each) => !isExcused(each, excuses));
}
function checkFolder(root) {
  const texts = new Map(filesOf(root).map((path) => [
    relative2(root, path).replaceAll("\\", "/"),
    readFileSync4(path, "utf8")
  ]));
  const folders = [...texts].filter(([path, text]) => isParts(path, text)).map(([path]) => dirname5(path));
  if (folders.length === 0)
    return;
  const known = typeof ["terminal.css", "ui-text.test.ts", "use-time-zone.css", "navigation-menu.css", "field-box.tsx", "voice-avatar.css", "trip-timeline.tsx", "fonts-zh.css", "accordion.css", "text-diff.ts", "point-marks.tsx", "availability.css", "avatar-initials.test.ts", "sidebar-peek.test.ts", "drawer.css", "code-lines.test.ts", "time-range-picker.tsx", "elapsed-minutes.tsx", "tool-call.tsx", "steady-text.ts", "agent-steps.css", "file-drop.tsx", "time-column.css", "recording.css", "pointer-drag.ts", "use-narrow.ts", "theme-matcha.css", "scroll-area.css", "resizable.css", "checkpoint.tsx", "change-mark.tsx", "sideways-wheel.ts", "member-link.css", "attendee-list.tsx", "member-number.test.ts", "composer-keys.ts", "form-value.tsx", "number-groups.ts", "rest-unseen.css", "payment-method.tsx", "remembered.ts", "order-summary.tsx", "address-filled.tsx", "message-editor.css", "alert-dialog.tsx", "dictation.tsx", "thumb-icons.ts", "ranked-choice.css", "inline-edit.tsx", "payment-number.ts", "chat-latest.test.ts", "chip.css", "end-prices.ts", "rest-unseen.ts", "voice-conversation.css", "transit-gate.css", "date-label.tsx", "sliding-ground.ts", "message-queue.css", "postal-icon.ts", "use-reading.ts", "segmented.ts", "time-picker.tsx", "change-context.ts", "pagination.tsx", "chat-flow.ts", "error-boundary.tsx", "soft-shape.test.ts", "chart-shape.test.ts", "content-transition-layers.ts", "tooltip.css", "model-picker.tsx", "data-rows.test.ts", "citation.css", "questionnaire.tsx", "redeem-code.css", "portal-host.tsx", "data-table.tsx", "combobox.css", "simple-select.tsx", "reasoning.tsx", "context-meter.css", "frame-handle.test.ts", "address-files.ts", "toolbar.css", "address-field.tsx", "use-steady-text.ts", "scroll-fade.test.ts", "selected-lines.test.ts", "order-code.tsx", "tabs.tsx", "agent-field.tsx", "booking-card.css", "use-form-value.ts", "voice-motion.test.ts", "strong-ground.css", "part.ts", "form-control-label.css", "ground-arrival.ts", "change-in-text.css", "crossfade.test.ts", "text-match.ts", "metadata.css", "payment-mark.tsx", "transit-card.css", "state-strip.css", "scroll-fade.ts", "card.tsx", "slider.tsx", "chart.css", "popover.tsx", "stat-change.css", "recording-moments.ts", "seen.ts", "comparison.css", "copy-button.tsx", "anchored-popover.tsx", "approval.css", "field.css", "alternatives.tsx", "file-limits.ts", "transcript.css", "soft-ground.ts", "prose.tsx", "reading-place.test.ts", "plate-motion.test.ts", "use-file-drop.ts", "progress.tsx", "secret-field.tsx", "chat-follow.test.ts", "address-places.css", "read-aloud.tsx", "card-pattern.tsx", "document-camera.test.ts", "date-picker.tsx", "avatar-mochi.css", "surface.tsx", "preview-card.css", "text-match.test.ts", "address-movement.ts", "empty-state.css", "address-root.css", "time-slots.test.ts", "text-lines.css", "whole-numbers.tsx", "member-card.css", "icon.tsx", "resizable-frame.tsx", "sub-agent.tsx", "document-camera.ts", "together.ts", "segment-layout.test.ts", "text-difference.test.ts", "suggestion.css", "list.css", "order-sums.ts", "meter.css", "questionnaire-state.ts", "version-list.css", "address.test.ts", "letter-transition.ts", "panel-group.ts", "card.css", "scroller-of.ts", "slider.css", "chart.tsx", "popover.css", "soft-plates.test.ts", "stat-change.tsx", "anchored-popover.css", "copy-button.css", "comparison.tsx", "field.tsx", "approval.tsx", "data-rows.ts", "frame-handle.ts", "transcript.tsx", "round-selection.css", "prose.css", "button-pair-layout.test.ts", "redeem-text.test.ts", "spinner-film.test.ts", "context-meter.tsx", "ranking.ts", "toolbar.tsx", "order-code.css", "tabs.css", "voice-look.ts", "agent-field.css", "booking-card.tsx", "address-japan.ts", "change-in-text.tsx", "locale.ts", "form-control-label.tsx", "parts-base.css", "state-strip.tsx", "payment-mark.css", "transit-card.tsx", "metadata.tsx", "address-root.tsx", "empty-state.tsx", "icon.css", "resizable-frame.css", "member-card.tsx", "whole-numbers.css", "text-lines.tsx", "payment-number.test.ts", "segment-name.tsx", "sub-agent.css", "list.tsx", "suggestion.tsx", "reveal-row.ts", "meter.tsx", "beside.ts", "version-list.tsx", "typed-entries.ts", "progress.css", "availability-times.ts", "pointer-drag.css", "marker-return.tsx", "secret-field.css", "address-places.tsx", "read-aloud.css", "card-pattern.css", "page-slots.test.ts", "selection-drawing.ts", "avatar-mochi.tsx", "surface.css", "preview-card.tsx", "chat-flow.test.ts", "time-column.tsx", "file-drop.css", "agent-steps.tsx", "sort-order.ts", "trip-gaps.test.ts", "glow-bounds.ts", "recording.tsx", "card-actions.tsx", "scroll-area.tsx", "file-name.ts", "resizable.tsx", "change-mark.css", "attendee-list.css", "member-link.tsx", "notice-close.tsx", "text-difference.ts", "tokens.css", "payment-method.css", "sidebar-inset.ts", "order-summary.css", "terminal.tsx", "file-name.test.ts", "press.ts", "trip-timeline.css", "voice-avatar.tsx", "field-box.css", "payment-icons.ts", "navigation-menu.tsx", "accordion.tsx", "voice-look.test.ts", "availability.tsx", "drawer-pull.ts", "button-pair-layout.ts", "drawer.tsx", "sliding-ground.test.ts", "fonts-ja.css", "elapsed-time.tsx", "tool-call.css", "tooltip.tsx", "use-count-up.ts", "page-slots.ts", "model-picker.css", "soft-plates.ts", "tailwind.css", "citation.tsx", "file-tree.test.ts", "questionnaire.css", "payment-marks.tsx", "postal-code.ts", "segment-layout.ts", "data-table.css", "header-layout.test.ts", "redeem-code.tsx", "combobox.tsx", "reasoning.css", "chat-latest.ts", "use-takeover.ts", "alert-dialog.css", "message-editor.tsx", "address-filled.css", "payment-marks-us.tsx", "crossfade.ts", "dictation.css", "ranked-choice.tsx", "payment-order.ts", "inline-edit.css", "payment-marks-japan.tsx", "chip.tsx", "file-limits.test.ts", "voice-conversation.tsx", "icon-tint.test.ts", "use-address.ts", "time-format.test.ts", "date-label.css", "context-use.test.ts", "transit-gate.tsx", "message-queue.tsx", "pagination.css", "sheet-shape.ts", "time-picker.css", "run-state.ts", "text-diff.test.ts", "traced-text.tsx", "crumb-fold.ts", "stat-tile.css", "chart-reading.ts", "code-changes.css", "agent-icons.ts", "end-prices.test.ts", "payment-marks-china.tsx", "address-panel.css", "action-bar.tsx", "steady-text.test.ts", "switch.tsx", "code-versions.tsx", "step-track.tsx", "calendar.tsx", "timeline.tsx", "scan-code.tsx", "textarea.css", "panel-line.tsx", "page.css", "checkbox.css", "review-state.ts", "marked-text.ts", "presence.ts", "address-path.tsx", "chat-thread.css", "list-highlight.css", "postal-code-field.css", "segment-movement.ts", "price-offers.tsx", "spinner.css", "payment-code.css", "option-list.css", "segmented-control.tsx", "typed-entries.test.ts", "code-input.tsx", "collapsible.css", "amount-choice.tsx", "breadcrumb.tsx", "sortable-list.tsx", "radio-group.tsx", "order-sums.test.ts", "activity-row.css", "toggle-icon.css", "command.tsx", "document-view.tsx", "use-now.ts", "source-conflict.css", "lazy-module.ts", "announcement.tsx", "availability-times.test.ts", "carousel.css", "form.css", "toggle-group.tsx", "member-number.ts", "sidebar-peek.ts", "skeleton-shape.tsx", "shimmer-text.css", "questionnaire-state.test.ts", "foot-in-view.ts", "postal-code.test.ts", "attachment.css", "review-strip.tsx", "sheet-shape.test.ts", "use-joined-ref.ts", "press.test.ts", "skeleton.css", "address-texts.ts", "payment-card.css", "notice.css", "table.css", "bar.css", "avatar.tsx", "time-slots.ts", "button-pair.css", "floating-placement.ts", "small-mochi.css", "change-bar.css", "proposed-change.css", "chat-scroll.ts", "selection-drawing.css", "finding-list.css", "file-tree.ts", "feedback.css", "control-count.tsx", "separator.css", "menubar.tsx", "selection-indicator.css", "price.tsx", "time-zone.ts", "sort-order.test.ts", "kbd.tsx", "code-text.ts", "composer.tsx", "gift-card.tsx", "panel-sizes.test.ts", "citation-marks.ts", "theme-strawberry.css", "order-savings.tsx", "use-follow-end.ts", "badge.css", "error-reports.ts", "is-composing.ts", "code-block.css", "number-field.css", "sidebar.css", "plan.css", "content-transition.tsx", "till-card.tsx", "message.css", "rating.css", "file-changes.css", "use-wake-lock.ts", "page-header.css", "marker.css", "segment-pointer.ts", "bar-code.test.ts", "shadcn-bridge.css", "payment-card-fields.css", "stable-width-text.tsx", "selected-lines.ts", "soft-ground.test.ts", "text-morph.tsx", "search-field.tsx", "toast.css", "time-format.ts", "state-sign.css", "reading-place.ts", "address-china.ts", "page-contents.css", "ui-text.tsx", "counted-amount.tsx", "card-face.css", "picker-field.tsx", "theme-sesame.css", "dialog.tsx", "chip-remove.tsx", "address-postal-code.tsx", "fonts-ko.css", "menu.tsx", "button.css", "line-hand.ts", "toggle.css", "composer-keys.test.ts", "audio-visualizer.css", "column-layout.test.ts", "strong-ground.ts", "badge.tsx", "order-savings.css", "sidebar-inset.test.ts", "chat-follow.ts", "code-block.tsx", "calendar-days.test.ts", "number-field.tsx", "sidebar.tsx", "plan.tsx", "content-transition.css", "trip-gaps.ts", "till-card.css", "review-state.test.ts", "rating.tsx", "message.tsx", "file-changes.tsx", "spinner-film.ts", "table.tsx", "avatar.css", "frame-nudge.ts", "button-pair.tsx", "carousel-stops.test.ts", "run-state.test.ts", "small-mochi.tsx", "proposed-change.tsx", "change-bar.tsx", "address-list.ts", "finding-list.tsx", "address-agreement.test.ts", "control-count.css", "feedback.tsx", "menubar.css", "separator.tsx", "column-layout.ts", "price.css", "selection-indicator.tsx", "address-building.tsx", "money-format.ts", "kbd.css", "code-text.test.ts", "soft-shape.ts", "voice-motion.ts", "gift-card.css", "thread-path.test.ts", "composer.css", "page-contents.tsx", "success-glow.css", "card-face.tsx", "picker-field.css", "use-auto-height.ts", "code-lines.ts", "money-format.test.ts", "chip-remove.css", "dialog.css", "address-postal-code.css", "segment-forms.ts", "button.tsx", "use-time-zone.ts", "menu.css", "segmented.css", "toggle.tsx", "audio-visualizer.tsx", "page-header.tsx", "fonts.css", "ground-arrival.test.ts", "marker.tsx", "citation-marks.test.ts", "address-agreement.ts", "payment-card-fields.tsx", "context-use.ts", "search-field.css", "text-morph.css", "edge-scroll.ts", "toast.tsx", "state-sign.tsx", "icon-tint.ts", "page.tsx", "ranking.test.ts", "checkbox.tsx", "list-highlight.tsx", "run-in-background.ts", "chat-thread.tsx", "whole-numbers.test.tsx", "address-path.css", "thread-path.ts", "glow-bounds.test.ts", "postal-code-field.tsx", "price-offers.css", "no-login.ts", "chart-shape.ts", "option-list.tsx", "payment-code.tsx", "spinner.tsx", "theme-ink.css", "soft-code.ts", "crumb-fold.test.ts", "breadcrumb.css", "collapsible.tsx", "code-input.css", "traced-text.css", "frame-size.ts", "bar-code.ts", "stat-tile.tsx", "code-changes.tsx", "address-panel.tsx", "glide.ts", "action-bar.css", "carousel-stops.ts", "base.css", "card-footer.tsx", "avatar-initials.ts", "calendar-days.ts", "code-versions.css", "switch.css", "timeline.css", "calendar.css", "round-selection.ts", "step-track.css", "select.tsx", "payment-order.test.ts", "scan-code.css", "use-sideways-wheel.ts", "textarea.tsx", "panel-line.css", "input.tsx", "recording-moments.test.ts", "presence.css", "skeleton-shape.css", "shimmer-text.tsx", "error-banner.tsx", "address.ts", "review-strip.css", "attachment.tsx", "beside.test.ts", "panel-sizes.ts", "skeleton.tsx", "notice.tsx", "plate-motion.ts", "payment-card.tsx", "redeem-text.ts", "drawer-pull.test.ts", "sortable-list.css", "radio-group.css", "success-glow.ts", "segment-forms.test.ts", "toggle-icon.tsx", "activity-row.tsx", "command.css", "source-conflict.tsx", "document-view.css", "header-layout.ts", "fonts-zh-hant.css", "theme-technology.css", "context-menu.tsx", "use-audio-level.ts", "form.tsx", "digits-input.tsx", "carousel.tsx"] === "undefined" ? undefined : new Set(["terminal.css", "ui-text.test.ts", "use-time-zone.css", "navigation-menu.css", "field-box.tsx", "voice-avatar.css", "trip-timeline.tsx", "fonts-zh.css", "accordion.css", "text-diff.ts", "point-marks.tsx", "availability.css", "avatar-initials.test.ts", "sidebar-peek.test.ts", "drawer.css", "code-lines.test.ts", "time-range-picker.tsx", "elapsed-minutes.tsx", "tool-call.tsx", "steady-text.ts", "agent-steps.css", "file-drop.tsx", "time-column.css", "recording.css", "pointer-drag.ts", "use-narrow.ts", "theme-matcha.css", "scroll-area.css", "resizable.css", "checkpoint.tsx", "change-mark.tsx", "sideways-wheel.ts", "member-link.css", "attendee-list.tsx", "member-number.test.ts", "composer-keys.ts", "form-value.tsx", "number-groups.ts", "rest-unseen.css", "payment-method.tsx", "remembered.ts", "order-summary.tsx", "address-filled.tsx", "message-editor.css", "alert-dialog.tsx", "dictation.tsx", "thumb-icons.ts", "ranked-choice.css", "inline-edit.tsx", "payment-number.ts", "chat-latest.test.ts", "chip.css", "end-prices.ts", "rest-unseen.ts", "voice-conversation.css", "transit-gate.css", "date-label.tsx", "sliding-ground.ts", "message-queue.css", "postal-icon.ts", "use-reading.ts", "segmented.ts", "time-picker.tsx", "change-context.ts", "pagination.tsx", "chat-flow.ts", "error-boundary.tsx", "soft-shape.test.ts", "chart-shape.test.ts", "content-transition-layers.ts", "tooltip.css", "model-picker.tsx", "data-rows.test.ts", "citation.css", "questionnaire.tsx", "redeem-code.css", "portal-host.tsx", "data-table.tsx", "combobox.css", "simple-select.tsx", "reasoning.tsx", "context-meter.css", "frame-handle.test.ts", "address-files.ts", "toolbar.css", "address-field.tsx", "use-steady-text.ts", "scroll-fade.test.ts", "selected-lines.test.ts", "order-code.tsx", "tabs.tsx", "agent-field.tsx", "booking-card.css", "use-form-value.ts", "voice-motion.test.ts", "strong-ground.css", "part.ts", "form-control-label.css", "ground-arrival.ts", "change-in-text.css", "crossfade.test.ts", "text-match.ts", "metadata.css", "payment-mark.tsx", "transit-card.css", "state-strip.css", "scroll-fade.ts", "card.tsx", "slider.tsx", "chart.css", "popover.tsx", "stat-change.css", "recording-moments.ts", "seen.ts", "comparison.css", "copy-button.tsx", "anchored-popover.tsx", "approval.css", "field.css", "alternatives.tsx", "file-limits.ts", "transcript.css", "soft-ground.ts", "prose.tsx", "reading-place.test.ts", "plate-motion.test.ts", "use-file-drop.ts", "progress.tsx", "secret-field.tsx", "chat-follow.test.ts", "address-places.css", "read-aloud.tsx", "card-pattern.tsx", "document-camera.test.ts", "date-picker.tsx", "avatar-mochi.css", "surface.tsx", "preview-card.css", "text-match.test.ts", "address-movement.ts", "empty-state.css", "address-root.css", "time-slots.test.ts", "text-lines.css", "whole-numbers.tsx", "member-card.css", "icon.tsx", "resizable-frame.tsx", "sub-agent.tsx", "document-camera.ts", "together.ts", "segment-layout.test.ts", "text-difference.test.ts", "suggestion.css", "list.css", "order-sums.ts", "meter.css", "questionnaire-state.ts", "version-list.css", "address.test.ts", "letter-transition.ts", "panel-group.ts", "card.css", "scroller-of.ts", "slider.css", "chart.tsx", "popover.css", "soft-plates.test.ts", "stat-change.tsx", "anchored-popover.css", "copy-button.css", "comparison.tsx", "field.tsx", "approval.tsx", "data-rows.ts", "frame-handle.ts", "transcript.tsx", "round-selection.css", "prose.css", "button-pair-layout.test.ts", "redeem-text.test.ts", "spinner-film.test.ts", "context-meter.tsx", "ranking.ts", "toolbar.tsx", "order-code.css", "tabs.css", "voice-look.ts", "agent-field.css", "booking-card.tsx", "address-japan.ts", "change-in-text.tsx", "locale.ts", "form-control-label.tsx", "parts-base.css", "state-strip.tsx", "payment-mark.css", "transit-card.tsx", "metadata.tsx", "address-root.tsx", "empty-state.tsx", "icon.css", "resizable-frame.css", "member-card.tsx", "whole-numbers.css", "text-lines.tsx", "payment-number.test.ts", "segment-name.tsx", "sub-agent.css", "list.tsx", "suggestion.tsx", "reveal-row.ts", "meter.tsx", "beside.ts", "version-list.tsx", "typed-entries.ts", "progress.css", "availability-times.ts", "pointer-drag.css", "marker-return.tsx", "secret-field.css", "address-places.tsx", "read-aloud.css", "card-pattern.css", "page-slots.test.ts", "selection-drawing.ts", "avatar-mochi.tsx", "surface.css", "preview-card.tsx", "chat-flow.test.ts", "time-column.tsx", "file-drop.css", "agent-steps.tsx", "sort-order.ts", "trip-gaps.test.ts", "glow-bounds.ts", "recording.tsx", "card-actions.tsx", "scroll-area.tsx", "file-name.ts", "resizable.tsx", "change-mark.css", "attendee-list.css", "member-link.tsx", "notice-close.tsx", "text-difference.ts", "tokens.css", "payment-method.css", "sidebar-inset.ts", "order-summary.css", "terminal.tsx", "file-name.test.ts", "press.ts", "trip-timeline.css", "voice-avatar.tsx", "field-box.css", "payment-icons.ts", "navigation-menu.tsx", "accordion.tsx", "voice-look.test.ts", "availability.tsx", "drawer-pull.ts", "button-pair-layout.ts", "drawer.tsx", "sliding-ground.test.ts", "fonts-ja.css", "elapsed-time.tsx", "tool-call.css", "tooltip.tsx", "use-count-up.ts", "page-slots.ts", "model-picker.css", "soft-plates.ts", "tailwind.css", "citation.tsx", "file-tree.test.ts", "questionnaire.css", "payment-marks.tsx", "postal-code.ts", "segment-layout.ts", "data-table.css", "header-layout.test.ts", "redeem-code.tsx", "combobox.tsx", "reasoning.css", "chat-latest.ts", "use-takeover.ts", "alert-dialog.css", "message-editor.tsx", "address-filled.css", "payment-marks-us.tsx", "crossfade.ts", "dictation.css", "ranked-choice.tsx", "payment-order.ts", "inline-edit.css", "payment-marks-japan.tsx", "chip.tsx", "file-limits.test.ts", "voice-conversation.tsx", "icon-tint.test.ts", "use-address.ts", "time-format.test.ts", "date-label.css", "context-use.test.ts", "transit-gate.tsx", "message-queue.tsx", "pagination.css", "sheet-shape.ts", "time-picker.css", "run-state.ts", "text-diff.test.ts", "traced-text.tsx", "crumb-fold.ts", "stat-tile.css", "chart-reading.ts", "code-changes.css", "agent-icons.ts", "end-prices.test.ts", "payment-marks-china.tsx", "address-panel.css", "action-bar.tsx", "steady-text.test.ts", "switch.tsx", "code-versions.tsx", "step-track.tsx", "calendar.tsx", "timeline.tsx", "scan-code.tsx", "textarea.css", "panel-line.tsx", "page.css", "checkbox.css", "review-state.ts", "marked-text.ts", "presence.ts", "address-path.tsx", "chat-thread.css", "list-highlight.css", "postal-code-field.css", "segment-movement.ts", "price-offers.tsx", "spinner.css", "payment-code.css", "option-list.css", "segmented-control.tsx", "typed-entries.test.ts", "code-input.tsx", "collapsible.css", "amount-choice.tsx", "breadcrumb.tsx", "sortable-list.tsx", "radio-group.tsx", "order-sums.test.ts", "activity-row.css", "toggle-icon.css", "command.tsx", "document-view.tsx", "use-now.ts", "source-conflict.css", "lazy-module.ts", "announcement.tsx", "availability-times.test.ts", "carousel.css", "form.css", "toggle-group.tsx", "member-number.ts", "sidebar-peek.ts", "skeleton-shape.tsx", "shimmer-text.css", "questionnaire-state.test.ts", "foot-in-view.ts", "postal-code.test.ts", "attachment.css", "review-strip.tsx", "sheet-shape.test.ts", "use-joined-ref.ts", "press.test.ts", "skeleton.css", "address-texts.ts", "payment-card.css", "notice.css", "table.css", "bar.css", "avatar.tsx", "time-slots.ts", "button-pair.css", "floating-placement.ts", "small-mochi.css", "change-bar.css", "proposed-change.css", "chat-scroll.ts", "selection-drawing.css", "finding-list.css", "file-tree.ts", "feedback.css", "control-count.tsx", "separator.css", "menubar.tsx", "selection-indicator.css", "price.tsx", "time-zone.ts", "sort-order.test.ts", "kbd.tsx", "code-text.ts", "composer.tsx", "gift-card.tsx", "panel-sizes.test.ts", "citation-marks.ts", "theme-strawberry.css", "order-savings.tsx", "use-follow-end.ts", "badge.css", "error-reports.ts", "is-composing.ts", "code-block.css", "number-field.css", "sidebar.css", "plan.css", "content-transition.tsx", "till-card.tsx", "message.css", "rating.css", "file-changes.css", "use-wake-lock.ts", "page-header.css", "marker.css", "segment-pointer.ts", "bar-code.test.ts", "shadcn-bridge.css", "payment-card-fields.css", "stable-width-text.tsx", "selected-lines.ts", "soft-ground.test.ts", "text-morph.tsx", "search-field.tsx", "toast.css", "time-format.ts", "state-sign.css", "reading-place.ts", "address-china.ts", "page-contents.css", "ui-text.tsx", "counted-amount.tsx", "card-face.css", "picker-field.tsx", "theme-sesame.css", "dialog.tsx", "chip-remove.tsx", "address-postal-code.tsx", "fonts-ko.css", "menu.tsx", "button.css", "line-hand.ts", "toggle.css", "composer-keys.test.ts", "audio-visualizer.css", "column-layout.test.ts", "strong-ground.ts", "badge.tsx", "order-savings.css", "sidebar-inset.test.ts", "chat-follow.ts", "code-block.tsx", "calendar-days.test.ts", "number-field.tsx", "sidebar.tsx", "plan.tsx", "content-transition.css", "trip-gaps.ts", "till-card.css", "review-state.test.ts", "rating.tsx", "message.tsx", "file-changes.tsx", "spinner-film.ts", "table.tsx", "avatar.css", "frame-nudge.ts", "button-pair.tsx", "carousel-stops.test.ts", "run-state.test.ts", "small-mochi.tsx", "proposed-change.tsx", "change-bar.tsx", "address-list.ts", "finding-list.tsx", "address-agreement.test.ts", "control-count.css", "feedback.tsx", "menubar.css", "separator.tsx", "column-layout.ts", "price.css", "selection-indicator.tsx", "address-building.tsx", "money-format.ts", "kbd.css", "code-text.test.ts", "soft-shape.ts", "voice-motion.ts", "gift-card.css", "thread-path.test.ts", "composer.css", "page-contents.tsx", "success-glow.css", "card-face.tsx", "picker-field.css", "use-auto-height.ts", "code-lines.ts", "money-format.test.ts", "chip-remove.css", "dialog.css", "address-postal-code.css", "segment-forms.ts", "button.tsx", "use-time-zone.ts", "menu.css", "segmented.css", "toggle.tsx", "audio-visualizer.tsx", "page-header.tsx", "fonts.css", "ground-arrival.test.ts", "marker.tsx", "citation-marks.test.ts", "address-agreement.ts", "payment-card-fields.tsx", "context-use.ts", "search-field.css", "text-morph.css", "edge-scroll.ts", "toast.tsx", "state-sign.tsx", "icon-tint.ts", "page.tsx", "ranking.test.ts", "checkbox.tsx", "list-highlight.tsx", "run-in-background.ts", "chat-thread.tsx", "whole-numbers.test.tsx", "address-path.css", "thread-path.ts", "glow-bounds.test.ts", "postal-code-field.tsx", "price-offers.css", "no-login.ts", "chart-shape.ts", "option-list.tsx", "payment-code.tsx", "spinner.tsx", "theme-ink.css", "soft-code.ts", "crumb-fold.test.ts", "breadcrumb.css", "collapsible.tsx", "code-input.css", "traced-text.css", "frame-size.ts", "bar-code.ts", "stat-tile.tsx", "code-changes.tsx", "address-panel.tsx", "glide.ts", "action-bar.css", "carousel-stops.ts", "base.css", "card-footer.tsx", "avatar-initials.ts", "calendar-days.ts", "code-versions.css", "switch.css", "timeline.css", "calendar.css", "round-selection.ts", "step-track.css", "select.tsx", "payment-order.test.ts", "scan-code.css", "use-sideways-wheel.ts", "textarea.tsx", "panel-line.css", "input.tsx", "recording-moments.test.ts", "presence.css", "skeleton-shape.css", "shimmer-text.tsx", "error-banner.tsx", "address.ts", "review-strip.css", "attachment.tsx", "beside.test.ts", "panel-sizes.ts", "skeleton.tsx", "notice.tsx", "plate-motion.ts", "payment-card.tsx", "redeem-text.ts", "drawer-pull.test.ts", "sortable-list.css", "radio-group.css", "success-glow.ts", "segment-forms.test.ts", "toggle-icon.tsx", "activity-row.tsx", "command.css", "source-conflict.tsx", "document-view.css", "header-layout.ts", "fonts-zh-hant.css", "theme-technology.css", "context-menu.tsx", "use-audio-level.ts", "form.tsx", "digits-input.tsx", "carousel.tsx"]);
  const partOf = (path) => folders.includes(dirname5(path)) && (known === undefined || known.has(basename3(path))) ? basename3(path).replace(/\.\w+$/, "") : undefined;
  const all = [...texts].map(([path, text]) => sourceOf(path, text, partOf(path)));
  const packages = sheetsOfPackages(root, [...texts.values()]);
  const names = namesOf([
    ...all,
    ...[...packages.found].map(([path, text]) => sourceOf(path, text))
  ], typeof ["--color-accent-chip", "--color-accent-fill", "--color-accent-ink", "--color-accent-line", "--color-accent-mark", "--color-accent-pressed", "--color-accent-tint", "--color-ai", "--color-ai-border", "--color-ai-line", "--color-ai-selected", "--color-ai-strong", "--color-ai-tint", "--color-border", "--color-border-hold", "--color-border-hover", "--color-border-panel", "--color-border-strong", "--color-check-border", "--color-check-locked", "--color-choice-hover", "--color-choice-pressed", "--color-code-comment", "--color-code-constant", "--color-code-keyword", "--color-code-name", "--color-code-string", "--color-control", "--color-control-hover", "--color-danger", "--color-danger-deep", "--color-danger-fill", "--color-danger-line", "--color-danger-pressed", "--color-danger-sign", "--color-danger-solid", "--color-danger-tint", "--color-danger-wash", "--color-day-off", "--color-desk", "--color-dough", "--color-field", "--color-fill", "--color-fill-quiet", "--color-frost", "--color-glass", "--color-hit", "--color-hit-current", "--color-ink", "--color-knob", "--color-list-hover", "--color-on-accent-fill", "--color-on-accent-tint", "--color-on-danger-solid", "--color-on-hit", "--color-on-ink", "--color-on-selection", "--color-on-solid", "--color-on-thumb", "--color-on-tooltip", "--color-popover", "--color-quiet-press", "--color-row-hover", "--color-scrollbar", "--color-scrollbar-active", "--color-scrollbar-track", "--color-selection", "--color-series-1", "--color-series-2", "--color-series-3", "--color-series-4", "--color-series-5", "--color-sign-ground", "--color-skeleton", "--color-skeleton-shine", "--color-subtle", "--color-success", "--color-success-fill", "--color-success-sign", "--color-success-tint", "--color-sunken", "--color-surface", "--color-switch", "--color-switch-hover", "--color-tag", "--color-tag-hover", "--color-text", "--color-text-2", "--color-text-3", "--color-text-muted", "--color-text-strong", "--color-thumb", "--color-tooltip", "--color-track", "--color-warning", "--color-warning-deep", "--color-warning-fill", "--color-warning-line", "--color-warning-sign", "--color-warning-tint", "--control-gap", "--control-inset", "--duration-fade-in", "--duration-fade-out", "--duration-gentle", "--duration-lively", "--duration-pop-in", "--duration-pop-out", "--duration-press", "--duration-release", "--duration-screen", "--ease", "--ease-arrive", "--ease-leave", "--ease-move", "--fade-in", "--fade-out", "--font-body", "--font-body-ko", "--font-body-latin", "--font-body-zh", "--font-body-zh-hant", "--glass-blur", "--glow-color", "--glow-duration", "--glow-spread", "--group-gap", "--layer-over-panel", "--layer-panel", "--layer-popover", "--layer-raised", "--layer-tooltip", "--leading-body", "--leading-figure", "--leading-heading", "--leading-label", "--leading-note", "--leading-page", "--leading-subtitle", "--leading-tiny", "--leading-title", "--menu-gap", "--radius-bar", "--radius-button", "--radius-button-compact", "--radius-button-group", "--radius-button-tiny", "--radius-card", "--radius-control", "--radius-dialog", "--radius-full", "--radius-inside", "--radius-section", "--radius-sheet", "--radius-tag", "--radius-tool", "--section-air", "--shadow-compact", "--shadow-floating", "--shadow-popover", "--shadow-raised", "--size-sign", "--space-1", "--space-10", "--space-12", "--space-16", "--space-2", "--space-3", "--space-4", "--space-5", "--space-6", "--space-7", "--space-8", "--spring-gentle", "--spring-lively", "--spring-release", "--spring-snappy", "--squircle-extent", "--squircle-offset", "--surface-radius-card", "--surface-radius-control", "--surface-radius-dialog", "--surface-radius-inside", "--surface-radius-low", "--surface-radius-section", "--surface-radius-sheet", "--text-body", "--text-figure", "--text-heading", "--text-label", "--text-lead", "--text-note", "--text-page", "--text-subtitle", "--text-tiny", "--text-title", "--width-dialog-large", "--width-dialog-regular", "--width-dialog-small", "--width-dialog-wide", "ui-accordion", "ui-accordion__chevron", "ui-accordion__content", "ui-accordion__header", "ui-accordion__item", "ui-accordion__label", "ui-accordion__panel", "ui-accordion__trigger", "ui-action-bar", "ui-action-bar__text", "ui-activity-row", "ui-activity-row-in", "ui-activity-row__chevron", "ui-activity-row__detail", "ui-activity-row__icon", "ui-activity-row__lead", "ui-activity-row__row", "ui-activity-row__sign", "ui-activity-row__text", "ui-activity-row__time", "ui-address", "ui-address-choice", "ui-address-choice__above", "ui-address-choice__name", "ui-address-codes__part", "ui-address-filled", "ui-address-flight", "ui-address-group", "ui-address-group--rows", "ui-address-group--told", "ui-address-group__heading", "ui-address-group__names", "ui-address-note", "ui-address-panel", "ui-address-panel__list", "ui-address-panel__notice", "ui-address-panel__outline", "ui-address-panel__scroll", "ui-address-panel__stage", "ui-address-path", "ui-address-path__gone", "ui-address-path__piece", "ui-address-path__piece--new", "ui-address-piece-in", "ui-address-places", "ui-address-places__clear", "ui-address-places__end", "ui-address-places__names", "ui-address-places__number", "ui-address-places__row", "ui-address-places__wait", "ui-agent-field", "ui-agent-field__actions", "ui-agent-field__asks", "ui-agent-field__body", "ui-agent-field__difference", "ui-agent-field__empty", "ui-agent-field__group", "ui-agent-field__line", "ui-agent-field__name", "ui-agent-field__note", "ui-agent-field__own", "ui-agent-field__panel", "ui-agent-field__reading", "ui-agent-field__readings", "ui-agent-field__state", "ui-agent-field__text", "ui-agent-field__value", "ui-agent-steps", "ui-agent-steps__list", "ui-agent-steps__step", "ui-anchored-popover", "ui-approval", "ui-approval-in", "ui-approval__buttons", "ui-approval__foot", "ui-approval__request", "ui-approval__result", "ui-approval__room", "ui-approval__said", "ui-approval__still", "ui-approval__words", "ui-attachment", "ui-attachment--compact", "ui-attachment--opens", "ui-attachment-list", "ui-attachment-list--rows", "ui-attachment__actions", "ui-attachment__detail", "ui-attachment__end", "ui-attachment__error", "ui-attachment__icon", "ui-attachment__name", "ui-attachment__open", "ui-attachment__picture", "ui-attachment__share", "ui-attachment__start", "ui-attachment__text", "ui-attendee-answered", "ui-attendee-list", "ui-attendee-list__lines", "ui-attendee-list__name", "ui-attendee-list__note", "ui-attendee-list__person", "ui-attendee-list__sign", "ui-attendee-list__state", "ui-attendee-list__time", "ui-audio-visualizer", "ui-audio-visualizer__bar", "ui-audio-visualizer__fill", "ui-audio-visualizer__lines", "ui-availability", "ui-availability-laid", "ui-availability__busy", "ui-availability__chosen", "ui-availability__day", "ui-availability__ghost", "ui-availability__head", "ui-availability__heads", "ui-availability__hint", "ui-availability__hours", "ui-availability__legend", "ui-availability__open", "ui-availability__plane", "ui-availability__proposal", "ui-availability__scroll", "ui-availability__sheet", "ui-availability__there", "ui-availability__time", "ui-availability__view", "ui-availability__week", "ui-availability__who", "ui-availability__words", "ui-availability__zone", "ui-availability__zone-name", "ui-avatar", "ui-avatar--accent", "ui-avatar--ai", "ui-avatar--compact", "ui-avatar--danger", "ui-avatar--large", "ui-avatar--neutral", "ui-avatar--regular", "ui-avatar--small", "ui-avatar--success", "ui-avatar--tag", "ui-avatar--tiny", "ui-avatar--warning", "ui-avatar-group", "ui-avatar-mochi", "ui-avatar-mochi--chestnut", "ui-avatar-mochi--chocolate", "ui-avatar-mochi--kinako", "ui-avatar-mochi--mandarin", "ui-avatar-mochi--matcha", "ui-avatar-mochi--mugwort", "ui-avatar-mochi--plain", "ui-avatar-mochi--red-bean", "ui-avatar-mochi--sakura", "ui-avatar-mochi--sesame", "ui-avatar-mochi--strawberry", "ui-avatar-mochi--yuzu", "ui-avatar-mochi__back", "ui-avatar-mochi__body", "ui-avatar-mochi__cheeks", "ui-avatar-mochi__detail", "ui-avatar-mochi__face", "ui-avatar-mochi__green", "ui-avatar-mochi__light", "ui-avatar-mochi__look", "ui-avatar-mochi__open", "ui-avatar-mochi__shade", "ui-avatar-mochi__whole", "ui-avatar__face", "ui-avatar__fallback", "ui-avatar__image", "ui-badge", "ui-badge--pointed", "ui-badge--row", "ui-beside-words", "ui-bold-room", "ui-booking-card", "ui-booking-card__booked", "ui-booking-card__facts", "ui-booking-card__head", "ui-booking-card__lines", "ui-booking-card__main", "ui-booking-card__note", "ui-booking-card__number", "ui-booking-card__path", "ui-booking-card__place", "ui-booking-card__price", "ui-booking-card__stub", "ui-booking-card__time", "ui-booking-card__title", "ui-booking-card__way", "ui-booking-card__words", "ui-booking-stub", "ui-breadcrumb", "ui-breadcrumb__arrow", "ui-breadcrumb__folded", "ui-breadcrumb__item", "ui-breadcrumb__link", "ui-breadcrumb__list", "ui-breadcrumb__name", "ui-breadcrumb__page", "ui-button", "ui-button--ai", "ui-button--compact", "ui-button--danger", "ui-button--danger-soft", "ui-button--danger-tint", "ui-button--ghost", "ui-button--plain", "ui-button--primary", "ui-button--quiet", "ui-button--regular", "ui-button--secondary", "ui-button--small", "ui-button--surface", "ui-button--tiny", "ui-button--warning", "ui-button--warning-soft", "ui-button-pair", "ui-button-pair__label", "ui-button-pair__text", "ui-button-row", "ui-button-row--end", "ui-calendar", "ui-calendar-in", "ui-calendar__band", "ui-calendar__day", "ui-calendar__days", "ui-calendar__foot", "ui-calendar__head", "ui-calendar__months", "ui-calendar__note", "ui-calendar__title", "ui-calendar__weekday", "ui-calendar__weekdays", "ui-card", "ui-card--large", "ui-card--small", "ui-card-face", "ui-card-face__body", "ui-card-face__lean", "ui-card-face__side", "ui-card-face__side--back", "ui-card-pattern", "ui-card-pattern__layer", "ui-card-wallet", "ui-card-wallet__cards", "ui-card-wallet__pocket", "ui-card-wallet__stage", "ui-card__actions", "ui-card__description", "ui-card__footer", "ui-card__footer-sheet", "ui-card__header", "ui-card__link", "ui-card__media", "ui-card__text", "ui-card__title", "ui-card__title-row", "ui-carousel", "ui-carousel__controls", "ui-carousel__count", "ui-carousel__dot", "ui-carousel__dots", "ui-carousel__fade", "ui-carousel__frame", "ui-carousel__item", "ui-carousel__thumb", "ui-carousel__thumbs", "ui-carousel__view", "ui-carried", "ui-centered-page", "ui-centered-page__view", "ui-change-bar", "ui-change-bar-waits", "ui-change-bar__all", "ui-change-bar__choice", "ui-change-bar__count", "ui-change-bar__rest", "ui-change-bar__row", "ui-change-bar__says", "ui-change-bar__sign", "ui-change-bar__steps", "ui-change-card", "ui-change-card__buttons", "ui-change-card__code", "ui-change-card__end", "ui-change-card__fold", "ui-change-card__foot", "ui-change-card__inside", "ui-change-card__lines", "ui-change-card__reason", "ui-change-card__row", "ui-change-card__together", "ui-change-card__tools", "ui-change-comes", "ui-change-foot", "ui-change-list", "ui-change-list__label", "ui-change-list__note", "ui-change-list__place", "ui-change-list__row", "ui-change-list__sign", "ui-change-list__state", "ui-change-list__undo", "ui-change-mark", "ui-change-mark__place", "ui-change-mark__sign", "ui-change-mark__width", "ui-change-mark__words", "ui-change-row", "ui-change-steps", "ui-change-summary", "ui-change-summary__actions", "ui-change-summary__outcome", "ui-change-summary__place", "ui-change-summary__places", "ui-change-summary__text", "ui-change-summary__title", "ui-change-works", "ui-changed-text", "ui-chart", "ui-chart__alone", "ui-chart__bar", "ui-chart__body", "ui-chart__cursor", "ui-chart__empty", "ui-chart__frame", "ui-chart__ground-foot", "ui-chart__ground-top", "ui-chart__hit", "ui-chart__legend", "ui-chart__level", "ui-chart__lines", "ui-chart__mark", "ui-chart__name", "ui-chart__names", "ui-chart__plot", "ui-chart__point", "ui-chart__rail", "ui-chart__rail--tip", "ui-chart__rule", "ui-chart__scale", "ui-chart__sign", "ui-chart__sizer", "ui-chart__stroke", "ui-chart__swatch", "ui-chart__tick", "ui-chart__tip", "ui-chart__tip-name", "ui-chart__tip-row", "ui-chat-questions", "ui-chat-questions__item", "ui-chat-questions__place", "ui-chat-thread", "ui-chat-thread__column", "ui-chat-thread__earlier", "ui-chat-thread__foot", "ui-chat-thread__item", "ui-chat-thread__latest", "ui-chat-thread__room", "ui-chat-thread__scroll", "ui-chat-thread__stage", "ui-chat-thread__view", "ui-checkbox", "ui-checkbox-group", "ui-checkbox__check", "ui-checkbox__dash", "ui-checkbox__mark", "ui-chip", "ui-chip--accent", "ui-chip--ai", "ui-chip--danger", "ui-chip--neutral", "ui-chip--quiet", "ui-chip--success", "ui-chip--warning", "ui-chip--white", "ui-chip-remove", "ui-chrome", "ui-code-block", "ui-code-block__code", "ui-code-block__head", "ui-code-block__name", "ui-code-block__scroll", "ui-code-changes", "ui-code-changes__change", "ui-code-changes__chunk", "ui-code-changes__fold", "ui-code-changes__foot", "ui-code-changes__ground", "ui-code-changes__gutter", "ui-code-changes__head", "ui-code-changes__line", "ui-code-changes__lines", "ui-code-changes__mark", "ui-code-changes__outcome", "ui-code-changes__pair", "ui-code-changes__reason", "ui-code-changes__scroll", "ui-code-changes__step", "ui-code-changes__told", "ui-code-changes__view", "ui-code-command", "ui-code-command__scroll", "ui-code-command__text", "ui-code-input", "ui-code-input-blink", "ui-code-input-come", "ui-code-input-refuse", "ui-code-input-show", "ui-code-input__back", "ui-code-input__caret", "ui-code-input__cell", "ui-code-input__cells", "ui-code-input__dash", "ui-code-input__field", "ui-code-input__letter", "ui-code-input__paste", "ui-code-input__place", "ui-code-input__ring", "ui-code-input__seal", "ui-code-input__sign", "ui-code-input__word", "ui-code-versions__head", "ui-code-versions__lines", "ui-code-versions__names", "ui-collapsible", "ui-collapsible__arrows", "ui-collapsible__chevron", "ui-collapsible__content", "ui-collapsible__label", "ui-collapsible__panel", "ui-collapsible__trailing", "ui-collapsible__trigger", "ui-combobox-chip", "ui-combobox-chip-in", "ui-combobox-chips", "ui-combobox-chips__input", "ui-combobox-chips__row", "ui-combobox-empty", "ui-combobox-footer", "ui-combobox-search", "ui-combobox__button", "ui-combobox__clear", "ui-command", "ui-command-dialog", "ui-command-versions", "ui-command__body", "ui-command__close", "ui-command__empty", "ui-command__group", "ui-command__head", "ui-command__icon", "ui-command__input", "ui-command__item", "ui-command__lead", "ui-command__list", "ui-command__more", "ui-command__name", "ui-command__rows", "ui-command__waiting", "ui-comparison", "ui-comparison__alike", "ui-comparison__fold", "ui-comparison__folded", "ui-comparison__group", "ui-comparison__picture", "ui-comparison__sign", "ui-comparison__table", "ui-composer", "ui-composer__arrow", "ui-composer__attachments", "ui-composer__box", "ui-composer__drop", "ui-composer__hint", "ui-composer__row", "ui-composer__send", "ui-composer__square", "ui-composer__stop", "ui-composer__tools", "ui-composer__waves", "ui-content", "ui-content-transition", "ui-content-transition__layer", "ui-context-meter", "ui-context-meter__card", "ui-context-meter__parts", "ui-context-meter__ring", "ui-context-meter__share", "ui-control-count", "ui-conversation", "ui-copy-button", "ui-data-in", "ui-data-table", "ui-data-table__arrow", "ui-data-table__bar", "ui-data-table__box", "ui-data-table__card", "ui-data-table__cards", "ui-data-table__empty", "ui-data-table__foot", "ui-data-table__line", "ui-data-table__pairs", "ui-data-table__range", "ui-data-table__scroll", "ui-data-table__sort", "ui-data-table__table", "ui-data-table__title", "ui-data-table__tools", "ui-data-table__views", "ui-date-label", "ui-date-label__date", "ui-date-trigger", "ui-date-trigger__value", "ui-description-list", "ui-description-list--stacked", "ui-description-list__item", "ui-description-list__note", "ui-dialog", "ui-dialog--full", "ui-dialog--large", "ui-dialog--small", "ui-dialog--wide", "ui-dialog__backdrop", "ui-dialog__body", "ui-dialog__close", "ui-dialog__description", "ui-dialog__footer", "ui-dialog__header", "ui-dialog__icon", "ui-dialog__icon--ai", "ui-dialog__icon--danger", "ui-dialog__icon--warning", "ui-dialog__scroll", "ui-dialog__title", "ui-dialog__title--large", "ui-dictation", "ui-dictation__asking", "ui-dictation__end", "ui-dictation__middle", "ui-dictation__run", "ui-dictation__time", "ui-dictation__voice", "ui-document-page", "ui-document-place", "ui-document-place__words", "ui-document-view", "ui-document-view__frame", "ui-document-view__page", "ui-document-view__zoom", "ui-drag-veil", "ui-draw-check", "ui-drawer", "ui-drawer--afloat", "ui-drawer--bottom", "ui-drawer--large", "ui-drawer--left", "ui-drawer--right", "ui-drawer--top", "ui-drawer__backdrop", "ui-drawer__body", "ui-drawer__close", "ui-drawer__content", "ui-drawer__description", "ui-drawer__far", "ui-drawer__far--ground", "ui-drawer__far--line", "ui-drawer__footer", "ui-drawer__handle", "ui-drawer__header", "ui-drawer__scroll", "ui-drawer__title", "ui-drawer__viewport", "ui-drawer__viewport--bottom", "ui-drawer__viewport--left", "ui-drawer__viewport--right", "ui-drawer__viewport--top", "ui-drawn-check", "ui-editable-content", "ui-editable-content__edit", "ui-editable-content__row", "ui-empty-state", "ui-empty-state-in", "ui-empty-state__actions", "ui-empty-state__description", "ui-empty-state__icon", "ui-empty-state__text", "ui-empty-state__title", "ui-encloses", "ui-even-signs", "ui-feedback-button", "ui-feedback-button__face", "ui-feedback-button__lead", "ui-field", "ui-field-box", "ui-field-box--compact", "ui-field-box--large", "ui-field-box--small", "ui-field-box__control", "ui-field-box__plate", "ui-field-box__side", "ui-field-box__side--end", "ui-field-error-leave", "ui-field-trigger", "ui-field-trigger__icon", "ui-field-trigger__value", "ui-field__description", "ui-field__error", "ui-field__error--leaving", "ui-field__label", "ui-field__message", "ui-field__note", "ui-field__sign", "ui-fieldset", "ui-fieldset__legend", "ui-file-changes", "ui-file-changes__branch", "ui-file-changes__chevron", "ui-file-changes__folder", "ui-file-changes__head", "ui-file-changes__icon", "ui-file-changes__lines", "ui-file-changes__name", "ui-file-changes__panel", "ui-file-changes__row", "ui-file-changes__start", "ui-file-changes__title", "ui-file-drop", "ui-file-drop__ask", "ui-file-drop__files", "ui-file-drop__ground", "ui-file-drop__input", "ui-file-drop__let-go", "ui-file-drop__limits", "ui-file-drop__or", "ui-file-drop__words", "ui-finding-comes", "ui-finding-list", "ui-finding-list__item", "ui-finding-list__kind", "ui-finding-list__place", "ui-finding-list__row", "ui-finding-list__text", "ui-form", "ui-form-actions", "ui-form-control-label", "ui-form-control-label--card", "ui-form-control-label--end", "ui-form-control-label__control", "ui-form-control-label__description", "ui-form-control-label__label", "ui-form-control-label__text", "ui-form-row", "ui-form__failure", "ui-gift-card", "ui-gift-card__drawing", "ui-gift-card__figure", "ui-gift-card__foot", "ui-gift-card__from", "ui-gift-card__head", "ui-gift-card__label", "ui-gift-card__left", "ui-gift-card__letter", "ui-gift-card__mark", "ui-gift-card__message", "ui-gift-card__name", "ui-gift-card__sum", "ui-gift-card__until", "ui-gift-looks", "ui-gift-looks__look", "ui-gold-ground", "ui-highlight-row", "ui-holder", "ui-holds-sign", "ui-hover-fade", "ui-icon", "ui-icon--gradient", "ui-icon--sign", "ui-icon--tinted", "ui-icon-button", "ui-icon-button--compact", "ui-icon-button--counted", "ui-icon-button--danger", "ui-icon-button--ghost", "ui-icon-button--plain", "ui-icon-button--primary", "ui-icon-button--quiet", "ui-icon-button--secondary", "ui-icon-button--small", "ui-icon-button--success", "ui-icon-button--tiny", "ui-icon__stop", "ui-icon__stop--deep", "ui-icon__stop--theme", "ui-ink-box", "ui-inline-citation", "ui-inline-citation__hold", "ui-inline-counts__item", "ui-inline-edit", "ui-inline-edit--single", "ui-inline-edit__input", "ui-inline-edit__marks", "ui-inline-edit__mirror", "ui-inline-meta--uniform", "ui-inline-meta__item", "ui-kbd", "ui-label", "ui-line-sign", "ui-lined", "ui-list", "ui-list-header", "ui-list-highlight", "ui-list-highlight--hover", "ui-list-highlight--spare", "ui-list-label", "ui-list-label__text", "ui-list-unread-glow", "ui-list__actions", "ui-list__arrow", "ui-list__cell", "ui-list__cells", "ui-list__count", "ui-list__description", "ui-list__item", "ui-list__line", "ui-list__meta", "ui-list__row", "ui-list__status", "ui-list__text", "ui-list__title", "ui-list__unread", "ui-list__words", "ui-local-time", "ui-mark-comes", "ui-marker", "ui-marker--line", "ui-marker__body", "ui-marker__leading", "ui-marker__text", "ui-member-card", "ui-member-card--grows", "ui-member-card__background", "ui-member-card__figure", "ui-member-card__foot", "ui-member-card__head", "ui-member-card__label", "ui-member-card__level", "ui-member-card__mark", "ui-member-card__name", "ui-member-card__note", "ui-member-card__points", "ui-member-card__stamp", "ui-member-card__stamps", "ui-member-card__sum", "ui-member-card__track", "ui-member-card__unit", "ui-member-card__worth", "ui-member-link", "ui-member-link__answer", "ui-member-link__count", "ui-member-link__found", "ui-member-link__head", "ui-member-link__mark", "ui-member-link__name", "ui-member-link__sign", "ui-menu", "ui-menu__check", "ui-menu__group", "ui-menu__item", "ui-menu__item--choice", "ui-menu__item--danger", "ui-menu__label", "ui-menu__more", "ui-menu__positioner", "ui-menu__separator", "ui-menu__shortcut", "ui-menubar", "ui-menubar__menu", "ui-menubar__trigger", "ui-message", "ui-message-editor", "ui-message-fade", "ui-message-in", "ui-message-pulse", "ui-message-queue", "ui-message-queue__actions", "ui-message-queue__icon", "ui-message-queue__item", "ui-message-queue__line", "ui-message-queue__row", "ui-message-queue__text", "ui-message-versions", "ui-message-versions__count", "ui-message__actions", "ui-message__content", "ui-meter", "ui-meter--accent", "ui-meter--ai", "ui-meter--danger", "ui-meter--success", "ui-meter--warning", "ui-meter__fill", "ui-meter__label", "ui-meter__track", "ui-meter__value", "ui-model-picker", "ui-model-picker__half", "ui-model-picker__note", "ui-model-picker__option", "ui-model-picker__text", "ui-navigation-menu", "ui-navigation-menu__chevron", "ui-navigation-menu__content", "ui-navigation-menu__description", "ui-navigation-menu__fold", "ui-navigation-menu__folds", "ui-navigation-menu__link", "ui-navigation-menu__links", "ui-navigation-menu__list", "ui-navigation-menu__name", "ui-navigation-menu__popup", "ui-navigation-menu__positioner", "ui-navigation-menu__text", "ui-navigation-menu__title", "ui-navigation-menu__viewport", "ui-neighbour", "ui-notice", "ui-notice__actions", "ui-notice__body", "ui-notice__close", "ui-notice__head", "ui-notice__row", "ui-notice__sheet", "ui-notice__sign", "ui-notice__text", "ui-notice__title", "ui-number-field", "ui-number-field__step", "ui-number-field__steps", "ui-number-field__unit", "ui-option", "ui-option-columns", "ui-option-columns__unit", "ui-option-group", "ui-option-group__label", "ui-option-list", "ui-option-popup", "ui-option-positioner", "ui-option-scroll", "ui-option-separator", "ui-option__cell", "ui-option__check", "ui-option__description", "ui-option__icon--beside-lines", "ui-option__label", "ui-option__line", "ui-option__text", "ui-order-code", "ui-order-saving", "ui-order-saving__head", "ui-order-saving__head--pressed", "ui-order-saving__left", "ui-order-saving__mark", "ui-order-saving__name", "ui-order-saving__note", "ui-order-saving__off", "ui-order-saving__panel", "ui-order-saving__sums", "ui-order-saving__text", "ui-order-savings", "ui-order-savings__line", "ui-order-savings__pay", "ui-order-savings__rows", "ui-order-savings__total", "ui-order-summary", "ui-order-summary__amount", "ui-order-summary__items", "ui-order-summary__lines", "ui-order-summary__note", "ui-order-summary__parts", "ui-order-summary__picture", "ui-order-summary__sum", "ui-order-summary__total", "ui-page", "ui-page-contents", "ui-page-contents--line", "ui-page-contents__chevron", "ui-page-contents__label", "ui-page-contents__line", "ui-page-contents__list", "ui-page-contents__name", "ui-page-contents__popup", "ui-page-contents__row", "ui-page-contents__scroll", "ui-page-contents__view", "ui-page-contents__words", "ui-page-header", "ui-page-header__actions", "ui-page-header__nav", "ui-page-title", "ui-page-title__edit", "ui-page-title__field", "ui-page-title__icon", "ui-page-title__row", "ui-page-title__tail", "ui-page-title__text", "ui-page__body", "ui-page__column", "ui-pagination", "ui-pagination--compact", "ui-pagination__body", "ui-pagination__number", "ui-pagination__position", "ui-pagination__row", "ui-pagination__slot", "ui-pagination__wish", "ui-panel-line", "ui-panel-line__grip", "ui-payment-card", "ui-payment-card-fields", "ui-payment-card-fields__code", "ui-payment-card-fields__expiry", "ui-payment-card-fields__name", "ui-payment-card-fields__number", "ui-payment-card-form", "ui-payment-card-form__row", "ui-payment-card__chip", "ui-payment-card__code", "ui-payment-card__code-label", "ui-payment-card__date", "ui-payment-card__digit", "ui-payment-card__digits", "ui-payment-card__ending", "ui-payment-card__expiry", "ui-payment-card__expiry-label", "ui-payment-card__frame", "ui-payment-card__full", "ui-payment-card__mark", "ui-payment-card__marks", "ui-payment-card__name", "ui-payment-card__network", "ui-payment-card__number", "ui-payment-card__place", "ui-payment-card__safe", "ui-payment-card__sign", "ui-payment-card__signature", "ui-payment-card__slash", "ui-payment-card__stripe", "ui-payment-code", "ui-payment-code__drawing", "ui-payment-code__plate", "ui-payment-code__renew", "ui-payment-code__side", "ui-payment-code__time", "ui-payment-code__track", "ui-payment-mark", "ui-payment-mark__color", "ui-payment-mark__mono", "ui-payment-method", "ui-payment-method-list", "ui-payment-method-list__group", "ui-payment-method-list__heading", "ui-payment-method-list__more", "ui-payment-method-list__more-count", "ui-payment-method-list__more-label", "ui-payment-method-list__rest", "ui-payment-method__head", "ui-payment-method__mark", "ui-payment-method__name", "ui-payment-method__note", "ui-payment-method__panel", "ui-payment-method__text", "ui-payment-method__trailing", "ui-payment-method__words", "ui-picture-row", "ui-pie", "ui-pie__amount", "ui-pie__grain", "ui-pie__middle", "ui-pie__none", "ui-pie__part", "ui-pie__parts", "ui-pie__ring", "ui-pie__slice", "ui-plan", "ui-plan__bar", "ui-plan__chevron", "ui-plan__count", "ui-plan__head", "ui-plan__title", "ui-points-amount", "ui-points-amount__field", "ui-points-amount__row", "ui-pop", "ui-popover", "ui-popover--padded", "ui-popover__description", "ui-popover__positioner", "ui-popover__title", "ui-postal-code__box", "ui-postal-code__input", "ui-press", "ui-press-apart", "ui-press-whole", "ui-preview-card", "ui-preview-card__detail", "ui-preview-card__head", "ui-preview-card__lines", "ui-preview-card__positioner", "ui-preview-card__text", "ui-preview-card__title", "ui-preview-card__trigger", "ui-price", "ui-price--large", "ui-price--small", "ui-price-offers", "ui-price-offers__check", "ui-price-offers__end", "ui-price-offers__item", "ui-price-offers__lines", "ui-price-offers__more", "ui-price-offers__name", "ui-price-offers__parts", "ui-price-offers__shop", "ui-price__amount", "ui-price__earlier", "ui-price__now", "ui-price__per", "ui-price__variants", "ui-price__word", "ui-progress", "ui-progress--accent", "ui-progress--ai", "ui-progress--danger", "ui-progress--success", "ui-progress--warning", "ui-progress-travel", "ui-progress__fill", "ui-progress__label", "ui-progress__track", "ui-progress__value", "ui-proposed-change", "ui-proposed-change__actions", "ui-proposed-change__foot", "ui-proposed-change__own", "ui-proposed-change__reason", "ui-proposed-change__text", "ui-proposed-changes", "ui-proposed-changes__ground", "ui-proposed-changes__thread", "ui-prose", "ui-prose__scroll", "ui-prose__table", "ui-questionnaire", "ui-questionnaire-in", "ui-questionnaire__asked", "ui-questionnaire__back", "ui-questionnaire__closed", "ui-questionnaire__content", "ui-questionnaire__count", "ui-questionnaire__edit", "ui-questionnaire__end", "ui-questionnaire__foot", "ui-questionnaire__given", "ui-questionnaire__head", "ui-questionnaire__note", "ui-questionnaire__onward", "ui-questionnaire__own", "ui-questionnaire__page", "ui-questionnaire__sent", "ui-questionnaire__skip", "ui-questionnaire__stage", "ui-questionnaire__summary", "ui-questionnaire__title", "ui-questionnaire__words", "ui-radio", "ui-radio-group", "ui-radio-tile", "ui-radio-tile__apart", "ui-radio-tile__badge", "ui-radio-tile__check", "ui-radio-tile__chosen", "ui-radio-tile__differences", "ui-radio-tile__lines", "ui-radio-tile__name", "ui-radio-tile__note", "ui-radio-tile__reason", "ui-radio-tile__recommended", "ui-radio-tile__swatch", "ui-ranked-choice", "ui-ranked-choice__because", "ui-ranked-choice__body", "ui-ranked-choice__check", "ui-ranked-choice__counting", "ui-ranked-choice__criteria", "ui-ranked-choice__drawback", "ui-ranked-choice__facts", "ui-ranked-choice__head", "ui-ranked-choice__item", "ui-ranked-choice__label", "ui-ranked-choice__list", "ui-ranked-choice__more", "ui-ranked-choice__name", "ui-ranked-choice__pending", "ui-ranked-choice__picture", "ui-ranked-choice__price", "ui-ranked-choice__strand", "ui-rating", "ui-rating--given", "ui-rating--large", "ui-rating--small", "ui-rating__figures", "ui-rating__row", "ui-rating__star", "ui-rating__stars", "ui-rating__stars--filled", "ui-read-aloud", "ui-read-aloud-body", "ui-read-aloud-halo", "ui-read-aloud__bar", "ui-read-aloud__bars", "ui-read-aloud__body", "ui-read-aloud__main", "ui-read-aloud__play", "ui-read-aloud__signs", "ui-read-aloud__speaker", "ui-read-aloud__stop", "ui-reasoning", "ui-reasoning__scroll", "ui-reasoning__text", "ui-recording", "ui-recording__at", "ui-recording__clock", "ui-recording__gap", "ui-recording__lines", "ui-recording__mark", "ui-recording__marks", "ui-recording__needle", "ui-recording__part", "ui-recording__player", "ui-recording__seek", "ui-recording__strip", "ui-recording__track", "ui-recording__wave", "ui-recording__words", "ui-redeem-code", "ui-redeem-code__apply", "ui-redeem-code__code", "ui-redeem-code__done", "ui-redeem-code__field", "ui-redeem-code__gain", "ui-redeem-code__remove", "ui-redeem-code__row", "ui-redeem-code__time", "ui-redeem-code__wait", "ui-redeem-code__words", "ui-resizable", "ui-resizable-frame", "ui-resizable-frame__arc", "ui-resizable-frame__box", "ui-resizable-frame__grip", "ui-resizable-frame__handle", "ui-resizable-frame__ring", "ui-resizable-frame__size", "ui-resizable__action", "ui-resizable__content", "ui-resizable__head", "ui-resizable__name", "ui-resizable__panel", "ui-resizable__title", "ui-review-strip", "ui-review-strip__count", "ui-review-strip__end", "ui-review-strip__mark", "ui-review-strip__marks", "ui-review-strip__steps", "ui-round-selection", "ui-scan-code", "ui-scroll-area", "ui-scroll-area--grid", "ui-scroll-area__above", "ui-scroll-area__fade", "ui-scroll-area__fade--bottom", "ui-scroll-area__fade--left", "ui-scroll-area__fade--right", "ui-scroll-area__fade--top", "ui-scroll-area__foot", "ui-scroll-area__header", "ui-scroll-area__lane", "ui-scroll-area__thumb", "ui-scroll-area__track", "ui-scroll-area__track--x", "ui-scroll-area__viewport", "ui-search-field", "ui-search-field__clear", "ui-secret-field__letters", "ui-secret-field__replace", "ui-segmented", "ui-segmented--compact", "ui-segmented--fill", "ui-segmented--large", "ui-segmented-appear", "ui-segmented__count", "ui-segmented__item", "ui-segmented__name", "ui-segmented__names", "ui-segmented__passage", "ui-segmented__row", "ui-segmented__short", "ui-selection-drawing__line", "ui-selection-indicator", "ui-separator", "ui-separator__label", "ui-sheet-down", "ui-sheet-in", "ui-shimmer-text", "ui-shimmer-text-sweep", "ui-shortcut", "ui-shortcut__spoken", "ui-shortened", "ui-sidebar", "ui-sidebar-drawer", "ui-sidebar-inset", "ui-sidebar-inset__content", "ui-sidebar-lands", "ui-sidebar-place", "ui-sidebar-sheet", "ui-sidebar-trigger", "ui-sidebar__branch-row", "ui-sidebar__chevron", "ui-sidebar__content", "ui-sidebar__description", "ui-sidebar__footer", "ui-sidebar__group", "ui-sidebar__header", "ui-sidebar__heading", "ui-sidebar__item", "ui-sidebar__item--grows", "ui-sidebar__label", "ui-sidebar__list", "ui-sidebar__none", "ui-sidebar__opener", "ui-sidebar__rows", "ui-sidebar__scroll", "ui-sidebar__search", "ui-sidebar__sign", "ui-sidebar__trailing", "ui-sidebar__words", "ui-sign-room", "ui-skeleton", "ui-skeleton--button", "ui-skeleton--full", "ui-skeleton--tag", "ui-skeleton--text", "ui-skeleton-group", "ui-skeleton-shape", "ui-skeleton-shape--chart", "ui-skeleton-shape__bar", "ui-skeleton-shape__column", "ui-skeleton-shimmer", "ui-skeleton__bar", "ui-slider", "ui-slider__control", "ui-slider__fill", "ui-slider__head", "ui-slider__label", "ui-slider__thumb", "ui-slider__track", "ui-slider__value", "ui-small-mochi", "ui-sortable-list", "ui-sortable-list__content", "ui-sortable-list__grip", "ui-sortable-list__pin", "ui-sortable-list__row", "ui-sortable-list__rows", "ui-source-conflict", "ui-source-conflict__choose", "ui-source-conflict__chosen", "ui-source-conflict__foot", "ui-source-conflict__lines", "ui-source-conflict__place", "ui-source-conflict__quote", "ui-source-conflict__side", "ui-source-conflict__sides", "ui-source-conflict__source", "ui-source-conflict__title", "ui-source-conflict__value", "ui-source-excerpt", "ui-source-list", "ui-source-list__items", "ui-source-list__lines", "ui-source-list__number", "ui-source-list__place", "ui-source-list__row", "ui-source-list__title", "ui-source-quote", "ui-source-quote__place", "ui-source-quote__title", "ui-source-quote__where", "ui-source-quote__words", "ui-sparkline", "ui-sparkline__plot", "ui-spinner", "ui-spinner-in", "ui-spinner-knead", "ui-spinner-turn", "ui-spinner__dough", "ui-spinner__track", "ui-spinner__turn", "ui-spoken", "ui-stat-change", "ui-stat-change__figure", "ui-stat-group", "ui-stat-tile", "ui-stat-tile__change", "ui-stat-tile__figure", "ui-stat-tile__label", "ui-stat-tile__note", "ui-stat-tile__unit", "ui-stat-tile__value", "ui-state--ai", "ui-state--danger", "ui-state--info", "ui-state--neutral", "ui-state--success", "ui-state--warning", "ui-state-sign", "ui-state-strip", "ui-state-strip__day", "ui-state-strip__days", "ui-state-strip__ends", "ui-state-strip__read", "ui-statement", "ui-statement-source", "ui-statement-source__content", "ui-statement-source__ground", "ui-statement-source__reason", "ui-statement-source__scroll", "ui-statement-source__steps", "ui-statement-source__view", "ui-statement__end", "ui-statement__flag", "ui-statement__sign", "ui-statement__words", "ui-step-track", "ui-step-track__button", "ui-step-track__mark", "ui-step-track__note", "ui-step-track__title", "ui-strong-ground", "ui-strong-ground__inside", "ui-sub-agent", "ui-sub-agent__detail", "ui-sub-agent__result", "ui-success-glow", "ui-suggestion", "ui-suggestion-in", "ui-suggestion-list", "ui-suggestion-list--grid", "ui-surface", "ui-surface-area", "ui-switch", "ui-switch--small", "ui-switch__thumb", "ui-table", "ui-table__body", "ui-table__caption", "ui-table__cell", "ui-table__footer", "ui-table__head", "ui-table__header", "ui-table__row", "ui-tabs", "ui-tabs__panel", "ui-tabular", "ui-terminal", "ui-terminal-output", "ui-terminal-output__command", "ui-terminal-output__exit", "ui-terminal-output__none", "ui-terminal-output__output", "ui-terminal-output__scroll", "ui-terminal-wait", "ui-text-lines", "ui-text-morph", "ui-text-morph-room", "ui-text-morph-room__text", "ui-text-morph__passage", "ui-textarea", "ui-textarea__cover", "ui-textarea__foot", "ui-textarea__input", "ui-textarea__measure", "ui-textarea__scroll", "ui-theme-ink", "ui-theme-matcha", "ui-theme-sesame", "ui-theme-strawberry", "ui-theme-technology", "ui-thinking", "ui-thinking-dot", "ui-thinking__dots", "ui-thread-run", "ui-till-card", "ui-till-card__body", "ui-till-card__card", "ui-till-card__code", "ui-till-card__note", "ui-till-card__number", "ui-till-card__sheet", "ui-till-card__slip", "ui-till-card__stage", "ui-time-column", "ui-time-column__detail", "ui-time-column__list", "ui-time-column__name", "ui-time-column__scroll", "ui-time-column__slot", "ui-time-field", "ui-time-field__day", "ui-time-field__half", "ui-time-field__time", "ui-time-field__times", "ui-time-field__to", "ui-time-picker", "ui-time-picker--range", "ui-time-picker__clear", "ui-time-sheet", "ui-time-sheet--single", "ui-time-sheet__columns", "ui-time-sheet__end", "ui-time-sheet__heading", "ui-time-sheet__start", "ui-timeline", "ui-timeline__actions", "ui-timeline__body", "ui-timeline__content", "ui-timeline__head", "ui-timeline__item", "ui-timeline__mark", "ui-timeline__point", "ui-timeline__sign", "ui-timeline__time", "ui-timeline__title", "ui-timeline__trailing", "ui-timeline__words", "ui-toast", "ui-toast-stack", "ui-toast__content", "ui-toast__light", "ui-toast__sign", "ui-toggle", "ui-toggle--compact", "ui-toggle--icon", "ui-toggle--outline", "ui-toggle--plain", "ui-toggle--quiet", "ui-toggle--small", "ui-toggle--tiny", "ui-toggle-group", "ui-toggle-group--joined", "ui-toggle-icon", "ui-toggle__label", "ui-tool-call", "ui-tool-call__detail", "ui-tool-call__part", "ui-toolbar", "ui-toolbar__button", "ui-toolbar__group", "ui-toolbar__input", "ui-toolbar__separator", "ui-toolbar__tool", "ui-tooltip", "ui-tooltip__positioner", "ui-tooltip__shortcut", "ui-touch", "ui-traced-text", "ui-traced-text__threads", "ui-transcript", "ui-transcript-settle", "ui-transcript__rest", "ui-transcript__settled", "ui-transit-card", "ui-transit-card__amount", "ui-transit-card__balance", "ui-transit-card__head", "ui-transit-card__label", "ui-transit-card__line", "ui-transit-card__name", "ui-transit-card__rider", "ui-transit-card__station", "ui-transit-card__stop", "ui-transit-card__way", "ui-transit-gate", "ui-transit-gate-arrive", "ui-transit-gate-refuse", "ui-transit-gate__bar", "ui-transit-gate__card", "ui-transit-gate__light", "ui-transit-gate__passenger", "ui-transit-gate__reader", "ui-transit-gate__text", "ui-transit-gate__way", "ui-transit-top-up", "ui-transit-top-up__after", "ui-transit-trips", "ui-transit-trips__amount", "ui-transit-trips__date", "ui-transit-trips__kind", "ui-transit-trips__text", "ui-transit-trips__way", "ui-trip-day", "ui-trip-row-in", "ui-trip-timeline", "ui-trip-timeline__band", "ui-trip-timeline__chevron", "ui-trip-timeline__day", "ui-trip-timeline__days", "ui-trip-timeline__end", "ui-trip-timeline__gap", "ui-trip-timeline__inner", "ui-trip-timeline__label", "ui-trip-timeline__lead", "ui-trip-timeline__left", "ui-trip-timeline__line", "ui-trip-timeline__lines", "ui-trip-timeline__note", "ui-trip-timeline__price", "ui-trip-timeline__row", "ui-trip-timeline__spare", "ui-trip-timeline__stop", "ui-trip-timeline__stops", "ui-trip-timeline__strand", "ui-trip-timeline__time", "ui-trip-timeline__title", "ui-trip-timeline__what", "ui-typed", "ui-under-words", "ui-version-list", "ui-version-list__extent", "ui-version-list__facts", "ui-version-list__item", "ui-version-list__name", "ui-version-list__rail", "ui-version-list__return", "ui-version-list__time", "ui-version-list__versions", "ui-voice-avatar", "ui-voice-avatar-breath", "ui-voice-avatar__body", "ui-voice-avatar__breath", "ui-voice-avatar__dough", "ui-voice-avatar__features", "ui-voice-avatar__gloss", "ui-voice-avatar__gloss-dot", "ui-voice-avatar__halo", "ui-voice-avatar__mouth", "ui-voice-avatar__shade", "ui-voice-avatar__shadow", "ui-voice-avatar__thought", "ui-voice-avatar__tones", "ui-voice-conversation", "ui-voice-conversation__caption", "ui-voice-conversation__controls", "ui-voice-conversation__face", "ui-voice-conversation__level", "ui-voice-conversation__stage", "ui-voice-conversation__words", "ui-weekday-badge", "ui-weekday-badge--small", "ui-whole-number", "ui-word", "ui-words-come"] === "undefined" ? [] : ["--color-accent-chip", "--color-accent-fill", "--color-accent-ink", "--color-accent-line", "--color-accent-mark", "--color-accent-pressed", "--color-accent-tint", "--color-ai", "--color-ai-border", "--color-ai-line", "--color-ai-selected", "--color-ai-strong", "--color-ai-tint", "--color-border", "--color-border-hold", "--color-border-hover", "--color-border-panel", "--color-border-strong", "--color-check-border", "--color-check-locked", "--color-choice-hover", "--color-choice-pressed", "--color-code-comment", "--color-code-constant", "--color-code-keyword", "--color-code-name", "--color-code-string", "--color-control", "--color-control-hover", "--color-danger", "--color-danger-deep", "--color-danger-fill", "--color-danger-line", "--color-danger-pressed", "--color-danger-sign", "--color-danger-solid", "--color-danger-tint", "--color-danger-wash", "--color-day-off", "--color-desk", "--color-dough", "--color-field", "--color-fill", "--color-fill-quiet", "--color-frost", "--color-glass", "--color-hit", "--color-hit-current", "--color-ink", "--color-knob", "--color-list-hover", "--color-on-accent-fill", "--color-on-accent-tint", "--color-on-danger-solid", "--color-on-hit", "--color-on-ink", "--color-on-selection", "--color-on-solid", "--color-on-thumb", "--color-on-tooltip", "--color-popover", "--color-quiet-press", "--color-row-hover", "--color-scrollbar", "--color-scrollbar-active", "--color-scrollbar-track", "--color-selection", "--color-series-1", "--color-series-2", "--color-series-3", "--color-series-4", "--color-series-5", "--color-sign-ground", "--color-skeleton", "--color-skeleton-shine", "--color-subtle", "--color-success", "--color-success-fill", "--color-success-sign", "--color-success-tint", "--color-sunken", "--color-surface", "--color-switch", "--color-switch-hover", "--color-tag", "--color-tag-hover", "--color-text", "--color-text-2", "--color-text-3", "--color-text-muted", "--color-text-strong", "--color-thumb", "--color-tooltip", "--color-track", "--color-warning", "--color-warning-deep", "--color-warning-fill", "--color-warning-line", "--color-warning-sign", "--color-warning-tint", "--control-gap", "--control-inset", "--duration-fade-in", "--duration-fade-out", "--duration-gentle", "--duration-lively", "--duration-pop-in", "--duration-pop-out", "--duration-press", "--duration-release", "--duration-screen", "--ease", "--ease-arrive", "--ease-leave", "--ease-move", "--fade-in", "--fade-out", "--font-body", "--font-body-ko", "--font-body-latin", "--font-body-zh", "--font-body-zh-hant", "--glass-blur", "--glow-color", "--glow-duration", "--glow-spread", "--group-gap", "--layer-over-panel", "--layer-panel", "--layer-popover", "--layer-raised", "--layer-tooltip", "--leading-body", "--leading-figure", "--leading-heading", "--leading-label", "--leading-note", "--leading-page", "--leading-subtitle", "--leading-tiny", "--leading-title", "--menu-gap", "--radius-bar", "--radius-button", "--radius-button-compact", "--radius-button-group", "--radius-button-tiny", "--radius-card", "--radius-control", "--radius-dialog", "--radius-full", "--radius-inside", "--radius-section", "--radius-sheet", "--radius-tag", "--radius-tool", "--section-air", "--shadow-compact", "--shadow-floating", "--shadow-popover", "--shadow-raised", "--size-sign", "--space-1", "--space-10", "--space-12", "--space-16", "--space-2", "--space-3", "--space-4", "--space-5", "--space-6", "--space-7", "--space-8", "--spring-gentle", "--spring-lively", "--spring-release", "--spring-snappy", "--squircle-extent", "--squircle-offset", "--surface-radius-card", "--surface-radius-control", "--surface-radius-dialog", "--surface-radius-inside", "--surface-radius-low", "--surface-radius-section", "--surface-radius-sheet", "--text-body", "--text-figure", "--text-heading", "--text-label", "--text-lead", "--text-note", "--text-page", "--text-subtitle", "--text-tiny", "--text-title", "--width-dialog-large", "--width-dialog-regular", "--width-dialog-small", "--width-dialog-wide", "ui-accordion", "ui-accordion__chevron", "ui-accordion__content", "ui-accordion__header", "ui-accordion__item", "ui-accordion__label", "ui-accordion__panel", "ui-accordion__trigger", "ui-action-bar", "ui-action-bar__text", "ui-activity-row", "ui-activity-row-in", "ui-activity-row__chevron", "ui-activity-row__detail", "ui-activity-row__icon", "ui-activity-row__lead", "ui-activity-row__row", "ui-activity-row__sign", "ui-activity-row__text", "ui-activity-row__time", "ui-address", "ui-address-choice", "ui-address-choice__above", "ui-address-choice__name", "ui-address-codes__part", "ui-address-filled", "ui-address-flight", "ui-address-group", "ui-address-group--rows", "ui-address-group--told", "ui-address-group__heading", "ui-address-group__names", "ui-address-note", "ui-address-panel", "ui-address-panel__list", "ui-address-panel__notice", "ui-address-panel__outline", "ui-address-panel__scroll", "ui-address-panel__stage", "ui-address-path", "ui-address-path__gone", "ui-address-path__piece", "ui-address-path__piece--new", "ui-address-piece-in", "ui-address-places", "ui-address-places__clear", "ui-address-places__end", "ui-address-places__names", "ui-address-places__number", "ui-address-places__row", "ui-address-places__wait", "ui-agent-field", "ui-agent-field__actions", "ui-agent-field__asks", "ui-agent-field__body", "ui-agent-field__difference", "ui-agent-field__empty", "ui-agent-field__group", "ui-agent-field__line", "ui-agent-field__name", "ui-agent-field__note", "ui-agent-field__own", "ui-agent-field__panel", "ui-agent-field__reading", "ui-agent-field__readings", "ui-agent-field__state", "ui-agent-field__text", "ui-agent-field__value", "ui-agent-steps", "ui-agent-steps__list", "ui-agent-steps__step", "ui-anchored-popover", "ui-approval", "ui-approval-in", "ui-approval__buttons", "ui-approval__foot", "ui-approval__request", "ui-approval__result", "ui-approval__room", "ui-approval__said", "ui-approval__still", "ui-approval__words", "ui-attachment", "ui-attachment--compact", "ui-attachment--opens", "ui-attachment-list", "ui-attachment-list--rows", "ui-attachment__actions", "ui-attachment__detail", "ui-attachment__end", "ui-attachment__error", "ui-attachment__icon", "ui-attachment__name", "ui-attachment__open", "ui-attachment__picture", "ui-attachment__share", "ui-attachment__start", "ui-attachment__text", "ui-attendee-answered", "ui-attendee-list", "ui-attendee-list__lines", "ui-attendee-list__name", "ui-attendee-list__note", "ui-attendee-list__person", "ui-attendee-list__sign", "ui-attendee-list__state", "ui-attendee-list__time", "ui-audio-visualizer", "ui-audio-visualizer__bar", "ui-audio-visualizer__fill", "ui-audio-visualizer__lines", "ui-availability", "ui-availability-laid", "ui-availability__busy", "ui-availability__chosen", "ui-availability__day", "ui-availability__ghost", "ui-availability__head", "ui-availability__heads", "ui-availability__hint", "ui-availability__hours", "ui-availability__legend", "ui-availability__open", "ui-availability__plane", "ui-availability__proposal", "ui-availability__scroll", "ui-availability__sheet", "ui-availability__there", "ui-availability__time", "ui-availability__view", "ui-availability__week", "ui-availability__who", "ui-availability__words", "ui-availability__zone", "ui-availability__zone-name", "ui-avatar", "ui-avatar--accent", "ui-avatar--ai", "ui-avatar--compact", "ui-avatar--danger", "ui-avatar--large", "ui-avatar--neutral", "ui-avatar--regular", "ui-avatar--small", "ui-avatar--success", "ui-avatar--tag", "ui-avatar--tiny", "ui-avatar--warning", "ui-avatar-group", "ui-avatar-mochi", "ui-avatar-mochi--chestnut", "ui-avatar-mochi--chocolate", "ui-avatar-mochi--kinako", "ui-avatar-mochi--mandarin", "ui-avatar-mochi--matcha", "ui-avatar-mochi--mugwort", "ui-avatar-mochi--plain", "ui-avatar-mochi--red-bean", "ui-avatar-mochi--sakura", "ui-avatar-mochi--sesame", "ui-avatar-mochi--strawberry", "ui-avatar-mochi--yuzu", "ui-avatar-mochi__back", "ui-avatar-mochi__body", "ui-avatar-mochi__cheeks", "ui-avatar-mochi__detail", "ui-avatar-mochi__face", "ui-avatar-mochi__green", "ui-avatar-mochi__light", "ui-avatar-mochi__look", "ui-avatar-mochi__open", "ui-avatar-mochi__shade", "ui-avatar-mochi__whole", "ui-avatar__face", "ui-avatar__fallback", "ui-avatar__image", "ui-badge", "ui-badge--pointed", "ui-badge--row", "ui-beside-words", "ui-bold-room", "ui-booking-card", "ui-booking-card__booked", "ui-booking-card__facts", "ui-booking-card__head", "ui-booking-card__lines", "ui-booking-card__main", "ui-booking-card__note", "ui-booking-card__number", "ui-booking-card__path", "ui-booking-card__place", "ui-booking-card__price", "ui-booking-card__stub", "ui-booking-card__time", "ui-booking-card__title", "ui-booking-card__way", "ui-booking-card__words", "ui-booking-stub", "ui-breadcrumb", "ui-breadcrumb__arrow", "ui-breadcrumb__folded", "ui-breadcrumb__item", "ui-breadcrumb__link", "ui-breadcrumb__list", "ui-breadcrumb__name", "ui-breadcrumb__page", "ui-button", "ui-button--ai", "ui-button--compact", "ui-button--danger", "ui-button--danger-soft", "ui-button--danger-tint", "ui-button--ghost", "ui-button--plain", "ui-button--primary", "ui-button--quiet", "ui-button--regular", "ui-button--secondary", "ui-button--small", "ui-button--surface", "ui-button--tiny", "ui-button--warning", "ui-button--warning-soft", "ui-button-pair", "ui-button-pair__label", "ui-button-pair__text", "ui-button-row", "ui-button-row--end", "ui-calendar", "ui-calendar-in", "ui-calendar__band", "ui-calendar__day", "ui-calendar__days", "ui-calendar__foot", "ui-calendar__head", "ui-calendar__months", "ui-calendar__note", "ui-calendar__title", "ui-calendar__weekday", "ui-calendar__weekdays", "ui-card", "ui-card--large", "ui-card--small", "ui-card-face", "ui-card-face__body", "ui-card-face__lean", "ui-card-face__side", "ui-card-face__side--back", "ui-card-pattern", "ui-card-pattern__layer", "ui-card-wallet", "ui-card-wallet__cards", "ui-card-wallet__pocket", "ui-card-wallet__stage", "ui-card__actions", "ui-card__description", "ui-card__footer", "ui-card__footer-sheet", "ui-card__header", "ui-card__link", "ui-card__media", "ui-card__text", "ui-card__title", "ui-card__title-row", "ui-carousel", "ui-carousel__controls", "ui-carousel__count", "ui-carousel__dot", "ui-carousel__dots", "ui-carousel__fade", "ui-carousel__frame", "ui-carousel__item", "ui-carousel__thumb", "ui-carousel__thumbs", "ui-carousel__view", "ui-carried", "ui-centered-page", "ui-centered-page__view", "ui-change-bar", "ui-change-bar-waits", "ui-change-bar__all", "ui-change-bar__choice", "ui-change-bar__count", "ui-change-bar__rest", "ui-change-bar__row", "ui-change-bar__says", "ui-change-bar__sign", "ui-change-bar__steps", "ui-change-card", "ui-change-card__buttons", "ui-change-card__code", "ui-change-card__end", "ui-change-card__fold", "ui-change-card__foot", "ui-change-card__inside", "ui-change-card__lines", "ui-change-card__reason", "ui-change-card__row", "ui-change-card__together", "ui-change-card__tools", "ui-change-comes", "ui-change-foot", "ui-change-list", "ui-change-list__label", "ui-change-list__note", "ui-change-list__place", "ui-change-list__row", "ui-change-list__sign", "ui-change-list__state", "ui-change-list__undo", "ui-change-mark", "ui-change-mark__place", "ui-change-mark__sign", "ui-change-mark__width", "ui-change-mark__words", "ui-change-row", "ui-change-steps", "ui-change-summary", "ui-change-summary__actions", "ui-change-summary__outcome", "ui-change-summary__place", "ui-change-summary__places", "ui-change-summary__text", "ui-change-summary__title", "ui-change-works", "ui-changed-text", "ui-chart", "ui-chart__alone", "ui-chart__bar", "ui-chart__body", "ui-chart__cursor", "ui-chart__empty", "ui-chart__frame", "ui-chart__ground-foot", "ui-chart__ground-top", "ui-chart__hit", "ui-chart__legend", "ui-chart__level", "ui-chart__lines", "ui-chart__mark", "ui-chart__name", "ui-chart__names", "ui-chart__plot", "ui-chart__point", "ui-chart__rail", "ui-chart__rail--tip", "ui-chart__rule", "ui-chart__scale", "ui-chart__sign", "ui-chart__sizer", "ui-chart__stroke", "ui-chart__swatch", "ui-chart__tick", "ui-chart__tip", "ui-chart__tip-name", "ui-chart__tip-row", "ui-chat-questions", "ui-chat-questions__item", "ui-chat-questions__place", "ui-chat-thread", "ui-chat-thread__column", "ui-chat-thread__earlier", "ui-chat-thread__foot", "ui-chat-thread__item", "ui-chat-thread__latest", "ui-chat-thread__room", "ui-chat-thread__scroll", "ui-chat-thread__stage", "ui-chat-thread__view", "ui-checkbox", "ui-checkbox-group", "ui-checkbox__check", "ui-checkbox__dash", "ui-checkbox__mark", "ui-chip", "ui-chip--accent", "ui-chip--ai", "ui-chip--danger", "ui-chip--neutral", "ui-chip--quiet", "ui-chip--success", "ui-chip--warning", "ui-chip--white", "ui-chip-remove", "ui-chrome", "ui-code-block", "ui-code-block__code", "ui-code-block__head", "ui-code-block__name", "ui-code-block__scroll", "ui-code-changes", "ui-code-changes__change", "ui-code-changes__chunk", "ui-code-changes__fold", "ui-code-changes__foot", "ui-code-changes__ground", "ui-code-changes__gutter", "ui-code-changes__head", "ui-code-changes__line", "ui-code-changes__lines", "ui-code-changes__mark", "ui-code-changes__outcome", "ui-code-changes__pair", "ui-code-changes__reason", "ui-code-changes__scroll", "ui-code-changes__step", "ui-code-changes__told", "ui-code-changes__view", "ui-code-command", "ui-code-command__scroll", "ui-code-command__text", "ui-code-input", "ui-code-input-blink", "ui-code-input-come", "ui-code-input-refuse", "ui-code-input-show", "ui-code-input__back", "ui-code-input__caret", "ui-code-input__cell", "ui-code-input__cells", "ui-code-input__dash", "ui-code-input__field", "ui-code-input__letter", "ui-code-input__paste", "ui-code-input__place", "ui-code-input__ring", "ui-code-input__seal", "ui-code-input__sign", "ui-code-input__word", "ui-code-versions__head", "ui-code-versions__lines", "ui-code-versions__names", "ui-collapsible", "ui-collapsible__arrows", "ui-collapsible__chevron", "ui-collapsible__content", "ui-collapsible__label", "ui-collapsible__panel", "ui-collapsible__trailing", "ui-collapsible__trigger", "ui-combobox-chip", "ui-combobox-chip-in", "ui-combobox-chips", "ui-combobox-chips__input", "ui-combobox-chips__row", "ui-combobox-empty", "ui-combobox-footer", "ui-combobox-search", "ui-combobox__button", "ui-combobox__clear", "ui-command", "ui-command-dialog", "ui-command-versions", "ui-command__body", "ui-command__close", "ui-command__empty", "ui-command__group", "ui-command__head", "ui-command__icon", "ui-command__input", "ui-command__item", "ui-command__lead", "ui-command__list", "ui-command__more", "ui-command__name", "ui-command__rows", "ui-command__waiting", "ui-comparison", "ui-comparison__alike", "ui-comparison__fold", "ui-comparison__folded", "ui-comparison__group", "ui-comparison__picture", "ui-comparison__sign", "ui-comparison__table", "ui-composer", "ui-composer__arrow", "ui-composer__attachments", "ui-composer__box", "ui-composer__drop", "ui-composer__hint", "ui-composer__row", "ui-composer__send", "ui-composer__square", "ui-composer__stop", "ui-composer__tools", "ui-composer__waves", "ui-content", "ui-content-transition", "ui-content-transition__layer", "ui-context-meter", "ui-context-meter__card", "ui-context-meter__parts", "ui-context-meter__ring", "ui-context-meter__share", "ui-control-count", "ui-conversation", "ui-copy-button", "ui-data-in", "ui-data-table", "ui-data-table__arrow", "ui-data-table__bar", "ui-data-table__box", "ui-data-table__card", "ui-data-table__cards", "ui-data-table__empty", "ui-data-table__foot", "ui-data-table__line", "ui-data-table__pairs", "ui-data-table__range", "ui-data-table__scroll", "ui-data-table__sort", "ui-data-table__table", "ui-data-table__title", "ui-data-table__tools", "ui-data-table__views", "ui-date-label", "ui-date-label__date", "ui-date-trigger", "ui-date-trigger__value", "ui-description-list", "ui-description-list--stacked", "ui-description-list__item", "ui-description-list__note", "ui-dialog", "ui-dialog--full", "ui-dialog--large", "ui-dialog--small", "ui-dialog--wide", "ui-dialog__backdrop", "ui-dialog__body", "ui-dialog__close", "ui-dialog__description", "ui-dialog__footer", "ui-dialog__header", "ui-dialog__icon", "ui-dialog__icon--ai", "ui-dialog__icon--danger", "ui-dialog__icon--warning", "ui-dialog__scroll", "ui-dialog__title", "ui-dialog__title--large", "ui-dictation", "ui-dictation__asking", "ui-dictation__end", "ui-dictation__middle", "ui-dictation__run", "ui-dictation__time", "ui-dictation__voice", "ui-document-page", "ui-document-place", "ui-document-place__words", "ui-document-view", "ui-document-view__frame", "ui-document-view__page", "ui-document-view__zoom", "ui-drag-veil", "ui-draw-check", "ui-drawer", "ui-drawer--afloat", "ui-drawer--bottom", "ui-drawer--large", "ui-drawer--left", "ui-drawer--right", "ui-drawer--top", "ui-drawer__backdrop", "ui-drawer__body", "ui-drawer__close", "ui-drawer__content", "ui-drawer__description", "ui-drawer__far", "ui-drawer__far--ground", "ui-drawer__far--line", "ui-drawer__footer", "ui-drawer__handle", "ui-drawer__header", "ui-drawer__scroll", "ui-drawer__title", "ui-drawer__viewport", "ui-drawer__viewport--bottom", "ui-drawer__viewport--left", "ui-drawer__viewport--right", "ui-drawer__viewport--top", "ui-drawn-check", "ui-editable-content", "ui-editable-content__edit", "ui-editable-content__row", "ui-empty-state", "ui-empty-state-in", "ui-empty-state__actions", "ui-empty-state__description", "ui-empty-state__icon", "ui-empty-state__text", "ui-empty-state__title", "ui-encloses", "ui-even-signs", "ui-feedback-button", "ui-feedback-button__face", "ui-feedback-button__lead", "ui-field", "ui-field-box", "ui-field-box--compact", "ui-field-box--large", "ui-field-box--small", "ui-field-box__control", "ui-field-box__plate", "ui-field-box__side", "ui-field-box__side--end", "ui-field-error-leave", "ui-field-trigger", "ui-field-trigger__icon", "ui-field-trigger__value", "ui-field__description", "ui-field__error", "ui-field__error--leaving", "ui-field__label", "ui-field__message", "ui-field__note", "ui-field__sign", "ui-fieldset", "ui-fieldset__legend", "ui-file-changes", "ui-file-changes__branch", "ui-file-changes__chevron", "ui-file-changes__folder", "ui-file-changes__head", "ui-file-changes__icon", "ui-file-changes__lines", "ui-file-changes__name", "ui-file-changes__panel", "ui-file-changes__row", "ui-file-changes__start", "ui-file-changes__title", "ui-file-drop", "ui-file-drop__ask", "ui-file-drop__files", "ui-file-drop__ground", "ui-file-drop__input", "ui-file-drop__let-go", "ui-file-drop__limits", "ui-file-drop__or", "ui-file-drop__words", "ui-finding-comes", "ui-finding-list", "ui-finding-list__item", "ui-finding-list__kind", "ui-finding-list__place", "ui-finding-list__row", "ui-finding-list__text", "ui-form", "ui-form-actions", "ui-form-control-label", "ui-form-control-label--card", "ui-form-control-label--end", "ui-form-control-label__control", "ui-form-control-label__description", "ui-form-control-label__label", "ui-form-control-label__text", "ui-form-row", "ui-form__failure", "ui-gift-card", "ui-gift-card__drawing", "ui-gift-card__figure", "ui-gift-card__foot", "ui-gift-card__from", "ui-gift-card__head", "ui-gift-card__label", "ui-gift-card__left", "ui-gift-card__letter", "ui-gift-card__mark", "ui-gift-card__message", "ui-gift-card__name", "ui-gift-card__sum", "ui-gift-card__until", "ui-gift-looks", "ui-gift-looks__look", "ui-gold-ground", "ui-highlight-row", "ui-holder", "ui-holds-sign", "ui-hover-fade", "ui-icon", "ui-icon--gradient", "ui-icon--sign", "ui-icon--tinted", "ui-icon-button", "ui-icon-button--compact", "ui-icon-button--counted", "ui-icon-button--danger", "ui-icon-button--ghost", "ui-icon-button--plain", "ui-icon-button--primary", "ui-icon-button--quiet", "ui-icon-button--secondary", "ui-icon-button--small", "ui-icon-button--success", "ui-icon-button--tiny", "ui-icon__stop", "ui-icon__stop--deep", "ui-icon__stop--theme", "ui-ink-box", "ui-inline-citation", "ui-inline-citation__hold", "ui-inline-counts__item", "ui-inline-edit", "ui-inline-edit--single", "ui-inline-edit__input", "ui-inline-edit__marks", "ui-inline-edit__mirror", "ui-inline-meta--uniform", "ui-inline-meta__item", "ui-kbd", "ui-label", "ui-line-sign", "ui-lined", "ui-list", "ui-list-header", "ui-list-highlight", "ui-list-highlight--hover", "ui-list-highlight--spare", "ui-list-label", "ui-list-label__text", "ui-list-unread-glow", "ui-list__actions", "ui-list__arrow", "ui-list__cell", "ui-list__cells", "ui-list__count", "ui-list__description", "ui-list__item", "ui-list__line", "ui-list__meta", "ui-list__row", "ui-list__status", "ui-list__text", "ui-list__title", "ui-list__unread", "ui-list__words", "ui-local-time", "ui-mark-comes", "ui-marker", "ui-marker--line", "ui-marker__body", "ui-marker__leading", "ui-marker__text", "ui-member-card", "ui-member-card--grows", "ui-member-card__background", "ui-member-card__figure", "ui-member-card__foot", "ui-member-card__head", "ui-member-card__label", "ui-member-card__level", "ui-member-card__mark", "ui-member-card__name", "ui-member-card__note", "ui-member-card__points", "ui-member-card__stamp", "ui-member-card__stamps", "ui-member-card__sum", "ui-member-card__track", "ui-member-card__unit", "ui-member-card__worth", "ui-member-link", "ui-member-link__answer", "ui-member-link__count", "ui-member-link__found", "ui-member-link__head", "ui-member-link__mark", "ui-member-link__name", "ui-member-link__sign", "ui-menu", "ui-menu__check", "ui-menu__group", "ui-menu__item", "ui-menu__item--choice", "ui-menu__item--danger", "ui-menu__label", "ui-menu__more", "ui-menu__positioner", "ui-menu__separator", "ui-menu__shortcut", "ui-menubar", "ui-menubar__menu", "ui-menubar__trigger", "ui-message", "ui-message-editor", "ui-message-fade", "ui-message-in", "ui-message-pulse", "ui-message-queue", "ui-message-queue__actions", "ui-message-queue__icon", "ui-message-queue__item", "ui-message-queue__line", "ui-message-queue__row", "ui-message-queue__text", "ui-message-versions", "ui-message-versions__count", "ui-message__actions", "ui-message__content", "ui-meter", "ui-meter--accent", "ui-meter--ai", "ui-meter--danger", "ui-meter--success", "ui-meter--warning", "ui-meter__fill", "ui-meter__label", "ui-meter__track", "ui-meter__value", "ui-model-picker", "ui-model-picker__half", "ui-model-picker__note", "ui-model-picker__option", "ui-model-picker__text", "ui-navigation-menu", "ui-navigation-menu__chevron", "ui-navigation-menu__content", "ui-navigation-menu__description", "ui-navigation-menu__fold", "ui-navigation-menu__folds", "ui-navigation-menu__link", "ui-navigation-menu__links", "ui-navigation-menu__list", "ui-navigation-menu__name", "ui-navigation-menu__popup", "ui-navigation-menu__positioner", "ui-navigation-menu__text", "ui-navigation-menu__title", "ui-navigation-menu__viewport", "ui-neighbour", "ui-notice", "ui-notice__actions", "ui-notice__body", "ui-notice__close", "ui-notice__head", "ui-notice__row", "ui-notice__sheet", "ui-notice__sign", "ui-notice__text", "ui-notice__title", "ui-number-field", "ui-number-field__step", "ui-number-field__steps", "ui-number-field__unit", "ui-option", "ui-option-columns", "ui-option-columns__unit", "ui-option-group", "ui-option-group__label", "ui-option-list", "ui-option-popup", "ui-option-positioner", "ui-option-scroll", "ui-option-separator", "ui-option__cell", "ui-option__check", "ui-option__description", "ui-option__icon--beside-lines", "ui-option__label", "ui-option__line", "ui-option__text", "ui-order-code", "ui-order-saving", "ui-order-saving__head", "ui-order-saving__head--pressed", "ui-order-saving__left", "ui-order-saving__mark", "ui-order-saving__name", "ui-order-saving__note", "ui-order-saving__off", "ui-order-saving__panel", "ui-order-saving__sums", "ui-order-saving__text", "ui-order-savings", "ui-order-savings__line", "ui-order-savings__pay", "ui-order-savings__rows", "ui-order-savings__total", "ui-order-summary", "ui-order-summary__amount", "ui-order-summary__items", "ui-order-summary__lines", "ui-order-summary__note", "ui-order-summary__parts", "ui-order-summary__picture", "ui-order-summary__sum", "ui-order-summary__total", "ui-page", "ui-page-contents", "ui-page-contents--line", "ui-page-contents__chevron", "ui-page-contents__label", "ui-page-contents__line", "ui-page-contents__list", "ui-page-contents__name", "ui-page-contents__popup", "ui-page-contents__row", "ui-page-contents__scroll", "ui-page-contents__view", "ui-page-contents__words", "ui-page-header", "ui-page-header__actions", "ui-page-header__nav", "ui-page-title", "ui-page-title__edit", "ui-page-title__field", "ui-page-title__icon", "ui-page-title__row", "ui-page-title__tail", "ui-page-title__text", "ui-page__body", "ui-page__column", "ui-pagination", "ui-pagination--compact", "ui-pagination__body", "ui-pagination__number", "ui-pagination__position", "ui-pagination__row", "ui-pagination__slot", "ui-pagination__wish", "ui-panel-line", "ui-panel-line__grip", "ui-payment-card", "ui-payment-card-fields", "ui-payment-card-fields__code", "ui-payment-card-fields__expiry", "ui-payment-card-fields__name", "ui-payment-card-fields__number", "ui-payment-card-form", "ui-payment-card-form__row", "ui-payment-card__chip", "ui-payment-card__code", "ui-payment-card__code-label", "ui-payment-card__date", "ui-payment-card__digit", "ui-payment-card__digits", "ui-payment-card__ending", "ui-payment-card__expiry", "ui-payment-card__expiry-label", "ui-payment-card__frame", "ui-payment-card__full", "ui-payment-card__mark", "ui-payment-card__marks", "ui-payment-card__name", "ui-payment-card__network", "ui-payment-card__number", "ui-payment-card__place", "ui-payment-card__safe", "ui-payment-card__sign", "ui-payment-card__signature", "ui-payment-card__slash", "ui-payment-card__stripe", "ui-payment-code", "ui-payment-code__drawing", "ui-payment-code__plate", "ui-payment-code__renew", "ui-payment-code__side", "ui-payment-code__time", "ui-payment-code__track", "ui-payment-mark", "ui-payment-mark__color", "ui-payment-mark__mono", "ui-payment-method", "ui-payment-method-list", "ui-payment-method-list__group", "ui-payment-method-list__heading", "ui-payment-method-list__more", "ui-payment-method-list__more-count", "ui-payment-method-list__more-label", "ui-payment-method-list__rest", "ui-payment-method__head", "ui-payment-method__mark", "ui-payment-method__name", "ui-payment-method__note", "ui-payment-method__panel", "ui-payment-method__text", "ui-payment-method__trailing", "ui-payment-method__words", "ui-picture-row", "ui-pie", "ui-pie__amount", "ui-pie__grain", "ui-pie__middle", "ui-pie__none", "ui-pie__part", "ui-pie__parts", "ui-pie__ring", "ui-pie__slice", "ui-plan", "ui-plan__bar", "ui-plan__chevron", "ui-plan__count", "ui-plan__head", "ui-plan__title", "ui-points-amount", "ui-points-amount__field", "ui-points-amount__row", "ui-pop", "ui-popover", "ui-popover--padded", "ui-popover__description", "ui-popover__positioner", "ui-popover__title", "ui-postal-code__box", "ui-postal-code__input", "ui-press", "ui-press-apart", "ui-press-whole", "ui-preview-card", "ui-preview-card__detail", "ui-preview-card__head", "ui-preview-card__lines", "ui-preview-card__positioner", "ui-preview-card__text", "ui-preview-card__title", "ui-preview-card__trigger", "ui-price", "ui-price--large", "ui-price--small", "ui-price-offers", "ui-price-offers__check", "ui-price-offers__end", "ui-price-offers__item", "ui-price-offers__lines", "ui-price-offers__more", "ui-price-offers__name", "ui-price-offers__parts", "ui-price-offers__shop", "ui-price__amount", "ui-price__earlier", "ui-price__now", "ui-price__per", "ui-price__variants", "ui-price__word", "ui-progress", "ui-progress--accent", "ui-progress--ai", "ui-progress--danger", "ui-progress--success", "ui-progress--warning", "ui-progress-travel", "ui-progress__fill", "ui-progress__label", "ui-progress__track", "ui-progress__value", "ui-proposed-change", "ui-proposed-change__actions", "ui-proposed-change__foot", "ui-proposed-change__own", "ui-proposed-change__reason", "ui-proposed-change__text", "ui-proposed-changes", "ui-proposed-changes__ground", "ui-proposed-changes__thread", "ui-prose", "ui-prose__scroll", "ui-prose__table", "ui-questionnaire", "ui-questionnaire-in", "ui-questionnaire__asked", "ui-questionnaire__back", "ui-questionnaire__closed", "ui-questionnaire__content", "ui-questionnaire__count", "ui-questionnaire__edit", "ui-questionnaire__end", "ui-questionnaire__foot", "ui-questionnaire__given", "ui-questionnaire__head", "ui-questionnaire__note", "ui-questionnaire__onward", "ui-questionnaire__own", "ui-questionnaire__page", "ui-questionnaire__sent", "ui-questionnaire__skip", "ui-questionnaire__stage", "ui-questionnaire__summary", "ui-questionnaire__title", "ui-questionnaire__words", "ui-radio", "ui-radio-group", "ui-radio-tile", "ui-radio-tile__apart", "ui-radio-tile__badge", "ui-radio-tile__check", "ui-radio-tile__chosen", "ui-radio-tile__differences", "ui-radio-tile__lines", "ui-radio-tile__name", "ui-radio-tile__note", "ui-radio-tile__reason", "ui-radio-tile__recommended", "ui-radio-tile__swatch", "ui-ranked-choice", "ui-ranked-choice__because", "ui-ranked-choice__body", "ui-ranked-choice__check", "ui-ranked-choice__counting", "ui-ranked-choice__criteria", "ui-ranked-choice__drawback", "ui-ranked-choice__facts", "ui-ranked-choice__head", "ui-ranked-choice__item", "ui-ranked-choice__label", "ui-ranked-choice__list", "ui-ranked-choice__more", "ui-ranked-choice__name", "ui-ranked-choice__pending", "ui-ranked-choice__picture", "ui-ranked-choice__price", "ui-ranked-choice__strand", "ui-rating", "ui-rating--given", "ui-rating--large", "ui-rating--small", "ui-rating__figures", "ui-rating__row", "ui-rating__star", "ui-rating__stars", "ui-rating__stars--filled", "ui-read-aloud", "ui-read-aloud-body", "ui-read-aloud-halo", "ui-read-aloud__bar", "ui-read-aloud__bars", "ui-read-aloud__body", "ui-read-aloud__main", "ui-read-aloud__play", "ui-read-aloud__signs", "ui-read-aloud__speaker", "ui-read-aloud__stop", "ui-reasoning", "ui-reasoning__scroll", "ui-reasoning__text", "ui-recording", "ui-recording__at", "ui-recording__clock", "ui-recording__gap", "ui-recording__lines", "ui-recording__mark", "ui-recording__marks", "ui-recording__needle", "ui-recording__part", "ui-recording__player", "ui-recording__seek", "ui-recording__strip", "ui-recording__track", "ui-recording__wave", "ui-recording__words", "ui-redeem-code", "ui-redeem-code__apply", "ui-redeem-code__code", "ui-redeem-code__done", "ui-redeem-code__field", "ui-redeem-code__gain", "ui-redeem-code__remove", "ui-redeem-code__row", "ui-redeem-code__time", "ui-redeem-code__wait", "ui-redeem-code__words", "ui-resizable", "ui-resizable-frame", "ui-resizable-frame__arc", "ui-resizable-frame__box", "ui-resizable-frame__grip", "ui-resizable-frame__handle", "ui-resizable-frame__ring", "ui-resizable-frame__size", "ui-resizable__action", "ui-resizable__content", "ui-resizable__head", "ui-resizable__name", "ui-resizable__panel", "ui-resizable__title", "ui-review-strip", "ui-review-strip__count", "ui-review-strip__end", "ui-review-strip__mark", "ui-review-strip__marks", "ui-review-strip__steps", "ui-round-selection", "ui-scan-code", "ui-scroll-area", "ui-scroll-area--grid", "ui-scroll-area__above", "ui-scroll-area__fade", "ui-scroll-area__fade--bottom", "ui-scroll-area__fade--left", "ui-scroll-area__fade--right", "ui-scroll-area__fade--top", "ui-scroll-area__foot", "ui-scroll-area__header", "ui-scroll-area__lane", "ui-scroll-area__thumb", "ui-scroll-area__track", "ui-scroll-area__track--x", "ui-scroll-area__viewport", "ui-search-field", "ui-search-field__clear", "ui-secret-field__letters", "ui-secret-field__replace", "ui-segmented", "ui-segmented--compact", "ui-segmented--fill", "ui-segmented--large", "ui-segmented-appear", "ui-segmented__count", "ui-segmented__item", "ui-segmented__name", "ui-segmented__names", "ui-segmented__passage", "ui-segmented__row", "ui-segmented__short", "ui-selection-drawing__line", "ui-selection-indicator", "ui-separator", "ui-separator__label", "ui-sheet-down", "ui-sheet-in", "ui-shimmer-text", "ui-shimmer-text-sweep", "ui-shortcut", "ui-shortcut__spoken", "ui-shortened", "ui-sidebar", "ui-sidebar-drawer", "ui-sidebar-inset", "ui-sidebar-inset__content", "ui-sidebar-lands", "ui-sidebar-place", "ui-sidebar-sheet", "ui-sidebar-trigger", "ui-sidebar__branch-row", "ui-sidebar__chevron", "ui-sidebar__content", "ui-sidebar__description", "ui-sidebar__footer", "ui-sidebar__group", "ui-sidebar__header", "ui-sidebar__heading", "ui-sidebar__item", "ui-sidebar__item--grows", "ui-sidebar__label", "ui-sidebar__list", "ui-sidebar__none", "ui-sidebar__opener", "ui-sidebar__rows", "ui-sidebar__scroll", "ui-sidebar__search", "ui-sidebar__sign", "ui-sidebar__trailing", "ui-sidebar__words", "ui-sign-room", "ui-skeleton", "ui-skeleton--button", "ui-skeleton--full", "ui-skeleton--tag", "ui-skeleton--text", "ui-skeleton-group", "ui-skeleton-shape", "ui-skeleton-shape--chart", "ui-skeleton-shape__bar", "ui-skeleton-shape__column", "ui-skeleton-shimmer", "ui-skeleton__bar", "ui-slider", "ui-slider__control", "ui-slider__fill", "ui-slider__head", "ui-slider__label", "ui-slider__thumb", "ui-slider__track", "ui-slider__value", "ui-small-mochi", "ui-sortable-list", "ui-sortable-list__content", "ui-sortable-list__grip", "ui-sortable-list__pin", "ui-sortable-list__row", "ui-sortable-list__rows", "ui-source-conflict", "ui-source-conflict__choose", "ui-source-conflict__chosen", "ui-source-conflict__foot", "ui-source-conflict__lines", "ui-source-conflict__place", "ui-source-conflict__quote", "ui-source-conflict__side", "ui-source-conflict__sides", "ui-source-conflict__source", "ui-source-conflict__title", "ui-source-conflict__value", "ui-source-excerpt", "ui-source-list", "ui-source-list__items", "ui-source-list__lines", "ui-source-list__number", "ui-source-list__place", "ui-source-list__row", "ui-source-list__title", "ui-source-quote", "ui-source-quote__place", "ui-source-quote__title", "ui-source-quote__where", "ui-source-quote__words", "ui-sparkline", "ui-sparkline__plot", "ui-spinner", "ui-spinner-in", "ui-spinner-knead", "ui-spinner-turn", "ui-spinner__dough", "ui-spinner__track", "ui-spinner__turn", "ui-spoken", "ui-stat-change", "ui-stat-change__figure", "ui-stat-group", "ui-stat-tile", "ui-stat-tile__change", "ui-stat-tile__figure", "ui-stat-tile__label", "ui-stat-tile__note", "ui-stat-tile__unit", "ui-stat-tile__value", "ui-state--ai", "ui-state--danger", "ui-state--info", "ui-state--neutral", "ui-state--success", "ui-state--warning", "ui-state-sign", "ui-state-strip", "ui-state-strip__day", "ui-state-strip__days", "ui-state-strip__ends", "ui-state-strip__read", "ui-statement", "ui-statement-source", "ui-statement-source__content", "ui-statement-source__ground", "ui-statement-source__reason", "ui-statement-source__scroll", "ui-statement-source__steps", "ui-statement-source__view", "ui-statement__end", "ui-statement__flag", "ui-statement__sign", "ui-statement__words", "ui-step-track", "ui-step-track__button", "ui-step-track__mark", "ui-step-track__note", "ui-step-track__title", "ui-strong-ground", "ui-strong-ground__inside", "ui-sub-agent", "ui-sub-agent__detail", "ui-sub-agent__result", "ui-success-glow", "ui-suggestion", "ui-suggestion-in", "ui-suggestion-list", "ui-suggestion-list--grid", "ui-surface", "ui-surface-area", "ui-switch", "ui-switch--small", "ui-switch__thumb", "ui-table", "ui-table__body", "ui-table__caption", "ui-table__cell", "ui-table__footer", "ui-table__head", "ui-table__header", "ui-table__row", "ui-tabs", "ui-tabs__panel", "ui-tabular", "ui-terminal", "ui-terminal-output", "ui-terminal-output__command", "ui-terminal-output__exit", "ui-terminal-output__none", "ui-terminal-output__output", "ui-terminal-output__scroll", "ui-terminal-wait", "ui-text-lines", "ui-text-morph", "ui-text-morph-room", "ui-text-morph-room__text", "ui-text-morph__passage", "ui-textarea", "ui-textarea__cover", "ui-textarea__foot", "ui-textarea__input", "ui-textarea__measure", "ui-textarea__scroll", "ui-theme-ink", "ui-theme-matcha", "ui-theme-sesame", "ui-theme-strawberry", "ui-theme-technology", "ui-thinking", "ui-thinking-dot", "ui-thinking__dots", "ui-thread-run", "ui-till-card", "ui-till-card__body", "ui-till-card__card", "ui-till-card__code", "ui-till-card__note", "ui-till-card__number", "ui-till-card__sheet", "ui-till-card__slip", "ui-till-card__stage", "ui-time-column", "ui-time-column__detail", "ui-time-column__list", "ui-time-column__name", "ui-time-column__scroll", "ui-time-column__slot", "ui-time-field", "ui-time-field__day", "ui-time-field__half", "ui-time-field__time", "ui-time-field__times", "ui-time-field__to", "ui-time-picker", "ui-time-picker--range", "ui-time-picker__clear", "ui-time-sheet", "ui-time-sheet--single", "ui-time-sheet__columns", "ui-time-sheet__end", "ui-time-sheet__heading", "ui-time-sheet__start", "ui-timeline", "ui-timeline__actions", "ui-timeline__body", "ui-timeline__content", "ui-timeline__head", "ui-timeline__item", "ui-timeline__mark", "ui-timeline__point", "ui-timeline__sign", "ui-timeline__time", "ui-timeline__title", "ui-timeline__trailing", "ui-timeline__words", "ui-toast", "ui-toast-stack", "ui-toast__content", "ui-toast__light", "ui-toast__sign", "ui-toggle", "ui-toggle--compact", "ui-toggle--icon", "ui-toggle--outline", "ui-toggle--plain", "ui-toggle--quiet", "ui-toggle--small", "ui-toggle--tiny", "ui-toggle-group", "ui-toggle-group--joined", "ui-toggle-icon", "ui-toggle__label", "ui-tool-call", "ui-tool-call__detail", "ui-tool-call__part", "ui-toolbar", "ui-toolbar__button", "ui-toolbar__group", "ui-toolbar__input", "ui-toolbar__separator", "ui-toolbar__tool", "ui-tooltip", "ui-tooltip__positioner", "ui-tooltip__shortcut", "ui-touch", "ui-traced-text", "ui-traced-text__threads", "ui-transcript", "ui-transcript-settle", "ui-transcript__rest", "ui-transcript__settled", "ui-transit-card", "ui-transit-card__amount", "ui-transit-card__balance", "ui-transit-card__head", "ui-transit-card__label", "ui-transit-card__line", "ui-transit-card__name", "ui-transit-card__rider", "ui-transit-card__station", "ui-transit-card__stop", "ui-transit-card__way", "ui-transit-gate", "ui-transit-gate-arrive", "ui-transit-gate-refuse", "ui-transit-gate__bar", "ui-transit-gate__card", "ui-transit-gate__light", "ui-transit-gate__passenger", "ui-transit-gate__reader", "ui-transit-gate__text", "ui-transit-gate__way", "ui-transit-top-up", "ui-transit-top-up__after", "ui-transit-trips", "ui-transit-trips__amount", "ui-transit-trips__date", "ui-transit-trips__kind", "ui-transit-trips__text", "ui-transit-trips__way", "ui-trip-day", "ui-trip-row-in", "ui-trip-timeline", "ui-trip-timeline__band", "ui-trip-timeline__chevron", "ui-trip-timeline__day", "ui-trip-timeline__days", "ui-trip-timeline__end", "ui-trip-timeline__gap", "ui-trip-timeline__inner", "ui-trip-timeline__label", "ui-trip-timeline__lead", "ui-trip-timeline__left", "ui-trip-timeline__line", "ui-trip-timeline__lines", "ui-trip-timeline__note", "ui-trip-timeline__price", "ui-trip-timeline__row", "ui-trip-timeline__spare", "ui-trip-timeline__stop", "ui-trip-timeline__stops", "ui-trip-timeline__strand", "ui-trip-timeline__time", "ui-trip-timeline__title", "ui-trip-timeline__what", "ui-typed", "ui-under-words", "ui-version-list", "ui-version-list__extent", "ui-version-list__facts", "ui-version-list__item", "ui-version-list__name", "ui-version-list__rail", "ui-version-list__return", "ui-version-list__time", "ui-version-list__versions", "ui-voice-avatar", "ui-voice-avatar-breath", "ui-voice-avatar__body", "ui-voice-avatar__breath", "ui-voice-avatar__dough", "ui-voice-avatar__features", "ui-voice-avatar__gloss", "ui-voice-avatar__gloss-dot", "ui-voice-avatar__halo", "ui-voice-avatar__mouth", "ui-voice-avatar__shade", "ui-voice-avatar__shadow", "ui-voice-avatar__thought", "ui-voice-avatar__tones", "ui-voice-conversation", "ui-voice-conversation__caption", "ui-voice-conversation__controls", "ui-voice-conversation__face", "ui-voice-conversation__level", "ui-voice-conversation__stage", "ui-voice-conversation__words", "ui-weekday-badge", "ui-weekday-badge--small", "ui-whole-number", "ui-word", "ui-words-come"]);
  const isPart = (specifier, from) => {
    const place = specifier.startsWith(".") ? relative2(root, resolve(root, dirname5(from), specifier)).replaceAll("\\", "/") : specifier.replace(/^[@~#]\//, "");
    const folder = dirname5(place);
    return folders.some((each) => (each === folder || !specifier.startsWith(".") && each.endsWith(`/${folder}`)) && [".tsx", ".ts"].some((end) => partOf(`${each}/${basename3(place)}${end}`) !== undefined && texts.has(`${each}/${basename3(place)}${end}`)));
  };
  const problems = problemsOf(all.filter(({ path }) => judged.test(path)), names, isPart, excusedInParts).filter((each) => !(each.isUnsure && partOf(each.path) !== undefined)).map((each) => each.isUnsure || packages.missing.size > 0 && /^(?:token|utility)$/.test(each.rule) ? { ...each, isHint: true } : each);
  return withoutExcused(problems, (path) => texts.get(path) ?? "");
}
function linesFor(problems, { showsAll = false } = {}) {
  const lineOf = ({ path, line, rule, found, instead }) => `${path}:${line}  ${rule}  ${found} → ${instead}`;
  const errors = problems.filter(({ isHint }) => !isHint).sort(inOrder);
  const hints = problems.filter(({ isHint }) => isHint).sort(inOrder);
  const shown = showsAll ? hints : hints.slice(0, hintsShown);
  return [
    ...errors.map(lineOf),
    ...shown.map((each) => `hint  ${lineOf(each)}`),
    ...shown.length < hints.length ? [`hint  ${hints.length - shown.length} more; --hints shows all`] : [],
    `${errors.length} ${errors.length === 1 ? "error" : "errors"}, ${hints.length} ${hints.length === 1 ? "hint" : "hints"}`
  ];
}
function check(options) {
  const problems = checkFolder(process.cwd());
  if (problems === undefined) {
    console.error("No folder with the parts of mochi here: its tokens.css was not found. Run this in the root of the project.");
    return 2;
  }
  for (const line of linesFor(problems, options))
    console.log(line);
  return problems.some(({ isHint }) => !isHint) ? 1 : 0;
}
var skipped, readable, judged, largest = 1e6, quotedImports = (text) => [
  ...text.matchAll(/(?:@import|@plugin|@config|\bimport)\s*(?:url\()?\s*["']([^"'.][^"']*)["']/g)
].map(([, specifier = ""]) => specifier), isParts = (path, text) => basename3(path) === "tokens.css" && text.includes("--squircle-extent"), excuse, withoutExcused = (problems, textOf) => {
  const lines = new Map;
  return problems.filter(({ path, line }) => {
    const own = lines.get(path) ?? textOf(path).split(`
`);
    lines.set(path, own);
    return ![own[line - 1], own[line - 2]].some((each) => excuse.test(each ?? ""));
  });
}, inOrder = (a, b) => a.path.localeCompare(b.path) || a.line - b.line, hintsShown = 20;
var init_check = __esm(async () => {
  init_source_rules();
  init_look();
  init_part_excuses();
  await __promiseAll([
    init_inside_rules(),
    init_known_names(),
    init_name_rules()
  ]);
  skipped = /(?:^|\/)(?:node_modules|dist|build|out|coverage|vendor|public|\.[^/]+)\//;
  readable = /\.(?:css|scss|less|tsx|jsx|ts|js|mjs|vue|svelte|astro|html|mdx)$/;
  judged = /(?<!\.d|\.test|\.spec|\.stories|\.min)\.(?:css|tsx|jsx|ts|js)$/;
  excuse = /\bmochi-ok:?\s*\S/;
});

// registry/setup/mochi.mjs
import { spawnSync as spawnSync3 } from "node:child_process";
import {
  existsSync as existsSync6,
  readdirSync as readdirSync3,
  readFileSync as readFileSync5,
  realpathSync,
  statSync as statSync3,
  writeFileSync as writeFileSync3
} from "node:fs";
import { dirname as dirname6, join as join9, relative as relative3, sep } from "node:path";
import { pathToFileURL } from "node:url";
import { parseArgs } from "node:util";
function themeBlocks(source) {
  const blocks = [];
  for (const { index } of source.matchAll(/@theme\b[^{;]*\{/g)) {
    let depth = 0;
    let end = index;
    do {
      end = source.slice(end).search(/[{}]/) + end;
      if (end < index || source[end] === undefined)
        break;
      depth += source[end] === "{" ? 1 : -1;
      end += 1;
    } while (depth > 0);
    blocks.push([index, end]);
  }
  return blocks;
}
function withNewNames(source) {
  const blocks = themeBlocks(source);
  return source.replace(oldNames, (name, at) => blocks.some(([from, to]) => at >= from && at < to) ? name : renamedTokens[name]);
}
function withImport(sheet, path) {
  const bare = sheet.replace(/\/\*[\s\S]*?\*\//g, (each) => each.replace(/[^\n]/g, " "));
  if (bare.includes(`"${path}"`) || bare.includes(`'${path}'`))
    return sheet;
  const last = [...bare.matchAll(/^[ \t]*@import\b[^;]*;/gm)].at(-1);
  const at = last === undefined ? 0 : last.index + last[0].length;
  const line = `@import "${path}";`;
  return at === 0 ? `${line}
${sheet}` : `${sheet.slice(0, at)}
${line}${sheet.slice(at)}`;
}
function withScriptImports(source, paths) {
  const imports = [
    ...source.matchAll(/^import\s*(?:[^"';]*?\sfrom\s*)?(["'])([^"']+)\1(;?).*$/gm)
  ];
  const own = imports.filter(([, , path]) => paths.includes(path));
  const missing = paths.filter((path) => own.every(([, , present]) => present !== path));
  if (missing.length === 0)
    return source;
  const [, quote = '"', , end = ";"] = imports[0] ?? [];
  const lines = missing.map((path) => `import ${quote}${path}${quote}${end}`);
  const sheet = imports.find(([, , path]) => path.endsWith(".css"));
  if (own.length === 0 && sheet !== undefined)
    return `${source.slice(0, sheet.index)}${lines.join(`
`)}
${source.slice(sheet.index)}`;
  const last = own.at(-1) ?? imports.at(-1);
  if (last === undefined) {
    const lead = /^\s*(["'])use \w+\1;?[^\n]*\n+/.exec(source)?.[0] ?? "";
    return `${lead}${lines.join(`
`)}
${source.slice(lead.length)}`;
  }
  const at = last.index + last[0].length;
  return `${source.slice(0, at)}
${lines.join(`
`)}${source.slice(at)}`;
}
function agentNote(folder, hasPage, hasTailwind = true, runner = "npm") {
  return `${begin}

## Interface: mochi

The parts are in \`${folder}\`, plain CSS on Base UI${hasTailwind ? `, connected with Tailwind by \`${folder}/tailwind.css\`` : ""}. Only some of them may be here; \`${mochiCommand(runner, "add", "card", "switch")}\` adds the ones it names, with all they need, a whole screen such as \`connections\` as well, and \`${mochiCommand(runner, "update")}\` brings all of them up to date; changes made here are kept. The list of parts: ${site}llms.txt

${basics}
${hasPage ? "- The page itself does not scroll; what scrolls is a `ScrollArea`.\n" : ""}${proof(mochiCommand(runner, "check"))}

Read before larger work: [which part](${site}pick.md), [design](${site}design.md), [Tailwind](${site}tailwind.md), and the props of a part in \`${site}parts/<name>.md\`.

${end}`;
}
function agentPointer(file) {
  const path = slashed(relative3(dirname6(file), "AGENTS.md"));
  return `${begin}

Before any work on the interface, read "Interface: mochi" in this file and follow it:

@${path}

${end}`;
}
function withNote(text, note) {
  const from = text.indexOf(begin);
  const to = text.indexOf(end, from);
  if (from !== -1 && to !== -1)
    return text.slice(0, from) + note + text.slice(to + end.length);
  return text.trim() === "" ? `${note}
` : `${text.trimEnd()}

${note}
`;
}
function* filesIn(path) {
  if (!statSync3(path).isDirectory()) {
    yield path;
    return;
  }
  for (const entry of readdirSync3(path, { withFileTypes: true })) {
    if (entry.name.startsWith(".") || skipped2.has(entry.name))
      continue;
    const inside = join9(path, entry.name);
    if (entry.isDirectory())
      yield* filesIn(inside);
    else if (entry.isFile())
      yield inside;
  }
}
function write2(path, text, done) {
  if (existsSync6(path) && read3(path) === text)
    return;
  if (!isTrial)
    writeFileSync3(path, text);
  if (!done.includes(path))
    done.push(path);
}
function partsAlreadyHere() {
  const found = [...filesIn(".")].filter((path) => /(?:^|[\\/])tokens\.css$/.test(path)).filter((path) => read3(path).includes("--squircle-extent")).map(dirname6);
  if (found.length > 1)
    throw new Refusal(`Found several mochi folders (${found.map(slashed).join(", ")}). Choose one with --path.`);
  return found[0];
}
function folderOf(alias) {
  const inside = alias.replace(/^(?:@|~|#)\//, "");
  return inside !== alias && existsSync6("src") ? join9("src", inside) : inside;
}
function settingsIn(path) {
  if (!existsSync6(path))
    return;
  try {
    return JSON.parse(read3(path));
  } catch (error) {
    throw new Refusal(`${path} cannot be read: ${error.message}`);
  }
}
function componentsFolder(aliases) {
  const own = aliases?.components;
  if (own !== undefined && own !== aliases.ui)
    return folderOf(own);
  return existsSync6("src") ? "src/components" : "components";
}
function firstConfig(sheet, ui, isRsc) {
  return {
    $schema: "https://ui.shadcn.com/schema.json",
    style: "new-york",
    rsc: isRsc,
    tsx: true,
    tailwind: {
      config: "",
      css: sheet === undefined ? "" : slashed(relative3(".", sheet)),
      baseColor: "neutral",
      cssVariables: true
    },
    aliases: {
      components: componentsFolder(),
      ui,
      lib: ui,
      hooks: ui,
      utils: `${ui}/utils`
    }
  };
}
function manager() {
  const names = Object.keys(adding);
  const stated = names.find((name) => String(manifest().packageManager).startsWith(`${name}@`));
  if (stated !== undefined)
    return stated;
  for (let folder = process.cwd();; folder = dirname6(folder)) {
    const found = names.find((name) => lockFiles[name].some((file) => existsSync6(join9(folder, file))));
    if (found !== undefined)
      return found;
    if (dirname6(folder) === folder || existsSync6(join9(folder, ".git")))
      break;
  }
  const caller = process.env.npm_config_user_agent ?? "";
  return names.find((name) => caller.startsWith(`${name}/`)) ?? (process.versions.bun === undefined ? "npm" : "bun");
}
function install(packages) {
  if (packages.length === 0)
    return;
  const [command, ...rest] = adding[manager()];
  const isWindows = process.platform === "win32";
  const names = isWindows ? packages.map((each) => `"${each}"`) : packages;
  const said = [command, ...rest, ...packages].join(" ");
  console.log(`
${isTrial ? "Would run" : "Running"}: ${said}`);
  if (isTrial)
    return;
  const { status } = spawnSync3(command, [...rest, ...names], {
    stdio: "inherit",
    shell: isWindows
  });
  if (status !== 0)
    throw new Refusal(`The files are in place, but the packages are not. Run this again: ${said}`);
}
function writeNotes(folder, hasPage, hasTailwind, done) {
  const agents = existsSync6("AGENTS.md") ? read3("AGENTS.md") : "";
  write2("AGENTS.md", withNote(agents, agentNote(folder, hasPage, hasTailwind, runner())), done);
  for (const group of insteadOfAgents) {
    const file = group.find(isFile2);
    if (file === undefined || isSameFile(file, "AGENTS.md"))
      continue;
    const text = read3(file);
    if (!text.includes(begin) && /@(?:\.{1,2}\/)*AGENTS\.md/.test(text))
      continue;
    write2(file, withNote(text, agentPointer(file)), done);
  }
}
function snippetForCn() {
  const packages = packagesOf(manifest());
  const [from, make] = "cn" in packages ? ["cn/config", "createCn"] : "tailwind-merge" in packages ? ["tailwind-merge", "extendTailwindMerge"] : [];
  if (from === undefined)
    return;
  const theme = Object.entries(roles).map(([name, list]) => `      ${name}: ${JSON.stringify(list.split(" "))},
`).join("");
  const name = make === "createCn" ? "cn" : "twMerge";
  const rest = name === "cn" ? "" : `
// and in cn() this twMerge in place of the one of the package`;
  return `Tell cn() the names of mochi, or it drops text-note beside a text color. Where the project defines cn:

import { ${make} } from "${from}";

export const ${name} = ${make}({
  extend: {
    theme: {
${theme}    },
  },
});${rest}
`;
}
function setsPage(css) {
  const around = [];
  for (const [, before, mark] of css.replace(/\/\*[\s\S]*?\*\//g, "").matchAll(/([^{}]*)([{}])/g)) {
    if (mark === "{") {
      around.push(before.split(";").at(-1).trim());
      continue;
    }
    const selector = around.pop() ?? "";
    if (/(?:^|[\s,])(?::root|html|body)$/.test(selector) && !around.some((each) => each.startsWith("@layer")) && /(?:^|[\s;])(?:font|font-family|background|background-color)\s*:/.test(before))
      return true;
  }
  return false;
}
function remarksOnTailwind(sheet, folder) {
  const said = [];
  const css = read3(sheet);
  const tokens = join9(folder, "tokens.css");
  const ours = existsSync6(tokens) ? namesIn(read3(tokens)) : new Set;
  const shared = [...namesIn(css)].filter((name) => ours.has(name));
  if (shared.length > 0)
    said.push(`${sheet} has ${shared.join(", ")} too. Its utilities keep the meaning of your sheet.`);
  if (/@custom-variant\s+dark\b/.test(css))
    said.push(`${sheet} has a "dark" variant of its own, which stays. Take it out to have the one of mochi, which also follows color-scheme.`);
  const cn = snippetForCn();
  if (cn !== undefined)
    said.push(cn);
  const twice = [...filesIn(".")].filter((path) => /\.[jt]sx?$/.test(path) && /import\s+["'][^"']*\/(?:tokens|base|parts-base)\.css["']/.test(read3(path)));
  if (twice.length > 0)
    said.push(`${twice.join(", ")}: take out the import of tokens.css, base.css and parts-base.css, which come with ${sheet} now.`);
  return said;
}
function settleReset(sheets, hasTailwind, done) {
  const said = [];
  for (const path of sheets) {
    const css = read3(path);
    const withReset = withLayeredReset(css);
    if (withReset !== css)
      said.push(`${path}: the rule for * stands in @layer base now, or it would take the padding out of every part. Your own classes go before it as they did.`);
    const isPlain = !hasTailwind && !/@layer\b/.test(css);
    const settled = isPlain ? withLayeredElements(withReset) : withReset;
    const loose = looseElements(settled);
    const moved = looseElements(css).filter((each) => !loose.includes(each));
    if (moved.length > 0)
      said.push(`${path}: the rules for ${moved.join(", ")} stand in @layer base now, so they hold for your page as before and not inside the parts.`);
    if (loose.length > 0)
      said.push(`${path} has rules for the bare ${loose.length === 1 ? "element" : "elements"} ${loose.join(", ")} outside a layer. They reach into the parts too, such as the title of a dialog; put them into @layer base { … } to keep them to your page.`);
    if (settled !== css)
      write2(path, settled, done);
  }
  return said;
}
function remarkOnPage(hasPage, sheets) {
  if (!hasPage)
    return [
      "The page keeps its own font, size and scrolling. With --page mochi takes it over too."
    ];
  const setting = sheets.filter((path) => setsPage(read3(path)));
  return [
    "mochi has the page too: its font, 14 px, its ground and the height of the window. What scrolls is a ScrollArea, and the element around the app needs height: 100%.",
    ...setting.length === 0 ? [] : [
      `${setting.join(", ")} sets the font or the ground of the page outside a layer, which goes before mochi. Take that out to have the one of the theme.`
    ]
  ];
}
async function fetchParts(asked, folder, otherFolder, options, nextPages) {
  const components = componentsFolder(settingsIn("components.json")?.aliases);
  const outcome = await bring({
    ...{ asked, folder, otherFolder, components, isTrial, nextPages },
    ...{ from: options.from, commit: options.commit },
    project: [...filesIn(".")].filter((path) => readable2.test(path)).map((path) => [path, read3(path)]),
    packages: packagesOf(manifest())
  });
  const lines = reportOf(outcome, isTrial);
  if (outcome.pagesStylesChanged)
    lines.push(`  ${pagesSheet} ${isTrial ? "would be" : "was"} written, with all their sheets for the Pages Router`);
  console.log(`
${nameOf(outcome)} of ${outcome.date} in ${slashed(outcome.folder)}${lines.length === 0 ? ": all of it is there and up to date" : isTrial ? ", nothing is written" : ""}`);
  for (const line of lines)
    console.log(line);
  if ([...outcome.steps.values()].some(({ conflicts }) => conflicts > 0))
    process.exitCode = 1;
  return outcome;
}
function needsReact(react) {
  if (react === undefined)
    throw new Refusal("No React project here: package.json does not name react. Run this in the folder of the app.");
  const major = Number(/^\D*(\d+)/.exec(react)?.[1] ?? Number.NaN);
  if (major < 19)
    throw new Refusal(`mochi needs React 19, and this project has ${react}.`);
}
async function connect(parts, options) {
  const packagesHere = packagesOf(manifest());
  needsReact(packagesHere.react);
  const done = [];
  const existing = settingsIn("components.json");
  const { entry, sheet, hasTailwind, linked, isPagesRouter } = await wiringOf(options, {
    packages: packagesHere,
    configuredCss: existing?.tailwind?.css,
    allSheets: () => [...filesIn(".")].filter((path) => path.endsWith(".css"))
  }, process.stdin.isTTY && process.stderr.isTTY && !options.yes);
  const place = sheet ?? entry;
  const own = existing?.aliases?.ui ? folderOf(existing.aliases.ui) : existsSync6("src") ? "src/ui" : "components/ui";
  const beside = join9(dirname6(own), "mochi");
  const known = options.path === undefined ? partsAlreadyHere() : join9(options.path);
  const before = place === undefined ? "" : read3(place);
  const tookPage = options.page || before.includes("/base.css");
  const base = hasTailwind ? ["tailwind"] : tookPage ? [] : ["parts-base"];
  const { folder, packages, screens, docs, steps, pagesStyles } = await fetchParts(["theme", ...base, ...parts], known ?? (existing === undefined ? own : beside), known === undefined && existing === undefined ? beside : undefined, options, isPagesRouter);
  const hasPage = tookPage || !hasTailwind && !steps.has("parts-base.css");
  if (existing === undefined)
    write2("components.json", `${JSON.stringify(firstConfig(hasTailwind ? sheet : undefined, slashed(folder), "next" in packagesHere && !isPagesRouter), null, 2)}
`, done);
  const extra = parts.filter((part) => /^(?:fonts|theme-)/.test(part));
  const names = hasTailwind ? ["tailwind", ...tookPage ? ["base"] : [], ...extra] : hasPage ? ["tokens", ...extra, "base"] : ["parts-base", ...extra];
  if (pagesStyles)
    names.push(pagesSheet.replace(/\.css$/, ""));
  const pathOf = (name) => {
    const path = slashed(relative3(dirname6(place ?? "."), join9(folder, `${name}.css`)));
    return path.startsWith(".") ? path : `./${path}`;
  };
  const source = hasPage && !hasTailwind ? before.replace(pathOf("parts-base"), pathOf("tokens")) : before;
  if (sheet !== undefined)
    write2(sheet, names.reduce((css, name) => withImport(css, pathOf(name)), source), done);
  else if (entry !== undefined)
    write2(entry, withScriptImports(source, names.map(pathOf)), done);
  const others = [
    ...new Set([...sheet === undefined ? [] : [sheet], ...linked])
  ].filter((path) => dirname6(path) !== folder);
  const settled = settleReset(others, hasTailwind, done);
  if (!options["no-agents"])
    writeNotes(slashed(relative3(".", folder)), hasPage, hasTailwind, done);
  install(packages);
  if (done.length > 0)
    console.log(`
${isTrial ? "Would write" : "Written"}: ${done.join(", ")}`);
  const notes = [
    ...place === undefined ? [
      `The file the app starts with was not found${isPagesRouter ? ", such as pages/_app.tsx" : ""}. Name it with --entry, or import there: ${names.map((name) => slashed(join9(folder, `${name}.css`))).join(", ")}`
    ] : [],
    ...sheet !== undefined && !linked.includes(sheet) && options.css ? [`${sheet} has the styles now; the app has to load it.`] : [],
    ...settled,
    ...hasTailwind ? remarksOnTailwind(sheet, folder) : [],
    ...remarkOnPage(hasPage, others),
    ...docs.filter((each) => !each.startsWith("Now run it")),
    ...parts.length === 0 ? [`Now add a part: ${mochiCommand(runner(), "add", "button", "dialog")}`] : [
      ...remarkOnScreens(screens.filter(({ isNew }) => isNew)),
      `Import what you need from ${slashed(folder)}. Samples and props of each part: ${site}`
    ]
  ];
  console.log(["", ...notes.map((each) => `- ${each}`)].join(`
`));
}
async function update(options) {
  const folder = options.path === undefined ? partsAlreadyHere() : join9(options.path);
  if (folder === undefined || !existsSync6(join9(folder, "tokens.css")))
    throw new Refusal(`No parts of mochi here yet. Add some: ${mochiCommand(runner(), "add", "button", "dialog")}`);
  const { packages, steps } = await fetchParts([], folder, undefined, options);
  install(packages);
  if ([...steps.values()].some(({ kind }) => kind !== "keep"))
    console.log(`
${isTrial ? "Without --dry-run all of this is done." : `Now run the type check, and \`${mochiCommand(runner(), "check")}\`, which names what your own code asks for and mochi no longer has.`}`);
}
function rename(places) {
  const wanted = places.length > 0 ? places : ["src", "app", "components", "lib"].filter((each) => existsSync6(each));
  let changed = 0;
  for (const path of wanted.flatMap((each) => [...filesIn(each)])) {
    if (!/\.(?:css|scss|[cm]?[jt]sx?|mdx?|html)$/.test(path))
      continue;
    const before = read3(path);
    const after = withNewNames(before);
    if (after === before)
      continue;
    changed += 1;
    if (!isTrial)
      writeFileSync3(path, after);
    const now = after.split(`
`);
    for (const [index, line] of before.split(`
`).entries())
      if (line !== now[index])
        console.log(`${path}:${index + 1}: ${now[index].trim()}`);
  }
  console.log(`${changed} files ${isTrial ? "would change" : "changed"}. The classes text-sm, ease-out and the like have Tailwind's own values now; those of mochi are text-note, ease-arrive and so on.`);
}
async function check2(showsAll, addresses) {
  const checking = await (init_check() || Promise.resolve().then(init_check)).then(() => exports_check).catch(() => {
    return;
  });
  if (checking === undefined)
    throw new Refusal(`This copy cannot check. Run: ${mochiCommand(runner(), "check")}`);
  process.exitCode = addresses === undefined ? checking.check({ showsAll }) : await checking.look(addresses);
}
function list(from) {
  const folder = partsAlreadyHere();
  const screensFolder = join9(componentsFolder(settingsIn("components.json")?.aliases), "screens");
  const isHere = (item) => isScreen(item) ? existsSync6(join9(screensFolder, item.name)) : folder !== undefined && ["tsx", "ts", "css"].some((end) => existsSync6(join9(folder, `${item.name}.${end}`)));
  const items = partsToAdd(from).filter(({ name, categories }) => categories !== undefined || /^(?:fonts|theme-)/.test(name));
  const [screens, parts] = [
    items.filter(isScreen),
    items.filter((item) => !isScreen(item))
  ];
  const groups = [
    ...Map.groupBy(parts, ({ name, categories }) => categories?.[0] ?? name.replace(/-.*/, "")),
    ["Whole screens, made of these parts", screens]
  ].filter(([, members]) => members.length > 0);
  const width = Math.max(...items.map(({ name }) => name.length)) + 2;
  for (const [group, members] of groups)
    console.log([
      `
${group}`,
      ...members.map(({ name, type, description = "" }) => `${isHere({ name, type }) ? "✓" : " "} ${name.padEnd(width)}${/^.*?[.;:](?=\s|$)/.exec(description)?.[0].slice(0, -1).replace(/ \([^)]*\)/g, "") ?? description}`)
    ].join(`
`));
  console.log(`
Add them by name: ${mochiCommand(runner(), "add", "button", "dialog")}. Pictures and samples: ${site}`);
}
async function main() {
  const { values, positionals } = parseArgs({
    allowPositionals: true,
    options: {
      all: { type: "boolean", short: "a", default: false },
      css: { type: "string" },
      cwd: { type: "string", short: "c" },
      entry: { type: "string" },
      path: { type: "string", short: "p" },
      from: { type: "string" },
      commit: { type: "string" },
      page: { type: "boolean", default: false },
      "no-agents": { type: "boolean", default: false },
      "dry-run": { type: "boolean", default: false },
      hints: { type: "boolean", default: false },
      yes: { type: "boolean", short: "y", default: false },
      help: { type: "boolean", short: "h", default: false },
      version: { type: "boolean", short: "v", default: false }
    }
  });
  isTrial = values["dry-run"];
  if (values.version) {
    console.log(ownEdition()?.version ?? "as on the site");
    return;
  }
  const [first, ...rest] = positionals;
  const isCommand = commands.includes(first) || first === "list" && rest.length === 0;
  const command = isCommand ? first : "add";
  const names = [
    ...isCommand ? rest : positionals,
    ...values.all ? ["all"] : []
  ];
  if (values.help || command === "help" || first === undefined && !values.all) {
    console.log(help);
    return;
  }
  const meant = isCommand || values.all ? undefined : commandMeant(first);
  if (meant !== undefined)
    throw new Refusal(`mochi has no command, part or screen ${first}. Did you mean ${meant}?`);
  if (values.cwd !== undefined) {
    if (!existsSync6(values.cwd))
      throw new Refusal(`${values.cwd}, given with --cwd, is not there.`);
    process.chdir(values.cwd);
  }
  if (command === "check")
    await check2(values.hints, values.page ? names : undefined);
  else if (command === "rename")
    rename(names);
  else if (command === "list")
    list(values.from);
  else if (command === "add" && names.length === 0)
    throw new Refusal(`Name the parts to add, such as: ${mochiCommand(runner(), "add", "button", "dialog")}. \`list\` shows all.`);
  else if ((command === "init" || command === "update") && names.length > 0)
    throw new Refusal(`${command} takes no names. To add parts: ${mochiCommand(runner(), "add", ...names)}`);
  else if (command === "update")
    await update(values);
  else
    await connect(names, values);
}
function reasonOf2(error) {
  if (error instanceof Refusal)
    return error.message;
  if (String(error?.code).startsWith("ERR_PARSE_ARGS"))
    return `${error.message.split(". ")[0]}. --help shows what there is.`;
  if (error?.code === "EACCES" || error?.code === "EPERM")
    return `${error.path} cannot be written: no permission.`;
  return `Something is wrong in mochi: ${error?.message ?? error}. Please tell us: ${issues}`;
}
var renamedTokens, oldNames, begin = "<!-- BEGIN:mochi -->", end = "<!-- END:mochi -->", site = "https://mochi.fang2hou.com/", basics = `- Use a part before writing markup of your own. Read its page or its source before you use it; never guess a prop.
- Tokens only: \`bg-surface\`, \`text-text-2\`, \`border-border-strong\`, \`shadow-floating\`, \`duration-press\` with Tailwind, \`var(--color-surface)\` in a sheet. No hex, no \`gray-500\`; the tokens turn dark by themselves, so \`dark:\` is rarely needed.
- Text takes its size by its role, which grows under a finger: \`text-page\` for the title of a page, \`text-title\` for a section, \`text-heading\` for a heading in it, \`text-body\` for what is read, \`text-note\` for what is beside it, \`text-label\` for a small label. Never a size in px, and never \`text-sm\` and the like, which are Tailwind's own.
- An icon goes through \`Icon\`: 14 or 16 beside text, 20 in a title or beside two lines.
- One \`primary\` button in a view, not one in each card; the others are quieter. The same with \`emphasis="strong"\` of a \`Notice\`: only for the one message that must not be missed.
- A row is clearly laid out from the top left or truly centered, never almost. An avatar, badge, switch or button beside text, or an icon beside a title with its second line, stands in the middle of all its lines: \`items-center\`, with the lines in one element of the class \`ui-ink-box\`. A small icon before running text that can wrap (\`ui-line-sign\`), a tick, a bullet or the sign of a \`Notice\` stays on the first line. A text alone in a box or button is in its true middle.
- In a list of things an icon beside two lines takes \`sign\`, a quiet ground, and so do all icons of that list; in menus and pickers, and where all rows have one line, it is bare.
- A card has one edge on each side: title, fields, rows and buttons begin and end exactly there. A \`ListRow\` keeps 12 px for the ground it gets under the pointer, so it is only for rows that are pressed; one that just holds a button or a switch is a plain row, \`flex items-center gap-3\`.
- Corners one inside the other are parallel: the outer radius is the inner one plus the distance. Use \`rounded-card\`, \`rounded-control\`, \`rounded-button\`; never \`rounded-full\` on a button.
- Nothing stands between facts side by side, no \`·\`, \`/\` or \`|\`: use \`InlineMeta\`, a \`Badge\` or space.`, proof = (command) => `- After every change of styles run \`${command}\` and mend what it calls an error; each line says what to write instead. With \`--page <address>\` it measures the running page.
- Look at every change in a narrow window (390 px) and a wide one, light and dark, with a long text.`, skipped2, read3 = (path) => readFileSync5(path, "utf8"), slashed = (path) => path.split(sep).join("/"), isTrial = false, manifest = () => settingsIn("package.json") ?? {}, packagesOf = ({ dependencies, devDependencies, peerDependencies }) => ({
  ...peerDependencies,
  ...dependencies,
  ...devDependencies
}), adding, lockFiles, runner = () => manager() === "yarn" ? "npm" : manager(), isSameFile = (one, other) => existsSync6(one) && existsSync6(other) && realpathSync(one) === realpathSync(other), isFile2 = (path) => existsSync6(path) && statSync3(path).isFile(), insteadOfAgents, namesIn = (sheet) => new Set([...sheet.matchAll(/(--[\w-]+)\s*:/g)].map(([, name]) => name)), roles, readable2, remarkOnScreens = (screens) => screens.length === 0 ? [] : [
  `Put ${screens.map(({ file, component }) => `<${component} /> of ${slashed(file)}`).join(", ")} into a page of the app, which gives it the whole window. Texts and data are samples, and what waits a moment stands for the server: replace them with your own.`
], help, commands, commandMeant = (word) => ownEdition() === undefined || partsToAdd().some(({ name }) => name === word) ? undefined : nearest(word, [...commands, "list"]), issues = "https://github.com/fang2hou/mochi/issues";
var init_mochi = __esm(async () => {
  init_command();
  init_library();
  init_loose_rules();
  init_packaged();
  init_pages_styles();
  init_project();
  await __promiseAll([
    init_install(),
    init_known_names()
  ]);
  renamedTokens = Object.freeze({
    "--text-2xs": "--text-tiny",
    "--text-xs": "--text-label",
    "--text-sm": "--text-note",
    "--text-md": "--text-body",
    "--text-lg": "--text-heading",
    "--text-xl": "--text-lead",
    "--text-2xl": "--text-subtitle",
    "--text-3xl": "--text-title",
    "--text-4xl": "--text-page",
    "--text-5xl": "--text-figure",
    "--leading-2xs": "--leading-tiny",
    "--leading-xs": "--leading-label",
    "--leading-sm": "--leading-note",
    "--leading-md": "--leading-body",
    "--leading-lg": "--leading-heading",
    "--leading-xl": "--leading-lead",
    "--leading-2xl": "--leading-subtitle",
    "--leading-3xl": "--leading-title",
    "--leading-4xl": "--leading-page",
    "--leading-5xl": "--leading-figure",
    "--ease-in": "--ease-leave",
    "--ease-out": "--ease-arrive",
    "--ease-in-out": "--ease-move",
    "--color-accent": "--color-accent-ink"
  });
  oldNames = new RegExp(`(?<![\\w-])(?:${Object.keys(renamedTokens).join("|")})(?![\\w-])`, "g");
  skipped2 = new Set(["node_modules", "dist", "build", "out", "coverage"]);
  adding = {
    bun: ["bun", "add"],
    pnpm: ["pnpm", "add"],
    yarn: ["yarn", "add"],
    npm: ["npm", "install"]
  };
  lockFiles = {
    bun: ["bun.lock", "bun.lockb"],
    pnpm: ["pnpm-lock.yaml"],
    yarn: ["yarn.lock"],
    npm: ["package-lock.json"]
  };
  insteadOfAgents = [
    ["CLAUDE.md", ".claude/CLAUDE.md", "CLAUDE.local.md"],
    ["GEMINI.md"],
    ["AGENTS.override.md"],
    [".junie/AGENTS.md"],
    [
      ".rules",
      ".cursorrules",
      ".windsurfrules",
      ".clinerules",
      ".github/copilot-instructions.md",
      "AGENT.md"
    ]
  ];
  roles = {
    text: "tiny label note body heading lead subtitle title page",
    radius: "tag tool control section card dialog sheet button",
    shadow: "raised floating compact popover"
  };
  readable2 = /\.(?:css|scss|less|[cm]?[jt]sx?|mdx?|html|vue|svelte|astro)$/;
  help = `mochi copies React components into your project. Run it in the folder of the app.

  ${mochiCommand("npm", "add", "button", "dialog")}

Commands
  add <names…>           add parts and whole screens with all they need, or all parts with: add all
  init                   connect the styles and write the settings, without a part
  update                 bring the parts up to date and keep what you changed in them
  check                  say what breaks the design; --page <address>… measures running pages
  list                   show the parts and the screens there are, and which are here
  rename [files…]        change the old names of tokens in the project

Options
  --dry-run              only show what would happen
  -y, --yes              ask nothing
  -c, --cwd <folder>     the folder of the app, if it is not this one
  -p, --path <folder>    where the parts go
  --entry <file>         the file the app starts with, if it is not found
  --css <sheet>          the sheet that takes the imports, such as the one with Tailwind
  --page                 let mochi style the whole page: font, size, ground and scrolling
  --no-agents            leave AGENTS.md and the like alone
  --commit <commit>      take mochi as it was at a commit (needs git)
  -h, --help
  -v, --version

${site}`;
  commands = ["add", "init", "update", "check", "rename", "help"];
  if (process.argv[1] !== undefined && import.meta.url === pathToFileURL(realpathSync(process.argv[1])).href)
    try {
      await main();
    } catch (error) {
      console.error(reasonOf2(error));
      if (process.env.DEBUG)
        console.error(error);
      process.exitCode = 1;
    }
});
await init_mochi();

export {
  agentNote,
  agentPointer,
  basics,
  proof,
  renamedTokens,
  setsPage,
  withImport,
  withNewNames,
  withNote,
  withScriptImports
};
