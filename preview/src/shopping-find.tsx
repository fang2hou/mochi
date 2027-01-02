import { useEffect, useState } from "react";
import { Card, CardFooter } from "../../registry/ui/card";
import { Separator } from "../../registry/ui/separator";
import { Sparkline } from "../../registry/ui/chart";
import {
  Collapsible,
  CollapsiblePanel,
  CollapsibleTrigger,
} from "../../registry/ui/collapsible";
import { Comparison } from "../../registry/ui/comparison";
import { Button } from "../../registry/ui/button";
import { DrawnCheck } from "../../registry/ui/feedback";
import { PriceOffers } from "../../registry/ui/price-offers";
import { RankedChoice } from "../../registry/ui/ranked-choice";
import { ranked } from "../../registry/ui/ranking";
import { Spinner } from "../../registry/ui/spinner";
import { formatDate } from "../../registry/ui/time-format";
import { useUiLocale } from "../../registry/ui/ui-text";
import type { WorkProps } from "./chat-works";
import { GrinderPicture } from "./grinder-picture";
import { useTexts } from "./language";
import {
  arrivesOn,
  type ColourId,
  type CriterionId,
  criteriaFor,
  type GoodsId,
  historyOf,
  inTheEnd,
  partsOf,
  scores,
  type ShopId,
  shopIds,
  shopsByPrice,
} from "./shopping-goods";
import { shoppingTexts } from "./shopping-texts";
import { useWorkMoney } from "./work-money";
import "./agent-work.css";
import "./shopping.css";

const shopCount = 6;
const findMs = 1300;
// As they come in, two shops at a time.
const found: readonly GoodsId[] = ["compact", "basic", "hand"];
const noise: Readonly<Record<GoodsId, number>> = {
  compact: 68,
  hand: 48,
  basic: 78,
};

const shownIn: Readonly<Record<GoodsId, ColourId>> = {
  compact: "sage",
  hand: "black",
  basic: "cream",
};

interface Find {
  readonly count: number;
  readonly counting: readonly CriterionId[];
  // Without it the one that leads.
  readonly goods?: GoodsId;
  readonly shop?: ShopId;
}

const start: Find = { count: 1, counting: [] };

