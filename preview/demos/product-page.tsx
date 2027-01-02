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
} from "../../registry/ui/accordion";
import { Badge } from "../../registry/ui/badge";
import { Button, IconButton } from "../../registry/ui/button";
import { Card, CardHeader, CardTitle } from "../../registry/ui/card";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselThumbs,
} from "../../registry/ui/carousel";
import { ContentTransition } from "../../registry/ui/content-transition";
import {
  Drawer,
  DrawerBody,
  DrawerClose,
  DrawerContent,
  DrawerFooter,
  DrawerHeader,
  DrawerTitle,
} from "../../registry/ui/drawer";
import { EmptyState } from "../../registry/ui/empty-state";
import { FeedbackButton, useFeedback } from "../../registry/ui/feedback";
import {
  Field,
  FieldMessage,
  Fieldset,
  FieldsetLegend,
} from "../../registry/ui/field";
import { Icon } from "../../registry/ui/icon";
import { Meter } from "../../registry/ui/meter";
import { formatMoney } from "../../registry/ui/money-format";
import { OrderSummary } from "../../registry/ui/order-summary";
import { Page, PageBody, PageColumn } from "../../registry/ui/page";
import { PageHeader, PageHeaderActions } from "../../registry/ui/page-header";
import { Price } from "../../registry/ui/price";
import { RadioGroup, RadioTile } from "../../registry/ui/radio-group";
import { Rating } from "../../registry/ui/rating";
import { ScrollArea } from "../../registry/ui/scroll-area";
import { SegmentedControl } from "../../registry/ui/segmented-control";
import { SkeletonGroup, SkeletonShape } from "../../registry/ui/skeleton-shape";
import { Timeline, TimelineItem } from "../../registry/ui/timeline";
import { ToastProvider, useToast } from "../../registry/ui/toast";
import { Toggle } from "../../registry/ui/toggle";
import { useUiLocale } from "../../registry/ui/ui-text";
import {
  type DemoMeta,
  defineTexts,
  Example,
  Examples,
  useTexts,
} from "../src/demo";

export const meta: DemoMeta = {
  title: { ja: "商品詳細", zh: "商品详情", en: "Product page" },
  group: "screens",
  topic: "shop",
};

