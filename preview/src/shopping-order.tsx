import { type ReactNode, useRef, useState } from "react";
import { Card, CardFooter } from "../../registry/ui/card";
import { Separator } from "../../registry/ui/separator";
import { type AddressEntry, addressList } from "../../registry/ui/address-list";
import {
  type AddressCountry,
  type AddressSource,
  type AddressValue,
  emptyAddress,
  formatAddress,
} from "../../registry/ui/address";
import { china } from "../../registry/ui/address-china";
import { AddressField } from "../../registry/ui/address-field";
import { addressFiles } from "../../registry/ui/address-files";
import { japan } from "../../registry/ui/address-japan";
import { Button } from "../../registry/ui/button";
import { ContentTransition } from "../../registry/ui/content-transition";
import {
  DrawnCheck,
  FeedbackButton,
  useFeedback,
} from "../../registry/ui/feedback";
import { Field, FieldLabel } from "../../registry/ui/field";
import { Input } from "../../registry/ui/input";
import { Notice } from "../../registry/ui/notice";
import { NumberField } from "../../registry/ui/number-field";
import { OrderSummary } from "../../registry/ui/order-summary";
import { PaymentCard } from "../../registry/ui/payment-card";
import { ApplePayMark, GooglePayMark } from "../../registry/ui/payment-marks";
import {
  AlipayMark,
  WeChatPayMark,
} from "../../registry/ui/payment-marks-china";
import {
  PayPayMark,
  RakutenPayMark,
} from "../../registry/ui/payment-marks-japan";
import {
  PaymentMethod,
  type PaymentMethodKind,
  PaymentMethodList,
} from "../../registry/ui/payment-method";
import { RadioGroup, RadioTile } from "../../registry/ui/radio-group";
import { SegmentedControl } from "../../registry/ui/segmented-control";
import { formatDate } from "../../registry/ui/time-format";
import { useUiLocale } from "../../registry/ui/ui-text";
import type { WorkProps } from "./chat-works";
import { GrinderPicture } from "./grinder-picture";
import { useLanguage, useTexts } from "./language";
import {
  arrivesOn,
  type ColourId,
  colourIds,
  type GoodsId,
  paidFor,
  paidPartsOf,
  type PlaceId,
  type ShopId,
  shopsByPrice,
  writtenDay,
} from "./shopping-goods";
import { type ShoppingTexts, shoppingTexts } from "./shopping-texts";
import { useWorkMoney } from "./work-money";
import "./agent-work.css";
import "./shopping.css";

const payMarks: Readonly<Partial<Record<PaymentMethodKind, ReactNode>>> = {
  "apple-pay": <ApplePayMark />,
  "google-pay": <GooglePayMark />,
  alipay: <AlipayMark />,
  "wechat-pay": <WeChatPayMark />,
  paypay: <PayPayMark />,
  "rakuten-pay": <RakutenPayMark />,
};

const askingMs = 1500;
const afterDoneMs = 900;

const read = async (file: string) => {
  const answer = await fetch(`addresses/${file}.json`);
  if (!answer.ok) throw new Error(answer.statusText);
  return (await answer.json()) as unknown;
};

interface Postal {
  readonly country: AddressCountry;
  readonly source: AddressSource;
}

const inJapan: Postal = {
  country: japan,
  source: addressFiles(japan, (name) => read(`japan/${name}`)),
};
const inChina: Postal = {
  country: china,
  source: addressList(
    china,
    () => read("china") as Promise<readonly AddressEntry[]>,
    { hasPostalCodes: false },
  ),
};

interface OtherAddress {
  readonly value: AddressValue;
  readonly street: string;
  readonly city: string;
}

const noAddress: OtherAddress = { value: emptyAddress, street: "", city: "" };

const usePostal = (): Postal | undefined => {
  const language = useLanguage();
  if (language === "ja") return inJapan;
  return language === "zh" ? inChina : undefined;
};

export interface Place {
  readonly id: PlaceId;
  readonly other: OtherAddress;
}

export const firstPlace: Place = { id: "home", other: noAddress };

// The address of a place as one line, empty as long as something is missing.
export function useWrittenPlace(t: ShoppingTexts) {
  const postal = usePostal();
  return ({ id, other }: Place): string => {
    if (id !== "other") return t.places[id].address;
    if (postal !== undefined)
      return other.value.path.length === 0 || other.value.street.trim() === ""
        ? ""
        : formatAddress(postal.country, other.value);
    return other.street.trim() === "" || other.city.trim() === ""
      ? ""
      : `${other.street.trim()}, ${other.city.trim()}`;
  };
}

