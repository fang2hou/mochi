import { Heart, SearchX, ShoppingBag, SlidersHorizontal } from "lucide-react";
import { type CSSProperties, type ReactNode, useEffect, useState } from "react";
import { HeartFilled } from "lucide-extended-react";
import { Badge } from "../../registry/ui/badge";
import { Button, IconButton } from "../../registry/ui/button";
import {
  Card,
  CardActions,
  CardLink,
  CardMedia,
  CardTitle,
} from "../../registry/ui/card";
import { Checkbox, CheckboxGroup } from "../../registry/ui/checkbox";
import { Chip } from "../../registry/ui/chip";
import { Comparison } from "../../registry/ui/comparison";
import { ContentTransition } from "../../registry/ui/content-transition";
import {
  Dialog,
  DialogBody,
  DialogCloseButton,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "../../registry/ui/dialog";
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
import { ErrorBanner } from "../../registry/ui/error-banner";
import { FeedbackButton, useFeedback } from "../../registry/ui/feedback";
import {
  Field,
  FieldMessage,
  Fieldset,
  FieldsetLegend,
} from "../../registry/ui/field";
import { FormControlLabel } from "../../registry/ui/form-control-label";
import { Icon } from "../../registry/ui/icon";
import { formatMoney } from "../../registry/ui/money-format";
import { OrderSummary } from "../../registry/ui/order-summary";
import { Page, PageBody, PageColumn } from "../../registry/ui/page";
import {
  PageHeader,
  PageHeaderActions,
  PageTitle,
} from "../../registry/ui/page-header";
import { Price } from "../../registry/ui/price";
import { Radio, RadioGroup, RadioTile } from "../../registry/ui/radio-group";
import { Rating } from "../../registry/ui/rating";
import { ScrollArea } from "../../registry/ui/scroll-area";
import { SegmentedControl } from "../../registry/ui/segmented-control";
import { SimpleSelect } from "../../registry/ui/simple-select";
import { SkeletonGroup, SkeletonShape } from "../../registry/ui/skeleton-shape";
import { Slider } from "../../registry/ui/slider";
import { Switch } from "../../registry/ui/switch";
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
  title: { ja: "商品一覧", zh: "商品列表", en: "Product listing" },
  group: "screens",
  topic: "shop",
};

