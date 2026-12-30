import { createRoot } from "react-dom/client";
import { ink, PageContent, texts, useProposal } from "../demos/document-making";
import { LanguageProvider, useTexts } from "./language";
import type { Proposal } from "../../tooling/document-sheets";

function Print({ tell }: { readonly tell: (proposal: Proposal) => void }) {
  const { file } = useTexts(texts);
  const sheets = useProposal();
  tell({ file, sheets });
  return sheets.map((sheet) => (
    <section
      key={sheet.id}
      id={sheet.id}
      style={{
        display: "flex",
        width: 1280,
        height: 720,
        overflow: "hidden",
        containerType: "inline-size",
        breakAfter: "page",
        background: ink.ground,
        color: ink.text,
      }}
    >
      <PageContent page={sheet} />
    </section>
  ));
}

// Puts the pages of the proposal on the open page of the preview, in its language, in place of what stood there.
export function show(): Promise<Proposal> {
  const root = document.createElement("div");
  document.body.replaceChildren(root);
  document.documentElement.style.overflow = "visible";
  document.body.style.cssText = "margin:0;height:auto;overflow:visible";
  return new Promise((resolve) => {
    createRoot(root).render(
      <LanguageProvider>
        <Print tell={resolve} />
      </LanguageProvider>,
    );
  });
}
