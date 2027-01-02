"use client";

import { Landmark, ShoppingBag, Trash2 } from "lucide-react";
import { type ReactNode, useEffect, useRef, useState } from "react";
import { Badge } from "@/registry/mochi/ui/badge";
import { Button, IconButton } from "@/registry/mochi/ui/button";
import { Card, CardHeader, CardTitle } from "@/registry/mochi/ui/card";
import { Collapsible, CollapsiblePanel } from "@/registry/mochi/ui/collapsible";
import { ContentTransition } from "@/registry/mochi/ui/content-transition";
import { CopyButton } from "@/registry/mochi/ui/copy-button";
import { EmptyState } from "@/registry/mochi/ui/empty-state";
import { Form, FormSubmit } from "@/registry/mochi/ui/form";
import { Fieldset, FieldsetLegend } from "@/registry/mochi/ui/field";
import { FormControlLabel } from "@/registry/mochi/ui/form-control-label";
import { Icon } from "@/registry/mochi/ui/icon";
import { List, ListItem, listLeaveMs } from "@/registry/mochi/ui/list";
import { DescriptionList } from "@/registry/mochi/ui/metadata";
import { formatMoney } from "@/registry/mochi/ui/money-format";
import { Notice } from "@/registry/mochi/ui/notice";
import { NumberField } from "@/registry/mochi/ui/number-field";
import { OrderSummary } from "@/registry/mochi/ui/order-summary";
import { Page, PageBody, PageColumn } from "@/registry/mochi/ui/page";
import { PageHeader, PageTitle } from "@/registry/mochi/ui/page-header";
import {
  emptyCard,
  type PaymentCardDetails,
  PaymentCardFields,
} from "@/registry/mochi/ui/payment-card-fields";
import {
  PaymentMethod,
  PaymentMethodList,
} from "@/registry/mochi/ui/payment-method";
import {
  expiryProblem,
  numberProblem,
} from "@/registry/mochi/ui/payment-number";
import { Price } from "@/registry/mochi/ui/price";
import { Radio, RadioGroup } from "@/registry/mochi/ui/radio-group";
import { ScrollArea } from "@/registry/mochi/ui/scroll-area";
import { StateSign } from "@/registry/mochi/ui/state-sign";
import { StepTrack } from "@/registry/mochi/ui/step-track";
import { ToastProvider, useToast } from "@/registry/mochi/ui/toast";
import { useUiLocale } from "@/registry/mochi/ui/ui-text";

type Shape = "shirt" | "beanie" | "socks";

const cuts: Readonly<
  Record<Shape, readonly [color: string, body: string, seams: string]>
> = {
  shirt: [
    "#a9b9a0",
    "M80 40 54 52 34 142l19 6 15-52v68h64V96l15 52 19-6-20-90-26-12-20 10Z",
    "M80 40l20 22 20-22M80 40l-7 14 15 13 12-5M120 40l7 14-15 13-12-5M100 62v102M68 96l3-22M132 96l-3-22",
  ],
  beanie: [
    "#d1a24a",
    "M50 116c0-46 20-70 50-70s50 24 50 70v26a8 8 0 0 1-8 8H58a8 8 0 0 1-8-8Z",
    "M50 116h100M68 116v34M84 116v34M100 116v34M116 116v34M132 116v34M80 112c0-28 6-48 20-64M120 112c0-28-6-48-20-64",
  ],
  socks: [
    "#7f8f78",
    "M58 40h30v62l26 22a14 14 0 0 1-18 22l-34-26a12 12 0 0 1-4-10ZM112 40h30v62l20 18a14 14 0 0 1-18 22l-28-24a12 12 0 0 1-4-10Z",
    "M58 54h30M112 54h30M88 102l-14 22M142 102l-14 20",
  ],
};

interface GarmentProps {
  readonly shape: Shape;
}

function Garment({ shape }: GarmentProps) {
  const [color, body, seams] = cuts[shape];
  return (
    <svg
      viewBox="0 0 200 200"
      aria-hidden
      style={{ background: "light-dark(#f0ebe1, #5a554c)" }}
      strokeLinejoin="round"
      strokeLinecap="round"
    >
      <path fill={color} d={body} />
      <path fill="none" stroke="#0000003d" strokeWidth="3" d={seams} />
    </svg>
  );
}

