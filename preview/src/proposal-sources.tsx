import { FileSpreadsheet, FileText, type LucideIcon, Mic } from "lucide-react";
import { useMemo } from "react";
import { formatElapsed } from "../../registry/ui/time-format";
import { DocumentRegion } from "../../registry/ui/document-view";
import { useUiLocale } from "../../registry/ui/ui-text";
import { withFigures } from "./chat-script";
import { useTexts } from "./language";
import { Paper } from "./paper";
import {
  type DocumentId,
  type ItemId,
  moments,
  type MomentId,
  type PageId,
  type QuoteId,
} from "./proposal-state";
import { proposalTexts, type ProposalTexts } from "./proposal-texts";
import { useWorkMoney, type WorkMoney } from "./work-money";

export const pagesIn: Readonly<Record<DocumentId, readonly PageId[]>> = {
  offer: ["pages", "deadline", "valid"],
  prices: [],
  notes: ["phone", "noted"],
};

export const pricedItems: readonly ItemId[] = [
  "build",
  "booking",
  "photos",
  "language",
  "care",
];

export const sourceIcons: Readonly<
  Record<DocumentId | "recording", LucideIcon>
> = {
  offer: FileText,
  prices: FileSpreadsheet,
  notes: FileText,
  recording: Mic,
};

export const isMoment = (id: QuoteId): id is MomentId => id in moments;

export const documentOf = (id: PageId): DocumentId =>
  pagesIn.notes.includes(id) ? "notes" : "offer";

export interface ProposalWords {
  readonly t: ProposalTexts;
  readonly money: WorkMoney;
  readonly clock: (ms: number) => string;
}

// The texts with their amounts in place.
export function useProposalWords(): ProposalWords {
  const texts = useTexts(proposalTexts);
  const money = useWorkMoney(texts.currency, texts.sign);
  const locale = useUiLocale();
  return useMemo(() => {
    const amounts = {
      said: money.write(texts.budgets.said),
      noted: money.write(texts.budgets.noted),
    };
    const { quotes, findings } = texts;
    const filled = withFigures({ quotes, findings }, amounts);
    if (filled === undefined) throw new Error("A quote lacks its amount");
    return {
      t: { ...texts, ...filled },
      money,
      clock: (ms) => formatElapsed(ms, locale),
    };
  }, [texts, money, locale]);
}

interface SourcePaperProps {
  readonly document: DocumentId;
  readonly words: ProposalWords;
}

export function SourcePaper({ document, words }: SourcePaperProps) {
  const { t, money } = words;
  const { printed } = t;
  if (document === "prices")
    return (
      <Paper
        shape="sheet"
        head={<strong>{t.studio}</strong>}
        heading={printed.prices}
        foot={printed.pricesFor}
      >
        <dl className="pv-paper__rows">
          {pricedItems.map((item) => (
            <div key={item}>
              <dt>{t.items[item]}</dt>
              <dd>
                <DocumentRegion id={item}>
                  {money.write(t.prices[item])}
                </DocumentRegion>
              </dd>
            </div>
          ))}
        </dl>
      </Paper>
    );
  const isOffer = document === "offer";
  return (
    <Paper
      shape="sheet"
      head={isOffer ? <strong>{t.studio}</strong> : printed.notesOf}
      heading={isOffer ? printed.offer : printed.notes}
      foot={isOffer ? printed.offerFor : t.customer}
    >
      <div className="pv-paper__text">
        {pagesIn[document].map((id) => {
          const { before, words: said, after } = t.quotes[id];
          return (
            <p key={id}>
              {before}
              <DocumentRegion id={id}>{said}</DocumentRegion>
              {after}
            </p>
          );
        })}
      </div>
    </Paper>
  );
}
