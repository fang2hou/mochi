"use client";

import {
  ArrowLeft,
  Heart,
  MessageSquareText,
  ShoppingBag,
  Truck,
  Undo2,
} from "lucide-react";
import { HeartFilled } from "lucide-extended-react";
import { type CSSProperties, useState } from "react";
import {
  Accordion,
  AccordionItem,
  AccordionPanel,
  AccordionTrigger,
} from "@/registry/mochi/ui/accordion";
import { Badge } from "@/registry/mochi/ui/badge";
import { Button, IconButton } from "@/registry/mochi/ui/button";
import { Card, CardHeader, CardTitle } from "@/registry/mochi/ui/card";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselThumbs,
} from "@/registry/mochi/ui/carousel";
import {
  Drawer,
  DrawerBody,
  DrawerClose,
  DrawerContent,
  DrawerFooter,
  DrawerHeader,
  DrawerTitle,
} from "@/registry/mochi/ui/drawer";
import { EmptyState } from "@/registry/mochi/ui/empty-state";
import { FeedbackButton, useFeedback } from "@/registry/mochi/ui/feedback";
import {
  Field,
  FieldMessage,
  Fieldset,
  FieldsetLegend,
} from "@/registry/mochi/ui/field";
import { Icon } from "@/registry/mochi/ui/icon";
import { Meter } from "@/registry/mochi/ui/meter";
import { formatMoney } from "@/registry/mochi/ui/money-format";
import { OrderSummary } from "@/registry/mochi/ui/order-summary";
import { Page, PageBody, PageColumn } from "@/registry/mochi/ui/page";
import { PageHeader, PageHeaderActions } from "@/registry/mochi/ui/page-header";
import { Price } from "@/registry/mochi/ui/price";
import { RadioGroup, RadioTile } from "@/registry/mochi/ui/radio-group";
import { Rating } from "@/registry/mochi/ui/rating";
import { ScrollArea } from "@/registry/mochi/ui/scroll-area";
import { Timeline, TimelineItem } from "@/registry/mochi/ui/timeline";
import { ToastProvider, useToast } from "@/registry/mochi/ui/toast";
import { Toggle } from "@/registry/mochi/ui/toggle";
import { useUiLocale } from "@/registry/mochi/ui/ui-text";

type Color = "sage" | "ecru" | "navy" | "rust";

const colors: Readonly<Record<Color, string>> = {
  sage: "#a9b9a0",
  ecru: "#e6d8b8",
  navy: "#46586b",
  rust: "#b9694a",
};

const allSizes = ["XS", "S", "M", "L", "XL"] as const;

const stock: Readonly<Record<Color, readonly string[]>> = {
  sage: ["XS", "S", "M", "XL"],
  ecru: ["S", "M", "L", "XL"],
  navy: ["XS", "M", "L"],
  rust: [],
};

type View = "front" | "collar" | "cuff" | "back";

const views: Readonly<Record<View, string>> = {
  front: "0 0 200 200",
  collar: "62 28 76 76",
  cuff: "22 92 62 62",
  back: "0 0 200 200",
};

interface ShirtProps {
  readonly color: string;
  readonly view: View;
}

function Shirt({ color, view }: ShirtProps) {
  return (
    <svg
      viewBox={views[view]}
      aria-hidden
      style={{ background: "light-dark(#f0ebe1, #5a554c)" }}
      strokeLinejoin="round"
      strokeLinecap="round"
    >
      <path
        fill={color}
        d="M80 40 54 52 34 142l19 6 15-52v68h64V96l15 52 19-6-20-90-26-12c-12 6-28 6-40 0Z"
      />
      <g fill="none" stroke="#0000003d" strokeWidth="2">
        {view === "back" ? (
          <path d="M80 40c12 8 28 8 40 0M64 62c24 8 48 8 72 0M100 67v96M68 96l3-22M132 96l-3-22M38 128l19 6M162 128l-19 6" />
        ) : (
          <>
            <path
              fill={color}
              d="M80 40l-7 14 15 14 12-6 12 6 15-14-7-14-20 21Z"
            />
            <path d="M100 62v102M106 62v102M68 96l3-22M132 96l-3-22M38 128l19 6M162 128l-19 6M112 84h14v16l-7 4-7-4ZM43 130l-3 14" />
            <path
              strokeWidth="3.5"
              d="M103 74h0M103 92h0M103 110h0M103 128h0M103 146h0M51 139h0"
            />
          </>
        )}
      </g>
    </svg>
  );
}