interface Goods {
  readonly shape: Shape;
  readonly name: string;
  readonly note: string;
  readonly price: number;
  // What it cost when it was put into the basket.
  readonly before?: number;
  readonly count: number;
  readonly soldOut?: boolean;
}

function useGoods(): readonly Goods[] {
  return [
    {
      shape: "shirt",
      name: "Oxford shirt",
      note: "Sage, size M",
      price: 58,
      count: 1,
    },
    {
      shape: "beanie",
      name: "Ribbed beanie",
      note: "One size",
      price: 28,
      count: 1,
    },
    {
      shape: "socks",
      name: "Everyday socks",
      note: "Size M",
      price: 12,
      count: 2,
    },
  ];
}

function useMoney() {
  const locale = useUiLocale();
  return (amount: number) =>
    formatMoney(amount, { currency: "USD", locale, short: true });
}

const sumOf = (goods: readonly Goods[]) =>
  goods.reduce(
    (sum, { price, count, soldOut }) => (soldOut ? sum : sum + price * count),
    0,
  );

const countOf = (goods: readonly Goods[]) =>
  goods.reduce((sum, { count, soldOut }) => (soldOut ? sum : sum + count), 0);

const column = {
  display: "flex",
  flexDirection: "column",
  gap: "var(--space-8)",
} as const;

const ends = {
  display: "flex",
  alignItems: "center",
  justifyContent: "space-between",
  gap: "var(--space-6)",
} as const;

interface BasketProps {
  readonly goods: readonly Goods[];
  readonly onCount: (shape: Shape, count: number) => void;
  readonly onRemove: (goods: Goods) => void;
}

function Basket({ goods, onCount, onRemove }: BasketProps) {
  const [leaving, setLeaving] = useState<Shape>();
  return (
    <Card>
      <CardHeader>
        <CardTitle render={<h2 />}>Cart</CardTitle>
      </CardHeader>
      <List style={{ gap: "var(--space-10)" }}>
        {goods.map((each) => (
          <ListItem key={each.shape} leaving={leaving === each.shape}>
            <div style={{ display: "flex", gap: "var(--space-8)" }}>
              <span
                style={{
                  display: "grid",
                  flex: "none",
                  alignSelf: "center",
                  width: 80,
                  height: 80,
                  overflow: "hidden",
                  borderRadius: "var(--surface-radius-inside)",
                  cornerShape: "squircle",
                  opacity: each.soldOut ? 0.5 : 1,
                }}
              >
                <Garment shape={each.shape} />
              </span>
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ ...ends, alignItems: "flex-start" }}>
                  <div style={{ minWidth: 0, overflowWrap: "anywhere" }}>
                    <strong>{each.name}</strong>
                    <div
                      style={{
                        color: "var(--color-text-3)",
                        fontSize: "var(--text-note)",
                        lineHeight: "var(--leading-note)",
                      }}
                    >
                      {each.note}
                    </div>
                  </div>
                  <IconButton
                    label={`Remove ${each.name}`}
                    tone="ghost"
                    size="small"
                    tooltipAlign="end"
                    onClick={() => {
                      setLeaving(each.shape);
                      window.setTimeout(() => {
                        setLeaving(undefined);
                        onRemove(each);
                      }, listLeaveMs);
                    }}
                  >
                    <Icon icon={Trash2} />
                  </IconButton>
                </div>
                <div style={{ ...ends, marginTop: "var(--space-3)" }}>
                  {each.soldOut ? (
                    <Badge>Sold out</Badge>
                  ) : (
                    <>
                      <NumberField
                        size="small"
                        label={`Quantity of ${each.name}`}
                        style={{ flex: "none", width: 104 }}
                        min={1}
                        max={9}
                        value={each.count}
                        onValueChange={(count) =>
                          onCount(each.shape, count ?? 1)
                        }
                      />
                      <Price
                        style={{ justifyContent: "flex-end" }}
                        amount={each.price * each.count}
                        before={
                          each.before === undefined
                            ? undefined
                            : each.before * each.count
                        }
                        currency="USD"
                      />
                    </>
                  )}
                </div>
              </div>
            </div>
          </ListItem>
        ))}
      </List>
    </Card>
  );
}

