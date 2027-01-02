var e={texts:{exampleProduct:`리뷰가 있는 상품 상세`,exampleStates:`로딩, 품절, 리뷰 없음`,crumb:`셔츠`,basket:`장바구니`,name:`옥스퍼드 셔츠`,gallery:`상품 이미지`,front:`정면`,collar:`칼라`,cuff:`소매`,back:`후면`,color:`색상`,sage:`세이지`,ecru:`에크루`,navy:`네이비`,rust:`러스트`,size:`사이즈`,chooseSize:`사이즈를 선택해 주세요`,sizeOf:e=>`사이즈 ${e}`,arrives:`1월 6일 (수) 도착 예정`,returns:`30일 이내 무료 반품`,add:`장바구니 담기`,added:`장바구니에 담았습니다`,save:`찜하기`,close:`계속 쇼핑하기`,checkout:`결제하기`,emptyBasket:`장바구니가 비어 있습니다`,fit:`핏 및 사이즈`,fitText:`어깨에 살짝 여유가 있는 레귤러 핏입니다. 두 사이즈 사이에서 고민된다면 작은 사이즈를 권장합니다.`,fabric:`소재 및 세탁`,fabricText:`면 100%. 40°C 이하 미온수로 세탁기 사용이 가능하며, 걸어서 건조한 뒤 약간 습기가 남아 있을 때 다림질해 주세요.`,delivery:`배송 및 반품`,deliveryText:`오후 2시 이전 주문은 당일 출고됩니다. 수령 후 30일 이내에 반품하시면 반품 배송비는 무료입니다.`,reviews:`리뷰`,starsOf:e=>`별 ${e}개`,r1by:`김서연`,r1:`열 번 넘게 세탁했는데도 흐트러짐이 없어요. 소매 길이가 제게 딱 맞는 셔츠는 흔치 않은데 마음에 듭니다.`,r2by:`박지훈`,r2:`색감은 참 예쁜데 첫 일주일은 칼라가 조금 뻣뻣했어요.`,shop:`고객지원팀`,r2answer:`미온수로 한 번 세탁하시면 한결 부드러워집니다. 계속 불편하시면 교환을 도와드리겠습니다.`,r3by:`이하은`,r3:`M 사이즈를 주문했다가 S로 교환했는데 사흘 만에 받았어요.`,moreReviews:`리뷰 더 보기`,r4by:`정민수`,r4:`10월부터 거의 매일 손이 가는 셔츠예요.`,soldOut:`품절`,tellMe:`재입고 알림 신청`,willTell:`이메일로 알려드릴게요`,state:`상태`,stateLoading:`로딩`,stateSoldOut:`품절`,stateNew:`신상품`,currency:`KRW`,amount:69e3,before:85e3},code:{"product-with-reviews":`import {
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
    front: "정면",
    collar: "칼라",
    cuff: "소매",
    back: "후면",
  };
  const all = ["front", "collar", "cuff", "back"] as const;
  return (
    <Carousel label="상품 이미지" peek={0}>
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
          옥스퍼드 셔츠
        </h1>
        <Rating value={rated.value} count={rated.count} />
        <Price size="large" amount={69000} before={85000} currency="KRW" />
        {isSoldOut && <Badge style={{ alignSelf: "flex-start" }}>품절</Badge>}
      </div>
      <Fieldset>
        <FieldsetLegend>색상</FieldsetLegend>
        <RadioGroup
          aria-label="색상"
          value={color}
          onValueChange={(next) => onColor(next)}
        >
          <RadioTile value="sage" swatch={colors.sage} gone={isSoldOut}>
            세이지
          </RadioTile>
          <RadioTile value="ecru" swatch={colors.ecru} gone={isSoldOut}>
            에크루
          </RadioTile>
          <RadioTile value="navy" swatch={colors.navy} gone={isSoldOut}>
            네이비
          </RadioTile>
          <RadioTile value="rust" swatch={colors.rust} gone>
            러스트
          </RadioTile>
        </RadioGroup>
      </Fieldset>
      <Field invalid={isMissing} render={<Fieldset />}>
        <FieldsetLegend>사이즈</FieldsetLegend>
        <RadioGroup
          aria-label="사이즈"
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
        {isMissing && <FieldMessage error="사이즈를 선택해 주세요" />}
      </Field>
      <div style={{ display: "flex", gap: "var(--space-4)" }}>
        {isSoldOut ? (
          <Button
            tone="primary"
            disabled={isWaiting}
            style={{ flex: 1 }}
            onClick={() => setWaiting(true)}
          >
            {isWaiting ? "이메일로 알려드릴게요" : "재입고 알림 신청"}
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
            장바구니 담기
          </FeedbackButton>
        )}
        <Toggle
          label="찜하기"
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
            1월 6일 (수) 도착 예정
          </span>
          <span style={fact}>
            <Icon icon={Undo2} />
            30일 이내 무료 반품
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
        <AccordionTrigger>핏 및 사이즈</AccordionTrigger>
        <AccordionPanel>
          어깨에 살짝 여유가 있는 레귤러 핏입니다. 두 사이즈 사이에서 고민된다면
          작은 사이즈를 권장합니다.
        </AccordionPanel>
      </AccordionItem>
      <AccordionItem value="fabric">
        <AccordionTrigger>소재 및 세탁</AccordionTrigger>
        <AccordionPanel>
          면 100%. 40°C 이하 미온수로 세탁기 사용이 가능하며, 걸어서 건조한 뒤
          약간 습기가 남아 있을 때 다림질해 주세요.
        </AccordionPanel>
      </AccordionItem>
      <AccordionItem value="delivery">
        <AccordionTrigger>배송 및 반품</AccordionTrigger>
        <AccordionPanel>
          오후 2시 이전 주문은 당일 출고됩니다. 수령 후 30일 이내에 반품하시면
          반품 배송비는 무료입니다.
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
        <CardTitle render={<h2 />}>리뷰</CardTitle>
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
              <dt>{\`별 \${stars}개\`}</dt>
              <dd style={{ margin: 0 }}>
                <Meter value={percent} label={\`별 \${stars}개\`} />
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
          by="김서연"
          face="chestnut"
          at={new Date(2026, 11, 19, 18, 42).getTime()}
          trailing={<Rating size="small" value={5} />}
        >
          열 번 넘게 세탁했는데도 흐트러짐이 없어요. 소매 길이가 제게 딱 맞는
          셔츠는 흔치 않은데 마음에 듭니다.
        </TimelineItem>
        <TimelineItem
          by="박지훈"
          face="sakura"
          at={new Date(2026, 11, 11, 9, 15).getTime()}
          trailing={<Rating size="small" value={4} />}
          replies={
            <TimelineItem
              by="고객지원팀"
              leading={<Icon icon={MessageSquareText} sign />}
              at={new Date(2026, 11, 11, 14, 3).getTime()}
            >
              미온수로 한 번 세탁하시면 한결 부드러워집니다. 계속 불편하시면
              교환을 도와드리겠습니다.
            </TimelineItem>
          }
        >
          색감은 참 예쁜데 첫 일주일은 칼라가 조금 뻣뻣했어요.
        </TimelineItem>
        {isWhole && (
          <>
            <TimelineItem
              by="이하은"
              face="matcha"
              at={new Date(2026, 10, 30, 12, 20).getTime()}
              trailing={<Rating size="small" value={4} />}
            >
              M 사이즈를 주문했다가 S로 교환했는데 사흘 만에 받았어요.
            </TimelineItem>
            <TimelineItem
              by="정민수"
              face="sesame"
              at={new Date(2026, 10, 24, 20, 8).getTime()}
              trailing={<Rating size="small" value={5} />}
            >
              10월부터 거의 매일 손이 가는 셔츠예요.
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
          리뷰 더 보기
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
    formatMoney(amount, { currency: "KRW", locale, short: true });
  return (
    <Drawer open={open} onOpenChange={onOpenChange}>
      <DrawerContent>
        <DrawerHeader>
          <DrawerTitle>장바구니</DrawerTitle>
          <DrawerClose />
        </DrawerHeader>
        <DrawerBody>
          {bought.length === 0 ? (
            <EmptyState icon={ShoppingBag} title="장바구니가 비어 있습니다" />
          ) : (
            <OrderSummary
              items={bought.map(({ key, color, size }) => ({
                id: String(key),
                name: "옥스퍼드 셔츠",
                note: \`사이즈 \${size}\`,
                picture: <Shirt color={colors[color]} view="front" />,
                amount: money(69000),
              }))}
              total={money(69000 * bought.length)}
            />
          )}
        </DrawerBody>
        <DrawerFooter>
          <DrawerClose render={<Button tone="ghost" />}>
            계속 쇼핑하기
          </DrawerClose>
          {bought.length > 0 && (
            <Button
              tone="primary"
              nativeButton={false}
              render={<a href="#/checkout/basket-to-confirmation" />}
            >
              결제하기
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
          셔츠
        </Button>
        <PageHeaderActions>
          <IconButton
            label="장바구니"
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
                    toast.add({
                      type: "success",
                      title: "장바구니에 담았습니다",
                    });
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
    front: "정면",
    collar: "칼라",
    cuff: "소매",
    back: "후면",
  };
  const all = ["front", "collar", "cuff", "back"] as const;
  return (
    <Carousel label="상품 이미지" peek={0}>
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
          옥스퍼드 셔츠
        </h1>
        <Rating value={rated.value} count={rated.count} />
        <Price size="large" amount={69000} before={85000} currency="KRW" />
        {isSoldOut && <Badge style={{ alignSelf: "flex-start" }}>품절</Badge>}
      </div>
      <Fieldset>
        <FieldsetLegend>색상</FieldsetLegend>
        <RadioGroup
          aria-label="색상"
          value={color}
          onValueChange={(next) => onColor(next)}
        >
          <RadioTile value="sage" swatch={colors.sage} gone={isSoldOut}>
            세이지
          </RadioTile>
          <RadioTile value="ecru" swatch={colors.ecru} gone={isSoldOut}>
            에크루
          </RadioTile>
          <RadioTile value="navy" swatch={colors.navy} gone={isSoldOut}>
            네이비
          </RadioTile>
          <RadioTile value="rust" swatch={colors.rust} gone>
            러스트
          </RadioTile>
        </RadioGroup>
      </Fieldset>
      <Field invalid={isMissing} render={<Fieldset />}>
        <FieldsetLegend>사이즈</FieldsetLegend>
        <RadioGroup
          aria-label="사이즈"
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
        {isMissing && <FieldMessage error="사이즈를 선택해 주세요" />}
      </Field>
      <div style={{ display: "flex", gap: "var(--space-4)" }}>
        {isSoldOut ? (
          <Button
            tone="primary"
            disabled={isWaiting}
            style={{ flex: 1 }}
            onClick={() => setWaiting(true)}
          >
            {isWaiting ? "이메일로 알려드릴게요" : "재입고 알림 신청"}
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
            장바구니 담기
          </FeedbackButton>
        )}
        <Toggle
          label="찜하기"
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
            1월 6일 (수) 도착 예정
          </span>
          <span style={fact}>
            <Icon icon={Undo2} />
            30일 이내 무료 반품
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
        label="상태"
        options={[
          { value: "loading", label: "로딩" },
          { value: "soldOut", label: "품절" },
          { value: "new", label: "신상품" },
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