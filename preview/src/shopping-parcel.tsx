import { Fragment, useState } from "react";
import { ConfirmDialog } from "../../registry/ui/alert-dialog";
import { Button } from "../../registry/ui/button";
import {
  Collapsible,
  CollapsiblePanel,
  CollapsibleTrigger,
} from "../../registry/ui/collapsible";
import { CopyButton } from "../../registry/ui/copy-button";
import {
  DrawnCheck,
  FeedbackButton,
  useFeedback,
} from "../../registry/ui/feedback";
import { DescriptionList } from "../../registry/ui/metadata";
import { ParcelTrack } from "../../registry/ui/parcel-track";
import { SegmentedControl } from "../../registry/ui/segmented-control";
import { formatClock, formatDate } from "../../registry/ui/time-format";
import { useUiLocale } from "../../registry/ui/ui-text";
import type { WorkProps } from "./chat-works";
import { GrinderPicture } from "./grinder-picture";
import { useTexts } from "./language";
import {
  arrivesOn,
  changesUntil,
  type ColourId,
  colourIds,
  type GoodsId,
  orderedOn,
  packedOn,
  type PlaceId,
  type ShopId,
  writtenDay,
} from "./shopping-goods";
import {
  firstPlace,
  type Place,
  PlaceChoice,
  useWrittenPlace,
} from "./shopping-order";
import { shoppingTexts } from "./shopping-texts";
import "./agent-work.css";
import "./time-work.css";
import "./shopping.css";

const askingMs = 1100;
const afterDoneMs = 900;
const wait = (ms: number) => new Promise((done) => setTimeout(done, ms));

interface Bought {
  readonly goods: GoodsId;
  readonly shop: ShopId;
  readonly colour: ColourId;
  readonly quantity: string;
  readonly place: PlaceId;
  readonly address: string;
  readonly sum: string;
}

interface Parcel {
  readonly colour?: ColourId;
  readonly cancelled?: boolean;
}

// What was ordered: its number, where it is, and what can still be changed.
export function ShoppingParcel({ work, kept, onKeep, isLast }: WorkProps) {
  const t = useTexts(shoppingTexts);
  const locale = useUiLocale();
  const { state, run } = useFeedback();
  const bought = work.given as unknown as Bought;
  const { colour: now = bought.colour, cancelled = false } =
    (kept as Parcel | undefined) ?? {};
  const [wish, setWish] = useState(now);
  const [changing, setChanging] = useState(false);
  const [asked, setAsked] = useState(false);
  const { name } = t.goods[bought.goods];
  const day = (time: number) => formatDate(time, locale, { weekday: true });
  const number = t.numbers[bought.shop];
  const canChange = isLast && !cancelled;
  return (
    <section className="pv-work pv-shopping ui-lined" aria-label={t.order}>
      <div className="pv-shopping__bought">
        <GrinderPicture goods={bought.goods} colour={now} />
        <div className="pv-shopping__lines ui-ink-box">
          <strong>{name}</strong>
          <span className="pv-facts">
            <span>{t.shops[bought.shop]}</span> <span>{t.colours[now]}</span>{" "}
            <span>{t.pieces(Number(bought.quantity))}</span>
          </span>
        </div>
      </div>
      <ParcelTrack
        label={t.track}
        cancelled={cancelled}
        current="ordered"
        steps={[
          {
            id: "ordered",
            label: t.trackSteps.ordered,
            note: formatClock(orderedOn, locale),
          },
          {
            id: "packed",
            label: t.trackSteps.packed,
            note: formatDate(packedOn, locale, {}),
          },
          { id: "way", label: t.trackSteps.way },
          {
            id: "there",
            label: t.trackSteps.there,
            note: formatDate(arrivesOn[bought.goods], locale, {}),
          },
        ]}
      />
      <DescriptionList
        items={[
          [
            t.number,
            <Fragment key="number">
              <span className="ui-tabular">{number}</span>
              <CopyButton text={number} />
            </Fragment>,
          ],
          [t.arrival, day(arrivesOn[bought.goods])],
          [t.sendTo, bought.address],
        ]}
      />
      <p className="pv-shopping__quiet">
        {cancelled
          ? t.cancelled(bought.sum)
          : t.changeUntil(formatClock(changesUntil, locale))}
      </p>
      {canChange && (
        <Collapsible open={changing} onOpenChange={setChanging}>
          <div className="pv-shopping__changes">
            <CollapsibleTrigger render={<Button tone="quiet" />}>
              {t.changeColour}
            </CollapsibleTrigger>
            <Button tone="quiet" onClick={() => setAsked(true)}>
              {t.cancel}
            </Button>
          </div>
          <CollapsiblePanel>
            <div className="pv-shopping__recolour">
              <SegmentedControl
                label={t.colour}
                value={wish}
                onValueChange={setWish}
                options={colourIds.map((value) => ({
                  value,
                  label: t.colours[value],
                }))}
              />
              <FeedbackButton
                tone="secondary"
                feedback={state}
                disabled={wish === now && state === "idle"}
                onClick={() =>
                  void run(async () => {
                    await wait(askingMs);
                    onKeep({ colour: wish });
                  })
                }
              >
                {t.changeTo(t.colours[wish])}
              </FeedbackButton>
            </div>
          </CollapsiblePanel>
        </Collapsible>
      )}
      <ConfirmDialog
        open={asked}
        tone="danger"
        title={t.cancelTitle}
        body={t.cancelBody(name, bought.sum)}
        className="pv-shopping__asks"
        confirmLabel={t.cancel}
        cancelLabel={t.keep}
        onCancel={() => setAsked(false)}
        onConfirm={() => {
          setAsked(false);
          onKeep({ colour: now, cancelled: true });
        }}
      />
    </section>
  );
}

// Another address for a parcel that has not left yet.
export function ShoppingRedirect({
  work,
  kept,
  onKeep,
  delivered,
  onDeliver,
}: WorkProps) {
  const t = useTexts(shoppingTexts);
  const locale = useUiLocale();
  const writtenPlace = useWrittenPlace(t);
  const { state, run } = useFeedback();
  const bought = work.given as unknown as Bought;
  const place = (kept as Place | undefined) ?? {
    ...firstPlace,
    id: bought.place === "gift" ? "home" : "gift",
  };
  const address = writtenPlace(place);
  const press = () =>
    void run(async () => {
      await wait(askingMs);
      window.setTimeout(
        () =>
          onDeliver("redirected", {
            place: place.id,
            address,
            day: writtenDay(arrivesOn[bought.goods], locale),
          }),
        afterDoneMs,
      );
    });
  return (
    <section className="pv-work pv-shopping ui-lined" aria-label={t.newPlace}>
      <PlaceChoice
        label={t.newPlace}
        without={bought.place === "other" ? undefined : bought.place}
        disabled={delivered || state !== "idle"}
        place={place}
        onPlaceChange={onKeep}
      />
      <div className="pv-work__foot">
        <span>{address === "" ? t.needsAddress : t.redirectNote}</span>
        {delivered ? (
          <span className="pv-work__done">
            <DrawnCheck size={16} />
            {t.redirected}
          </span>
        ) : (
          <FeedbackButton
            tone="primary"
            feedback={state}
            disabled={address === ""}
            onClick={press}
          >
            {t.redirect(
              place.id === "other"
                ? t.places.other.name
                : t.places[place.id].name,
            )}
          </FeedbackButton>
        )}
      </div>
    </section>
  );
}
