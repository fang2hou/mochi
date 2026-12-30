import { useEffect, useMemo, useRef, useState } from "react";
import { AgentField } from "../../registry/ui/agent-field";
import { Button } from "../../registry/ui/button";
import { ContentTransition } from "../../registry/ui/content-transition";
import { DocumentRegion, DocumentView } from "../../registry/ui/document-view";
import {
  DrawnCheck,
  FeedbackButton,
  useFeedback,
} from "../../registry/ui/feedback";
import { InlineMeta } from "../../registry/ui/metadata";
import { pressClass } from "../../registry/ui/press";
import {
  type Checks,
  ReviewStrip,
  useReview,
} from "../../registry/ui/review-strip";
import { TextMorph } from "../../registry/ui/text-morph";
import { useUiLocale } from "../../registry/ui/ui-text";
import type { WorkProps } from "./chat-works";
import {
  type ExpenseTexts,
  expenseTexts,
  type Receipt,
  type ReceiptPlace,
} from "./expense-texts";
import { useTexts } from "./language";
import { Paper } from "./paper";
import "./agent-work.css";

const places = ["shop", "date", "category", "amount", "claim"] as const;
const nothingChecked: Checks = {};
const lastMarkMs = 900;
const sendingMs = 1100;

const idOf = (receipt: Receipt, place: ReceiptPlace) =>
  `${receipt.id} ${place}`;

// What stands in a field may have been typed: only its figures count.
export const amountOf = (written: string, decimalComma: boolean): number =>
  Number(
    decimalComma
      ? written.replace(/[^\d,]/g, "").replace(",", ".")
      : written.replace(/[^\d.]/g, ""),
  );

function useMoney({ currency, sign, receipts }: ExpenseTexts) {
  const locale = useUiLocale();
  return useMemo(() => {
    const isWhole = receipts.every(({ lines }) =>
      lines.every(([, price]) => Number.isInteger(price)),
    );
    const format = new Intl.NumberFormat(locale, {
      style: "currency",
      currency,
      currencyDisplay: "narrowSymbol",
      ...(isWhole && { minimumFractionDigits: 0 }),
    });
    const decimalComma = format.format(0.5).includes(",");
    return {
      write: (amount: number) =>
        format
          .formatToParts(amount)
          .map(({ type, value }) => (type === "currency" ? sign : value))
          .join(""),
      read: (written: string) => amountOf(written, decimalComma),
    };
  }, [locale, currency, sign, receipts]);
}

type Money = ReturnType<typeof useMoney>;

const valueOf = (
  receipt: Receipt,
  place: ReceiptPlace,
  t: ExpenseTexts,
  money: Money,
): string => {
  if (place === "amount") return money.write(receipt.amount);
  return place === "claim" ? t.claimed : receipt[place];
};

interface ReceiptPaperProps {
  readonly receipt: Receipt;
  readonly money: Money;
}

function ReceiptPaper({ receipt, money }: ReceiptPaperProps) {
  const t = useTexts(expenseTexts);
  const { lines, printed, time, amount, printedTotal = amount, paid } = receipt;
  return (
    <Paper
      shape={receipt.shape}
      heading={receipt.heading}
      foot={receipt.foot}
      head={
        <>
          <strong>
            <DocumentRegion id="shop">{receipt.shop}</DocumentRegion>
          </strong>
          <br />
          {receipt.place}
        </>
      }
    >
      <p className="pv-paper__when">
        <DocumentRegion id="date">{printed}</DocumentRegion>
        <DocumentRegion id="claim">{time}</DocumentRegion>
      </p>
      <dl className="pv-paper__rows">
        {lines.map(([name, price], index) => (
          <div key={name}>
            <dt>
              {index === 0 ? (
                <DocumentRegion id="category">{name}</DocumentRegion>
              ) : (
                name
              )}
            </dt>
            <dd>{money.write(price)}</dd>
          </div>
        ))}
        <div data-total>
          <dt>{t.total}</dt>
          <dd>
            <DocumentRegion id="amount">
              {money.write(printedTotal)}
            </DocumentRegion>
          </dd>
        </div>
        {paid !== undefined && (
          <div>
            <dt>{paid[0]}</dt>
            <dd>
              <DocumentRegion id="amount">
                {money.write(paid[1])}
              </DocumentRegion>
            </dd>
          </div>
        )}
      </dl>
    </Paper>
  );
}

