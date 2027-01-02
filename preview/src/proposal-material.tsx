import { useEffect, useState } from "react";
import { Card, CardFooter } from "../../registry/ui/card";
import { Separator } from "../../registry/ui/separator";
import { Attachment } from "../../registry/ui/attachment";
import { Button } from "../../registry/ui/button";
import { ContentTransition } from "../../registry/ui/content-transition";
import { DocumentView } from "../../registry/ui/document-view";
import { DrawnCheck } from "../../registry/ui/feedback";
import { type Finding, FindingList } from "../../registry/ui/finding-list";
import { still } from "../../registry/ui/glide";
import type { WorkProps } from "./chat-works";
import {
  documentOf,
  pagesIn,
  pricedItems,
  SourcePaper,
  useProposalWords,
} from "./proposal-sources";
import type { DocumentId, ItemId, PageId } from "./proposal-state";
import "./agent-work.css";
import "./proposal-work.css";

type FoundId = PageId | ItemId;

interface Kept {
  // How many facts have been found.
  readonly count: number;
  readonly stopped: boolean;
}

const order: readonly DocumentId[] = ["offer", "prices", "notes"];
const factsIn = (document: DocumentId): readonly FoundId[] =>
  document === "prices" ? pricedItems.slice(0, 3) : pagesIn[document];
const all = order.flatMap(factsIn);
const factMs = 850;
const firstOfDocumentMs = 1500;
const afterLastMs = 1100;

const isItem = (id: FoundId): id is ItemId =>
  (pricedItems as readonly string[]).includes(id);
const holderOf = (id: FoundId): DocumentId =>
  isItem(id) ? "prices" : documentOf(id);

// The documents are read one after the other; each fact leads to its place on the page.
export function ProposalMaterial({
  kept,
  onKeep,
  delivered,
  onDeliver,
}: WorkProps) {
  const words = useProposalWords();
  const { t, money } = words;
  const { count, stopped } = (kept as Kept | undefined) ?? {
    count: 0,
    stopped: false,
  };
  const [chosen, setChosen] = useState<FoundId>();
  const isRead = count >= all.length;
  const next = all[count];
  const beginsDocument =
    next !== undefined && factsIn(holderOf(next))[0] === next;

  useEffect(() => {
    if (stopped || delivered) return undefined;
    const timer = window.setTimeout(
      () => {
        if (isRead) onDeliver("read", {});
        else onKeep({ count: still() ? all.length : count + 1, stopped });
      },
      isRead ? afterLastMs : beginsDocument ? firstOfDocumentMs : factMs,
    );
    return () => window.clearTimeout(timer);
  }, [count, stopped, delivered, isRead, beginsDocument, onKeep, onDeliver]);

  const reading = next === undefined ? undefined : holderOf(next);
  const lit = chosen ?? (beginsDocument ? undefined : all[count - 1]);
  const page =
    chosen === undefined
      ? (reading ?? holderOf(all[count - 1] ?? "pages"))
      : holderOf(chosen);
  const findingOf = (id: FoundId): Finding =>
    isItem(id)
      ? {
          id,
          text: `${t.items[id]}: ${money.write(t.prices[id])}`,
          place: t.row(String(pricedItems.indexOf(id) + 2)),
        }
      : { id, text: t.findings[id], place: t.pages[id] };
  const doneDocuments = order.filter(
    (document) => all.indexOf(factsIn(document).at(-1)!) < count,
  );
  return (
    <Card
      size="small"
      className="pv-work pv-proposal ui-lined"
      aria-label={t.reading.found}
    >
      <div className="pv-work__desk">
        <ContentTransition
          value={page}
          animateHeight={false}
          className="pv-work__paper"
        >
          <DocumentView
            label={t.documents[page].name}
            place={
              lit !== undefined && holderOf(lit) === page ? lit : undefined
            }
          >
            <SourcePaper document={page} words={words} />
          </DocumentView>
        </ContentTransition>
        <div className="pv-work__side">
          {order.map((document) => {
            const facts = factsIn(document).filter(
              (id) => all.indexOf(id) < count,
            );
            const isNow = document === reading && !stopped;
            const isDone = doneDocuments.includes(document);
            return (
              <div key={document} className="pv-proposal__source">
                <Attachment
                  size="compact"
                  name={t.documents[document].file}
                  {...(isNow && {
                    progress: null,
                    uploadingLabel: t.reading.now,
                  })}
                  data-waits={(!isNow && !isDone) || undefined}
                />
                <FindingList
                  label={t.documents[document].name}
                  findings={facts.map(findingOf)}
                  current={lit}
                  onSelect={(id) => setChosen(id as FoundId)}
                />
              </div>
            );
          })}
        </div>
      </div>
      <Separator />
      <CardFooter className="pv-work__bar" sticky={!isRead}>
        <div className="pv-work__foot">
          <span className="pv-proposal__state" role="status">
            {stopped
              ? t.reading.stopped
              : t.reading.progress(
                  String(doneDocuments.length),
                  String(order.length),
                )}
          </span>
          {isRead ? (
            <span className="pv-work__done">
              <DrawnCheck size={16} />
            </span>
          ) : (
            <Button
              tone="secondary"
              onClick={() => onKeep({ count, stopped: !stopped })}
            >
              {stopped ? t.goOn : t.stop}
            </Button>
          )}
        </div>
      </CardFooter>
    </Card>
  );
}