export const texts = defineTexts({
  ja: {
    exampleListing: "絞り込み付き商品一覧",
    exampleCompare: "商品の比較",
    exampleStates: "読み込み中、エラー、売り切れ",
    title: "ウェア",
    basket: "カート",
    g1: "オックスシャツ",
    g2: "ウールセーター",
    g3: "綿Tシャツ",
    g4: "レインコート",
    g5: "チノパンツ",
    g6: "リブニット帽",
    g7: "帆布トート",
    g8: "ウールマフラー",
    g9: "コットン靴下",
    tops: "トップス",
    outer: "アウター",
    bottoms: "ボトムス",
    extras: "小物",
    save: (name: string) => `${name}をお気に入りに追加`,
    filters: "絞り込み",
    kind: "カテゴリ",
    size: "サイズ",
    price: "価格",
    upTo: (amount: string) => `${amount}以下`,
    inStock: "在庫ありのみ",
    clearAll: "すべて解除",
    showResults: (count: number) => `${count}点を表示`,
    items: (count: number) => `${count}点`,
    sort: "並び替え",
    sortPopular: "人気順",
    sortCheap: "価格の安い順",
    sortDear: "価格の高い順",
    sortBest: "評価の高い順",
    none: "条件に合う商品がありません",
    soldOut: "売り切れ",
    oneSize: "ワンサイズ",
    chooseSize: "サイズを選択してください",
    add: "カートに入れる",
    added: "カートに入れました",
    sizeOf: (name: string) => `サイズ ${name}`,
    emptyBasket: "カートは空です",
    checkout: "レジに進む",
    close: "買い物を続ける",
    compareTitle: "バックパック",
    b1: "シティ18",
    b2: "デイ24",
    b3: "トレイル32",
    choice: "選択中",
    rated: "評価",
    room: "収納力",
    volume: "容量",
    v1: "18L",
    v2: "24L",
    v3: "32L",
    laptop: "ノートPC",
    l1: "14インチ",
    l2: "16インチ",
    l3: "16インチ",
    pockets: "ポケット数",
    wear: "持ち運び",
    weight: "重量",
    w1: "0.6kg",
    w2: "0.8kg",
    w3: "1.3kg",
    hipBelt: "ウエストベルト",
    cabin: "機内持ち込み",
    care: "素材と保証",
    rain: "レインカバー",
    warranty: "保証",
    y1: "2年",
    y2: "5年",
    y3: "5年",
    material: "素材",
    recycled: "リサイクルナイロン",
    state: "状態",
    stateLoading: "読み込み中",
    stateFailed: "エラー",
    stateSoldOut: "売り切れ",
    notLoaded: "商品を読み込めませんでした",
    notLoadedText: "カートの商品はそのまま残っています。",
    tryAgain: "再試行",
    currency: "JPY",
    prices: [6800, 9800, 2900, 16800, 8800, 3200, 4800, 3900, 1200],
    before: 12800,
    most: 18000,
    step: 1000,
    bagPrices: [8900, 12800, 18900],
  },
  zh: {
    exampleListing: "带筛选的商品列表",
    exampleCompare: "商品对比",
    exampleStates: "加载中、加载失败与已售罄",
    title: "服饰",
    basket: "购物车",
    g1: "牛津纺衬衫",
    g2: "羔羊毛毛衣",
    g3: "纯棉 T 恤",
    g4: "防雨夹克",
    g5: "直筒长裤",
    g6: "罗纹针织帽",
    g7: "帆布托特包",
    g8: "羊毛围巾",
    g9: "日常短袜",
    tops: "上装",
    outer: "外套",
    bottoms: "下装",
    extras: "配饰",
    save: (name: string) => `收藏 ${name}`,
    filters: "筛选",
    kind: "品类",
    size: "尺码",
    price: "价格",
    upTo: (amount: string) => `${amount} 以内`,
    inStock: "仅看有货",
    clearAll: "清除全部",
    showResults: (count: number) => `查看 ${count} 件商品`,
    items: (count: number) => `${count} 件商品`,
    sort: "排序",
    sortPopular: "最受欢迎",
    sortCheap: "价格从低到高",
    sortDear: "价格从高到低",
    sortBest: "评价最高",
    none: "没有符合筛选条件的商品",
    soldOut: "已售罄",
    oneSize: "均码",
    chooseSize: "请选择尺码",
    add: "加入购物车",
    added: "已加入购物车",
    sizeOf: (name: string) => `尺码 ${name}`,
    emptyBasket: "购物车是空的",
    checkout: "去结算",
    close: "继续选购",
    compareTitle: "双肩包",
    b1: "通勤 18",
    b2: "日常 24",
    b3: "徒步 32",
    choice: "当前选择",
    rated: "评分",
    room: "收纳空间",
    volume: "容量",
    v1: "18 L",
    v2: "24 L",
    v3: "32 L",
    laptop: "笔记本电脑",
    l1: "14 英寸",
    l2: "16 英寸",
    l3: "16 英寸",
    pockets: "口袋数量",
    wear: "背负与出行",
    weight: "重量",
    w1: "0.6 kg",
    w2: "0.8 kg",
    w3: "1.3 kg",
    hipBelt: "腰带",
    cabin: "可登机",
    care: "材质与质保",
    rain: "防雨罩",
    warranty: "质保",
    y1: "2 年",
    y2: "5 年",
    y3: "5 年",
    material: "材质",
    recycled: "再生尼龙",
    state: "状态",
    stateLoading: "加载中",
    stateFailed: "失败",
    stateSoldOut: "已售罄",
    notLoaded: "无法加载商品",
    notLoadedText: "购物车里的商品不受影响。",
    tryAgain: "重试",
    currency: "CNY",
    prices: [329, 459, 129, 799, 399, 139, 219, 179, 59],
    before: 599,
    most: 800,
    step: 50,
    bagPrices: [399, 599, 899],
  },
  en: {
    exampleListing: "Products with filters",
    exampleCompare: "Compare products",
    exampleStates: "Loading, failed, and sold out",
    title: "Clothing",
    basket: "Cart",
    g1: "Oxford shirt",
    g2: "Lambswool sweater",
    g3: "Cotton T-shirt",
    g4: "Rain jacket",
    g5: "Straight pants",
    g6: "Ribbed beanie",
    g7: "Canvas tote",
    g8: "Wool scarf",
    g9: "Everyday socks",
    tops: "Tops",
    outer: "Outerwear",
    bottoms: "Bottoms",
    extras: "Accessories",
    save: (name: string) => `Save ${name}`,
    filters: "Filters",
    kind: "Category",
    size: "Size",
    price: "Price",
    upTo: (amount: string) => `Up to ${amount}`,
    inStock: "In stock only",
    clearAll: "Clear all",
    showResults: (count: number) =>
      count === 1 ? `Show ${count} item` : `Show ${count} items`,
    items: (count: number) =>
      count === 1 ? `${count} item` : `${count} items`,
    sort: "Sort by",
    sortPopular: "Most popular",
    sortCheap: "Lowest price",
    sortDear: "Highest price",
    sortBest: "Highest rated",
    none: "No items match these filters",
    soldOut: "Sold out",
    oneSize: "One size",
    chooseSize: "Choose a size",
    add: "Add to cart",
    added: "Added to cart",
    sizeOf: (name: string) => `Size ${name}`,
    emptyBasket: "Your cart is empty",
    checkout: "Check out",
    close: "Keep shopping",
    compareTitle: "Backpacks",
    b1: "City 18",
    b2: "Day 24",
    b3: "Trail 32",
    choice: "Your choice",
    rated: "Rating",
    room: "Storage",
    volume: "Volume",
    v1: "18 L",
    v2: "24 L",
    v3: "32 L",
    laptop: "Laptop",
    l1: "14 in",
    l2: "16 in",
    l3: "16 in",
    pockets: "Pockets",
    wear: "On the move",
    weight: "Weight",
    w1: "1.3 lb",
    w2: "1.8 lb",
    w3: "2.9 lb",
    hipBelt: "Hip belt",
    cabin: "Fits as carry-on",
    care: "Durability",
    rain: "Rain cover",
    warranty: "Warranty",
    y1: "2 years",
    y2: "5 years",
    y3: "5 years",
    material: "Material",
    recycled: "Recycled nylon",
    state: "State",
    stateLoading: "Loading",
    stateFailed: "Failed",
    stateSoldOut: "Sold out",
    notLoaded: "Couldn’t load items",
    notLoadedText: "Your cart is safe.",
    tryAgain: "Try again",
    currency: "USD",
    prices: [58, 84, 24, 148, 72, 28, 42, 34, 12],
    before: 110,
    most: 150,
    step: 10,
    bagPrices: [78, 112, 164],
  },
});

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

