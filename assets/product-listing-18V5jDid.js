var e={texts:{exampleListing:`필터가 있는 상품 목록`,exampleCompare:`상품 비교`,exampleStates:`로딩, 오류, 품절`,title:`의류`,basket:`장바구니`,g1:`옥스퍼드 셔츠`,g2:`램스울 스웨터`,g3:`코튼 티셔츠`,g4:`레인 재킷`,g5:`스트레이트 팬츠`,g6:`리브 비니`,g7:`캔버스 토트백`,g8:`울 머플러`,g9:`데일리 양말`,tops:`상의`,outer:`아우터`,bottoms:`하의`,extras:`액세서리`,save:e=>`${e} 찜하기`,filters:`필터`,kind:`카테고리`,size:`사이즈`,price:`가격`,upTo:e=>`${e} 이하`,inStock:`재고 있는 상품만`,clearAll:`초기화`,showResults:e=>`${e}개 상품 보기`,items:e=>`상품 ${e}개`,sort:`정렬`,sortPopular:`인기순`,sortCheap:`낮은 가격순`,sortDear:`높은 가격순`,sortBest:`평점 높은순`,none:`조건에 맞는 상품이 없습니다`,soldOut:`품절`,oneSize:`원사이즈`,chooseSize:`사이즈를 선택해 주세요`,add:`장바구니 담기`,added:`장바구니에 담았습니다`,sizeOf:e=>`사이즈 ${e}`,emptyBasket:`장바구니가 비어 있습니다`,checkout:`결제하기`,close:`계속 쇼핑하기`,compareTitle:`백팩`,b1:`시티 18`,b2:`데이 24`,b3:`트레일 32`,choice:`선택`,rated:`평점`,room:`수납`,volume:`용량`,v1:`18L`,v2:`24L`,v3:`32L`,laptop:`노트북`,l1:`14인치`,l2:`16인치`,l3:`16인치`,pockets:`포켓 수`,wear:`착용 및 휴대`,weight:`무게`,w1:`0.6kg`,w2:`0.8kg`,w3:`1.3kg`,hipBelt:`힙벨트`,cabin:`기내 반입`,care:`소재 및 보증`,rain:`레인 커버`,warranty:`보증 기간`,y1:`2년`,y2:`5년`,y3:`5년`,material:`소재`,recycled:`리사이클 나일론`,state:`상태`,stateLoading:`로딩`,stateFailed:`오류`,stateSoldOut:`품절`,notLoaded:`상품을 불러오지 못했습니다`,notLoadedText:`장바구니에 담은 상품은 그대로 유지됩니다.`,tryAgain:`다시 시도`,currency:`KRW`,prices:[69e3,98e3,29e3,168e3,86e3,32e3,48e3,39e3,12e3],before:128e3,most:17e4,step:1e4,bagPrices:[89e3,129e3,189e3]},code:{"goods-with-filters":`import { Heart, SearchX, ShoppingBag, SlidersHorizontal } from "lucide-react";
import { type CSSProperties, useState } from "react";
import { HeartFilled } from "lucide-extended-react";
import { Badge } from "./ui/badge";
import { Button, IconButton } from "./ui/button";
import { Card, CardActions, CardLink, CardMedia, CardTitle } from "./ui/card";
import { Checkbox, CheckboxGroup } from "./ui/checkbox";
import { Chip } from "./ui/chip";
import {
  Dialog,
  DialogBody,
  DialogCloseButton,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "./ui/dialog";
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
import { FormControlLabel } from "./ui/form-control-label";
import { Icon } from "./ui/icon";
import { formatMoney } from "./ui/money-format";
import { OrderSummary } from "./ui/order-summary";
import { Page, PageBody, PageColumn } from "./ui/page";
import { PageHeader, PageHeaderActions, PageTitle } from "./ui/page-header";
import { Price } from "./ui/price";
import { RadioGroup, RadioTile } from "./ui/radio-group";
import { Rating } from "./ui/rating";
import { ScrollArea } from "./ui/scroll-area";
import { Select } from "./ui/select";
import { Slider } from "./ui/slider";
import { Switch } from "./ui/switch";
import { ToastProvider, useToast } from "./ui/toast";
import { Toggle } from "./ui/toggle";
import { useUiLocale } from "./ui/ui-text";

type Shape =
  | "shirt"
  | "sweater"
  | "tee"
  | "jacket"
  | "trousers"
  | "beanie"
  | "tote"
  | "scarf"
  | "socks";

const cuts: Readonly<Record<Shape, readonly [body: string, seams: string]>> = {
  shirt: [
    "M80 40 54 52 34 142l19 6 15-52v68h64V96l15 52 19-6-20-90-26-12-20 10Z",
    "M80 40l20 22 20-22M80 40l-7 14 15 13 12-5M120 40l7 14-15 13-12-5M100 62v102M68 96l3-22M132 96l-3-22M106 82h0M106 104h0M106 126h0M106 148h0",
  ],
  sweater: [
    "M78 42 52 56 32 146l22 6 14-50v62h64v-62l14 50 22-6-20-90-26-14c-5 9-13 13-22 13s-17-4-22-13Z",
    "M78 42c3 14 12 21 22 21s19-7 22-21M35 135l22 6M165 135l-22 6M68 152h64M78 152v12M90 152v12M102 152v12M114 152v12M124 152v12",
  ],
  tee: [
    "M78 44 50 58 30 92l22 14 14-14v70h68V92l14 14 22-14-20-34-28-14c-5 8-13 12-22 12s-17-4-22-12Z",
    "M78 44c3 12 12 18 22 18s19-6 22-18M66 92l4-18M134 92l-4-18",
  ],
  jacket: [
    "M80 34 50 50 30 144l24 6 12-46v64h68v-64l12 46 24-6-20-94-30-16-8 12H88Z",
    "M88 46h24M100 46v122M66 104l4-26M134 104l-4-26M76 128l14-8M124 128l-14-8M34 132l22 6M166 132l-22 6",
  ],
  trousers: [
    "M66 34h68l10 134h-34l-10-82-10 82H56Z",
    "M65 48h70M100 48v38M72 48l-6 20M128 48l6 20",
  ],
  beanie: [
    "M50 116c0-46 20-70 50-70s50 24 50 70v26a8 8 0 0 1-8 8H58a8 8 0 0 1-8-8Z",
    "M50 116h100M68 116v34M84 116v34M100 116v34M116 116v34M132 116v34M80 112c0-28 6-48 20-64M120 112c0-28-6-48-20-64",
  ],
  tote: ["M52 78h96l8 88H44Z", "M76 92V62a24 24 0 0 1 48 0v30M50 92h100"],
  scarf: [
    "M64 46c0-10 72-10 72 0v18c0 8-10 12-22 14l10 84H92l-6-84c-12-2-22-6-22-14Z",
    "M64 60c10 10 62 10 72 0M86 78c10 2 20 2 28 0M91 146h31M98 162v10M106 162v10M114 162v10",
  ],
  socks: [
    "M58 40h30v62l26 22a14 14 0 0 1-18 22l-34-26a12 12 0 0 1-4-10ZM112 40h30v62l20 18a14 14 0 0 1-18 22l-28-24a12 12 0 0 1-4-10Z",
    "M58 54h30M112 54h30M88 102l-14 22M142 102l-14 20",
  ],
};

const paper = "light-dark(#f0ebe1, #5a554c)";

interface GarmentProps {
  readonly shape: Shape;
  readonly color: string;
}

function Garment({ shape, color }: GarmentProps) {
  const [body, seams] = cuts[shape];
  return (
    <svg
      viewBox="0 0 200 200"
      aria-hidden
      style={{ background: paper }}
      strokeLinejoin="round"
      strokeLinecap="round"
    >
      <path fill={color} d={body} />
      <path fill="none" stroke="#0000003d" strokeWidth="2.5" d={seams} />
    </svg>
  );
}

type Kind = "tops" | "outer" | "bottoms" | "extras";

interface Goods extends GarmentProps {
  readonly id: string;
  readonly name: string;
  readonly kind: Kind;
  readonly price: number;
  readonly before?: number;
  readonly stars: number;
  readonly count: number;
  // Without any it comes in one size.
  readonly sizes: readonly string[];
  readonly soldOut?: boolean;
}

function useGoods(): readonly Goods[] {
  const all = ["XS", "S", "M", "L", "XL"];
  return [
    {
      id: "shirt",
      shape: "shirt",
      color: "#a9b9a0",
      name: "옥스퍼드 셔츠",
      kind: "tops",
      price: 69000!,
      stars: 4.6,
      count: 212,
      sizes: all,
    },
    {
      id: "sweater",
      shape: "sweater",
      color: "#b9694a",
      name: "램스울 스웨터",
      kind: "tops",
      price: 98000!,
      before: 128000,
      stars: 4.8,
      count: 164,
      sizes: ["S", "M", "L"],
    },
    {
      id: "jacket",
      shape: "jacket",
      color: "#46586b",
      name: "레인 재킷",
      kind: "outer",
      price: 168000!,
      stars: 4.5,
      count: 88,
      sizes: ["S", "M", "L", "XL"],
    },
    {
      id: "tee",
      shape: "tee",
      color: "#88a0ae",
      name: "코튼 티셔츠",
      kind: "tops",
      price: 29000!,
      stars: 4.3,
      count: 341,
      sizes: all,
    },
    {
      id: "trousers",
      shape: "trousers",
      color: "#8c7a5f",
      name: "스트레이트 팬츠",
      kind: "bottoms",
      price: 86000!,
      stars: 4.2,
      count: 97,
      sizes: ["S", "M", "L"],
    },
    {
      id: "beanie",
      shape: "beanie",
      color: "#d1a24a",
      name: "리브 비니",
      kind: "extras",
      price: 32000!,
      stars: 4.7,
      count: 58,
      sizes: [],
    },
    {
      id: "tote",
      shape: "tote",
      color: "#cbb68e",
      name: "캔버스 토트백",
      kind: "extras",
      price: 48000!,
      stars: 4.4,
      count: 126,
      sizes: [],
    },
    {
      id: "scarf",
      shape: "scarf",
      color: "#8a7391",
      name: "울 머플러",
      kind: "extras",
      price: 39000!,
      stars: 4.9,
      count: 73,
      sizes: [],
      soldOut: true,
    },
    {
      id: "socks",
      shape: "socks",
      color: "#7f8f78",
      name: "데일리 양말",
      kind: "extras",
      price: 12000!,
      stars: 4.1,
      count: 205,
      sizes: ["S", "M", "L"],
    },
  ];
}

const column = {
  display: "flex",
  flexDirection: "column",
  gap: "var(--space-8)",
} as const;

const line = {
  display: "flex",
  flexWrap: "wrap",
  alignItems: "center",
  gap: "var(--space-4)",
} as const;

const shelf = {
  display: "grid",
  gridTemplateColumns: "repeat(auto-fill, minmax(max(136px, 28%), 1fr))",
  gap: "var(--space-6)",
} as const;

interface GoodsCardProps {
  readonly goods: Goods;
  readonly isSaved: boolean;
  readonly onSave: (isSaved: boolean) => void;
  readonly onOpen: () => void;
}

function GoodsCard({ goods, isSaved, onSave, onOpen }: GoodsCardProps) {
  return (
    <Card size="small">
      <CardMedia ratio={1}>
        <Garment shape={goods.shape} color={goods.color} />
        <CardActions>
          {goods.soldOut && <Badge>품절</Badge>}
          <Toggle
            label={\`\${goods.name} 찜하기\`}
            size="small"
            pressed={isSaved}
            onPressedChange={onSave}
            pressedIcon={<Icon icon={HeartFilled} />}
          >
            <Icon icon={Heart} />
          </Toggle>
        </CardActions>
      </CardMedia>
      <CardTitle>
        <CardLink render={<button type="button" />} onClick={onOpen}>
          {goods.name}
        </CardLink>
      </CardTitle>
      <Price amount={goods.price} before={goods.before} currency="KRW" />
      <Rating size="small" value={goods.stars} count={goods.count} />
    </Card>
  );
}

interface Filters {
  readonly kinds: readonly string[];
  readonly sizes: readonly string[];
  readonly most: number;
  readonly inStock: boolean;
}

const passes = (goods: Goods, filters: Filters) =>
  (filters.kinds.length === 0 || filters.kinds.includes(goods.kind)) &&
  (filters.sizes.length === 0 ||
    goods.sizes.some((size) => filters.sizes.includes(size))) &&
  goods.price <= filters.most &&
  !(filters.inStock && goods.soldOut === true);

function useMoney() {
  const locale = useUiLocale();
  return (amount: number) =>
    formatMoney(amount, { currency: "KRW", locale, short: true });
}

interface FilterDrawerProps {
  readonly open: boolean;
  readonly onOpenChange: (open: boolean) => void;
  readonly filters: Filters;
  readonly onChange: (filters: Filters) => void;
  readonly onClear: () => void;
  readonly count: number;
}

function FilterDrawer({
  open,
  onOpenChange,
  filters,
  onChange,
  onClear,
  count,
}: FilterDrawerProps) {
  const money = useMoney();
  return (
    <Drawer open={open} onOpenChange={onOpenChange}>
      <DrawerContent>
        <DrawerHeader>
          <DrawerTitle>필터</DrawerTitle>
          <DrawerClose />
        </DrawerHeader>
        <DrawerBody style={{ ...column, gap: "var(--space-12)" }}>
          <Fieldset>
            <FieldsetLegend>카테고리</FieldsetLegend>
            <CheckboxGroup
              value={[...filters.kinds]}
              onValueChange={(kinds) => onChange({ ...filters, kinds })}
            >
              <FormControlLabel control={<Checkbox name="tops" />}>
                상의
              </FormControlLabel>
              <FormControlLabel control={<Checkbox name="outer" />}>
                아우터
              </FormControlLabel>
              <FormControlLabel control={<Checkbox name="bottoms" />}>
                하의
              </FormControlLabel>
              <FormControlLabel control={<Checkbox name="extras" />}>
                액세서리
              </FormControlLabel>
            </CheckboxGroup>
          </Fieldset>
          <Fieldset>
            <FieldsetLegend>사이즈</FieldsetLegend>
            <div style={line}>
              {["XS", "S", "M", "L", "XL"].map((size) => (
                <Toggle
                  key={size}
                  pressed={filters.sizes.includes(size)}
                  onPressedChange={(isOn) =>
                    onChange({
                      ...filters,
                      sizes: isOn
                        ? [...filters.sizes, size]
                        : filters.sizes.filter((each) => each !== size),
                    })
                  }
                  style={{ minWidth: 48 }}
                >
                  {size}
                </Toggle>
              ))}
            </div>
          </Fieldset>
          <Slider
            label="가격"
            showValue={() => \`\${money(filters.most)} 이하\`}
            min={10000}
            max={170000}
            step={10000}
            value={filters.most}
            onValueChange={(most) => onChange({ ...filters, most })}
          />
          <FormControlLabel
            controlAtEnd
            control={
              <Switch
                checked={filters.inStock}
                onCheckedChange={(inStock) => onChange({ ...filters, inStock })}
              />
            }
          >
            재고 있는 상품만
          </FormControlLabel>
        </DrawerBody>
        <DrawerFooter>
          <Button tone="ghost" onClick={onClear}>
            초기화
          </Button>
          <Button
            tone="primary"
            className="ui-tabular"
            onClick={() => onOpenChange(false)}
          >
            {\`\${count}개 상품 보기\`}
          </Button>
        </DrawerFooter>
      </DrawerContent>
    </Drawer>
  );
}

interface QuickViewProps {
  readonly goods: Goods | undefined;
  readonly onClose: () => void;
  readonly onAdd: (goods: Goods, size: string | undefined) => void;
}

function QuickView({ goods, onClose, onAdd }: QuickViewProps) {
  const [size, setSize] = useState<string>();
  const [isMissing, setMissing] = useState(false);
  const { state, run } = useFeedback();
  // What was open last stays in the dialog while it closes.
  const [last, setLast] = useState(goods);
  if (goods !== undefined && goods !== last) {
    setLast(goods);
    setSize(undefined);
    setMissing(false);
  }
  if (last === undefined) return null;
  const add = () => {
    if (last.sizes.length > 0 && size === undefined) {
      setMissing(true);
      return;
    }
    void run(async () => {
      await new Promise((resolve) => {
        window.setTimeout(resolve, 700);
      });
      onAdd(last, size);
      return false;
    });
  };
  return (
    <Dialog
      open={goods !== undefined}
      onOpenChange={(open) => {
        if (!open) onClose();
      }}
    >
      <DialogContent>
        <DialogHeader>
          <DialogTitle>{last.name}</DialogTitle>
          <DialogCloseButton />
        </DialogHeader>
        <DialogBody style={column}>
          <div
            style={{
              ...line,
              gap: "var(--space-6) var(--space-10)",
            }}
          >
            <div
              className="ui-lined"
              style={{
                flex: "none",
                width: 148,
                height: 148,
                overflow: "hidden",
                borderRadius: "var(--surface-radius-inside)",
                cornerShape: "squircle",
              }}
            >
              <Garment shape={last.shape} color={last.color} />
            </div>
            <div style={{ ...column, gap: "var(--space-4)" }}>
              <Price
                size="large"
                amount={last.price}
                before={last.before}
                currency="KRW"
              />
              <Rating value={last.stars} count={last.count} />
              {last.soldOut ? (
                <Badge style={{ alignSelf: "start" }}>품절</Badge>
              ) : (
                last.sizes.length === 0 && "원사이즈"
              )}
            </div>
          </div>
          {last.sizes.length > 0 && (
            <Field invalid={isMissing} render={<Fieldset />}>
              <FieldsetLegend>사이즈</FieldsetLegend>
              <RadioGroup
                aria-label="사이즈"
                style={{ "--tile-width": "44px" } as CSSProperties}
                value={size ?? null}
                onValueChange={(next) => {
                  setSize(String(next));
                  setMissing(false);
                }}
              >
                {["XS", "S", "M", "L", "XL"].map((each) => (
                  <RadioTile
                    key={each}
                    value={each}
                    gone={!last.sizes.includes(each)}
                  >
                    {each}
                  </RadioTile>
                ))}
              </RadioGroup>
              <FieldMessage
                error={isMissing ? "사이즈를 선택해 주세요" : undefined}
              />
            </Field>
          )}
        </DialogBody>
        <DialogFooter>
          <FeedbackButton
            tone="primary"
            feedback={state}
            disabled={last.soldOut}
            onClick={add}
          >
            장바구니 담기
          </FeedbackButton>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

interface Bought {
  readonly key: number;
  readonly goods: Goods;
  readonly size: string | undefined;
}

interface BasketDrawerProps {
  readonly open: boolean;
  readonly onOpenChange: (open: boolean) => void;
  readonly bought: readonly Bought[];
}

function BasketDrawer({ open, onOpenChange, bought }: BasketDrawerProps) {
  const money = useMoney();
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
              items={bought.map(({ key, goods, size }) => ({
                id: String(key),
                name: goods.name,
                note: size === undefined ? "원사이즈" : \`사이즈 \${size}\`,
                picture: <Garment shape={goods.shape} color={goods.color} />,
                amount: money(goods.price),
              }))}
              total={money(
                bought.reduce((sum, { goods }) => sum + goods.price, 0),
              )}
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

function ListingScreen() {
  const toast = useToast();
  const money = useMoney();
  const goods = useGoods();
  const noFilters = { kinds: [], sizes: [], most: 170000, inStock: false };
  const [filters, setFilters] = useState<Filters>({
    ...noFilters,
    kinds: ["tops", "outer", "extras"],
  });
  const [isFiltering, setFiltering] = useState(false);
  const [sort, setSort] = useState("popular");
  const [saved, setSaved] = useState<readonly string[]>(["jacket"]);
  const [opened, setOpened] = useState<Goods>();
  const [bought, setBought] = useState<readonly Bought[]>([
    { key: 0, goods: goods[8]!, size: "M" },
  ]);
  const [isBasketOpen, setBasketOpen] = useState(false);
  const change = (next: Partial<Filters>) =>
    setFilters((now) => ({ ...now, ...next }));
  const found = goods.filter((each) => passes(each, filters));
  const shown =
    sort === "popular"
      ? found
      : found.toSorted((one, other) =>
          sort === "cheap"
            ? one.price - other.price
            : sort === "dear"
              ? other.price - one.price
              : other.stars - one.stars,
        );
  const kindNames: Readonly<Record<string, string>> = {
    tops: "상의",
    outer: "아우터",
    bottoms: "하의",
    extras: "액세서리",
  };
  const applied = [
    ...filters.kinds.map((kind) => ({
      id: kind,
      name: kindNames[kind] ?? kind,
      off: { kinds: filters.kinds.filter((each) => each !== kind) },
    })),
    ...filters.sizes.map((size) => ({
      id: size,
      name: \`사이즈 \${size}\`,
      off: { sizes: filters.sizes.filter((each) => each !== size) },
    })),
    ...(filters.most < 170000
      ? [
          {
            id: "most",
            name: \`\${money(filters.most)} 이하\`,
            off: { most: 170000 },
          },
        ]
      : []),
    ...(filters.inStock
      ? [{ id: "stock", name: "재고 있는 상품만", off: { inStock: false } }]
      : []),
  ];
  return (
    <Page>
      <PageHeader>
        <PageTitle title="의류" />
        <PageHeaderActions>
          <IconButton
            tone="primary"
            label="장바구니"
            count={bought.length}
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
            <div style={{ ...line, justifyContent: "space-between" }}>
              <Button
                tone="ghost"
                leading={<Icon icon={SlidersHorizontal} />}
                onClick={() => setFiltering(true)}
              >
                필터
              </Button>
              <Select
                label="정렬"
                value={sort}
                options={[
                  { value: "popular", label: "인기순" },
                  { value: "cheap", label: "낮은 가격순" },
                  { value: "dear", label: "높은 가격순" },
                  { value: "best", label: "평점 높은순" },
                ]}
                onValueChange={setSort}
                style={{ width: 168 }}
              />
            </div>
            {applied.length > 0 && (
              <div style={line}>
                {applied.map(({ id, name, off }) => (
                  <Chip key={id} onRemove={() => change(off)}>
                    {name}
                  </Chip>
                ))}
                <Button
                  tone="plain"
                  size="compact"
                  onClick={() => setFilters(noFilters)}
                >
                  초기화
                </Button>
              </div>
            )}
            {shown.length === 0 ? (
              <EmptyState
                icon={SearchX}
                title="조건에 맞는 상품이 없습니다"
                actions={
                  <Button
                    tone="secondary"
                    onClick={() => setFilters(noFilters)}
                  >
                    초기화
                  </Button>
                }
              />
            ) : (
              <div style={shelf}>
                {shown.map((each) => (
                  <GoodsCard
                    key={each.id}
                    goods={each}
                    isSaved={saved.includes(each.id)}
                    onSave={(isSaved) =>
                      setSaved((now) =>
                        isSaved
                          ? [...now, each.id]
                          : now.filter((id) => id !== each.id),
                      )
                    }
                    onOpen={() => setOpened(each)}
                  />
                ))}
              </div>
            )}
          </PageColumn>
        </ScrollArea>
      </PageBody>
      <FilterDrawer
        open={isFiltering}
        onOpenChange={setFiltering}
        filters={filters}
        onChange={setFilters}
        onClear={() => setFilters(noFilters)}
        count={found.length}
      />
      <QuickView
        goods={opened}
        onClose={() => setOpened(undefined)}
        onAdd={(each, size) => {
          setBought((now) => [...now, { key: Date.now(), goods: each, size }]);
          setOpened(undefined);
          toast.add({ type: "success", title: "장바구니에 담았습니다" });
        }}
      />
      <BasketDrawer
        open={isBasketOpen}
        onOpenChange={setBasketOpen}
        bought={bought}
      />
    </Page>
  );
}

export function GoodsWithFilters() {
  return (
    <div style={{ width: "100%", height: 760 }}>
      <ToastProvider>
        <ListingScreen />
      </ToastProvider>
    </div>
  );
}`,"compare-goods":`import { ShoppingBag } from "lucide-react";
import { type ReactNode, useState } from "react";
import { IconButton } from "./ui/button";
import { Card } from "./ui/card";
import { Comparison } from "./ui/comparison";
import { FeedbackButton, useFeedback } from "./ui/feedback";
import { Icon } from "./ui/icon";
import { Page, PageBody } from "./ui/page";
import { PageHeader, PageHeaderActions, PageTitle } from "./ui/page-header";
import { Price } from "./ui/price";
import { Radio, RadioGroup } from "./ui/radio-group";
import { ScrollArea } from "./ui/scroll-area";
import { useUiLocale } from "./ui/ui-text";

const line = {
  display: "flex",
  flexWrap: "wrap",
  alignItems: "center",
  gap: "var(--space-4)",
} as const;

interface BackpackProps {
  readonly color: string;
  // How tall it is, as a share of the tallest.
  readonly size: number;
}

function Backpack({ color, size }: BackpackProps) {
  return (
    <svg
      viewBox="0 0 200 200"
      aria-hidden
      strokeLinejoin="round"
      strokeLinecap="round"
    >
      <g transform={\`translate(100 180) scale(\${size}) translate(-100 -180)\`}>
        <path
          fill="none"
          stroke={color}
          strokeWidth="9"
          d="M84 34c0-18 32-18 32 0"
        />
        <path
          fill={color}
          d="M54 76c0-28 18-44 46-44s46 16 46 44v88a16 16 0 0 1-16 16H70a16 16 0 0 1-16-16Z"
        />
        <path
          fill="none"
          stroke="#0000003d"
          strokeWidth="4"
          d="M54 84c30 12 62 12 92 0M70 116h60v44H70ZM70 130h60M100 90v12"
        />
      </g>
    </svg>
  );
}

export function CompareGoods() {
  const locale = useUiLocale();
  const rate = new Intl.NumberFormat(locale, { minimumFractionDigits: 1 });
  const [chosen, setChosen] = useState("day");
  const [count, setCount] = useState(0);
  const { state, run } = useFeedback();
  const bags = [
    { id: "city", label: "시티 18", price: 89000! },
    { id: "day", label: "데이 24", price: 129000! },
    { id: "trail", label: "트레일 32", price: 189000! },
  ];
  const bag = bags.find(({ id }) => id === chosen);
  const inEach = (one: ReactNode, two: ReactNode, three: ReactNode) => ({
    city: one,
    day: two,
    trail: three,
  });
  return (
    <div style={{ width: "100%", height: 760 }}>
      <Page>
        <PageHeader>
          <PageTitle title="백팩" />
          <PageHeaderActions>
            <IconButton
              label="장바구니"
              tone="ghost"
              count={count === 0 ? undefined : count}
              tooltipAlign="end"
              nativeButton={false}
              render={<a href="#/checkout/basket-to-confirmation" />}
            >
              <Icon icon={ShoppingBag} />
            </IconButton>
          </PageHeaderActions>
        </PageHeader>
        <PageBody
          columns="minmax(0, 720px)"
          style={{ justifyContent: "center" }}
        >
          <Card>
            <ScrollArea>
              <RadioGroup
                aria-label="선택"
                value={chosen}
                onValueChange={(next) => setChosen(String(next))}
              >
                <Comparison
                  stickyHead
                  label="백팩"
                  current={chosen}
                  items={[
                    {
                      id: "city",
                      label: "시티 18",
                      picture: <Backpack color="#b9694a" size={0.76} />,
                    },
                    {
                      id: "day",
                      label: "데이 24",
                      picture: <Backpack color="#7f9474" size={0.88} />,
                    },
                    {
                      id: "trail",
                      label: "트레일 32",
                      picture: <Backpack color="#5f7a91" size={1} />,
                    },
                  ]}
                  rows={[
                    {
                      id: "choice",
                      label: "선택",
                      values: inEach(
                        <Radio value="city" label="시티 18" />,
                        <Radio value="day" label="데이 24" />,
                        <Radio value="trail" label="트레일 32" />,
                      ),
                    },
                    {
                      id: "price",
                      label: "가격",
                      values: inEach(
                        <Price amount={89000!} currency="KRW" />,
                        <Price amount={129000!} currency="KRW" />,
                        <Price amount={189000!} currency="KRW" />,
                      ),
                    },
                    {
                      id: "rating",
                      label: "평점",
                      values: inEach(
                        rate.format(4.2),
                        rate.format(4.7),
                        rate.format(4.6),
                      ),
                      best: "day",
                    },
                    {
                      id: "volume",
                      group: "수납",
                      label: "용량",
                      values: inEach("18L", "24L", "32L"),
                      best: "trail",
                    },
                    {
                      id: "laptop",
                      group: "수납",
                      label: "노트북",
                      values: inEach("14인치", "16인치", "16인치"),
                    },
                    {
                      id: "pockets",
                      group: "수납",
                      label: "포켓 수",
                      values: inEach("4", "6", "9"),
                      best: "trail",
                    },
                    {
                      id: "weight",
                      group: "착용 및 휴대",
                      label: "무게",
                      values: inEach("0.6kg", "0.8kg", "1.3kg"),
                      best: "city",
                    },
                    {
                      id: "belt",
                      group: "착용 및 휴대",
                      label: "힙벨트",
                      values: inEach(false, false, true),
                    },
                    {
                      id: "cabin",
                      group: "착용 및 휴대",
                      label: "기내 반입",
                      values: inEach(true, true, false),
                    },
                    {
                      id: "rain",
                      group: "소재 및 보증",
                      label: "레인 커버",
                      values: inEach(false, true, true),
                    },
                    {
                      id: "warranty",
                      group: "소재 및 보증",
                      label: "보증 기간",
                      values: inEach("2년", "5년", "5년"),
                    },
                    {
                      id: "material",
                      group: "소재 및 보증",
                      label: "소재",
                      values: inEach(
                        "리사이클 나일론",
                        "리사이클 나일론",
                        "리사이클 나일론",
                      ),
                    },
                  ]}
                />
              </RadioGroup>
            </ScrollArea>
            <div
              style={{
                ...line,
                justifyContent: "space-between",
                paddingTop: "var(--space-6)",
                borderTop: "1px solid var(--color-border)",
              }}
            >
              <span
                style={{
                  display: "flex",
                  alignItems: "baseline",
                  gap: "var(--space-6)",
                }}
              >
                <strong>{bag?.label}</strong>
                <Price amount={bag?.price ?? 0} currency="KRW" />
              </span>
              <FeedbackButton
                tone="primary"
                feedback={state}
                onClick={() =>
                  void run(async () => {
                    await new Promise((resolve) => {
                      window.setTimeout(resolve, 700);
                    });
                    setCount((now) => now + 1);
                  })
                }
              >
                장바구니 담기
              </FeedbackButton>
            </div>
          </Card>
        </PageBody>
      </Page>
    </div>
  );
}`,"listing-states":`import { Heart } from "lucide-react";
import { type CSSProperties, useEffect, useState } from "react";
import { HeartFilled } from "lucide-extended-react";
import { Badge } from "./ui/badge";
import { Button } from "./ui/button";
import { Card, CardActions, CardLink, CardMedia, CardTitle } from "./ui/card";
import { ContentTransition } from "./ui/content-transition";
import {
  Dialog,
  DialogBody,
  DialogCloseButton,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "./ui/dialog";
import { ErrorBanner } from "./ui/notice";
import { FeedbackButton, useFeedback } from "./ui/feedback";
import { Field, FieldMessage, Fieldset, FieldsetLegend } from "./ui/field";
import { Icon } from "./ui/icon";
import { Price } from "./ui/price";
import { RadioGroup, RadioTile } from "./ui/radio-group";
import { Rating } from "./ui/rating";
import { SegmentedControl } from "./ui/segmented-control";
import { SkeletonGroup, SkeletonShape } from "./ui/skeleton-shape";
import { Toggle } from "./ui/toggle";

type Shape =
  | "shirt"
  | "sweater"
  | "tee"
  | "jacket"
  | "trousers"
  | "beanie"
  | "tote"
  | "scarf"
  | "socks";

const cuts: Readonly<Record<Shape, readonly [body: string, seams: string]>> = {
  shirt: [
    "M80 40 54 52 34 142l19 6 15-52v68h64V96l15 52 19-6-20-90-26-12-20 10Z",
    "M80 40l20 22 20-22M80 40l-7 14 15 13 12-5M120 40l7 14-15 13-12-5M100 62v102M68 96l3-22M132 96l-3-22M106 82h0M106 104h0M106 126h0M106 148h0",
  ],
  sweater: [
    "M78 42 52 56 32 146l22 6 14-50v62h64v-62l14 50 22-6-20-90-26-14c-5 9-13 13-22 13s-17-4-22-13Z",
    "M78 42c3 14 12 21 22 21s19-7 22-21M35 135l22 6M165 135l-22 6M68 152h64M78 152v12M90 152v12M102 152v12M114 152v12M124 152v12",
  ],
  tee: [
    "M78 44 50 58 30 92l22 14 14-14v70h68V92l14 14 22-14-20-34-28-14c-5 8-13 12-22 12s-17-4-22-12Z",
    "M78 44c3 12 12 18 22 18s19-6 22-18M66 92l4-18M134 92l-4-18",
  ],
  jacket: [
    "M80 34 50 50 30 144l24 6 12-46v64h68v-64l12 46 24-6-20-94-30-16-8 12H88Z",
    "M88 46h24M100 46v122M66 104l4-26M134 104l-4-26M76 128l14-8M124 128l-14-8M34 132l22 6M166 132l-22 6",
  ],
  trousers: [
    "M66 34h68l10 134h-34l-10-82-10 82H56Z",
    "M65 48h70M100 48v38M72 48l-6 20M128 48l6 20",
  ],
  beanie: [
    "M50 116c0-46 20-70 50-70s50 24 50 70v26a8 8 0 0 1-8 8H58a8 8 0 0 1-8-8Z",
    "M50 116h100M68 116v34M84 116v34M100 116v34M116 116v34M132 116v34M80 112c0-28 6-48 20-64M120 112c0-28-6-48-20-64",
  ],
  tote: ["M52 78h96l8 88H44Z", "M76 92V62a24 24 0 0 1 48 0v30M50 92h100"],
  scarf: [
    "M64 46c0-10 72-10 72 0v18c0 8-10 12-22 14l10 84H92l-6-84c-12-2-22-6-22-14Z",
    "M64 60c10 10 62 10 72 0M86 78c10 2 20 2 28 0M91 146h31M98 162v10M106 162v10M114 162v10",
  ],
  socks: [
    "M58 40h30v62l26 22a14 14 0 0 1-18 22l-34-26a12 12 0 0 1-4-10ZM112 40h30v62l20 18a14 14 0 0 1-18 22l-28-24a12 12 0 0 1-4-10Z",
    "M58 54h30M112 54h30M88 102l-14 22M142 102l-14 20",
  ],
};

const paper = "light-dark(#f0ebe1, #5a554c)";

interface GarmentProps {
  readonly shape: Shape;
  readonly color: string;
}

function Garment({ shape, color }: GarmentProps) {
  const [body, seams] = cuts[shape];
  return (
    <svg
      viewBox="0 0 200 200"
      aria-hidden
      style={{ background: paper }}
      strokeLinejoin="round"
      strokeLinecap="round"
    >
      <path fill={color} d={body} />
      <path fill="none" stroke="#0000003d" strokeWidth="2.5" d={seams} />
    </svg>
  );
}

type Kind = "tops" | "outer" | "bottoms" | "extras";

interface Goods extends GarmentProps {
  readonly id: string;
  readonly name: string;
  readonly kind: Kind;
  readonly price: number;
  readonly before?: number;
  readonly stars: number;
  readonly count: number;
  // Without any it comes in one size.
  readonly sizes: readonly string[];
  readonly soldOut?: boolean;
}

function useGoods(): readonly Goods[] {
  const all = ["XS", "S", "M", "L", "XL"];
  return [
    {
      id: "shirt",
      shape: "shirt",
      color: "#a9b9a0",
      name: "옥스퍼드 셔츠",
      kind: "tops",
      price: 69000!,
      stars: 4.6,
      count: 212,
      sizes: all,
    },
    {
      id: "sweater",
      shape: "sweater",
      color: "#b9694a",
      name: "램스울 스웨터",
      kind: "tops",
      price: 98000!,
      before: 128000,
      stars: 4.8,
      count: 164,
      sizes: ["S", "M", "L"],
    },
    {
      id: "jacket",
      shape: "jacket",
      color: "#46586b",
      name: "레인 재킷",
      kind: "outer",
      price: 168000!,
      stars: 4.5,
      count: 88,
      sizes: ["S", "M", "L", "XL"],
    },
    {
      id: "tee",
      shape: "tee",
      color: "#88a0ae",
      name: "코튼 티셔츠",
      kind: "tops",
      price: 29000!,
      stars: 4.3,
      count: 341,
      sizes: all,
    },
    {
      id: "trousers",
      shape: "trousers",
      color: "#8c7a5f",
      name: "스트레이트 팬츠",
      kind: "bottoms",
      price: 86000!,
      stars: 4.2,
      count: 97,
      sizes: ["S", "M", "L"],
    },
    {
      id: "beanie",
      shape: "beanie",
      color: "#d1a24a",
      name: "리브 비니",
      kind: "extras",
      price: 32000!,
      stars: 4.7,
      count: 58,
      sizes: [],
    },
    {
      id: "tote",
      shape: "tote",
      color: "#cbb68e",
      name: "캔버스 토트백",
      kind: "extras",
      price: 48000!,
      stars: 4.4,
      count: 126,
      sizes: [],
    },
    {
      id: "scarf",
      shape: "scarf",
      color: "#8a7391",
      name: "울 머플러",
      kind: "extras",
      price: 39000!,
      stars: 4.9,
      count: 73,
      sizes: [],
      soldOut: true,
    },
    {
      id: "socks",
      shape: "socks",
      color: "#7f8f78",
      name: "데일리 양말",
      kind: "extras",
      price: 12000!,
      stars: 4.1,
      count: 205,
      sizes: ["S", "M", "L"],
    },
  ];
}

const column = {
  display: "flex",
  flexDirection: "column",
  gap: "var(--space-8)",
} as const;

const line = {
  display: "flex",
  flexWrap: "wrap",
  alignItems: "center",
  gap: "var(--space-4)",
} as const;

const shelf = {
  display: "grid",
  gridTemplateColumns: "repeat(auto-fill, minmax(max(136px, 28%), 1fr))",
  gap: "var(--space-6)",
} as const;

interface GoodsCardProps {
  readonly goods: Goods;
  readonly isSaved: boolean;
  readonly onSave: (isSaved: boolean) => void;
  readonly onOpen: () => void;
}

function GoodsCard({ goods, isSaved, onSave, onOpen }: GoodsCardProps) {
  return (
    <Card size="small">
      <CardMedia ratio={1}>
        <Garment shape={goods.shape} color={goods.color} />
        <CardActions>
          {goods.soldOut && <Badge>품절</Badge>}
          <Toggle
            label={\`\${goods.name} 찜하기\`}
            size="small"
            pressed={isSaved}
            onPressedChange={onSave}
            pressedIcon={<Icon icon={HeartFilled} />}
          >
            <Icon icon={Heart} />
          </Toggle>
        </CardActions>
      </CardMedia>
      <CardTitle>
        <CardLink render={<button type="button" />} onClick={onOpen}>
          {goods.name}
        </CardLink>
      </CardTitle>
      <Price amount={goods.price} before={goods.before} currency="KRW" />
      <Rating size="small" value={goods.stars} count={goods.count} />
    </Card>
  );
}

interface QuickViewProps {
  readonly goods: Goods | undefined;
  readonly onClose: () => void;
  readonly onAdd: (goods: Goods, size: string | undefined) => void;
}

function QuickView({ goods, onClose, onAdd }: QuickViewProps) {
  const [size, setSize] = useState<string>();
  const [isMissing, setMissing] = useState(false);
  const { state, run } = useFeedback();
  // What was open last stays in the dialog while it closes.
  const [last, setLast] = useState(goods);
  if (goods !== undefined && goods !== last) {
    setLast(goods);
    setSize(undefined);
    setMissing(false);
  }
  if (last === undefined) return null;
  const add = () => {
    if (last.sizes.length > 0 && size === undefined) {
      setMissing(true);
      return;
    }
    void run(async () => {
      await new Promise((resolve) => {
        window.setTimeout(resolve, 700);
      });
      onAdd(last, size);
      return false;
    });
  };
  return (
    <Dialog
      open={goods !== undefined}
      onOpenChange={(open) => {
        if (!open) onClose();
      }}
    >
      <DialogContent>
        <DialogHeader>
          <DialogTitle>{last.name}</DialogTitle>
          <DialogCloseButton />
        </DialogHeader>
        <DialogBody style={column}>
          <div
            style={{
              ...line,
              gap: "var(--space-6) var(--space-10)",
            }}
          >
            <div
              className="ui-lined"
              style={{
                flex: "none",
                width: 148,
                height: 148,
                overflow: "hidden",
                borderRadius: "var(--surface-radius-inside)",
                cornerShape: "squircle",
              }}
            >
              <Garment shape={last.shape} color={last.color} />
            </div>
            <div style={{ ...column, gap: "var(--space-4)" }}>
              <Price
                size="large"
                amount={last.price}
                before={last.before}
                currency="KRW"
              />
              <Rating value={last.stars} count={last.count} />
              {last.soldOut ? (
                <Badge style={{ alignSelf: "start" }}>품절</Badge>
              ) : (
                last.sizes.length === 0 && "원사이즈"
              )}
            </div>
          </div>
          {last.sizes.length > 0 && (
            <Field invalid={isMissing} render={<Fieldset />}>
              <FieldsetLegend>사이즈</FieldsetLegend>
              <RadioGroup
                aria-label="사이즈"
                style={{ "--tile-width": "44px" } as CSSProperties}
                value={size ?? null}
                onValueChange={(next) => {
                  setSize(String(next));
                  setMissing(false);
                }}
              >
                {["XS", "S", "M", "L", "XL"].map((each) => (
                  <RadioTile
                    key={each}
                    value={each}
                    gone={!last.sizes.includes(each)}
                  >
                    {each}
                  </RadioTile>
                ))}
              </RadioGroup>
              <FieldMessage
                error={isMissing ? "사이즈를 선택해 주세요" : undefined}
              />
            </Field>
          )}
        </DialogBody>
        <DialogFooter>
          <FeedbackButton
            tone="primary"
            feedback={state}
            disabled={last.soldOut}
            onClick={add}
          >
            장바구니 담기
          </FeedbackButton>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

export function ListingStates() {
  const goods = useGoods();
  const [state, setState] = useState("failed");
  const [saved, setSaved] = useState<readonly string[]>([]);
  const [opened, setOpened] = useState<Goods>();
  useEffect(() => {
    if (state !== "retrying") return undefined;
    const timer = window.setTimeout(() => setState("soldOut"), 1600);
    return () => window.clearTimeout(timer);
  }, [state]);
  const isLoading = state === "loading" || state === "retrying";
  return (
    <div style={{ ...column, alignItems: "center", width: "100%" }}>
      <SegmentedControl
        label="상태"
        options={[
          { value: "loading", label: "로딩" },
          { value: "failed", label: "오류" },
          { value: "soldOut", label: "품절" },
        ]}
        value={isLoading ? "loading" : state}
        onValueChange={setState}
      />
      <div style={{ width: 640, maxWidth: "100%", minHeight: 300 }}>
        <ContentTransition
          value={state}
          loading={isLoading}
          skeleton={
            <SkeletonGroup>
              <div style={shelf}>
                <SkeletonShape shape="card" count={1} />
                <SkeletonShape shape="card" count={1} />
                <SkeletonShape shape="card" count={1} />
              </div>
            </SkeletonGroup>
          }
        >
          {state === "failed" ? (
            <ErrorBanner
              title="상품을 불러오지 못했습니다"
              actions={
                <Button
                  tone="danger"
                  size="compact"
                  onClick={() => setState("retrying")}
                >
                  다시 시도
                </Button>
              }
            >
              장바구니에 담은 상품은 그대로 유지됩니다.
            </ErrorBanner>
          ) : (
            <div style={shelf}>
              {goods.slice(6).map((each) => (
                <GoodsCard
                  key={each.id}
                  goods={each}
                  isSaved={saved.includes(each.id)}
                  onSave={(isSaved) => setSaved(isSaved ? [each.id] : [])}
                  onOpen={() => setOpened(each)}
                />
              ))}
            </div>
          )}
        </ContentTransition>
      </div>
      <QuickView
        goods={opened}
        onClose={() => setOpened(undefined)}
        onAdd={() => setOpened(undefined)}
      />
    </div>
  );
}`}};export{e as default};