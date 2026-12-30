import { createRoot } from "react-dom/client";
import type { Look, Proposal } from "../../tooling/document-sheets";
import {
  cornersOf,
  ink,
  PageContent,
  pageWidth,
  sizes,
  texts,
  useProposal,
} from "../demos/document-making";
import { LanguageProvider, useTexts } from "./language";

const printed = 1280;

function Print({
  tell,
}: {
  readonly tell: (said: Pick<Proposal, "file" | "sheets">) => void;
}) {
  const { file } = useTexts(texts);
  const sheets = useProposal();
  return (
    <div ref={() => tell({ file, sheets })}>
      {sheets.map((sheet) => (
        <section
          key={sheet.id}
          id={sheet.id}
          style={{
            ...cornersOf("pdf"),
            display: "flex",
            width: printed,
            height: 720,
            overflow: "hidden",
            containerType: "inline-size",
            breakAfter: "page",
            background: ink.ground,
            color: ink.text,
          }}
        >
          <PageContent page={sheet} kind="pdf" />
        </section>
      ))}
    </div>
  );
}

// A token may be made from others, so an element has to take it before it is a length.
function cornersNow(): Look["corners"] {
  const probe = document.body.appendChild(document.createElement("div"));
  const lengthOf = (token: string) => {
    probe.style.width = `var(${token})`;
    return Number.parseFloat(getComputedStyle(probe).width);
  };
  const corners = {
    inside: lengthOf("--radius-inside"),
    tag: lengthOf("--radius-tag"),
  };
  probe.remove();
  return corners;
}

function boxesNow(): Proposal["boxes"] {
  const share = pageWidth / printed;
  return Object.fromEntries(
    [...document.querySelectorAll("section")].flatMap((section) => {
      const page = section.getBoundingClientRect();
      return [...section.querySelectorAll<HTMLElement>("[data-block]")].map(
        (block) => {
          const { left, top, width, height } = block.getBoundingClientRect();
          return [
            `${section.id} ${block.dataset["block"]}`,
            {
              x: (left - page.left) * share,
              y: (top - page.top) * share,
              w: width * share,
              h: height * share,
            },
          ];
        },
      );
    }),
  );
}

// Puts the pages of the proposal on the open page of the preview, in its language, in place of what stood there.
export async function show(): Promise<Proposal> {
  const root = document.createElement("div");
  document.body.replaceChildren(root);
  document.documentElement.style.overflow = "visible";
  document.body.style.cssText = "margin:0;height:auto;overflow:visible";
  const said = await new Promise<Pick<Proposal, "file" | "sheets">>(
    (resolve) => {
      createRoot(root).render(
        <LanguageProvider>
          <Print tell={resolve} />
        </LanguageProvider>,
      );
    },
  );
  // The first look at the letters asks for their fonts.
  document.body.getBoundingClientRect();
  await document.fonts.ready;
  return {
    ...said,
    look: { width: pageWidth, corners: cornersNow(), sizes, ink },
    boxes: boxesNow(),
  };
}