const column = {
  display: "flex",
  flexDirection: "column",
  gap: "var(--space-8)",
} as const;

interface GalleryProps {
  readonly color: string;
}

function Gallery({ color }: GalleryProps) {
  const names: Readonly<Record<View, string>> = {
    front: "Front",
    collar: "Collar",
    cuff: "Cuff",
    back: "Back",
  };
  const all = ["front", "collar", "cuff", "back"] as const;
  return (
    <Carousel label="Product photos" peek={0}>
      <CarouselContent>
        {all.map((view) => (
          <CarouselItem key={view}>
            <div
              role="img"
              aria-label={names[view]}
              style={{
                display: "grid",
                aspectRatio: 1,
                overflow: "hidden",
                borderRadius: "var(--surface-radius-inside)",
                cornerShape: "squircle",
              }}
            >
              <Shirt color={color} view={view} />
            </div>
          </CarouselItem>
        ))}
      </CarouselContent>
      <CarouselThumbs>
        {all.map((view) => (
          <Shirt key={view} color={color} view={view} />
        ))}
      </CarouselThumbs>
    </Carousel>
  );
}

const fact = {
  display: "flex",
  alignItems: "center",
  gap: "var(--space-4)",
} as const;

interface ChoiceProps {
  readonly color: Color;
  readonly onColor: (color: Color) => void;
  readonly onAdd: (size: string) => void;
  readonly rated: { readonly value: number | null; readonly count: number };
  readonly isSoldOut?: boolean;
}

function Choice({
  color,
  onColor,
  onAdd,
  rated,
  isSoldOut = false,
}: ChoiceProps) {
  const [wished, setWished] = useState<string>();
  const [isMissing, setMissing] = useState(false);
  const [isSaved, setSaved] = useState(false);
  const [isWaiting, setWaiting] = useState(false);
  const { state, run } = useFeedback();
  const left = isSoldOut ? [] : stock[color];
  // A size that this colour is out of is not chosen, and is again once the colour has it.
  const size =
    wished !== undefined && left.includes(wished) ? wished : undefined;
  return (
    <div style={{ ...column, gap: "var(--space-10)" }}>
      <div style={{ ...column, gap: "var(--space-3)" }}>
        <h1
          style={{
            margin: 0,
            color: "var(--color-text-strong)",
            fontSize: "var(--text-page)",
            lineHeight: "var(--leading-page)",
          }}
        >
          Oxford shirt
        </h1>
        <Rating value={rated.value} count={rated.count} />
        <Price size="large" amount={58} before={72} currency="USD" />
        {isSoldOut && (
          <Badge style={{ alignSelf: "flex-start" }}>Sold out</Badge>
        )}
      </div>
      <Fieldset>
        <FieldsetLegend>Color</FieldsetLegend>
        <RadioGroup
          aria-label="Color"
          value={color}
          onValueChange={(next) => onColor(next)}
        >
          <RadioTile value="sage" swatch={colors.sage} gone={isSoldOut}>
            Sage
          </RadioTile>
          <RadioTile value="ecru" swatch={colors.ecru} gone={isSoldOut}>
            Ecru
          </RadioTile>
          <RadioTile value="navy" swatch={colors.navy} gone={isSoldOut}>
            Navy
          </RadioTile>
          <RadioTile value="rust" swatch={colors.rust} gone>
            Rust
          </RadioTile>
        </RadioGroup>
      </Fieldset>
      <Field invalid={isMissing} render={<Fieldset />}>
        <FieldsetLegend>Size</FieldsetLegend>
        <RadioGroup
          aria-label="Size"
          style={{ "--tile-width": "44px" } as CSSProperties}
          value={size ?? null}
          onValueChange={(next) => {
            setWished(String(next));
            setMissing(false);
          }}
        >
          {allSizes.map((each) => (
            <RadioTile key={each} value={each} gone={!left.includes(each)}>
              {each}
            </RadioTile>
          ))}
        </RadioGroup>
        {isMissing && <FieldMessage error="Choose a size" />}
      </Field>
      <div style={{ display: "flex", gap: "var(--space-4)" }}>
        {isSoldOut ? (
          <Button
            tone="primary"
            disabled={isWaiting}
            style={{ flex: 1 }}
            onClick={() => setWaiting(true)}
          >
            {isWaiting ? "We’ll email you" : "Notify when available"}
          </Button>
        ) : (
          <FeedbackButton
            tone="primary"
            feedback={state}
            style={{ flex: 1 }}
            onClick={() => {
              if (size === undefined) {
                setMissing(true);
                return;
              }
              void run(async () => {
                await new Promise((resolve) => {
                  window.setTimeout(resolve, 700);
                });
                onAdd(size);
              });
            }}
          >
            Add to cart
          </FeedbackButton>
        )}
        <Toggle
          label="Save for later"
          pressed={isSaved}
          onPressedChange={setSaved}
          pressedIcon={<Icon icon={HeartFilled} />}
        >
          <Icon icon={Heart} />
        </Toggle>
      </div>
      {!isSoldOut && (
        <div style={{ ...column, gap: "var(--space-3)" }}>
          <span style={fact}>
            <Icon icon={Truck} />
            Arrives Wed, Jan 6
          </span>
          <span style={fact}>
            <Icon icon={Undo2} />
            Free returns within 30 days
          </span>
        </div>
      )}
    </div>
  );
}