interface PlaceChoiceProps {
  readonly label: string;
  readonly place: Place;
  readonly onPlaceChange: (place: Place) => void;
  readonly without?: PlaceId | undefined;
  readonly disabled?: boolean;
}

// The addresses that are known, and a form for one that is not.
export function PlaceChoice({
  label,
  place,
  onPlaceChange,
  without,
  disabled = false,
}: PlaceChoiceProps) {
  const t = useTexts(shoppingTexts);
  const postal = usePostal();
  const { other } = place;
  const change = (next: Partial<OtherAddress>) =>
    onPlaceChange({ ...place, other: { ...other, ...next } });
  return (
    <div className="pv-shopping__place">
      <RadioGroup
        aria-label={label}
        disabled={disabled}
        value={place.id}
        onValueChange={(id) => onPlaceChange({ ...place, id })}
      >
        {(["home", "gift", "pickup", "other"] as const)
          .filter((id) => id !== without)
          .map((id) => (
            <RadioTile
              key={id}
              value={id}
              other={id === "other"}
              note={id === "other" ? undefined : t.places[id].address}
            >
              {t.places[id].name}
            </RadioTile>
          ))}
      </RadioGroup>
      {place.id === "other" &&
        (postal === undefined ? (
          <div className="pv-shopping__address">
            <Field disabled={disabled}>
              <FieldLabel>{t.street}</FieldLabel>
              <Input
                autoComplete="shipping street-address"
                value={other.street}
                onValueChange={(street) => change({ street })}
              />
            </Field>
            <Field disabled={disabled}>
              <FieldLabel>{t.city}</FieldLabel>
              <Input
                autoComplete="shipping address-level2"
                value={other.city}
                onValueChange={(city) => change({ city })}
              />
            </Field>
          </div>
        ) : (
          <AddressField
            {...postal}
            disabled={disabled}
            autoComplete="shipping"
            value={other.value}
            onValueChange={(value) => change({ value })}
          />
        ))}
    </div>
  );
}

interface Order {
  readonly shop: ShopId;
  readonly colour: ColourId;
  readonly quantity: number;
  readonly place: Place;
  readonly pay: string;
  readonly gone?: { readonly shop: ShopId; readonly colour: ColourId };
}