function EmptyBasket() {
  return (
    <Card>
      <EmptyState
        icon={ShoppingBag}
        title="Your cart is empty"
        actions={
          <Button
            tone="primary"
            nativeButton={false}
            render={<a href="#/product-listing/goods-with-filters" />}
          >
            Browse clothing
          </Button>
        }
      />
    </Card>
  );
}

type Place = "home" | "office" | "pickup";

type Speed = "standard" | "express";

interface DeliveryProps {
  readonly place: Place;
  readonly onPlace: (place: Place) => void;
  readonly speed: Speed;
  readonly onSpeed: (speed: Speed) => void;
}

function Delivery({ place, onPlace, speed, onSpeed }: DeliveryProps) {
  const money = useMoney();
  return (
    <Card>
      <Fieldset>
        <FieldsetLegend>Deliver to</FieldsetLegend>
        <RadioGroup
          aria-label="Deliver to"
          value={place}
          onValueChange={onPlace}
        >
          <FormControlLabel
            card
            control={<Radio value="home" />}
            description="48 Alder Street, Apt 5, Portland, OR 97205"
          >
            Home
          </FormControlLabel>
          <FormControlLabel
            card
            control={<Radio value="office" />}
            description="210 Mill Road, Floor 3, Portland, OR 97214"
          >
            Office
          </FormControlLabel>
          <FormControlLabel
            card
            control={<Radio value="pickup" />}
            description={
              <>
                12 Harbor Lane
                <br />
                Ready Sat, Jan 2
              </>
            }
          >
            Pick up in store
          </FormControlLabel>
        </RadioGroup>
      </Fieldset>
      <Collapsible open={place !== "pickup"}>
        <CollapsiblePanel>
          <Fieldset>
            <FieldsetLegend>Arrives</FieldsetLegend>
            <RadioGroup
              aria-label="Arrives"
              value={speed}
              onValueChange={onSpeed}
            >
              <FormControlLabel
                card
                control={<Radio value="standard" />}
                description="Free"
              >
                Wed, Jan 6
              </FormControlLabel>
              <FormControlLabel
                card
                control={<Radio value="express" />}
                description={money(9)}
              >
                Sat, Jan 2
              </FormControlLabel>
            </RadioGroup>
          </Fieldset>
        </CollapsiblePanel>
      </Collapsible>
    </Card>
  );
}

type Method = "saved" | "card" | "bank";

interface PaymentProps {
  readonly method: Method;
  readonly onMethod: (method: Method) => void;
  // The saved card has been refused once.
  readonly isRefused: boolean;
  readonly isDeclined: boolean;
  readonly card: PaymentCardDetails;
  readonly onCard: (card: PaymentCardDetails) => void;
  readonly isChecked: boolean;
}

function Payment({
  method,
  onMethod,
  isRefused,
  isDeclined,
  card,
  onCard,
  isChecked,
}: PaymentProps) {
  const notice = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (isDeclined) {
      notice.current?.scrollIntoView({ block: "center", behavior: "smooth" });
    }
  }, [isDeclined]);
  const errors = isChecked
    ? {
        ...(numberProblem(card.number) && { number: "Check the card number" }),
        ...(card.name.trim() === "" && { name: "Enter the name on the card" }),
        ...(expiryProblem(card.expiry, new Date()) && {
          expiry: "Invalid date",
        }),
        ...(card.code.length < 3 && { code: "Required" }),
      }
    : {};
  return (
    <Card>
      <CardHeader>
        <CardTitle render={<h2 />}>Payment</CardTitle>
      </CardHeader>
      {isDeclined && (
        <Notice ref={notice} tone="danger" title="Your card was declined">
          You haven’t been charged. Try another card or pay by bank transfer.
        </Notice>
      )}
      <PaymentMethodList
        value={method}
        byLocale={false}
        onValueChange={(next) => onMethod(next as Method)}
      >
        <PaymentMethod
          value="saved"
          kind="saved"
          name="Card ending in 4242"
          note={isRefused ? "Declined" : "Expires Aug 2029"}
        />
        <PaymentMethod value="card" kind="card" name="Another card">
          <PaymentCardFields
            value={card}
            onValueChange={onCard}
            errors={errors}
          />
        </PaymentMethod>
        <PaymentMethod
          value="bank"
          name="Bank transfer"
          note="Ships once payment clears"
          mark={<Icon icon={Landmark} />}
        />
      </PaymentMethodList>
    </Card>
  );
}

