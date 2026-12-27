import { useEffect, useMemo, useRef, useState } from "react";
import { AgentField } from "../../registry/ui/agent-field";
import { Button } from "../../registry/ui/button";
import {
  Collapsible,
  CollapsiblePanel,
  CollapsibleTrigger,
} from "../../registry/ui/collapsible";
import { ContentTransition } from "../../registry/ui/content-transition";
import { DocumentView } from "../../registry/ui/document-view";
import {
  DrawnCheck,
  FeedbackButton,
  useFeedback,
} from "../../registry/ui/feedback";
import { Notice } from "../../registry/ui/notice";
import {
  type Checks,
  ReviewStrip,
  useReview,
} from "../../registry/ui/review-strip";
import type { WorkProps } from "./chat-works";
import { useTexts } from "./language";
import { Paper, Printed, WornPrint } from "./paper";
import {
  type SupplierField,
  type SupplierPaper,
  supplierTexts,
} from "./supplier-texts";
import "./agent-work.css";

const lastMarkMs = 900;
const sendingMs = 1400;
const nothingChecked: Checks = {};

interface Kept {
  readonly checks: Checks;
  // The tax office has turned the number down.
  readonly isRejected: boolean;
}

interface SupplierPageProps {
  readonly paper: SupplierPaper;
  readonly fields: ReadonlyMap<string, SupplierField>;
}

function SupplierPage({ paper, fields }: SupplierPageProps) {
  return (
    <Paper
      shape="sheet"
      heading={paper.heading}
      head={<strong>{paper.issuer}</strong>}
      foot={paper.foot}
    >
      <p className="pv-paper__intro">{paper.intro}</p>
      <dl className="pv-paper__rows pv-paper__rows--facts">
        {paper.rows.map(([id, label, printed]) => (
          <div key={id}>
            <dt>{label}</dt>
            <dd>
              <Printed id={id}>
                {printed ?? fields.get(id)?.value ?? ""}
              </Printed>
            </dd>
          </div>
        ))}
      </dl>
    </Paper>
  );
}