export const texts = defineTexts({
  ja: {
    exampleProduct: "レビュー付き商品詳細",
    exampleStates: "読み込み中、売り切れ、レビューなし",
    crumb: "シャツ",
    basket: "カート",
    name: "オックスシャツ",
    gallery: "商品の画像",
    front: "正面",
    collar: "襟元",
    cuff: "袖口",
    back: "背面",
    color: "カラー",
    sage: "セージ",
    ecru: "エクリュ",
    navy: "ネイビー",
    rust: "ブリック",
    size: "サイズ",
    chooseSize: "サイズを選択してください",
    sizeOf: (name: string) => `サイズ ${name}`,
    arrives: "1月6日(水)にお届け",
    returns: "30日間返品無料",
    add: "カートに入れる",
    added: "カートに入れました",
    save: "お気に入りに追加",
    close: "買い物を続ける",
    checkout: "レジに進む",
    emptyBasket: "カートは空です",
    fit: "サイズ感",
    fitText:
      "肩まわりに少しゆとりのあるレギュラーフィットです。2つのサイズで迷う場合は、小さめをおすすめします。",
    fabric: "素材とお手入れ",
    fabricText:
      "綿100%。洗濯機は40℃以下の弱水流で洗い、吊り干しして、少し湿り気のあるうちにアイロンをかけてください。",
    delivery: "配送と返品",
    deliveryText:
      "14時までのご注文は当日発送します。お届けから30日以内であれば、送料無料で返品できます。",
    reviews: "レビュー",
    starsOf: (stars: number) => `星${stars}つ`,
    r1by: "佐藤 葵",
    r1: "10回以上洗っても型崩れしません。袖丈がしっかり足りるシャツは珍しいので助かります。",
    r2by: "高橋 健太",
    r2: "色味は素敵ですが、最初の1週間は襟が少し硬く感じました。",
    shop: "カスタマーサポート",
    r2answer:
      "ぬるま湯で一度洗うと柔らかくなります。それでも気になる場合は交換いたしますのでご連絡ください。",
    r3by: "山本 美咲",
    r3: "Mを注文しましたがSが合い、交換してもらいました。手続きから3日で届きました。",
    moreReviews: "レビューをもっと見る",
    r4by: "中村 恒一",
    r4: "10月に買って以来、普段着として一番よく着ています。",
    soldOut: "売り切れ",
    tellMe: "再入荷を通知",
    willTell: "通知を受け付けました",
    state: "状態",
    stateLoading: "読み込み中",
    stateSoldOut: "売り切れ",
    stateNew: "新着",
    currency: "JPY",
    amount: 6800,
    before: 8500,
  },
  zh: {
    exampleProduct: "带评价的商品详情",
    exampleStates: "加载中、已售罄与暂无评价",
    crumb: "衬衫",
    basket: "购物车",
    name: "牛津纺衬衫",
    gallery: "商品图片",
    front: "正面",
    collar: "领口",
    cuff: "袖口",
    back: "背面",
    color: "颜色",
    sage: "灰绿",
    ecru: "米白",
    navy: "藏青",
    rust: "锈红",
    size: "尺码",
    chooseSize: "请选择尺码",
    sizeOf: (name: string) => `尺码 ${name}`,
    arrives: "预计 1 月 6 日（周三）送达",
    returns: "30 天内免费退货",
    add: "加入购物车",
    added: "已加入购物车",
    save: "加入收藏",
    close: "继续选购",
    checkout: "去结算",
    emptyBasket: "购物车是空的",
    fit: "版型与尺码",
    fitText: "常规版型，肩部略留余量。如果介于两个尺码之间，建议选小一码。",
    fabric: "面料与洗护",
    fabricText: "100% 纯棉。40°C 温水机洗，悬挂晾干，微湿时熨烫。",
    delivery: "配送与退换",
    deliveryText:
      "14:00 前下单当日发货。30 天内可退回商品，退货运费由我们承担。",
    reviews: "评价",
    starsOf: (stars: number) => `${stars} 星`,
    r1by: "林佳怡",
    r1: "洗了十几次依然挺括。袖长对我来说终于够了，很难得。",
    r2by: "陈浩然",
    r2: "颜色很耐看，就是第一周穿的时候领子有点硬。",
    shop: "客服团队",
    r2answer: "用温水洗一次就会柔和很多。如果还是觉得偏硬，我们可以为您更换。",
    r3by: "周语桐",
    r3: "买了 M 码发现偏大，换 S 码只用了三天。",
    moreReviews: "查看更多评价",
    r4by: "宋明哲",
    r4: "从十月穿到现在，成了我最常穿的一件衬衫。",
    soldOut: "已售罄",
    tellMe: "到货通知我",
    willTell: "到货后将邮件通知",
    state: "状态",
    stateLoading: "加载中",
    stateSoldOut: "已售罄",
    stateNew: "新品",
    currency: "CNY",
    amount: 329,
    before: 399,
  },
  en: {
    exampleProduct: "Product with reviews",
    exampleStates: "Loading, sold out, and no reviews",
    crumb: "Shirts",
    basket: "Cart",
    name: "Oxford shirt",
    gallery: "Product photos",
    front: "Front",
    collar: "Collar",
    cuff: "Cuff",
    back: "Back",
    color: "Color",
    sage: "Sage",
    ecru: "Ecru",
    navy: "Navy",
    rust: "Rust",
    size: "Size",
    chooseSize: "Choose a size",
    sizeOf: (name: string) => `Size ${name}`,
    arrives: "Arrives Wed, Jan 6",
    returns: "Free returns within 30 days",
    add: "Add to cart",
    added: "Added to cart",
    save: "Save for later",
    close: "Keep shopping",
    checkout: "Check out",
    emptyBasket: "Your cart is empty",
    fit: "Fit",
    fitText:
      "Regular fit with a little room in the shoulders. If you’re between sizes, choose the smaller one.",
    fabric: "Fabric and care",
    fabricText:
      "100% cotton. Machine wash warm, hang to dry, and iron while damp.",
    delivery: "Delivery and returns",
    deliveryText:
      "Orders placed before 2:00 PM ship the same day. Return any item within 30 days with a prepaid label.",
    reviews: "Reviews",
    starsOf: (stars: number) =>
      stars === 1 ? `${stars} star` : `${stars} stars`,
    r1by: "Nora Ellis",
    r1: "Holds its shape after a dozen washes. The sleeves are actually long enough for me, which is rare.",
    r2by: "Sam Weber",
    r2: "Great color, though the collar felt stiff for the first week.",
    shop: "Customer care",
    r2answer:
      "One warm wash softens it up. If it still bothers you, we’re happy to exchange it.",
    r3by: "Lena Brandt",
    r3: "Ordered an M, needed an S. The exchange took three days.",
    moreReviews: "Show more reviews",
    r4by: "Owen Clarke",
    r4: "Been my go-to shirt since October.",
    soldOut: "Sold out",
    tellMe: "Notify when available",
    willTell: "We’ll email you",
    state: "State",
    stateLoading: "Loading",
    stateSoldOut: "Sold out",
    stateNew: "New",
    currency: "USD",
    amount: 58,
    before: 72,
  },
});

