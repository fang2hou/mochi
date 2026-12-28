import {
  CircleCheckBig,
  CreditCard,
  Globe2,
  PackageCheck,
  Plus,
  SearchX,
  ShoppingBag,
  Truck,
} from "lucide-react";
import { useEffect, useState } from "react";
import { Badge, type BadgeTone } from "../../registry/ui/badge";
import { Button, IconButton } from "../../registry/ui/button";
import { Card } from "../../registry/ui/card";
import { Chip } from "../../registry/ui/chip";
import { ContentTransition } from "../../registry/ui/content-transition";
import { DataTable, type DataTableColumn } from "../../registry/ui/data-table";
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
import { Field, FieldLabel, FieldMessage } from "../../registry/ui/field";
import { Icon } from "../../registry/ui/icon";
import { Input } from "../../registry/ui/input";
import {
  Menu,
  MenuCheckboxItem,
  MenuContent,
  MenuTrigger,
} from "../../registry/ui/menu";
import { DescriptionList } from "../../registry/ui/metadata";
import { formatMoney } from "../../registry/ui/money-format";
import { NumberField } from "../../registry/ui/number-field";
import { OrderSummary } from "../../registry/ui/order-summary";
import { Page } from "../../registry/ui/page";
import { ScrollArea } from "../../registry/ui/scroll-area";
import { SegmentedControl } from "../../registry/ui/segmented-control";
import { SimpleSelect } from "../../registry/ui/simple-select";
import { formatDate } from "../../registry/ui/time-format";
import { Timeline, TimelineItem } from "../../registry/ui/timeline";
import { ToastProvider, useToast } from "../../registry/ui/toast";
import { useUiLocale } from "../../registry/ui/ui-text";
import { useNarrow } from "../../registry/ui/use-narrow";
import {
  type DemoMeta,
  defineTexts,
  Example,
  Examples,
  useTexts,
} from "../src/demo";

export const meta: DemoMeta = {
  title: { ja: "注文", zh: "订单", en: "Orders" },
  group: "screens",
  topic: "dashboard",
};