interface SumProps {
  readonly goods: readonly Goods[];
  readonly delivery: number;
  readonly children: ReactNode;
}

function Sum({ goods, delivery, children }: SumProps) {
  const money = useMoney();
  return (
    <Card>
      <OrderSummary
        items={[]}
        parts={[
          [
            countOf(goods) === 1
              ? `${countOf(goods)} item`
              : `${countOf(goods)} items`,
            money(sumOf(goods)),
          ],
          ["Delivery", delivery === 0 ? "Free" : money(delivery)],
        ]}
        total={money(sumOf(goods) + delivery)}
      />
      {children}
    </Card>
  );
}

interface ConfirmationProps {
  readonly goods: readonly Goods[];
  readonly delivery: number;
  readonly day: string;
  readonly place: string;
  readonly method: string;
}

function Confirmation({
  goods,
  delivery,
  day,
  place,
  method,
}: ConfirmationProps) {
  const money = useMoney();
  return (
    <Card>
      <div
        style={{
          ...column,
          gap: "var(--space-4)",
          alignItems: "center",
          paddingBlock: "var(--space-6)",
          textAlign: "center",
        }}
      >
        <StateSign tone="success" size={24} />
        <h2
          style={{
            margin: 0,
            color: "var(--color-text-strong)",
            fontSize: "var(--text-page)",
            lineHeight: "var(--leading-page)",
          }}
        >
          Thank you for your order
        </h2>
      </div>
      <StepTrack
        label="Order progress"
        current="ordered"
        steps={[
          { id: "ordered", label: "Ordered" },
          { id: "packed", label: "Packed" },
          { id: "arrived", label: "Arrives", note: day },
        ]}
      />
      <DescriptionList
        items={[
          [
            "Order",
            <span
              key="order"
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: "var(--space-2)",
              }}
            >
              MK-20418
              <CopyButton text="MK-20418" />
            </span>,
          ],
          ["Sent to", place],
          ["Paid with", method],
        ]}
      />
      <OrderSummary
        items={goods.map((each) => ({
          id: each.shape,
          name: each.count === 1 ? each.name : `${each.name} × ${each.count}`,
          note: each.note,
          picture: <Garment shape={each.shape} />,
          amount: money(each.price * each.count),
        }))}
        parts={[["Delivery", delivery === 0 ? "Free" : money(delivery)]]}
        total={money(sumOf(goods) + delivery)}
      />
      <Button
        tone="primary"
        nativeButton={false}
        style={{ alignSelf: "center" }}
        render={<a href="#/product-listing/goods-with-filters" />}
      >
        Keep shopping
      </Button>
    </Card>
  );
}

const sideBySide = {
  display: "flex",
  flexWrap: "wrap",
  alignItems: "flex-start",
  gap: "var(--space-8)",
} as const;

const asked = { flex: "1.6 1 340px", minWidth: 0 } as const;

const summed = {
  position: "sticky",
  top: "var(--sticky-top, 0px)",
  flex: "1 1 240px",
  minWidth: 0,
} as const;

const order = ["basket", "delivery", "payment", "done"] as const;

type Step = (typeof order)[number];