type Color = "sage" | "ecru" | "navy" | "rust";

const colors: Readonly<Record<Color, string>> = {
  sage: "#a9b9a0",
  ecru: "#e6d8b8",
  navy: "#46586b",
  rust: "#b9694a",
};

const allSizes = ["XS", "S", "M", "L", "XL"] as const;

// What is still there of each colour.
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
  const t = useTexts(texts);
  const names: Readonly<Record<View, string>> = {
    front: t.front,
    collar: t.collar,
    cuff: t.cuff,
    back: t.back,
  };
  const all = ["front", "collar", "cuff", "back"] as const;
  return (
    <Carousel label={t.gallery} peek={0}>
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
  const t = useTexts(texts);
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
          {t.name}
        </h1>
        <Rating value={rated.value} count={rated.count} />
        <Price
          size="large"
          amount={t.amount}
          before={t.before}
          currency={t.currency}
        />
        {isSoldOut && (
          <Badge style={{ alignSelf: "flex-start" }}>{t.soldOut}</Badge>
        )}
      </div>
      <Fieldset>
        <FieldsetLegend>{t.color}</FieldsetLegend>
        <RadioGroup
          aria-label={t.color}
          value={color}
          onValueChange={(next) => onColor(next)}
        >
          <RadioTile value="sage" swatch={colors.sage} gone={isSoldOut}>
            {t.sage}
          </RadioTile>
          <RadioTile value="ecru" swatch={colors.ecru} gone={isSoldOut}>
            {t.ecru}
          </RadioTile>
          <RadioTile value="navy" swatch={colors.navy} gone={isSoldOut}>
            {t.navy}
          </RadioTile>
          <RadioTile value="rust" swatch={colors.rust} gone>
            {t.rust}
          </RadioTile>
        </RadioGroup>
      </Fieldset>
      <Field invalid={isMissing} render={<Fieldset />}>
        <FieldsetLegend>{t.size}</FieldsetLegend>
        <RadioGroup
          aria-label={t.size}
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
        {isMissing && <FieldMessage error={t.chooseSize} />}
      </Field>
      <div style={{ display: "flex", gap: "var(--space-4)" }}>
        {isSoldOut ? (
          <Button
            tone="primary"
            disabled={isWaiting}
            style={{ flex: 1 }}
            onClick={() => setWaiting(true)}
          >
            {isWaiting ? t.willTell : t.tellMe}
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
            {t.add}
          </FeedbackButton>
        )}
        <Toggle
          label={t.save}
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
            {t.arrives}
          </span>
          <span style={fact}>
            <Icon icon={Undo2} />
            {t.returns}
          </span>
        </div>
      )}
    </div>
  );
}

// Picture and choice beside each other, one below the other on a phone.
const sideBySide = {
  display: "grid",
  gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 264px), 1fr))",
  gap: "var(--space-12)",
  alignItems: "start",
} as const;