// The receipts beside what the agent has read from them, and then the claim they make.
export function ExpenseClaim({
  work,
  kept,
  onKeep,
  delivered,
  onDeliver,
}: WorkProps) {
  const t = useTexts(expenseTexts);
  const money = useMoney(t);
  const receipts = useMemo(
    () => t.receipts.filter(({ id }) => work.without?.includes(id) !== true),
    [t, work],
  );
  const items = useMemo(
    () =>
      receipts.flatMap((receipt) =>
        places.map((place) => ({
          id: idOf(receipt, place),
          asks: receipt.asks?.[place] !== undefined,
          group: receipt.id,
        })),
      ),
    [receipts],
  );
  const review = useReview({
    items,
    checks: (kept as Checks | undefined) ?? nothingChecked,
    onChecksChange: onKeep,
  });
  const { checks, current, open, goTo } = review;
  const [first] = useState(open === 0);
  const [overview, setOverview] = useState(first);
  const [pointed, setPointed] = useState<ReceiptPlace>();
  const [last, setLast] = useState(current);
  if (current !== undefined && current !== last) setLast(current);
  const shownId = (current ?? last)?.split(" ")[0];
  const receipt = receipts.find(({ id }) => id === shownId) ?? receipts[0]!;
  const { state, run } = useFeedback();
  const submit = useRef<HTMLDivElement>(null);

  // The last mark is seen lying down before the claim comes.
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

  const written = (each: Receipt, place: ReceiptPlace) =>
    checks[idOf(each, place)]?.correction ?? valueOf(each, place, t, money);
  const rows = receipts.map((each) => ({
    receipt: each,
    amount: money.read(written(each, "amount")),
    isClaimed: written(each, "claim") !== t.leftOut,
  }));
  const sumOf = (list: typeof rows) =>
    money.write(
      list.reduce((sum, row) => sum + (row.isClaimed ? row.amount : 0), 0),
    );
  const sum = sumOf(rows);
  const place = pointed ?? (current?.split(" ")[1] as ReceiptPlace | undefined);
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
            <ul className="pv-work__rows">
              {rows.map(({ receipt: each, amount, isClaimed }) => (
                <li key={each.id}>
                  <button
                    type="button"
                    className={`pv-work__row ${pressClass}`}
                    data-out={!isClaimed || undefined}
                    disabled={delivered}
                    onClick={() => {
                      goTo(idOf(each, "amount"));
                      setOverview(false);
                    }}
                  >
                    <span className="pv-work__lines ui-ink-box">
                      <span className="pv-work__head">
                        <span className="pv-work__name">
                          {written(each, "shop")}
                        </span>{" "}
                        <span className="pv-work__amount">
                          {isClaimed ? money.write(amount) : t.notIncluded}
                        </span>
                      </span>{" "}
                      <span className="pv-work__facts">
                        <InlineMeta
                          uniform
                          items={[
                            written(each, "date"),
                            written(each, "category"),
                          ]}
                        />
                      </span>
                    </span>
                  </button>
                </li>
              ))}
            </ul>
            <div className="pv-work__sum">
              <span>{t.sum}</span>
              <TextMorph text={sum} />
            </div>
            <div ref={submit} className="pv-work__foot">
              <p>{t.handInNote}</p>
              {delivered ? (
                <span className="pv-work__done">
                  <DrawnCheck size={16} />
                  {t.handedIn}
                </span>
              ) : (
                <FeedbackButton
                  tone="primary"
                  feedback={state}
                  onClick={() =>
                    void run(async () => {
                      await new Promise((done) => setTimeout(done, sendingMs));
                      window.setTimeout(
                        () =>
                          onDeliver("submitted", {
                            sum,
                            withoutTaxi: sumOf(
                              rows.filter((row) => row.receipt.id !== "taxi"),
                            ),
                          }),
                        lastMarkMs,
                      );
                    })
                  }
                >
                  {t.handIn(sum)}
                </FeedbackButton>
              )}
            </div>
          </div>
        ) : (
          <div className="pv-work__desk">
            <ContentTransition
              value={receipt.id}
              animateHeight={false}
              className="pv-work__paper"
            >
              <DocumentView
                label={t.receiptOf(receipt.shop)}
                place={place}
                onPlacePoint={(id) =>
                  setPointed(id as ReceiptPlace | undefined)
                }
              >
                <ReceiptPaper receipt={receipt} money={money} />
              </DocumentView>
            </ContentTransition>
            <ContentTransition value={receipt.id} className="pv-work__side">
              <div className="pv-work__fields">
                {places.map((each) => {
                  const id = idOf(receipt, each);
                  const ask = receipt.asks?.[each];
                  const isAmount = each === "amount";
                  return (
                    <AgentField
                      key={id}
                      label={t.labels[each]}
                      value={valueOf(receipt, each, t, money)}
                      correction={checks[id]?.correction}
                      asks={ask?.why}
                      flag={ask?.flag}
                      readings={
                        ask?.readings?.map((reading) => ({
                          ...reading,
                          value: isAmount
                            ? money.write(Number(reading.value))
                            : reading.value,
                        })) ??
                        (each === "claim"
                          ? [{ value: t.claimed }, { value: t.leftOut }]
                          : undefined)
                      }
                      onlyReadings={each === "claim"}
                      checked={checks[id] !== undefined}
                      onCheck={(correction) => review.check(id, correction)}
                      onReopen={() => review.reopen(id)}
                      open={id === current}
                      onOpenChange={(next) => goTo(next ? id : undefined)}
                      takesFocus={review.takesFocus}
                      onPoint={(on) => setPointed(on ? each : undefined)}
                    />
                  );
                })}
              </div>
              {open === 0 && current !== undefined && (
                <Button tone="quiet" onClick={() => setOverview(true)}>
                  {t.overview}
                </Button>
              )}
            </ContentTransition>
          </div>
        )}
      </ContentTransition>
    </section>
  );
}