// Everything that is bought, in one place, and one press that says what, where and for how much.
export function ShoppingOrder({
  work,
  kept,
  onKeep,
  delivered,
  onDeliver,
}: WorkProps) {
  const t = useTexts(shoppingTexts);
  const locale = useUiLocale();
  const money = useWorkMoney(t.currency, t.sign);
  const writtenPlace = useWrittenPlace(t);
  const goods = (work.given?.["goods"] ?? "compact") as GoodsId;
  const order = (kept as Order | undefined) ?? {
    shop: (work.given?.["shop"] ?? "s1") as ShopId,
    colour: "sage",
    quantity: 1,
    place: firstPlace,
    pay: "saved",
  };
  const { shop, colour, quantity, place, pay, gone } = order;
  const { state, run } = useFeedback();
  const section = useRef<HTMLDivElement>(null);
  const [asking, setAsking] = useState(false);
  const change = (next: Partial<Order>) => onKeep({ ...order, ...next });
  // The button that was pressed goes with what it has put right.
  const settle = (next: Partial<Order>) => {
    change(next);
    requestAnimationFrame(() =>
      section.current
        ?.querySelector<HTMLElement>(".pv-work__foot button")
        ?.focus({ preventScroll: true }),
    );
  };
  const offers = t.offers[goods];
  const { name, kind } = t.goods[goods];
  const isGone = gone?.shop === shop && gone.colour === colour;
  const otherShop = shopsByPrice(offers).find((id) => id !== shop) ?? shop;
  const otherColour = colourIds.find((id) => id !== colour) ?? colour;
  const paid = paidFor(offers[shop], quantity);
  const sum = money.write(paid);
  const address = writtenPlace(place);
  const day = formatDate(arrivesOn[goods], locale, { weekday: true });
  const points = offers[shop].points * quantity;
  const locked = delivered || asking;

  const press = () =>
    void run(async () => {
      setAsking(true);
      await new Promise((done) => setTimeout(done, askingMs));
      setAsking(false);
      if (gone === undefined) {
        onKeep({ ...order, gone: { shop, colour } });
        return false;
      }
      setTimeout(
        () =>
          onDeliver("ordered", {
            goods,
            shop,
            colour,
            quantity: String(quantity),
            place: place.id,
            address,
            sum,
            name,
            store: t.shops[shop],
            day: writtenDay(arrivesOn[goods], locale),
          }),
        afterDoneMs,
      );
      return true;
    });
  return (
    <Card
      size="small"
      ref={section}
      className="pv-work pv-shopping ui-lined"
      aria-label={t.order}
    >
      <div className="pv-shopping__thing">
        <GrinderPicture goods={goods} colour={colour} />
        <div className="pv-shopping__choices">
          <div className="pv-shopping__part">
            <h4>{t.colour}</h4>
            <SegmentedControl
              fill
              label={t.colour}
              disabled={locked}
              value={colour}
              onValueChange={(next) => change({ colour: next })}
              options={colourIds.map((value) => ({
                value,
                label: t.colours[value],
              }))}
            />
          </div>
          <div className="pv-shopping__part">
            <h4>{t.quantity}</h4>
            <NumberField
              label={t.quantity}
              min={1}
              max={5}
              disabled={locked}
              value={quantity}
              onValueChange={(next) => change({ quantity: next ?? 1 })}
            />
          </div>
        </div>
      </div>
      <div className="pv-shopping__part">
        <h4>{t.sendTo}</h4>
        <PlaceChoice
          label={t.sendTo}
          disabled={locked}
          place={place}
          onPlaceChange={(next) => change({ place: next })}
        />
      </div>
      <div className="pv-shopping__part">
        <h4>{t.payWith}</h4>
        <PaymentMethodList
          label={t.payWith}
          byLocale={false}
          disabled={locked}
          value={pay}
          onValueChange={(next) => change({ pay: next })}
        >
          <PaymentMethod
            value="saved"
            kind="saved"
            mark={<PaymentCard size="mini" network="visa" last4="4242" />}
            name={t.card.name}
            note={t.card.note}
          />
          {t.pays.map((each) => (
            <PaymentMethod
              key={each}
              value={each}
              kind={each}
              mark={payMarks[each]}
            />
          ))}
        </PaymentMethodList>
      </div>
      <OrderSummary
        items={[
          {
            id: goods,
            name,
            note: (
              <span className="pv-facts">
                <span>{kind}</span> <span>{t.colours[colour]}</span>{" "}
                <span>{t.pieces(quantity)}</span>
              </span>
            ),
            amount: money.write(offers[shop].price * quantity),
          },
        ]}
        parts={paidPartsOf(offers[shop], t.parts, quantity).map(
          ({ label, amount }) => [
            label,
            amount === 0 ? t.free : money.write(amount),
          ],
        )}
        total={sum}
        before={
          gone !== undefined && gone.shop !== shop
            ? money.write(paidFor(offers[gone.shop], quantity))
            : undefined
        }
        note={points > 0 ? t.pointsLater(money.write(points)) : undefined}
      />
      <p className="pv-shopping__marks">{t.marks}</p>
      <Separator />
      <CardFooter className="pv-work__bar" sticky={!delivered}>
        {isGone && (
          <Notice
            tone="warning"
            title={t.gone(t.colours[colour], t.shops[shop])}
            actions={
              <>
                <Button
                  tone="secondary"
                  size="compact"
                  onClick={() => settle({ colour: otherColour })}
                >
                  {t.takeColour(t.colours[otherColour])}
                </Button>
                <Button
                  tone="secondary"
                  size="compact"
                  onClick={() => settle({ shop: otherShop })}
                >
                  {t.takeShop(
                    t.shops[otherShop],
                    money.differ(paidFor(offers[otherShop], quantity) - paid),
                  )}
                </Button>
              </>
            }
          >
            {t.goneNote}
          </Notice>
        )}
        <div className="pv-work__foot">
          <ContentTransition value={address === "" ? "missing" : "day"}>
            {address === "" ? t.needsAddress : t.arrives(day)}
          </ContentTransition>
          {delivered ? (
            <span className="pv-work__done">
              <DrawnCheck size={16} />
              {t.bought}
            </span>
          ) : (
            <FeedbackButton
              tone="primary"
              feedback={state}
              disabled={isGone || address === ""}
              onClick={press}
            >
              {t.buy(name, t.shops[shop], sum)}
            </FeedbackButton>
          )}
        </div>
      </CardFooter>
    </Card>
  );
}