export const texts = defineTexts({
  ja: {
    exampleOrders: "絞り込みと詳細表示のある注文一覧",
    exampleStates: "読み込み中、空、エラーの状態",
    title: "注文",
    newOrder: "新規注文",
    state: "状態",
    all: "すべて",
    pack: "梱包待ち",
    way: "配送中",
    delivered: "配達完了",
    customer: "顧客",
    number: "注文番号",
    country: "国",
    date: "日付",
    total: "合計",
    customers: [
      "レナ・フィッシャー",
      "ノア・トランブレ",
      "森 藍子",
      "植物園の本屋とカフェ",
      "トム・ベッカー",
      "クレア・デュボワ",
      "佐藤 陽翔",
      "エマ・ウィルソン",
      "パウル・ノイマン",
      "田中 結衣",
      "ヨナス・ウェーバー",
      "ミア・ロイ",
    ],
    germany: "ドイツ",
    canada: "カナダ",
    japan: "日本",
    bowl: "青いボウル",
    cup: "石肌のカップ",
    plate: "平皿",
    pieces: (n: string) => `${n}点`,
    onePiece: "1点",
    ship: "発送済みにする",
    shipShort: "発送済み",
    shippedToast: (n: string) => `${n}件を発送済みにしました`,
    undo: "元に戻す",
    orderTitle: (number: string) => `注文番号${number}`,
    shipping: "送料",
    address: "住所",
    addressOf: [
      "Lindenstraße 14, 50674 Köln",
      "220 Rue Fleury Ouest, Montréal",
      "兵庫県神戸市中央区北野町2丁目8番5号",
    ],
    payment: "支払い",
    paid: "カード決済済み",
    history: "履歴",
    placed: "が注文しました",
    paymentIn: "支払いを確認",
    packed: "が梱包しました",
    handed: "配送業者に引き渡し",
    arrived: "配達完了",
    me: "高橋 芽衣",
    article: "商品",
    count: "点数",
    nameMissing: "名前を入力してください",
    add: "注文を追加",
    noMatch: "該当する注文がありません",
    clearFilters: "絞り込みを解除",
    view: "表示状態",
    stateLoading: "読み込み中",
    stateEmpty: "空",
    stateFailed: "失敗",
    emptyTitle: "まだ注文がありません",
    emptyText: "ショップに入った注文は自動的にここへ表示されます。",
    failedTitle: "注文を読み込めませんでした",
    failedText: "新しい注文は引き続き保存されています。",
    tryAgain: "再試行",
    currency: "JPY",
    rate: 100,
  },
  zh: {
    exampleOrders: "带筛选与详情的订单列表",
    exampleStates: "加载中、空状态与加载失败",
    title: "订单",
    newOrder: "新建订单",
    state: "状态",
    all: "全部",
    pack: "待打包",
    way: "配送中",
    delivered: "已送达",
    customer: "客户",
    number: "订单号",
    country: "国家",
    date: "日期",
    total: "合计",
    customers: [
      "莉娜·费舍尔",
      "诺亚·特伦布莱",
      "森爱子",
      "植物园书店与咖啡馆",
      "汤姆·贝克尔",
      "克莱尔·杜布瓦",
      "佐藤阳翔",
      "艾玛·威尔逊",
      "保罗·诺伊曼",
      "田中结衣",
      "约纳斯·韦伯",
      "米娅·罗伊",
    ],
    germany: "德国",
    canada: "加拿大",
    japan: "日本",
    bowl: "青釉碗",
    cup: "粗陶杯",
    plate: "大平盘",
    pieces: (n: string) => `${n} 件`,
    onePiece: "1 件",
    ship: "标为已发货",
    shipShort: "已发货",
    shippedToast: (n: string) => `已将 ${n} 笔标为已发货`,
    undo: "撤销",
    orderTitle: (number: string) => `订单 ${number}`,
    shipping: "运费",
    address: "收货地址",
    addressOf: [
      "Lindenstraße 14, 50674 Köln",
      "220 Rue Fleury Ouest, Montréal",
      "神户市中央区北野町 2-8-5",
    ],
    payment: "付款方式",
    paid: "已用银行卡支付",
    history: "历史记录",
    placed: "提交了订单",
    paymentIn: "已收到付款",
    packed: "完成了打包",
    handed: "已交由承运商揽收",
    arrived: "已送达",
    me: "林薇",
    article: "商品",
    count: "件数",
    nameMissing: "请输入客户名称",
    add: "添加订单",
    noMatch: "没有符合条件的订单",
    clearFilters: "清除筛选",
    view: "页面状态",
    stateLoading: "加载中",
    stateEmpty: "空",
    stateFailed: "失败",
    emptyTitle: "还没有订单",
    emptyText: "店铺收到的订单会自动显示在这里。",
    failedTitle: "订单未能加载",
    failedText: "新订单仍会正常保存。",
    tryAgain: "重试",
    currency: "CNY",
    rate: 5,
  },
  en: {
    exampleOrders: "Orders with filters and detail",
    exampleStates: "Loading, empty, failed",
    title: "Orders",
    newOrder: "New order",
    state: "Status",
    all: "All",
    pack: "To pack",
    way: "On the way",
    delivered: "Delivered",
    customer: "Customer",
    number: "Order",
    country: "Country",
    date: "Date",
    total: "Total",
    customers: [
      "Lena Fischer",
      "Noah Tremblay",
      "Aiko Mori",
      "Botanical Garden Bookshop and Café",
      "Tom Becker",
      "Claire Dubois",
      "Haruto Sato",
      "Emma Wilson",
      "Paul Neumann",
      "Yui Tanaka",
      "Jonas Weber",
      "Mia Roy",
    ],
    germany: "Germany",
    canada: "Canada",
    japan: "Japan",
    bowl: "Blue bowl",
    cup: "Stone cup",
    plate: "Wide plate",
    pieces: (n: string) => `${n} pieces`,
    onePiece: "1 piece",
    ship: "Mark as shipped",
    shipShort: "Shipped",
    shippedToast: (n: string) => `${n} marked as shipped`,
    undo: "Undo",
    orderTitle: (number: string) => `Order ${number}`,
    shipping: "Shipping",
    address: "Address",
    addressOf: [
      "Lindenstraße 14, 50674 Cologne",
      "220 Rue Fleury Ouest, Montreal",
      "2-8-5 Kitano-cho, Kobe",
    ],
    payment: "Payment",
    paid: "Paid by card",
    history: "History",
    placed: "placed the order",
    paymentIn: "Payment received",
    packed: "packed it",
    handed: "Handed to the carrier",
    arrived: "Delivered",
    me: "Maya Brooks",
    article: "Item",
    count: "Pieces",
    nameMissing: "Enter a name",
    add: "Add order",
    noMatch: "No orders match",
    clearFilters: "Clear filters",
    view: "State",
    stateLoading: "Loading",
    stateEmpty: "Empty",
    stateFailed: "Failed",
    emptyTitle: "No orders yet",
    emptyText: "New orders from your shop will appear here automatically.",
    failedTitle: "Couldn't load orders",
    failedText: "New orders are still being saved.",
    tryAgain: "Try again",
    currency: "USD",
    rate: 1,
  },
});