// Three of a kind, in the order of what counts to the person, with what each costs in the end.
export function ShoppingFind({
  work,
  kept,
  onKeep,
  delivered,
  onDeliver,
}: WorkProps) {
  const t = useTexts(shoppingTexts);
  const locale = useUiLocale();
  const money = useWorkMoney(t.currency, t.sign);
  const find = (kept as Find | undefined) ?? start;
  const { count, counting } = find;
  const isSearching = count < found.length;
  const [comparing, setComparing] = useState(false);

  useEffect(() => {
    if (!isSearching) return undefined;
    const timer = window.setTimeout(
      () => onKeep({ ...find, count: count + 1 }),
      findMs,
    );
    return () => window.clearTimeout(timer);
  }, [isSearching, find, count, onKeep]);

  const criteria = criteriaFor(work.given ?? {}, t.criteria);
  const there = found.slice(0, count);
  const order = ranked(
    there.map((value) => ({ value, scores: scores[value] })),
    criteria,
    counting,
  ).map(({ item }) => item.value);
  const leader = order[0] ?? "compact";
  const goods = find.goods ?? leader;
  const offers = t.offers[goods];
  const shop = find.shop ?? shopsByPrice(offers)[0] ?? "s1";
  const { name } = t.goods[goods];
  const day = (id: GoodsId) =>
    formatDate(arrivesOn[id], locale, { weekday: true });
  const price = (amount: number) =>
    amount === 0 ? t.free : money.write(amount);
  const lowest = (id: GoodsId) => {
    const at = shopsByPrice(t.offers[id])[0] ?? "s1";
    return inTheEnd(t.offers[id][at]);
  };
  const history = historyOf(offers[shop].price, t.step);
  const lead =
    counting.length > 1 ? "several" : (counting[0] ?? ("none" as const));
  const written = (key: "time" | "width" | "weight" | "reviews") => ({
    id: key,
    ...t.rows[key],
  });
  const alike = (key: "grind" | "warranty" | "returns") => ({
    id: key,
    label: t.rows[key].label,
    values: Object.fromEntries(there.map((id) => [id, t.rows[key].value])),
  });
  return (
    <Card
      size="small"
      className="pv-work pv-shopping ui-lined"
      aria-label={t.choice}
    >
      <p className="pv-shopping__search" role="status">
        {isSearching && <Spinner size={16} />}
        {isSearching
          ? t.searching(count * 2, shopCount)
          : t.searched(shopCount)}
      </p>
      <RankedChoice
        label={t.choice}
        disabled={delivered}
        criteria={criteria}
        counting={counting}
        onCountingChange={(next) =>
          // A new order brings a new first; what was picked by hand before it is let go.
          onKeep({ count, counting: next as CriterionId[] })
        }
        value={goods}
        onValueChange={(next) =>
          onKeep({ count, counting, goods: next as GoodsId })
        }
        because={isSearching ? undefined : t.leads[lead](t.goods[leader].name)}
        pending={found.length - count}
        items={there.map((id) => ({
          value: id,
          label: t.goods[id].name,
          price: money.write(lowest(id)),
          picture: <GrinderPicture goods={id} colour={shownIn[id]} />,
          scores: scores[id],
          facts: {
            quiet: t.noise(noise[id]),
            easy: t.goods[id].kind,
            soon: t.arrives(day(id)),
          },
          reason: t.goods[id].reason,
          drawback: t.goods[id].drawback,
        }))}
      />
      {!isSearching && (
        <>
          <Collapsible open={comparing} onOpenChange={setComparing}>
            <CollapsibleTrigger>{t.compare}</CollapsibleTrigger>
            <CollapsiblePanel>
              <Comparison
                label={t.compare}
                current={goods}
                items={order.map((id) => ({
                  id,
                  label: t.goods[id].name,
                }))}
                rows={[
                  {
                    id: "noise",
                    label: t.rows.noise.label,
                    values: Object.fromEntries(
                      there.map((id) => [id, t.noise(noise[id])]),
                    ),
                    best: "hand",
                  },
                  { ...written("time"), best: "basic" },
                  { ...written("width"), best: "hand" },
                  { ...written("weight"), best: "hand" },
                  { ...written("reviews"), best: "compact" },
                  alike("grind"),
                  alike("warranty"),
                  alike("returns"),
                ]}
              />
            </CollapsiblePanel>
          </Collapsible>
          <div className="pv-shopping__part">
            <h4>{t.prices(name)}</h4>
            <PriceOffers
              label={t.prices(name)}
              disabled={delivered}
              format={price}
              value={shop}
              onValueChange={(next) =>
                onKeep({ ...find, goods, shop: next as ShopId })
              }
              offers={shopIds.map((id) => ({
                value: id,
                shop: t.shops[id],
                price: offers[id].price,
                parts: partsOf(offers[id], t.parts),
              }))}
            />
            <p className="pv-shopping__history">
              <Sparkline
                data={history}
                label={t.historyLabel}
                valueFormat={money.write}
              />
              <span>
                {t.history(
                  money.write(Math.min(...history)),
                  money.write(Math.max(...history)),
                )}
              </span>
            </p>
          </div>
        </>
      )}
      <Separator />
      <CardFooter className="pv-work__bar" sticky={!delivered}>
        <div className="pv-work__foot">
          <span>{t.arrives(day(goods))}</span>
          {delivered ? (
            <span className="pv-work__done">
              <DrawnCheck size={16} />
              {t.taken}
            </span>
          ) : (
            <Button
              tone="primary"
              onClick={() => onDeliver("chosen", { goods, shop, name })}
            >
              {t.take(name)}
            </Button>
          )}
        </div>
      </CardFooter>
    </Card>
  );
}