// A form the agent has filled in: only what it was not sure of on the way through, and then all of it at a glance.
export function SupplierForm({
  kept,
  onKeep,
  delivered,
  onDeliver,
}: WorkProps) {
  const t = useTexts(supplierTexts);
  const { checks, isRejected } = (kept as Kept | undefined) ?? {
    checks: nothingChecked,
    isRejected: false,
  };
  const sections = useMemo(
    () =>
      t.sections.map((section) => ({
        ...section,
        fields: section.fields.map((field) =>
          isRejected && field.id === "tax"
            ? { ...field, ask: t.rejectedAsk }
            : field,
        ),
      })),
    [t, isRejected],
  );
  const fields = useMemo(
    () =>
      new Map(
        sections.flatMap((section) =>
          section.fields.map((field) => [field.id, field] as const),
        ),
      ),
    [sections],
  );
  const items = useMemo(
    () =>
      sections.flatMap((section) =>
        section.fields.map(({ id, ask }) => ({
          id,
          asks: ask !== undefined,
          group: section.title,
        })),
      ),
    [sections],
  );
  const review = useReview({
    items,
    checks,
    onChecksChange: (next) => onKeep({ checks: next, isRejected }),
  });
  const { current, open, goTo } = review;
  const [first] = useState(open === 0);
  const [overview, setOverview] = useState(first);
  const [pointed, setPointed] = useState<string>();
  const [last, setLast] = useState(current);
  if (current !== undefined && current !== last) setLast(current);
  const { state, run } = useFeedback();
  const submit = useRef<HTMLDivElement>(null);

  // The last mark is seen lying down before the whole form comes.
  const isThrough = open === 0 && current === undefined && !overview;
  useEffect(() => {
    if (!isThrough) return undefined;
    const timer = window.setTimeout(() => setOverview(true), lastMarkMs);
    return () => window.clearTimeout(timer);
  }, [isThrough]);
  const isEnd = overview && !first;
  useEffect(() => {
    if (isEnd)
      submit.current?.querySelector("button")?.focus({ preventScroll: true });
  }, [isEnd]);

  const asking = [...fields.values()].filter(({ ask }) => ask !== undefined);
  const documentOf = (id: string | undefined) =>
    id === undefined ? undefined : fields.get(id)?.document;
  const paper =
    t.papers.find(({ id }) => id === documentOf(current ?? last)) ??
    t.papers[0]!;
  // Only what stands on this paper can light up on it.
  const place = documentOf(pointed) === paper.id ? pointed : current;
  // The scan has been like this from the start, also where the agent has not seen it.
  const worn = Object.fromEntries(
    [...asking, { id: "tax", ask: t.rejectedAsk }]
      .filter(({ id }) => id !== "terms")
      .map(({ id, ask }) => [
        id,
        [...(ask?.readings ?? [])]
          .map(({ value }) => value)
          .toSorted((one) => (one === fields.get(id)?.value ? -1 : 1)),
      ]),
  );
  const fieldOf = (field: SupplierField) => {
    const { id, ask, before, document } = field;
    return (
      <AgentField
        key={id}
        label={field.label}
        value={field.value}
        correction={checks[id]?.correction}
        asks={ask?.why}
        flag={ask?.flag}
        readings={ask?.readings}
        before={before}
        source={t.papers.find((each) => each.id === document)?.heading}
        checked={checks[id] !== undefined}
        onCheck={
          delivered ? undefined : (correction) => review.check(id, correction)
        }
        onReopen={() => review.reopen(id)}
        open={id === current}
        onOpenChange={(next) => goTo(next ? id : undefined)}
        takesFocus={review.takesFocus}
        onPoint={(on) => setPointed(on ? id : undefined)}
      />
    );
  };
  const register = async () => {
    await new Promise((done) => setTimeout(done, sendingMs));
    if (checks["tax"] === undefined) {
      review.reopen("tax");
      onKeep({ checks, isRejected: true });
      setOverview(false);
      return false;
    }
    window.setTimeout(
      () =>
        onDeliver("registered", {
          terms:
            checks["terms"]?.correction ?? fields.get("terms")?.value ?? "",
        }),
      lastMarkMs,
    );
    return true;
  };
  return (
    <section className="pv-work ui-lined" aria-label={t.title}>
      <ReviewStrip
        items={items}
        checks={checks}
        current={overview ? undefined : current}
        onCurrentChange={overview ? undefined : goTo}
      />
      <ContentTransition value={overview}>
        {overview ? (
          <div className="pv-work__end">
            <div className="pv-work__sections">
              {sections.map((section) => (
                <Collapsible key={section.title}>
                  <CollapsibleTrigger trailing={t.count(section.fields.length)}>
                    {section.title}
                  </CollapsibleTrigger>
                  <CollapsiblePanel>
                    <div className="pv-work__fields">
                      {section.fields.map(fieldOf)}
                    </div>
                  </CollapsiblePanel>
                </Collapsible>
              ))}
            </div>
            <div ref={submit} className="pv-work__foot">
              <p>{t.registerNote}</p>
              {delivered ? (
                <span className="pv-work__done">
                  <DrawnCheck size={16} />
                  {t.registered}
                </span>
              ) : (
                <FeedbackButton
                  tone="primary"
                  feedback={state}
                  workingLabel={t.registering}
                  onClick={() => void run(register)}
                >
                  {t.register}
                </FeedbackButton>
              )}
            </div>
          </div>
        ) : (
          <>
            {isRejected && checks["tax"] === undefined && (
              <Notice tone="danger" title={t.rejected}>
                {t.rejectedNote}
              </Notice>
            )}
            <div className="pv-work__desk">
              <ContentTransition
                value={paper.id}
                animateHeight={false}
                className="pv-work__paper"
              >
                <WornPrint value={worn}>
                  <DocumentView
                    label={paper.heading}
                    place={place}
                    defaultZoom="close"
                    magnification={1.1}
                    keepsLine
                    onPlacePoint={setPointed}
                  >
                    <SupplierPage paper={paper} fields={fields} />
                  </DocumentView>
                </WornPrint>
              </ContentTransition>
              <div className="pv-work__side">
                <div className="pv-work__fields">{asking.map(fieldOf)}</div>
                <p className="pv-work__rest">
                  {t.certain(fields.size - asking.length)}
                </p>
                {open === 0 && current !== undefined && (
                  <Button tone="quiet" onClick={() => setOverview(true)}>
                    {t.overview}
                  </Button>
                )}
              </div>
            </div>
          </>
        )}
      </ContentTransition>
    </section>
  );
}