const column = {
  display: "flex",
  flexDirection: "column",
  gap: "var(--space-8)",
} as const;

type Ware = "bowl" | "cup" | "plate";
type State = "pack" | "way" | "delivered";
type Country = "germany" | "canada" | "japan";

interface Order {
  readonly id: string;
  readonly customer: string;
  readonly country: Country;
  readonly ware: Ware;
  readonly pieces: number;
  readonly state: State;
  // A day in December.
  readonly day: number;
}

const prices: Readonly<Record<Ware, number>> = { bowl: 48, cup: 26, plate: 39 };
const shippingPrice = 9;

const sumOf = ({ ware, pieces }: Pick<Order, "ware" | "pieces">) =>
  prices[ware] * pieces + shippingPrice;

const at = (day: number, hour: number, minute = 0) =>
  new Date(2026, 11, day, hour, minute).getTime();

function useOrders(): readonly Order[] {
  const t = useTexts(texts);
  const rows = [
    ["germany", "bowl", 1, "pack", 18],
    ["canada", "cup", 6, "pack", 18],
    ["japan", "plate", 2, "pack", 17],
    ["germany", "cup", 24, "pack", 17],
    ["germany", "plate", 4, "way", 16],
    ["canada", "bowl", 2, "way", 14],
    ["japan", "cup", 4, "way", 14],
    ["canada", "plate", 1, "delivered", 11],
    ["germany", "bowl", 3, "delivered", 10],
    ["japan", "bowl", 1, "delivered", 9],
    ["germany", "cup", 2, "delivered", 7],
    ["canada", "plate", 6, "delivered", 4],
  ] as const;
  return rows.map(([country, ware, pieces, state, day], index) => ({
    id: String(2851 - index),
    customer: t.customers[index] ?? "",
    country,
    ware,
    pieces,
    state,
    day,
  }));
}

const tones: Readonly<Record<State, BadgeTone>> = {
  pack: "warning",
  way: "neutral",
  delivered: "success",
};

function useNames() {
  const t = useTexts(texts);
  const wares: Record<Ware, string> = {
    bowl: t.bowl,
    cup: t.cup,
    plate: t.plate,
  };
  const states: Record<State, string> = {
    pack: t.pack,
    way: t.way,
    delivered: t.delivered,
  };
  const countries: Record<Country, string> = {
    germany: t.germany,
    canada: t.canada,
    japan: t.japan,
  };
  return { wares, states, countries };
}