// The cut of each garment, and the seams that lie on it.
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
  const t = useTexts(texts);
  const all = ["XS", "S", "M", "L", "XL"];
  return [
    {
      id: "shirt",
      shape: "shirt",
      color: "#a9b9a0",
      name: t.g1,
      kind: "tops",
      price: t.prices[0]!,
      stars: 4.6,
      count: 212,
      sizes: all,
    },
    {
      id: "sweater",
      shape: "sweater",
      color: "#b9694a",
      name: t.g2,
      kind: "tops",
      price: t.prices[1]!,
      before: t.before,
      stars: 4.8,
      count: 164,
      sizes: ["S", "M", "L"],
    },
    {
      id: "jacket",
      shape: "jacket",
      color: "#46586b",
      name: t.g4,
      kind: "outer",
      price: t.prices[3]!,
      stars: 4.5,
      count: 88,
      sizes: ["S", "M", "L", "XL"],
    },
    {
      id: "tee",
      shape: "tee",
      color: "#88a0ae",
      name: t.g3,
      kind: "tops",
      price: t.prices[2]!,
      stars: 4.3,
      count: 341,
      sizes: all,
    },
    {
      id: "trousers",
      shape: "trousers",
      color: "#8c7a5f",
      name: t.g5,
      kind: "bottoms",
      price: t.prices[4]!,
      stars: 4.2,
      count: 97,
      sizes: ["S", "M", "L"],
    },
    {
      id: "beanie",
      shape: "beanie",
      color: "#d1a24a",
      name: t.g6,
      kind: "extras",
      price: t.prices[5]!,
      stars: 4.7,
      count: 58,
      sizes: [],
    },
    {
      id: "tote",
      shape: "tote",
      color: "#cbb68e",
      name: t.g7,
      kind: "extras",
      price: t.prices[6]!,
      stars: 4.4,
      count: 126,
      sizes: [],
    },
    {
      id: "scarf",
      shape: "scarf",
      color: "#8a7391",
      name: t.g8,
      kind: "extras",
      price: t.prices[7]!,
      stars: 4.9,
      count: 73,
      sizes: [],
      soldOut: true,
    },
    {
      id: "socks",
      shape: "socks",
      color: "#7f8f78",
      name: t.g9,
      kind: "extras",
      price: t.prices[8]!,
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

// Three beside each other on a desk, two on a phone.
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
  const t = useTexts(texts);
  return (
    <Card size="small">
      <CardMedia ratio={1}>
        <Garment shape={goods.shape} color={goods.color} />
        <CardActions>
          {goods.soldOut && <Badge>{t.soldOut}</Badge>}
          <Toggle
            label={t.save(goods.name)}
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
      <Price amount={goods.price} before={goods.before} currency={t.currency} />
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
  const t = useTexts(texts);
  const locale = useUiLocale();
  return (amount: number) =>
    formatMoney(amount, { currency: t.currency, locale, short: true });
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
  const t = useTexts(texts);
  const money = useMoney();
  return (
    <Drawer open={open} onOpenChange={onOpenChange}>
      <DrawerContent>
        <DrawerHeader>
          <DrawerTitle>{t.filters}</DrawerTitle>
          <DrawerClose />
        </DrawerHeader>
        <DrawerBody style={{ ...column, gap: "var(--space-12)" }}>
          <Fieldset>
            <FieldsetLegend>{t.kind}</FieldsetLegend>
            <CheckboxGroup
              value={[...filters.kinds]}
              onValueChange={(kinds) => onChange({ ...filters, kinds })}
            >
              <FormControlLabel control={<Checkbox name="tops" />}>
                {t.tops}
              </FormControlLabel>
              <FormControlLabel control={<Checkbox name="outer" />}>
                {t.outer}
              </FormControlLabel>
              <FormControlLabel control={<Checkbox name="bottoms" />}>
                {t.bottoms}
              </FormControlLabel>
              <FormControlLabel control={<Checkbox name="extras" />}>
                {t.extras}
              </FormControlLabel>
            </CheckboxGroup>
          </Fieldset>
          <Fieldset>
            <FieldsetLegend>{t.size}</FieldsetLegend>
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
            label={t.price}
            showValue={() => t.upTo(money(filters.most))}
            min={t.step}
            max={t.most}
            step={t.step}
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
            {t.inStock}
          </FormControlLabel>
        </DrawerBody>
        <DrawerFooter>
          <Button tone="ghost" onClick={onClear}>
            {t.clearAll}
          </Button>
          <Button
            tone="primary"
            className="ui-tabular"
            onClick={() => onOpenChange(false)}
          >
            {t.showResults(count)}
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
  const t = useTexts(texts);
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
                currency={t.currency}
              />
              <Rating value={last.stars} count={last.count} />
              {last.soldOut ? (
                <Badge style={{ alignSelf: "start" }}>{t.soldOut}</Badge>
              ) : (
                last.sizes.length === 0 && t.oneSize
              )}
            </div>
          </div>
          {last.sizes.length > 0 && (
            <Field invalid={isMissing} render={<Fieldset />}>
              <FieldsetLegend>{t.size}</FieldsetLegend>
              <RadioGroup
                aria-label={t.size}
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
              <FieldMessage error={isMissing ? t.chooseSize : undefined} />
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
            {t.add}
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
  const t = useTexts(texts);
  const money = useMoney();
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
              items={bought.map(({ key, goods, size }) => ({
                id: String(key),
                name: goods.name,
                note: size === undefined ? t.oneSize : t.sizeOf(size),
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

function ListingScreen() {
  const t = useTexts(texts);
  const toast = useToast();
  const money = useMoney();
  const goods = useGoods();
  const noFilters = { kinds: [], sizes: [], most: t.most, inStock: false };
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
    tops: t.tops,
    outer: t.outer,
    bottoms: t.bottoms,
    extras: t.extras,
  };
  const applied = [
    ...filters.kinds.map((kind) => ({
      id: kind,
      name: kindNames[kind] ?? kind,
      off: { kinds: filters.kinds.filter((each) => each !== kind) },
    })),
    ...filters.sizes.map((size) => ({
      id: size,
      name: t.sizeOf(size),
      off: { sizes: filters.sizes.filter((each) => each !== size) },
    })),
    ...(filters.most < t.most
      ? [
          {
            id: "most",
            name: t.upTo(money(filters.most)),
            off: { most: t.most },
          },
        ]
      : []),
    ...(filters.inStock
      ? [{ id: "stock", name: t.inStock, off: { inStock: false } }]
      : []),
  ];
  return (
    <Page>
      <PageHeader>
        <PageTitle title={t.title} />
        <PageHeaderActions>
          <IconButton
            tone="primary"
            label={t.basket}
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
                {t.filters}
              </Button>
              <SimpleSelect
                label={t.sort}
                value={sort}
                options={[
                  { value: "popular", label: t.sortPopular },
                  { value: "cheap", label: t.sortCheap },
                  { value: "dear", label: t.sortDear },
                  { value: "best", label: t.sortBest },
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
                  {t.clearAll}
                </Button>
              </div>
            )}
            {shown.length === 0 ? (
              <EmptyState
                icon={SearchX}
                title={t.none}
                actions={
                  <Button
                    tone="secondary"
                    onClick={() => setFilters(noFilters)}
                  >
                    {t.clearAll}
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
          toast.add({ type: "success", title: t.added });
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

function GoodsWithFilters() {
  return (
    <div style={{ width: "100%", height: 760 }}>
      <ToastProvider>
        <ListingScreen />
      </ToastProvider>
    </div>
  );
}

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
      <g transform={`translate(100 180) scale(${size}) translate(-100 -180)`}>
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

function CompareGoods() {
  const t = useTexts(texts);
  const locale = useUiLocale();
  const rate = new Intl.NumberFormat(locale, { minimumFractionDigits: 1 });
  const [chosen, setChosen] = useState("day");
  const [count, setCount] = useState(0);
  const { state, run } = useFeedback();
  const bags = [
    { id: "city", label: t.b1, price: t.bagPrices[0]! },
    { id: "day", label: t.b2, price: t.bagPrices[1]! },
    { id: "trail", label: t.b3, price: t.bagPrices[2]! },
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
          <PageTitle title={t.compareTitle} />
          <PageHeaderActions>
            <IconButton
              label={t.basket}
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
                aria-label={t.choice}
                value={chosen}
                onValueChange={(next) => setChosen(String(next))}
              >
                <Comparison
                  stickyHead
                  label={t.compareTitle}
                  current={chosen}
                  items={[
                    {
                      id: "city",
                      label: t.b1,
                      picture: <Backpack color="#b9694a" size={0.76} />,
                    },
                    {
                      id: "day",
                      label: t.b2,
                      picture: <Backpack color="#7f9474" size={0.88} />,
                    },
                    {
                      id: "trail",
                      label: t.b3,
                      picture: <Backpack color="#5f7a91" size={1} />,
                    },
                  ]}
                  rows={[
                    {
                      id: "choice",
                      label: t.choice,
                      values: inEach(
                        <Radio value="city" label={t.b1} />,
                        <Radio value="day" label={t.b2} />,
                        <Radio value="trail" label={t.b3} />,
                      ),
                    },
                    {
                      id: "price",
                      label: t.price,
                      values: inEach(
                        <Price
                          amount={t.bagPrices[0]!}
                          currency={t.currency}
                        />,
                        <Price
                          amount={t.bagPrices[1]!}
                          currency={t.currency}
                        />,
                        <Price
                          amount={t.bagPrices[2]!}
                          currency={t.currency}
                        />,
                      ),
                    },
                    {
                      id: "rating",
                      label: t.rated,
                      values: inEach(
                        rate.format(4.2),
                        rate.format(4.7),
                        rate.format(4.6),
                      ),
                      best: "day",
                    },
                    {
                      id: "volume",
                      group: t.room,
                      label: t.volume,
                      values: inEach(t.v1, t.v2, t.v3),
                      best: "trail",
                    },
                    {
                      id: "laptop",
                      group: t.room,
                      label: t.laptop,
                      values: inEach(t.l1, t.l2, t.l3),
                    },
                    {
                      id: "pockets",
                      group: t.room,
                      label: t.pockets,
                      values: inEach("4", "6", "9"),
                      best: "trail",
                    },
                    {
                      id: "weight",
                      group: t.wear,
                      label: t.weight,
                      values: inEach(t.w1, t.w2, t.w3),
                      best: "city",
                    },
                    {
                      id: "belt",
                      group: t.wear,
                      label: t.hipBelt,
                      values: inEach(false, false, true),
                    },
                    {
                      id: "cabin",
                      group: t.wear,
                      label: t.cabin,
                      values: inEach(true, true, false),
                    },
                    {
                      id: "rain",
                      group: t.care,
                      label: t.rain,
                      values: inEach(false, true, true),
                    },
                    {
                      id: "warranty",
                      group: t.care,
                      label: t.warranty,
                      values: inEach(t.y1, t.y2, t.y3),
                    },
                    {
                      id: "material",
                      group: t.care,
                      label: t.material,
                      values: inEach(t.recycled, t.recycled, t.recycled),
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
                <Price amount={bag?.price ?? 0} currency={t.currency} />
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
                {t.add}
              </FeedbackButton>
            </div>
          </Card>
        </PageBody>
      </Page>
    </div>
  );
}

function ListingStates() {
  const t = useTexts(texts);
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
        label={t.state}
        options={[
          { value: "loading", label: t.stateLoading },
          { value: "failed", label: t.stateFailed },
          { value: "soldOut", label: t.stateSoldOut },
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
              title={t.notLoaded}
              action={
                <Button
                  tone="danger"
                  size="compact"
                  onClick={() => setState("retrying")}
                >
                  {t.tryAgain}
                </Button>
              }
            >
              {t.notLoadedText}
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
}

export default function ProductListingDemo() {
  const t = useTexts(texts);
  return (
    <Examples>
      <Example title={t.exampleListing} flush of={GoodsWithFilters} />
      <Example title={t.exampleCompare} flush of={CompareGoods} />
      <Example title={t.exampleStates} ground="desk" of={ListingStates} />
    </Examples>
  );
}
