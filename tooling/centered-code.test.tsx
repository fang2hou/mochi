import { afterAll, beforeAll, expect, test } from "bun:test";
import { readFileSync } from "node:fs";
import { join } from "node:path";
import { renderToStaticMarkup } from "react-dom/server";
import {
  type Browser,
  findBrowser,
  startBrowser,
  type Tab,
} from "../registry/setup/browser";
import { CodeInput, type CodeInputProps } from "../registry/ui/code-input";
import { Field, FieldMessage } from "../registry/ui/field";

let browser: Browser;
let tab: Tab;

const sheets = ["tokens", "base", "field", "code-input"].map((name) =>
  readFileSync(join(import.meta.dir, `../registry/ui/${name}.css`), "utf8"),
);

beforeAll(async () => {
  const path = findBrowser(process.cwd());
  if (path === undefined) throw new Error("No browser to measure in");
  browser = startBrowser(path);
  tab = await browser.open();
});
afterAll(() => browser.close());

// How far the boxes, and the error with its sign, stand off the middle of their field.
async function offMiddle(width: number, props: CodeInputProps) {
  const field = renderToStaticMarkup(
    <Field align="center" invalid>
      <CodeInput {...props} />
      <FieldMessage error="Not right" />
    </Field>,
  );
  await tab.run(
    (html) => {
      document.body.innerHTML = html;
    },
    `<style>${sheets.join("\n")}</style><div style="width: ${width}px">${field}</div>`,
  );
  return tab.run(() => {
    const field = document.querySelector(".ui-field")!.getBoundingClientRect();
    const middle = field.left + field.width / 2;
    const boxes = [...document.querySelectorAll(".ui-code-input__place")].map(
      (box) => box.getBoundingClientRect(),
    );
    const sign = document.querySelector(".ui-field__sign")!;
    const words = document.createRange();
    words.selectNodeContents(sign.nextSibling!);
    return {
      boxes: Math.abs(
        (boxes[0]!.left + boxes.at(-1)!.right) / 2 - middle,
      ),
      error: Math.abs(
        (sign.getBoundingClientRect().left +
          words.getBoundingClientRect().right) /
          2 -
          middle,
      ),
    };
  });
}

test("a centred code stands in the middle, whatever lies behind its boxes", async () => {
  for (const props of [
    {},
    { length: 4, feedback: "idle" },
    { source: "authenticator" },
  ] as const) {
    const off = await offMiddle(440, props);
    expect(off.boxes).toBeLessThan(0.6);
    expect(off.error).toBeLessThan(0.6);
  }
});