function Details() {
  const t = useTexts(texts);
  return (
    <Accordion variant="lines">
      <AccordionItem value="fit">
        <AccordionTrigger>{t.fit}</AccordionTrigger>
        <AccordionPanel>{t.fitText}</AccordionPanel>
      </AccordionItem>
      <AccordionItem value="fabric">
        <AccordionTrigger>{t.fabric}</AccordionTrigger>
        <AccordionPanel>{t.fabricText}</AccordionPanel>
      </AccordionItem>
      <AccordionItem value="delivery">
        <AccordionTrigger>{t.delivery}</AccordionTrigger>
        <AccordionPanel>{t.deliveryText}</AccordionPanel>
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
  const t = useTexts(texts);
  const locale = useUiLocale();
  const [isWhole, setWhole] = useState(false);
  const share = new Intl.NumberFormat(locale, { style: "percent" });
  return (
    <Card>
      <CardHeader>
        <CardTitle render={<h2 />}>{t.reviews}</CardTitle>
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
              <dt>{t.starsOf(stars)}</dt>
              <dd style={{ margin: 0 }}>
                <Meter value={percent} label={t.starsOf(stars)} />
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
          by={t.r1by}
          face="chestnut"
          at={new Date(2026, 11, 19, 18, 42).getTime()}
          trailing={<Rating size="small" value={5} />}
        >
          {t.r1}
        </TimelineItem>
        <TimelineItem
          by={t.r2by}
          face="sakura"
          at={new Date(2026, 11, 11, 9, 15).getTime()}
          trailing={<Rating size="small" value={4} />}
          replies={
            <TimelineItem
              by={t.shop}
              leading={<Icon icon={MessageSquareText} sign />}
              at={new Date(2026, 11, 11, 14, 3).getTime()}
            >
              {t.r2answer}
            </TimelineItem>
          }
        >
          {t.r2}
        </TimelineItem>
        {isWhole && (
          <>
            <TimelineItem
              by={t.r3by}
              face="matcha"
              at={new Date(2026, 10, 30, 12, 20).getTime()}
              trailing={<Rating size="small" value={4} />}
            >
              {t.r3}
            </TimelineItem>
            <TimelineItem
              by={t.r4by}
              face="sesame"
              at={new Date(2026, 10, 24, 20, 8).getTime()}
              trailing={<Rating size="small" value={5} />}
            >
              {t.r4}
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
          {t.moreReviews}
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
  const t = useTexts(texts);
  const locale = useUiLocale();
  const money = (amount: number) =>
    formatMoney(amount, { currency: t.currency, locale, short: true });
  return (
    <Drawer open={open} onOpenChange={onOpenChange}>
      <DrawerContent>
        <DrawerHeader>
          <DrawerTitle>{t.basket}</DrawerTitle>
          <DrawerClose />
        </DrawerHeader>
        <DrawerBody>
          {bought.length === 0 ? (
            <EmptyState icon={ShoppingBag} title={t.emptyBasket} />
          ) : (
            <OrderSummary
              items={bought.map(({ key, color, size }) => ({
                id: String(key),
                name: t.name,
                note: t.sizeOf(size),
                picture: <Shirt color={colors[color]} view="front" />,
                amount: money(t.amount),
              }))}
              total={money(t.amount * bought.length)}
            />
          )}
        </DrawerBody>
        <DrawerFooter>
          <DrawerClose render={<Button tone="ghost" />}>{t.close}</DrawerClose>
          {bought.length > 0 && (
            <Button
              tone="primary"
              nativeButton={false}
              render={<a href="#/checkout/basket-to-confirmation" />}
            >
              {t.checkout}
            </Button>
          )}
        </DrawerFooter>
      </DrawerContent>
    </Drawer>
  );
}

function ProductScreen() {
  const t = useTexts(texts);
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
          {t.crumb}
        </Button>
        <PageHeaderActions>
          <IconButton
            label={t.basket}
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
                    toast.add({ type: "success", title: t.added });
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

function ProductWithReviews() {
  return (
    <div style={{ width: "100%", height: "100dvh" }}>
      <ToastProvider>
        <ProductScreen />
      </ToastProvider>
    </div>
  );
}

function ProductStates() {
  const t = useTexts(texts);
  const [state, setState] = useState("soldOut");
  const [color, setColor] = useState<Color>("navy");
  return (
    <div style={{ ...column, alignItems: "center", width: "100%" }}>
      <SegmentedControl
        label={t.state}
        options={[
          { value: "loading", label: t.stateLoading },
          { value: "soldOut", label: t.stateSoldOut },
          { value: "new", label: t.stateNew },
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
}

export default function ProductPageDemo() {
  const t = useTexts(texts);
  return (
    <Examples>
      <Example title={t.exampleProduct} flush of={ProductWithReviews} />
      <Example title={t.exampleStates} ground="desk" of={ProductStates} />
    </Examples>
  );
}