function useMoney() {
  const t = useTexts(texts);
  const locale = useUiLocale();
  return (amount: number) =>
    formatMoney(amount * t.rate, { currency: t.currency, locale, short: true });
}

interface OrderDetailProps {
  readonly order: Order;
}

function OrderDetail({ order }: OrderDetailProps) {
  const t = useTexts(texts);
  const { wares } = useNames();
  const money = useMoney();
  const { id, customer, country, ware, pieces, state, day } = order;
  const places = ["germany", "canada", "japan"];
  return (
    <div style={{ ...column, gap: "var(--space-12)" }}>
      <OrderSummary
        items={[
          {
            id,
            name: wares[ware],
            note: pieces === 1 ? t.onePiece : t.pieces(String(pieces)),
            amount: money(prices[ware] * pieces),
          },
        ]}
        parts={[[t.shipping, money(shippingPrice)]]}
        total={money(sumOf(order))}
      />
      <DescriptionList
        items={[
          [t.customer, customer],
          [t.address, t.addressOf[places.indexOf(country)]],
          [t.payment, t.paid],
        ]}
      />
      <section style={column}>
        <h3
          style={{
            margin: 0,
            color: "var(--color-text-strong)",
            fontSize: "var(--text-heading)",
            lineHeight: "var(--leading-heading)",
          }}
        >
          {t.history}
        </h3>
        <Timeline>
          {state === "delivered" && (
            <TimelineItem
              icon={CircleCheckBig}
              title={t.arrived}
              at={at(day + 4, 11, 20)}
            />
          )}
          {state !== "pack" && (
            <>
              <TimelineItem
                icon={Truck}
                title={t.handed}
                at={at(day + 1, 15, 45)}
              />
              <TimelineItem
                icon={PackageCheck}
                by={t.me}
                title={t.packed}
                at={at(day + 1, 10, 5)}
              />
            </>
          )}
          <TimelineItem
            icon={CreditCard}
            title={t.paymentIn}
            at={at(day, 9, 13)}
          />
          <TimelineItem
            icon={ShoppingBag}
            by={customer}
            title={t.placed}
            at={at(day, 9, 12)}
          />
        </Timeline>
      </section>
    </div>
  );
}

interface OrderDrawerProps {
  readonly order: Order | undefined;
  readonly onClose: () => void;
  readonly onShip: (id: string) => void;
}

function OrderDrawer({ order, onClose, onShip }: OrderDrawerProps) {
  const t = useTexts(texts);
  const { states } = useNames();
  const isPhone = useNarrow(600);
  // What was open last stays in the drawer while it closes.
  const [last, setLast] = useState(order);
  if (order !== undefined && order !== last) setLast(order);
  if (last === undefined) return null;
  return (
    <Drawer
      side={isPhone ? "bottom" : "right"}
      open={order !== undefined}
      onOpenChange={(open) => {
        if (!open) onClose();
      }}
    >
      <DrawerContent>
        <DrawerHeader>
          <DrawerTitle>{t.orderTitle(last.id)}</DrawerTitle>
          <span style={{ justifySelf: "start" }}>
            <Badge tone={tones[last.state]}>{states[last.state]}</Badge>
          </span>
          <DrawerClose />
        </DrawerHeader>
        <DrawerBody>
          <OrderDetail order={last} />
        </DrawerBody>
        {last.state === "pack" && (
          <DrawerFooter>
            <Button tone="primary" onClick={() => onShip(last.id)}>
              {t.ship}
            </Button>
          </DrawerFooter>
        )}
      </DrawerContent>
    </Drawer>
  );
}

interface NewOrderProps {
  readonly open: boolean;
  readonly onOpenChange: (open: boolean) => void;
  readonly onAdd: (order: Omit<Order, "id">) => void;
}