function CheckoutScreen() {
  const toast = useToast();
  const money = useMoney();
  const viewport = useRef<HTMLDivElement>(null);
  const [goods, setGoods] = useState(useGoods());
  const [step, setStep] = useState<Step>("basket");
  const [reached, setReached] = useState<Step>("basket");
  const [place, setPlace] = useState<Place>("home");
  const [speed, setSpeed] = useState<Speed>("standard");
  const [method, setMethod] = useState<Method>("saved");
  const [card, setCard] = useState(emptyCard);
  const [isRefused, setRefused] = useState(false);
  const [isDeclined, setDeclined] = useState(false);
  const [isChecked, setChecked] = useState(false);

  const delivery = place !== "pickup" && speed === "express" ? 9 : 0;
  const total = sumOf(goods) + delivery;
  const go = (next: Step) => {
    setStep(next);
    if (order.indexOf(next) > order.indexOf(reached)) setReached(next);
    viewport.current?.scrollTo({ top: 0 });
  };
  const remove = (gone: Goods) => {
    const place = goods.indexOf(gone);
    setGoods((now) => now.filter(({ shape }) => shape !== gone.shape));
    const id = toast.add({
      description: `${gone.name} removed`,
      actionProps: {
        children: "Undo",
        onClick: () => {
          toast.close(id);
          setGoods((now) => now.toSpliced(place, 0, gone));
        },
      },
    });
  };
  // Stands for your server. It refuses the saved card and takes every other way to pay.
  const pay = async () => {
    await new Promise((resolve) => {
      window.setTimeout(resolve, 1100);
    });
    const isPaid = method !== "saved";
    setRefused((now) => now || !isPaid);
    setDeclined(!isPaid);
    if (!isPaid) return false;
    window.setTimeout(() => go("done"), 900);
    return undefined;
  };
  const isCardWrong =
    numberProblem(card.number) !== undefined ||
    card.name.trim() === "" ||
    expiryProblem(card.expiry, new Date()) !== undefined ||
    card.code.length < 3;
  const goOn = () => {
    if (step !== "payment") {
      go(step === "basket" ? "delivery" : "payment");
      return false;
    }
    if (method === "card" && isCardWrong) {
      setChecked(true);
      return false;
    }
    setDeclined(false);
    return pay();
  };

  return (
    <Page>
      <PageHeader>
        <PageTitle title={step === "done" ? "Order" : "Checkout"} />
      </PageHeader>
      <PageBody>
        <ScrollArea viewportRef={viewport}>
          <PageColumn>
            {goods.length > 0 && step !== "done" && (
              <StepTrack
                label="Checkout steps"
                current={step}
                reached={reached}
                onCurrentChange={(id) => go(id as Step)}
                steps={[
                  { id: "basket", label: "Cart" },
                  { id: "delivery", label: "Delivery" },
                  { id: "payment", label: "Payment", failed: isDeclined },
                ]}
              />
            )}
            {goods.length === 0 ? (
              <EmptyBasket />
            ) : step === "done" ? (
              <Confirmation
                goods={goods}
                delivery={delivery}
                day={
                  place === "pickup" || speed === "express"
                    ? "Sat, Jan 2"
                    : "Wed, Jan 6"
                }
                place={
                  place === "home"
                    ? "Home"
                    : place === "office"
                      ? "Office"
                      : "Pick up in store"
                }
                method={
                  method === "saved"
                    ? "Card ending in 4242"
                    : method === "card"
                      ? "Another card"
                      : "Bank transfer"
                }
              />
            ) : (
              <Form onFormSubmit={goOn}>
                <div style={sideBySide}>
                  <ContentTransition value={step} style={asked}>
                    {step === "basket" && (
                      <Basket
                        goods={goods}
                        onCount={(shape, count) =>
                          setGoods((now) =>
                            now.map((each) =>
                              each.shape === shape ? { ...each, count } : each,
                            ),
                          )
                        }
                        onRemove={remove}
                      />
                    )}
                    {step === "delivery" && (
                      <Delivery
                        place={place}
                        onPlace={setPlace}
                        speed={speed}
                        onSpeed={setSpeed}
                      />
                    )}
                    {step === "payment" && (
                      <Payment
                        method={method}
                        onMethod={(next) => {
                          setMethod(next);
                          setDeclined(false);
                        }}
                        isRefused={isRefused}
                        isDeclined={isDeclined}
                        card={card}
                        onCard={setCard}
                        isChecked={isChecked}
                      />
                    )}
                  </ContentTransition>
                  <div style={summed}>
                    <Sum goods={goods} delivery={delivery}>
                      <FormSubmit>
                        {step === "payment"
                          ? `Pay ${money(total)}`
                          : "Continue"}
                      </FormSubmit>
                    </Sum>
                  </div>
                </div>
              </Form>
            )}
          </PageColumn>
        </ScrollArea>
      </PageBody>
    </Page>
  );
}

export function BasketToConfirmation() {
  return (
    <div style={{ width: "100%", height: "100dvh" }}>
      <ToastProvider>
        <CheckoutScreen />
      </ToastProvider>
    </div>
  );
}
