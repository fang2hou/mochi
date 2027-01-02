var e={texts:{exampleOrders:`含篩選與明細的訂單列表`,exampleStates:`載入中、空白與失敗狀態`,title:`訂單`,newOrder:`新增訂單`,state:`狀態`,all:`全部`,pack:`待包裝`,way:`配送中`,delivered:`已送達`,customer:`顧客`,number:`訂單編號`,country:`國家`,date:`日期`,total:`總計`,customers:[`莉娜·費雪`,`諾亞·特倫布萊`,`森愛子`,`植物園書店與咖啡館`,`湯姆·貝克`,`克萊兒·杜布瓦`,`佐藤陽翔`,`艾瑪·威爾森`,`保羅·諾伊曼`,`田中結衣`,`約納斯·韋伯`,`米婭·羅伊`],germany:`德國`,canada:`加拿大`,japan:`日本`,bowl:`青釉碗`,cup:`粗陶杯`,plate:`大平盤`,pieces:e=>`${e} 件`,onePiece:`1 件`,ship:`標為已出貨`,shipShort:`已出貨`,shippedToast:e=>`已將 ${e} 筆標為已出貨`,undo:`復原`,orderTitle:e=>`訂單 ${e}`,shipping:`運費`,address:`收件地址`,addressOf:[`Lindenstraße 14, 50674 Köln`,`220 Rue Fleury Ouest, Montréal`,`神戶市中央區北野町 2-8-5`],payment:`付款方式`,paid:`已刷卡付款`,history:`歷史紀錄`,placed:`送出了訂單`,paymentIn:`已收到款項`,packed:`完成了包裝`,handed:`已交付物流商`,arrived:`已送達`,me:`陳語婷`,article:`商品`,count:`件數`,nameMissing:`請輸入顧客名稱`,add:`建立訂單`,noMatch:`沒有符合條件的訂單`,clearFilters:`清除篩選`,view:`頁面狀態`,stateLoading:`載入中`,stateEmpty:`空白`,stateFailed:`失敗`,emptyTitle:`還沒有訂單`,emptyText:`商店收到的訂單會自動顯示在這裡。`,failedTitle:`無法載入訂單`,failedText:`新訂單仍會正常儲存。`,tryAgain:`重試`,currency:`TWD`,rate:30},code:{orders:`import {
  CircleCheckBig,
  CreditCard,
  Globe2,
  PackageCheck,
  Plus,
  SearchX,
  ShoppingBag,
  Truck,
} from "lucide-react";
import { useState } from "react";
import { Badge, type BadgeTone } from "./ui/badge";
import { Button, IconButton } from "./ui/button";
import { Card } from "./ui/card";
import { Chip } from "./ui/chip";
import { DataTable, type DataTableColumn } from "./ui/data-table";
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
import { Field, FieldLabel, FieldMessage } from "./ui/field";
import { Icon } from "./ui/icon";
import { Input } from "./ui/input";
import { Menu, MenuCheckboxItem, MenuContent, MenuTrigger } from "./ui/menu";
import { DescriptionList } from "./ui/metadata";
import { formatMoney } from "./ui/money-format";
import { NumberField } from "./ui/number-field";
import { OrderSummary } from "./ui/order-summary";
import { Page } from "./ui/page";
import { ScrollArea } from "./ui/scroll-area";
import { SegmentedControl } from "./ui/segmented-control";
import { Select } from "./ui/select";
import { formatDate } from "./ui/time-format";
import { Timeline, TimelineItem } from "./ui/timeline";
import { ToastProvider, useToast } from "./ui/toast";
import { useUiLocale } from "./ui/ui-text";
import { useNarrow } from "./ui/use-narrow";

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
    customer:
      [
        "莉娜·費雪",
        "諾亞·特倫布萊",
        "森愛子",
        "植物園書店與咖啡館",
        "湯姆·貝克",
        "克萊兒·杜布瓦",
        "佐藤陽翔",
        "艾瑪·威爾森",
        "保羅·諾伊曼",
        "田中結衣",
        "約納斯·韋伯",
        "米婭·羅伊",
      ][index] ?? "",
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
  const wares: Record<Ware, string> = {
    bowl: "青釉碗",
    cup: "粗陶杯",
    plate: "大平盤",
  };
  const states: Record<State, string> = {
    pack: "待包裝",
    way: "配送中",
    delivered: "已送達",
  };
  const countries: Record<Country, string> = {
    germany: "德國",
    canada: "加拿大",
    japan: "日本",
  };
  return { wares, states, countries };
}

function useMoney() {
  const locale = useUiLocale();
  return (amount: number) =>
    formatMoney(amount * 30, { currency: "TWD", locale, short: true });
}

interface OrderDetailProps {
  readonly order: Order;
}

function OrderDetail({ order }: OrderDetailProps) {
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
            note: pieces === 1 ? "1 件" : \`\${String(pieces)} 件\`,
            amount: money(prices[ware] * pieces),
          },
        ]}
        parts={[["運費", money(shippingPrice)]]}
        total={money(sumOf(order))}
      />
      <DescriptionList
        items={[
          ["顧客", customer],
          [
            "收件地址",
            [
              "Lindenstraße 14, 50674 Köln",
              "220 Rue Fleury Ouest, Montréal",
              "神戶市中央區北野町 2-8-5",
            ][places.indexOf(country)],
          ],
          ["付款方式", "已刷卡付款"],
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
          歷史紀錄
        </h3>
        <Timeline>
          {state === "delivered" && (
            <TimelineItem
              icon={CircleCheckBig}
              title="已送達"
              at={at(day + 4, 11, 20)}
            />
          )}
          {state !== "pack" && (
            <>
              <TimelineItem
                icon={Truck}
                title="已交付物流商"
                at={at(day + 1, 15, 45)}
              />
              <TimelineItem
                icon={PackageCheck}
                by="陳語婷"
                title="完成了包裝"
                at={at(day + 1, 10, 5)}
              />
            </>
          )}
          <TimelineItem
            icon={CreditCard}
            title="已收到款項"
            at={at(day, 9, 13)}
          />
          <TimelineItem
            icon={ShoppingBag}
            by={customer}
            title="送出了訂單"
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
          <DrawerTitle>{\`訂單 \${last.id}\`}</DrawerTitle>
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
              標為已出貨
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
            <DialogTitle>新增訂單</DialogTitle>
            <DialogCloseButton />
          </DialogHeader>
          <DialogBody style={{ display: "grid", gap: "var(--space-4)" }}>
            <Field invalid={isMissing}>
              <FieldLabel>顧客</FieldLabel>
              <Input
                autoComplete="off"
                value={customer}
                onChange={(event) => {
                  setCustomer(event.target.value);
                  setIsMissing(false);
                }}
              />
              <FieldMessage error={isMissing ? "請輸入顧客名稱" : undefined} />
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
                <FieldLabel>商品</FieldLabel>
                <Select
                  label="商品"
                  options={[
                    { value: "bowl", label: "青釉碗" },
                    { value: "cup", label: "粗陶杯" },
                    { value: "plate", label: "大平盤" },
                  ]}
                  value={ware}
                  onValueChange={setWare}
                />
              </Field>
              <Field>
                <FieldLabel>件數</FieldLabel>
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
                ["運費", money(shippingPrice)],
              ]}
              total={money(sumOf({ ware, pieces }))}
            />
          </DialogBody>
          <DialogFooter>
            <Button type="submit" tone="primary">
              建立訂單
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
  const { states } = useNames();
  const locale = useUiLocale();
  const money = useMoney();
  return [
    {
      id: "customer",
      header: "顧客",
      primary: true,
      size: 176,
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
    { id: "id", header: "訂單編號", size: 96 },
    {
      id: "state",
      header: "狀態",
      accessorFn: ({ state }) => states[state],
      cell: ({ state }) => <Badge tone={tones[state]}>{states[state]}</Badge>,
      size: 132,
    },
    {
      id: "day",
      header: "日期",
      cell: ({ day }) => formatDate(at(day, 12), locale, { month: "short" }),
      size: 104,
    },
    {
      id: "total",
      header: "總計",
      numeric: true,
      accessorFn: sumOf,
      cell: (order) => money(sumOf(order)),
      size: 92,
    },
  ];
}

const everyCountry = ["germany", "canada", "japan"] as const;

function OrderList() {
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
      description: \`已將 \${String(waiting.length)} 筆標為已出貨\`,
      actionProps: {
        children: "復原",
        onClick: () =>
          setShipped((now) => now.filter((id) => !waiting.includes(id))),
      },
    });
  };
  return (
    <div style={{ height: "100dvh" }}>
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
                訂單
              </h2>
              <Button
                tone="primary"
                leading={<Icon icon={Plus} />}
                onClick={() => setIsAdding(true)}
              >
                新增訂單
              </Button>
            </div>
            <SegmentedControl
              label="狀態"
              widths="own"
              options={[
                {
                  value: "all",
                  label: "全部",
                  count: isPhone ? undefined : inCountry.length,
                },
                {
                  value: "pack",
                  label: "待包裝",
                  count: isPhone ? undefined : countOf("pack"),
                },
                {
                  value: "way",
                  label: "配送中",
                  count: isPhone ? undefined : countOf("way"),
                },
                {
                  value: "delivered",
                  label: "已送達",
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
                          <IconButton label="國家" tone="ghost">
                            <Icon icon={Globe2} />
                          </IconButton>
                        ) : (
                          <Button tone="ghost" leading={<Icon icon={Globe2} />}>
                            國家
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
                    {isPhone ? "已出貨" : "標為已出貨"}
                  </Button>
                )}
                empty={
                  <EmptyState
                    icon={SearchX}
                    title="沒有符合條件的訂單"
                    actions={
                      <Button
                        tone="secondary"
                        onClick={() => {
                          setQuery("");
                          setWanted([]);
                          setState("all");
                        }}
                      >
                        清除篩選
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

export function Orders() {
  return (
    <ToastProvider>
      <OrderList />
    </ToastProvider>
  );
}`,"before-the-orders":`import { ShoppingBag } from "lucide-react";
import { useEffect, useState } from "react";
import { Badge, type BadgeTone } from "./ui/badge";
import { Button } from "./ui/button";
import { Card } from "./ui/card";
import { ContentTransition } from "./ui/content-transition";
import { DataTable, type DataTableColumn } from "./ui/data-table";
import { EmptyState } from "./ui/empty-state";
import { ErrorBanner } from "./ui/notice";
import { formatMoney } from "./ui/money-format";
import { SegmentedControl } from "./ui/segmented-control";
import { formatDate } from "./ui/time-format";
import { useUiLocale } from "./ui/ui-text";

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
    customer:
      [
        "莉娜·費雪",
        "諾亞·特倫布萊",
        "森愛子",
        "植物園書店與咖啡館",
        "湯姆·貝克",
        "克萊兒·杜布瓦",
        "佐藤陽翔",
        "艾瑪·威爾森",
        "保羅·諾伊曼",
        "田中結衣",
        "約納斯·韋伯",
        "米婭·羅伊",
      ][index] ?? "",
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
  const wares: Record<Ware, string> = {
    bowl: "青釉碗",
    cup: "粗陶杯",
    plate: "大平盤",
  };
  const states: Record<State, string> = {
    pack: "待包裝",
    way: "配送中",
    delivered: "已送達",
  };
  const countries: Record<Country, string> = {
    germany: "德國",
    canada: "加拿大",
    japan: "日本",
  };
  return { wares, states, countries };
}

function useMoney() {
  const locale = useUiLocale();
  return (amount: number) =>
    formatMoney(amount * 30, { currency: "TWD", locale, short: true });
}

function useOrderColumns(
  onOpen?: (order: Order) => void,
): readonly DataTableColumn<Order>[] {
  const { states } = useNames();
  const locale = useUiLocale();
  const money = useMoney();
  return [
    {
      id: "customer",
      header: "顧客",
      primary: true,
      size: 176,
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
    { id: "id", header: "訂單編號", size: 96 },
    {
      id: "state",
      header: "狀態",
      accessorFn: ({ state }) => states[state],
      cell: ({ state }) => <Badge tone={tones[state]}>{states[state]}</Badge>,
      size: 132,
    },
    {
      id: "day",
      header: "日期",
      cell: ({ day }) => formatDate(at(day, 12), locale, { month: "short" }),
      size: 104,
    },
    {
      id: "total",
      header: "總計",
      numeric: true,
      accessorFn: sumOf,
      cell: (order) => money(sumOf(order)),
      size: 92,
    },
  ];
}

export function BeforeTheOrders() {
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
        label="頁面狀態"
        options={[
          { value: "loading", label: "載入中" },
          { value: "empty", label: "空白" },
          { value: "failed", label: "失敗" },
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
              title="無法載入訂單"
              actions={
                <Button
                  tone="danger"
                  size="compact"
                  onClick={() => setState("retrying")}
                >
                  重試
                </Button>
              }
            >
              新訂單仍會正常儲存。
            </ErrorBanner>
          ) : state === "empty" ? (
            <EmptyState
              icon={ShoppingBag}
              title="還沒有訂單"
              description="商店收到的訂單會自動顯示在這裡。"
              actions={
                <Button tone="primary" onClick={() => setState("retrying")}>
                  新增訂單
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
}`}};export{e as default};