function NewOrder({ open, onOpenChange, onAdd }: NewOrderProps) {
  const t = useTexts(texts);
  const { wares } = useNames();
  const money = useMoney();
  const [customer, setCustomer] = useState("");
  const [ware, setWare] = useState<Ware>("bowl");
  const [pieces, setPieces] = useState(1);
  const [isMissing, setIsMissing] = useState(false);
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent size="small">
        <form
          noValidate
          style={{ display: "contents" }}
          onSubmit={(event) => {
            event.preventDefault();
            if (customer.trim() === "") {
              setIsMissing(true);
              return;
            }
            onAdd({
              customer: customer.trim(),
              country: "germany",
              ware,
              pieces,
              state: "pack",
              day: 18,
            });
            setCustomer("");
            setPieces(1);
          }}
        >
          <DialogHeader>
            <DialogTitle>{t.newOrder}</DialogTitle>
            <DialogCloseButton />
          </DialogHeader>
          <DialogBody style={{ display: "grid", gap: "var(--space-4)" }}>
            <Field invalid={isMissing}>
              <FieldLabel>{t.customer}</FieldLabel>
              <Input
                autoComplete="off"
                value={customer}
                onChange={(event) => {
                  setCustomer(event.target.value);
                  setIsMissing(false);
                }}
              />
              <FieldMessage error={isMissing ? t.nameMissing : undefined} />
            </Field>
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "minmax(0, 1fr) 128px",
                gap: "var(--space-8)",
                marginBottom: "var(--space-6)",
              }}
            >
              <Field>
                <FieldLabel>{t.article}</FieldLabel>
                <SimpleSelect
                  label={t.article}
                  options={[
                    { value: "bowl", label: t.bowl },
                    { value: "cup", label: t.cup },
                    { value: "plate", label: t.plate },
                  ]}
                  value={ware}
                  onValueChange={setWare}
                />
              </Field>
              <Field>
                <FieldLabel>{t.count}</FieldLabel>
                <NumberField
                  min={1}
                  max={99}
                  value={pieces}
                  onValueChange={(next) => setPieces(next ?? 1)}
                />
              </Field>
            </div>
            <OrderSummary
              items={[]}
              parts={[
                [wares[ware], money(prices[ware] * pieces)],
                [t.shipping, money(shippingPrice)],
              ]}
              total={money(sumOf({ ware, pieces }))}
            />
          </DialogBody>
          <DialogFooter>
            <Button type="submit" tone="primary">
              {t.add}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}

function useOrderColumns(
  onOpen?: (order: Order) => void,
): readonly DataTableColumn<Order>[] {
  const t = useTexts(texts);
  const { states } = useNames();
  const locale = useUiLocale();
  const money = useMoney();
  return [
    {
      id: "customer",
      header: t.customer,
      primary: true,
      size: 192,
      cell: (order) => (
        <Button
          tone="plain"
          size="compact"
          style={{
            flex: "0 1 auto",
            height: "auto",
            minHeight: 28,
            maxWidth: "calc(100% + var(--space-7) * 2 + 2px)",
            paddingBlock: 4,
            marginInline: "calc(var(--space-7) * -1 - 1px)",
            lineHeight: "var(--leading-label)",
            textAlign: "start",
          }}
          onClick={() => onOpen?.(order)}
        >
          <span style={{ whiteSpace: "normal" }}>{order.customer}</span>
        </Button>
      ),
    },
    { id: "id", header: t.number, size: 96 },
    {
      id: "state",
      header: t.state,
      accessorFn: ({ state }) => states[state],
      cell: ({ state }) => <Badge tone={tones[state]}>{states[state]}</Badge>,
      size: 116,
    },
    {
      id: "day",
      header: t.date,
      cell: ({ day }) => formatDate(at(day, 12), locale, { month: "short" }),
      size: 104,
    },
    {
      id: "total",
      header: t.total,
      numeric: true,
      accessorFn: sumOf,
      cell: (order) => money(sumOf(order)),
      size: 92,
    },
  ];
}

