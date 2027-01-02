var e={texts:{exampleProduct:`附評價的商品詳情`,exampleStates:`載入中、已售完與尚無評價`,crumb:`襯衫`,basket:`購物車`,name:`牛津布襯衫`,gallery:`商品圖片`,front:`正面`,collar:`領口`,cuff:`袖口`,back:`背面`,color:`顏色`,sage:`灰綠`,ecru:`米白`,navy:`藏青`,rust:`鏽紅`,size:`尺寸`,chooseSize:`請選擇尺寸`,sizeOf:e=>`尺寸 ${e}`,arrives:`預計 1月6日（週三）送達`,returns:`30 天內免費退貨`,add:`加入購物車`,added:`已加入購物車`,save:`加入收藏`,close:`繼續選購`,checkout:`前往結帳`,emptyBasket:`購物車是空的`,fit:`版型與尺寸`,fitText:`標準版型，肩部略留空間。若介於兩個尺寸之間，建議選擇較小尺寸。`,fabric:`材質與洗滌`,fabricText:`100% 純棉。以 40°C 溫水機洗，吊掛晾乾，微濕時熨燙。`,delivery:`配送與退貨`,deliveryText:`14:00 前下單當日出貨。30 天內皆可退貨，退貨運費由我們負擔。`,reviews:`評價`,starsOf:e=>`${e} 星`,r1by:`林雅婷`,r1:`洗了十幾次還是很挺，沒有變形。袖長對我來說很剛好，非常難得。`,r2by:`陳冠宇`,r2:`顏色很好看，不過第一週穿的時候領子稍微偏硬。`,shop:`客服團隊`,r2answer:`用溫水洗過一次就會柔軟許多。若穿起來仍不習慣，我們很樂意為您更換。`,r3by:`周怡君`,r3:`原本買 M 號，後來換成 S 號，換貨三天就收到了。`,moreReviews:`顯示更多評價`,r4by:`許哲維`,r4:`從十月穿到現在，已經是我日常最常穿的襯衫。`,soldOut:`已售完`,tellMe:`補貨時通知我`,willTell:`補貨後將寄信通知`,state:`狀態`,stateLoading:`載入中`,stateSoldOut:`已售完`,stateNew:`新品`,currency:`TWD`,amount:1680,before:1980},code:{"product-with-reviews":`import {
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
} from "./ui/accordion";
import { Badge } from "./ui/badge";
import { Button, IconButton } from "./ui/button";
import { Card, CardHeader, CardTitle } from "./ui/card";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselThumbs,
} from "./ui/carousel";
import {
  Drawer,
  DrawerBody,
  DrawerClose,
  DrawerContent,
  DrawerFooter,
  DrawerHeader,
  DrawerTitle,
} from "./ui/drawer";
import { EmptyState } from "./ui/empty-state";
import { FeedbackButton, useFeedback } from "./ui/feedback";
import { Field, FieldMessage, Fieldset, FieldsetLegend } from "./ui/field";
import { Icon } from "./ui/icon";
import { Meter } from "./ui/meter";
import { formatMoney } from "./ui/money-format";
import { OrderSummary } from "./ui/order-summary";
import { Page, PageBody, PageColumn } from "./ui/page";
import { PageHeader, PageHeaderActions } from "./ui/page-header";
import { Price } from "./ui/price";
import { RadioGroup, RadioTile } from "./ui/radio-group";
import { Rating } from "./ui/rating";
import { ScrollArea } from "./ui/scroll-area";
import { Timeline, TimelineItem } from "./ui/timeline";
import { ToastProvider, useToast } from "./ui/toast";
import { Toggle } from "./ui/toggle";
import { useUiLocale } from "./ui/ui-text";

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
    front: "正面",
    collar: "領口",
    cuff: "袖口",
    back: "背面",
  };
  const all = ["front", "collar", "cuff", "back"] as const;
  return (
    <Carousel label="商品圖片" peek={0}>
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
          牛津布襯衫
        </h1>
        <Rating value={rated.value} count={rated.count} />
        <Price size="large" amount={1680} before={1980} currency="TWD" />
        {isSoldOut && <Badge style={{ alignSelf: "flex-start" }}>已售完</Badge>}
      </div>
      <Fieldset>
        <FieldsetLegend>顏色</FieldsetLegend>
        <RadioGroup
          aria-label="顏色"
          value={color}
          onValueChange={(next) => onColor(next)}
        >
          <RadioTile value="sage" swatch={colors.sage} gone={isSoldOut}>
            灰綠
          </RadioTile>
          <RadioTile value="ecru" swatch={colors.ecru} gone={isSoldOut}>
            米白
          </RadioTile>
          <RadioTile value="navy" swatch={colors.navy} gone={isSoldOut}>
            藏青
          </RadioTile>
          <RadioTile value="rust" swatch={colors.rust} gone>
            鏽紅
          </RadioTile>
        </RadioGroup>
      </Fieldset>
      <Field invalid={isMissing} render={<Fieldset />}>
        <FieldsetLegend>尺寸</FieldsetLegend>
        <RadioGroup
          aria-label="尺寸"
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
        {isMissing && <FieldMessage error="請選擇尺寸" />}
      </Field>
      <div style={{ display: "flex", gap: "var(--space-4)" }}>
        {isSoldOut ? (
          <Button
            tone="primary"
            disabled={isWaiting}
            style={{ flex: 1 }}
            onClick={() => setWaiting(true)}
          >
            {isWaiting ? "補貨後將寄信通知" : "補貨時通知我"}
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
            加入購物車
          </FeedbackButton>
        )}
        <Toggle
          label="加入收藏"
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
            預計 1月6日（週三）送達
          </span>
          <span style={fact}>
            <Icon icon={Undo2} />
            30 天內免費退貨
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
        <AccordionTrigger>版型與尺寸</AccordionTrigger>
        <AccordionPanel>
          標準版型，肩部略留空間。若介於兩個尺寸之間，建議選擇較小尺寸。
        </AccordionPanel>
      </AccordionItem>
      <AccordionItem value="fabric">
        <AccordionTrigger>材質與洗滌</AccordionTrigger>
        <AccordionPanel>
          100% 純棉。以 40°C 溫水機洗，吊掛晾乾，微濕時熨燙。
        </AccordionPanel>
      </AccordionItem>
      <AccordionItem value="delivery">
        <AccordionTrigger>配送與退貨</AccordionTrigger>
        <AccordionPanel>
          14:00 前下單當日出貨。30 天內皆可退貨，退貨運費由我們負擔。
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
        <CardTitle render={<h2 />}>評價</CardTitle>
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
              <dt>{\`\${stars} 星\`}</dt>
              <dd style={{ margin: 0 }}>
                <Meter value={percent} label={\`\${stars} 星\`} />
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
          by="林雅婷"
          face="chestnut"
          at={new Date(2026, 11, 19, 18, 42).getTime()}
          trailing={<Rating size="small" value={5} />}
        >
          洗了十幾次還是很挺，沒有變形。袖長對我來說很剛好，非常難得。
        </TimelineItem>
        <TimelineItem
          by="陳冠宇"
          face="sakura"
          at={new Date(2026, 11, 11, 9, 15).getTime()}
          trailing={<Rating size="small" value={4} />}
          replies={
            <TimelineItem
              by="客服團隊"
              leading={<Icon icon={MessageSquareText} sign />}
              at={new Date(2026, 11, 11, 14, 3).getTime()}
            >
              用溫水洗過一次就會柔軟許多。若穿起來仍不習慣，我們很樂意為您更換。
            </TimelineItem>
          }
        >
          顏色很好看，不過第一週穿的時候領子稍微偏硬。
        </TimelineItem>
        {isWhole && (
          <>
            <TimelineItem
              by="周怡君"
              face="matcha"
              at={new Date(2026, 10, 30, 12, 20).getTime()}
              trailing={<Rating size="small" value={4} />}
            >
              原本買 M 號，後來換成 S 號，換貨三天就收到了。
            </TimelineItem>
            <TimelineItem
              by="許哲維"
              face="sesame"
              at={new Date(2026, 10, 24, 20, 8).getTime()}
              trailing={<Rating size="small" value={5} />}
            >
              從十月穿到現在，已經是我日常最常穿的襯衫。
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
          顯示更多評價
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
    formatMoney(amount, { currency: "TWD", locale, short: true });
  return (
    <Drawer open={open} onOpenChange={onOpenChange}>
      <DrawerContent>
        <DrawerHeader>
          <DrawerTitle>購物車</DrawerTitle>
          <DrawerClose />
        </DrawerHeader>
        <DrawerBody>
          {bought.length === 0 ? (
            <EmptyState icon={ShoppingBag} title="購物車是空的" />
          ) : (
            <OrderSummary
              items={bought.map(({ key, color, size }) => ({
                id: String(key),
                name: "牛津布襯衫",
                note: \`尺寸 \${size}\`,
                picture: <Shirt color={colors[color]} view="front" />,
                amount: money(1680),
              }))}
              total={money(1680 * bought.length)}
            />
          )}
        </DrawerBody>
        <DrawerFooter>
          <DrawerClose render={<Button tone="ghost" />}>繼續選購</DrawerClose>
          {bought.length > 0 && (
            <Button
              tone="primary"
              nativeButton={false}
              render={<a href="#/checkout/basket-to-confirmation" />}
            >
              前往結帳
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
          襯衫
        </Button>
        <PageHeaderActions>
          <IconButton
            label="購物車"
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
                    toast.add({ type: "success", title: "已加入購物車" });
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
}`,"product-states":`import { Heart, Truck, Undo2 } from "lucide-react";
import { HeartFilled } from "lucide-extended-react";
import { type CSSProperties, useState } from "react";
import { Badge } from "./ui/badge";
import { Button } from "./ui/button";
import { Card } from "./ui/card";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselThumbs,
} from "./ui/carousel";
import { ContentTransition } from "./ui/content-transition";
import { FeedbackButton, useFeedback } from "./ui/feedback";
import { Field, FieldMessage, Fieldset, FieldsetLegend } from "./ui/field";
import { Icon } from "./ui/icon";
import { Price } from "./ui/price";
import { RadioGroup, RadioTile } from "./ui/radio-group";
import { Rating } from "./ui/rating";
import { SegmentedControl } from "./ui/segmented-control";
import { SkeletonGroup, SkeletonShape } from "./ui/skeleton-shape";
import { Toggle } from "./ui/toggle";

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
    front: "正面",
    collar: "領口",
    cuff: "袖口",
    back: "背面",
  };
  const all = ["front", "collar", "cuff", "back"] as const;
  return (
    <Carousel label="商品圖片" peek={0}>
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
          牛津布襯衫
        </h1>
        <Rating value={rated.value} count={rated.count} />
        <Price size="large" amount={1680} before={1980} currency="TWD" />
        {isSoldOut && <Badge style={{ alignSelf: "flex-start" }}>已售完</Badge>}
      </div>
      <Fieldset>
        <FieldsetLegend>顏色</FieldsetLegend>
        <RadioGroup
          aria-label="顏色"
          value={color}
          onValueChange={(next) => onColor(next)}
        >
          <RadioTile value="sage" swatch={colors.sage} gone={isSoldOut}>
            灰綠
          </RadioTile>
          <RadioTile value="ecru" swatch={colors.ecru} gone={isSoldOut}>
            米白
          </RadioTile>
          <RadioTile value="navy" swatch={colors.navy} gone={isSoldOut}>
            藏青
          </RadioTile>
          <RadioTile value="rust" swatch={colors.rust} gone>
            鏽紅
          </RadioTile>
        </RadioGroup>
      </Fieldset>
      <Field invalid={isMissing} render={<Fieldset />}>
        <FieldsetLegend>尺寸</FieldsetLegend>
        <RadioGroup
          aria-label="尺寸"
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
        {isMissing && <FieldMessage error="請選擇尺寸" />}
      </Field>
      <div style={{ display: "flex", gap: "var(--space-4)" }}>
        {isSoldOut ? (
          <Button
            tone="primary"
            disabled={isWaiting}
            style={{ flex: 1 }}
            onClick={() => setWaiting(true)}
          >
            {isWaiting ? "補貨後將寄信通知" : "補貨時通知我"}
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
            加入購物車
          </FeedbackButton>
        )}
        <Toggle
          label="加入收藏"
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
            預計 1月6日（週三）送達
          </span>
          <span style={fact}>
            <Icon icon={Undo2} />
            30 天內免費退貨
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

export function ProductStates() {
  const [state, setState] = useState("soldOut");
  const [color, setColor] = useState<Color>("navy");
  return (
    <div style={{ ...column, alignItems: "center", width: "100%" }}>
      <SegmentedControl
        label="狀態"
        options={[
          { value: "loading", label: "載入中" },
          { value: "soldOut", label: "已售完" },
          { value: "new", label: "新品" },
        ]}
        value={state}
        onValueChange={setState}
      />
      <Card style={{ width: "100%", minHeight: 420 }}>
        <ContentTransition
          value={state}
          loading={state === "loading"}
          skeleton={
            <SkeletonGroup>
              <div style={sideBySide}>
                <SkeletonShape shape="card" count={1} />
                <SkeletonShape shape="text" count={6} />
              </div>
            </SkeletonGroup>
          }
        >
          <div style={sideBySide}>
            <Gallery color={colors[color]} />
            <Choice
              color={color}
              onColor={setColor}
              isSoldOut={state === "soldOut"}
              rated={
                state === "soldOut"
                  ? { value: 4.6, count: 212 }
                  : { value: null, count: 0 }
              }
              onAdd={() => undefined}
            />
          </div>
        </ContentTransition>
      </Card>
    </div>
  );
}`}};export{e as default};