var e={texts:{exampleOrders:`필터와 상세 보기가 있는 주문 목록`,exampleStates:`불러오는 중, 빈 상태, 실패`,title:`주문`,newOrder:`새 주문`,state:`상태`,all:`전체`,pack:`포장 대기`,way:`배송 중`,delivered:`배송 완료`,customer:`고객`,number:`주문 번호`,country:`국가`,date:`날짜`,total:`합계`,customers:[`레나 피셔`,`노아 트랑블레`,`모리 아이코`,`식물원 서점과 카페`,`톰 베커`,`클레어 뒤부아`,`사토 하루토`,`엠마 윌슨`,`파울 노이만`,`다나카 유이`,`요나스 베버`,`미아 로이`],germany:`독일`,canada:`캐나다`,japan:`일본`,bowl:`푸른 사발`,cup:`돌결 컵`,plate:`넓은 접시`,pieces:e=>`${e}개`,onePiece:`1개`,ship:`발송 완료 처리`,shipShort:`발송 완료`,shippedToast:e=>`${e}건을 발송 완료로 표시했습니다`,undo:`실행 취소`,orderTitle:e=>`주문 ${e}`,shipping:`배송비`,address:`배송지 주소`,addressOf:[`Lindenstraße 14, 50674 Köln`,`220 Rue Fleury Ouest, Montréal`,`고베시 주오구 기타노초 2-8-5`],payment:`결제`,paid:`카드 결제 완료`,history:`이력`,placed:`님이 주문함`,paymentIn:`결제 확인`,packed:`님이 포장함`,handed:`택배사에 전달`,arrived:`배송 완료`,me:`박지연`,article:`상품`,count:`수량`,nameMissing:`이름을 입력해 주세요`,add:`주문 추가`,noMatch:`일치하는 주문이 없습니다`,clearFilters:`필터 초기화`,view:`화면 상태`,stateLoading:`불러오는 중`,stateEmpty:`빈 상태`,stateFailed:`실패`,emptyTitle:`아직 주문이 없습니다`,emptyText:`상점에 들어온 주문이 이곳에 자동으로 표시됩니다.`,failedTitle:`주문을 불러오지 못했습니다`,failedText:`새 주문은 계속 정상적으로 저장됩니다.`,tryAgain:`다시 시도`,currency:`KRW`,rate:1e3},code:{orders:`import {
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
        "레나 피셔",
        "노아 트랑블레",
        "모리 아이코",
        "식물원 서점과 카페",
        "톰 베커",
        "클레어 뒤부아",
        "사토 하루토",
        "엠마 윌슨",
        "파울 노이만",
        "다나카 유이",
        "요나스 베버",
        "미아 로이",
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
    bowl: "푸른 사발",
    cup: "돌결 컵",
    plate: "넓은 접시",
  };
  const states: Record<State, string> = {
    pack: "포장 대기",
    way: "배송 중",
    delivered: "배송 완료",
  };
  const countries: Record<Country, string> = {
    germany: "독일",
    canada: "캐나다",
    japan: "일본",
  };
  return { wares, states, countries };
}

function useMoney() {
  const locale = useUiLocale();
  return (amount: number) =>
    formatMoney(amount * 1000, { currency: "KRW", locale, short: true });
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
            note: pieces === 1 ? "1개" : \`\${String(pieces)}개\`,
            amount: money(prices[ware] * pieces),
          },
        ]}
        parts={[["배송비", money(shippingPrice)]]}
        total={money(sumOf(order))}
      />
      <DescriptionList
        items={[
          ["고객", customer],
          [
            "배송지 주소",
            [
              "Lindenstraße 14, 50674 Köln",
              "220 Rue Fleury Ouest, Montréal",
              "고베시 주오구 기타노초 2-8-5",
            ][places.indexOf(country)],
          ],
          ["결제", "카드 결제 완료"],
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
          이력
        </h3>
        <Timeline>
          {state === "delivered" && (
            <TimelineItem
              icon={CircleCheckBig}
              title="배송 완료"
              at={at(day + 4, 11, 20)}
            />
          )}
          {state !== "pack" && (
            <>
              <TimelineItem
                icon={Truck}
                title="택배사에 전달"
                at={at(day + 1, 15, 45)}
              />
              <TimelineItem
                icon={PackageCheck}
                by="박지연"
                title="님이 포장함"
                at={at(day + 1, 10, 5)}
              />
            </>
          )}
          <TimelineItem
            icon={CreditCard}
            title="결제 확인"
            at={at(day, 9, 13)}
          />
          <TimelineItem
            icon={ShoppingBag}
            by={customer}
            title="님이 주문함"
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
          <DrawerTitle>{\`주문 \${last.id}\`}</DrawerTitle>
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
              발송 완료 처리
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
            <DialogTitle>새 주문</DialogTitle>
            <DialogCloseButton />
          </DialogHeader>
          <DialogBody style={{ display: "grid", gap: "var(--space-4)" }}>
            <Field invalid={isMissing}>
              <FieldLabel>고객</FieldLabel>
              <Input
                autoComplete="off"
                value={customer}
                onChange={(event) => {
                  setCustomer(event.target.value);
                  setIsMissing(false);
                }}
              />
              <FieldMessage
                error={isMissing ? "이름을 입력해 주세요" : undefined}
              />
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
                <FieldLabel>상품</FieldLabel>
                <Select
                  label="상품"
                  options={[
                    { value: "bowl", label: "푸른 사발" },
                    { value: "cup", label: "돌결 컵" },
                    { value: "plate", label: "넓은 접시" },
                  ]}
                  value={ware}
                  onValueChange={setWare}
                />
              </Field>
              <Field>
                <FieldLabel>수량</FieldLabel>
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
                ["배송비", money(shippingPrice)],
              ]}
              total={money(sumOf({ ware, pieces }))}
            />
          </DialogBody>
          <DialogFooter>
            <Button type="submit" tone="primary">
              주문 추가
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
      header: "고객",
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
    { id: "id", header: "주문 번호", size: 96 },
    {
      id: "state",
      header: "상태",
      accessorFn: ({ state }) => states[state],
      cell: ({ state }) => <Badge tone={tones[state]}>{states[state]}</Badge>,
      size: 132,
    },
    {
      id: "day",
      header: "날짜",
      cell: ({ day }) => formatDate(at(day, 12), locale, { month: "short" }),
      size: 104,
    },
    {
      id: "total",
      header: "합계",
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
      description: \`\${String(waiting.length)}건을 발송 완료로 표시했습니다\`,
      actionProps: {
        children: "실행 취소",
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
                주문
              </h2>
              <Button
                tone="primary"
                leading={<Icon icon={Plus} />}
                onClick={() => setIsAdding(true)}
              >
                새 주문
              </Button>
            </div>
            <SegmentedControl
              label="상태"
              widths="own"
              options={[
                {
                  value: "all",
                  label: "전체",
                  count: isPhone ? undefined : inCountry.length,
                },
                {
                  value: "pack",
                  label: "포장 대기",
                  count: isPhone ? undefined : countOf("pack"),
                },
                {
                  value: "way",
                  label: "배송 중",
                  count: isPhone ? undefined : countOf("way"),
                },
                {
                  value: "delivered",
                  label: "배송 완료",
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
                          <IconButton label="국가" tone="ghost">
                            <Icon icon={Globe2} />
                          </IconButton>
                        ) : (
                          <Button tone="ghost" leading={<Icon icon={Globe2} />}>
                            국가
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
                    {isPhone ? "발송 완료" : "발송 완료 처리"}
                  </Button>
                )}
                empty={
                  <EmptyState
                    icon={SearchX}
                    title="일치하는 주문이 없습니다"
                    actions={
                      <Button
                        tone="secondary"
                        onClick={() => {
                          setQuery("");
                          setWanted([]);
                          setState("all");
                        }}
                      >
                        필터 초기화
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
        "레나 피셔",
        "노아 트랑블레",
        "모리 아이코",
        "식물원 서점과 카페",
        "톰 베커",
        "클레어 뒤부아",
        "사토 하루토",
        "엠마 윌슨",
        "파울 노이만",
        "다나카 유이",
        "요나스 베버",
        "미아 로이",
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
    bowl: "푸른 사발",
    cup: "돌결 컵",
    plate: "넓은 접시",
  };
  const states: Record<State, string> = {
    pack: "포장 대기",
    way: "배송 중",
    delivered: "배송 완료",
  };
  const countries: Record<Country, string> = {
    germany: "독일",
    canada: "캐나다",
    japan: "일본",
  };
  return { wares, states, countries };
}

function useMoney() {
  const locale = useUiLocale();
  return (amount: number) =>
    formatMoney(amount * 1000, { currency: "KRW", locale, short: true });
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
      header: "고객",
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
    { id: "id", header: "주문 번호", size: 96 },
    {
      id: "state",
      header: "상태",
      accessorFn: ({ state }) => states[state],
      cell: ({ state }) => <Badge tone={tones[state]}>{states[state]}</Badge>,
      size: 132,
    },
    {
      id: "day",
      header: "날짜",
      cell: ({ day }) => formatDate(at(day, 12), locale, { month: "short" }),
      size: 104,
    },
    {
      id: "total",
      header: "합계",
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
        label="화면 상태"
        options={[
          { value: "loading", label: "불러오는 중" },
          { value: "empty", label: "빈 상태" },
          { value: "failed", label: "실패" },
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
              title="주문을 불러오지 못했습니다"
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
              새 주문은 계속 정상적으로 저장됩니다.
            </ErrorBanner>
          ) : state === "empty" ? (
            <EmptyState
              icon={ShoppingBag}
              title="아직 주문이 없습니다"
              description="상점에 들어온 주문이 이곳에 자동으로 표시됩니다."
              actions={
                <Button tone="primary" onClick={() => setState("retrying")}>
                  새 주문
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