const everyCountry = ["germany", "canada", "japan"] as const;

function OrderList() {
  const t = useTexts(texts);
  const { countries } = useNames();
  const toast = useToast();
  const isPhone = useNarrow(600);
  const first = useOrders();
  const [added, setAdded] = useState<readonly Order[]>([]);
  const [shipped, setShipped] = useState<readonly string[]>([]);
  const [state, setState] = useState<State | "all">("all");
  const [wanted, setWanted] = useState<readonly Country[]>([]);
  const [query, setQuery] = useState("");
  const [openId, setOpenId] = useState<string>();
  const [isAdding, setIsAdding] = useState(false);

  const orders = [...added, ...first].map((order) =>
    shipped.includes(order.id) ? { ...order, state: "way" as const } : order,
  );
  const inCountry = orders.filter(
    ({ country }) => wanted.length === 0 || wanted.includes(country),
  );
  const shown = inCountry.filter(
    (order) => state === "all" || order.state === state,
  );
  const countOf = (wantedState: State) =>
    inCountry.filter((order) => order.state === wantedState).length;
  const columns = useOrderColumns(({ id }) => setOpenId(id));
  const ship = (ids: readonly string[]) => {
    const waiting = orders
      .filter((order) => ids.includes(order.id) && order.state === "pack")
      .map(({ id }) => id);
    if (waiting.length === 0) return;
    setShipped([...shipped, ...waiting]);
    toast.add({
      description: t.shippedToast(String(waiting.length)),
      actionProps: {
        children: t.undo,
        onClick: () =>
          setShipped((now) => now.filter((id) => !waiting.includes(id))),
      },
    });
  };
  return (
    <div style={{ height: 760 }}>
      <Page>
        <ScrollArea style={{ flex: 1 }}>
          <main
            style={{
              ...column,
              // The scroll bar has its own 16 px at the end.
              padding: "var(--space-12) 0 var(--space-12) var(--space-8)",
            }}
          >
            <div
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                flexWrap: "wrap",
                gap: "var(--space-4) var(--space-8)",
              }}
            >
              <h2
                style={{
                  margin: 0,
                  color: "var(--color-text-strong)",
                  fontSize: "var(--text-page)",
                  lineHeight: "var(--leading-page)",
                }}
              >
                {t.title}
              </h2>
              <Button
                tone="primary"
                leading={<Icon icon={Plus} />}
                onClick={() => setIsAdding(true)}
              >
                {t.newOrder}
              </Button>
            </div>
            <SegmentedControl
              label={t.state}
              widths="own"
              options={[
                {
                  value: "all",
                  label: t.all,
                  count: isPhone ? undefined : inCountry.length,
                },
                {
                  value: "pack",
                  label: t.pack,
                  count: isPhone ? undefined : countOf("pack"),
                },
                {
                  value: "way",
                  label: t.way,
                  count: isPhone ? undefined : countOf("way"),
                },
                {
                  value: "delivered",
                  label: t.delivered,
                  count: isPhone ? undefined : countOf("delivered"),
                },
              ]}
              value={state}
              onValueChange={setState}
              fill={isPhone}
              style={{ alignSelf: isPhone ? "stretch" : "start" }}
            />
            <Card>
              {wanted.length > 0 && (
                <div
                  style={{
                    display: "flex",
                    flexWrap: "wrap",
                    gap: "var(--group-gap)",
                  }}
                >
                  {wanted.map((country) => (
                    <Chip
                      key={country}
                      onRemove={() =>
                        setWanted(wanted.filter((each) => each !== country))
                      }
                    >
                      {countries[country]}
                    </Chip>
                  ))}
                </div>
              )}
              <DataTable
                columns={columns}
                data={shown}
                searchable
                selectable
                pageSize={8}
                query={query}
                onQueryChange={setQuery}
                toolbar={
                  <Menu>
                    <MenuTrigger
                      render={
                        isPhone ? (
                          <IconButton label={t.country} tone="ghost">
                            <Icon icon={Globe2} />
                          </IconButton>
                        ) : (
                          <Button tone="ghost" leading={<Icon icon={Globe2} />}>
                            {t.country}
                          </Button>
                        )
                      }
                    />
                    <MenuContent align="start">
                      {everyCountry.map((country) => (
                        <MenuCheckboxItem
                          key={country}
                          closeOnClick={false}
                          checked={wanted.includes(country)}
                          onCheckedChange={(isWanted) =>
                            setWanted(
                              everyCountry.filter((each) =>
                                each === country
                                  ? isWanted
                                  : wanted.includes(each),
                              ),
                            )
                          }
                        >
                          {countries[country]}
                        </MenuCheckboxItem>
                      ))}
                    </MenuContent>
                  </Menu>
                }
                actions={(selected, clear) => (
                  <Button
                    tone="plain"
                    onClick={() => {
                      ship(selected);
                      clear();
                    }}
                  >
                    {isPhone ? t.shipShort : t.ship}
                  </Button>
                )}
                empty={
                  <EmptyState
                    icon={SearchX}
                    title={t.noMatch}
                    actions={
                      <Button
                        tone="secondary"
                        onClick={() => {
                          setQuery("");
                          setWanted([]);
                          setState("all");
                        }}
                      >
                        {t.clearFilters}
                      </Button>
                    }
                  />
                }
              />
            </Card>
          </main>
        </ScrollArea>
      </Page>
      <OrderDrawer
        order={orders.find(({ id }) => id === openId)}
        onClose={() => setOpenId(undefined)}
        onShip={(id) => ship([id])}
      />
      <NewOrder
        open={isAdding}
        onOpenChange={setIsAdding}
        onAdd={(order) => {
          setAdded([{ ...order, id: String(2852 + added.length) }, ...added]);
          setState("all");
          setIsAdding(false);
        }}
      />
    </div>
  );
}