const sideBySide = {
  display: "grid",
  gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 264px), 1fr))",
  gap: "var(--space-12)",
  alignItems: "start",
} as const;

function Details() {
  return (
    <Accordion variant="lines">
      <AccordionItem value="fit">
        <AccordionTrigger>Fit</AccordionTrigger>
        <AccordionPanel>
          Regular fit with a little room in the shoulders. If you’re between
          sizes, choose the smaller one.
        </AccordionPanel>
      </AccordionItem>
      <AccordionItem value="fabric">
        <AccordionTrigger>Fabric and care</AccordionTrigger>
        <AccordionPanel>
          100% cotton. Machine wash warm, hang to dry, and iron while damp.
        </AccordionPanel>
      </AccordionItem>
      <AccordionItem value="delivery">
        <AccordionTrigger>Delivery and returns</AccordionTrigger>
        <AccordionPanel>
          Orders placed before 2:00 PM ship the same day. Return any item within
          30 days with a prepaid label.
        </AccordionPanel>
      </AccordionItem>
    </Accordion>
  );
}

const shares = [
  [5, 71],
  [4, 21],
  [3, 5],
  [2, 2],
  [1, 1],
] as const;

function Reviews() {
  const locale = useUiLocale();
  const [isWhole, setWhole] = useState(false);
  const share = new Intl.NumberFormat(locale, { style: "percent" });
  return (
    <Card>
      <CardHeader>
        <CardTitle render={<h2 />}>Reviews</CardTitle>
      </CardHeader>
      <div style={{ ...sideBySide, alignItems: "center" }}>
        <div style={{ ...column, gap: "var(--space-2)", alignItems: "center" }}>
          <strong
            className="ui-tabular"
            style={{ fontSize: "var(--text-figure)", lineHeight: 1.2 }}
          >
            {new Intl.NumberFormat(locale, {
              minimumFractionDigits: 1,
            }).format(4.6)}
          </strong>
          <Rating size="large" value={4.6} />
        </div>
        <dl
          style={{
            display: "grid",
            gridTemplateColumns: "auto minmax(0, 1fr) auto",
            alignItems: "center",
            gap: "var(--space-3) var(--space-6)",
            margin: 0,
          }}
        >
          {shares.map(([stars, percent]) => (
            <div key={stars} style={{ display: "contents" }}>
              <dt>{stars === 1 ? `${stars} star` : `${stars} stars`}</dt>
              <dd style={{ margin: 0 }}>
                <Meter
                  value={percent}
                  label={stars === 1 ? `${stars} star` : `${stars} stars`}
                />
              </dd>
              <dd
                className="ui-tabular"
                style={{ margin: 0, textAlign: "end" }}
              >
                {share.format(percent / 100)}
              </dd>
            </div>
          ))}
        </dl>
      </div>
      <Timeline line={false} style={{ marginTop: "var(--space-8)" }}>
        <TimelineItem
          by="Nora Ellis"
          face="chestnut"
          at={new Date(2026, 11, 19, 18, 42).getTime()}
          trailing={<Rating size="small" value={5} />}
        >
          Holds its shape after a dozen washes. The sleeves are actually long
          enough for me, which is rare.
        </TimelineItem>
        <TimelineItem
          by="Sam Weber"
          face="sakura"
          at={new Date(2026, 11, 11, 9, 15).getTime()}
          trailing={<Rating size="small" value={4} />}
          replies={
            <TimelineItem
              by="Customer care"
              leading={<Icon icon={MessageSquareText} sign />}
              at={new Date(2026, 11, 11, 14, 3).getTime()}
            >
              One warm wash softens it up. If it still bothers you, we’re happy
              to exchange it.
            </TimelineItem>
          }
        >
          Great color, though the collar felt stiff for the first week.
        </TimelineItem>
        {isWhole && (
          <>
            <TimelineItem
              by="Lena Brandt"
              face="matcha"
              at={new Date(2026, 10, 30, 12, 20).getTime()}
              trailing={<Rating size="small" value={4} />}
            >
              Ordered an M, needed an S. The exchange took three days.
            </TimelineItem>
            <TimelineItem
              by="Owen Clarke"
              face="sesame"
              at={new Date(2026, 10, 24, 20, 8).getTime()}
              trailing={<Rating size="small" value={5} />}
            >
              Been my go-to shirt since October.
            </TimelineItem>
          </>
        )}
      </Timeline>
      {!isWhole && (
        <Button
          tone="secondary"
          style={{ alignSelf: "center", marginTop: "var(--space-4)" }}
          onClick={() => setWhole(true)}
        >
          Show more reviews
        </Button>
      )}
    </Card>
  );
}

interface Bought {
  readonly key: number;
  readonly color: Color;
  readonly size: string;
}

interface BasketDrawerProps {
  readonly open: boolean;
  readonly onOpenChange: (open: boolean) => void;
  readonly bought: readonly Bought[];
}

function BasketDrawer({ open, onOpenChange, bought }: BasketDrawerProps) {
  const locale = useUiLocale();
  const money = (amount: number) =>
    formatMoney(amount, { currency: "USD", locale, short: true });
  return (
    <Drawer open={open} onOpenChange={onOpenChange}>
      <DrawerContent>
        <DrawerHeader>
          <DrawerTitle>Cart</DrawerTitle>
          <DrawerClose />
        </DrawerHeader>
        <DrawerBody>
          {bought.length === 0 ? (
            <EmptyState icon={ShoppingBag} title="Your cart is empty" />
          ) : (
            <OrderSummary
              items={bought.map(({ key, color, size }) => ({
                id: String(key),
                name: "Oxford shirt",
                note: `Size ${size}`,
                picture: <Shirt color={colors[color]} view="front" />,
                amount: money(58),
              }))}
              total={money(58 * bought.length)}
            />
          )}
        </DrawerBody>
        <DrawerFooter>
          <DrawerClose render={<Button tone="ghost" />}>
            Keep shopping
          </DrawerClose>
          {bought.length > 0 && (
            <Button
              tone="primary"
              nativeButton={false}
              render={<a href="#/checkout/basket-to-confirmation" />}
            >
              Check out
            </Button>
          )}
        </DrawerFooter>
      </DrawerContent>
    </Drawer>
  );
}

function ProductScreen() {
  const toast = useToast();
  const [color, setColor] = useState<Color>("sage");
  const [bought, setBought] = useState<readonly Bought[]>([]);
  const [isBasketOpen, setBasketOpen] = useState(false);
  return (
    <Page>
      <PageHeader>
        <Button
          tone="ghost"
          leading={<Icon icon={ArrowLeft} />}
          nativeButton={false}
          render={<a href="#/product-listing/goods-with-filters" />}
        >
          Shirts
        </Button>
        <PageHeaderActions>
          <IconButton
            label="Cart"
            tone="ghost"
            count={bought.length === 0 ? undefined : bought.length}
            tooltipAlign="end"
            onClick={() => setBasketOpen(true)}
          >
            <Icon icon={ShoppingBag} />
          </IconButton>
        </PageHeaderActions>
      </PageHeader>
      <PageBody>
        <ScrollArea>
          <PageColumn>
            <Card>
              <div style={sideBySide}>
                <Gallery color={colors[color]} />
                <Choice
                  color={color}
                  onColor={setColor}
                  rated={{ value: 4.6, count: 212 }}
                  onAdd={(size) => {
                    setBought((now) => [
                      ...now,
                      { key: Date.now(), color, size },
                    ]);
                    toast.add({ type: "success", title: "Added to cart" });
                  }}
                />
              </div>
            </Card>
            <Card style={{ padding: "var(--space-4)" }}>
              <Details />
            </Card>
            <Reviews />
          </PageColumn>
        </ScrollArea>
      </PageBody>
      <BasketDrawer
        open={isBasketOpen}
        onOpenChange={setBasketOpen}
        bought={bought}
      />
    </Page>
  );
}

export function ProductWithReviews() {
  return (
    <div style={{ width: "100%", height: "100dvh" }}>
      <ToastProvider>
        <ProductScreen />
      </ToastProvider>
    </div>
  );
}