function Orders() {
  return (
    <ToastProvider>
      <OrderList />
    </ToastProvider>
  );
}

function BeforeTheOrders() {
  const t = useTexts(texts);
  const orders = useOrders();
  const columns = useOrderColumns();
  const [state, setState] = useState("loading");
  useEffect(() => {
    if (state !== "retrying") return undefined;
    const timer = window.setTimeout(() => setState("ready"), 1600);
    return () => window.clearTimeout(timer);
  }, [state]);
  const isLoading = state === "loading" || state === "retrying";
  return (
    <div style={{ ...column, alignItems: "center", width: "100%" }}>
      <SegmentedControl
        label={t.view}
        options={[
          { value: "loading", label: t.stateLoading },
          { value: "empty", label: t.stateEmpty },
          { value: "failed", label: t.stateFailed },
        ]}
        value={isLoading ? "loading" : state}
        onValueChange={setState}
      />
      <Card style={{ justifyContent: "center", width: "100%", minHeight: 264 }}>
        <ContentTransition
          value={isLoading || state === "ready" ? "orders" : state}
        >
          {state === "failed" ? (
            <ErrorBanner
              title={t.failedTitle}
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
              {t.failedText}
            </ErrorBanner>
          ) : state === "empty" ? (
            <EmptyState
              icon={ShoppingBag}
              title={t.emptyTitle}
              description={t.emptyText}
              actions={
                <Button tone="primary" onClick={() => setState("retrying")}>
                  {t.newOrder}
                </Button>
              }
            />
          ) : (
            <DataTable
              columns={columns}
              data={orders}
              pageSize={4}
              loading={isLoading}
            />
          )}
        </ContentTransition>
      </Card>
    </div>
  );
}

export default function OrdersDemo() {
  const t = useTexts(texts);
  return (
    <Examples>
      <Example title={t.exampleOrders} flush of={Orders} />
      <Example title={t.exampleStates} ground="desk" of={BeforeTheOrders} />
    </Examples>
  );
}
