import { Landmark, ShoppingBag, Trash2 } from "lucide-react";
import { type ReactNode, useEffect, useRef, useState } from "react";
import { Badge } from "../../registry/ui/badge";
import { Button, IconButton } from "../../registry/ui/button";
import { Card, CardHeader, CardTitle } from "../../registry/ui/card";
import { Collapsible, CollapsiblePanel } from "../../registry/ui/collapsible";
import { ContentTransition } from "../../registry/ui/content-transition";
import { CopyButton } from "../../registry/ui/copy-button";
import { EmptyState } from "../../registry/ui/empty-state";
import { FeedbackButton, useFeedback } from "../../registry/ui/feedback";
import { Fieldset, FieldsetLegend } from "../../registry/ui/field";
import { FormControlLabel } from "../../registry/ui/form-control-label";
import { Icon } from "../../registry/ui/icon";
import { List, ListItem, listLeaveMs } from "../../registry/ui/list";
import { DescriptionList } from "../../registry/ui/metadata";
import { formatMoney } from "../../registry/ui/money-format";
import { Notice } from "../../registry/ui/notice";
import { NumberField } from "../../registry/ui/number-field";
import { OrderSummary } from "../../registry/ui/order-summary";
import { Page, PageBody, PageColumn } from "../../registry/ui/page";
import { PageHeader, PageTitle } from "../../registry/ui/page-header";
import {
  emptyCard,
  type PaymentCardDetails,
  PaymentCardFields,
} from "../../registry/ui/payment-card-fields";
import {
  PaymentMethod,
  PaymentMethodList,
} from "../../registry/ui/payment-method";
import { expiryProblem, numberProblem } from "../../registry/ui/payment-number";
import { Price } from "../../registry/ui/price";
import { Radio, RadioGroup } from "../../registry/ui/radio-group";
import { ScrollArea } from "../../registry/ui/scroll-area";
import { SegmentedControl } from "../../registry/ui/segmented-control";
import { StateSign } from "../../registry/ui/state-sign";
import { StepTrack } from "../../registry/ui/step-track";
import { ToastProvider, useToast } from "../../registry/ui/toast";
import { useUiLocale } from "../../registry/ui/ui-text";
import {
  type DemoMeta,
  defineTexts,
  Example,
  Examples,
  useTexts,
} from "../src/demo";

export const meta: DemoMeta = {
  title: { ja: "購入手続き", zh: "结算", en: "Checkout" },
  group: "screens",
  topic: "shop",
};

export const texts = defineTexts({
  ja: {
    exampleCheckout: "カートから注文完了まで",
    exampleStates: "空、変更あり、決済不可",
    title: "購入手続き",
    steps: "購入手続きのステップ",
    basket: "カート",
    delivery: "配送",
    payment: "お支払い",
    declined: "決済不可",
    shirt: "オックスシャツ",
    beanie: "リブニット帽",
    socks: "コットン靴下",
    shirtNote: "セージ、サイズ M",
    beanieNote: "ワンサイズ",
    socksNote: "サイズ M",
    quantity: (name: string) => `${name}の数量`,
    remove: (name: string) => `${name}を削除`,
    removed: (name: string) => `${name}を削除しました`,
    undo: "元に戻す",
    soldOut: "売り切れ",
    items: (count: number) => `${count}点`,
    free: "無料",
    next: "次へ進む",
    pay: (amount: string) => `${amount}を支払う`,
    emptyBasket: "カートは空です",
    shop: "商品を見る",
    deliverTo: "お届け先",
    home: "自宅",
    homeAddress: "〒153-0042 東京都目黒区青葉台2丁目14番8号 コート青葉502",
    office: "オフィス",
    officeAddress: "〒150-0002 東京都渋谷区渋谷3丁目21番10号 南平台ビル3F",
    pickup: "店舗で受け取る",
    pickupAddress: "渋谷店（神南1丁目12番4号）",
    pickupReady: "1月2日(土)より受け取り可能",
    arrives: "お届け予定日",
    standardDay: "1月6日(水)",
    expressDay: "1月2日(土)",
    saved: "下4桁 4242 のカード",
    savedNote: "有効期限 2029年8月",
    otherCard: "別のカード",
    bank: "銀行振込",
    bankNote: "ご入金確認後に発送します",
    numberError: "カード番号を確認してください",
    nameError: "カード名義を入力してください",
    expiryError: "有効期限を確認してください",
    codeError: "セキュリティコードを入力してください",
    declinedTitle: "カードで決済できませんでした",
    declinedText:
      "請求は発生していません。別のカードをお試しいただくか、銀行振込をご利用ください。",
    thanks: "ご注文ありがとうございます",
    ordered: "注文",
    packed: "梱包",
    arrived: "受け取り",
    order: "ご注文",
    sentTo: "お届け先",
    paidWith: "お支払い方法",
    track: "ご注文の状況",
    again: "買い物を続ける",
    state: "状態",
    stateEmpty: "空",
    stateChanged: "変更あり",
    stateDeclined: "決済不可",
    currency: "JPY",
    prices: [6800, 3200, 1200],
    before: 3800,
    express: 500,
  },
  zh: {
    exampleCheckout: "从购物车到订单确认",
    exampleStates: "为空、有变动与已拒绝",
    title: "结算",
    steps: "结算步骤",
    basket: "购物车",
    delivery: "配送",
    payment: "支付",
    declined: "已拒绝",
    shirt: "牛津纺衬衫",
    beanie: "罗纹针织帽",
    socks: "日常短袜",
    shirtNote: "灰绿，尺码 M",
    beanieNote: "均码",
    socksNote: "尺码 M",
    quantity: (name: string) => `${name} 的数量`,
    remove: (name: string) => `移除 ${name}`,
    removed: (name: string) => `已移除 ${name}`,
    undo: "撤销",
    soldOut: "已售罄",
    items: (count: number) => `${count} 件商品`,
    free: "免费",
    next: "继续",
    pay: (amount: string) => `支付 ${amount}`,
    emptyBasket: "购物车是空的",
    shop: "浏览服饰",
    deliverTo: "收货地址",
    home: "住宅",
    homeAddress: "上海市徐汇区清溪路 48 号 502 室，200031",
    office: "公司",
    officeAddress: "上海市静安区南阳路 210 号 3 层，200040",
    pickup: "到店自提",
    pickupAddress: "静安门店（奉贤路 12 号）",
    pickupReady: "1 月 2 日（周六）可取",
    arrives: "预计送达",
    standardDay: "1 月 6 日（周三）",
    expressDay: "1 月 2 日（周六）",
    saved: "尾号 4242 的银行卡",
    savedNote: "有效期至 2029 年 8 月",
    otherCard: "使用其他银行卡",
    bank: "银行转账",
    bankNote: "到账后发货",
    numberError: "请检查卡号",
    nameError: "请输入持卡人姓名",
    expiryError: "请检查有效期",
    codeError: "请输入安全码",
    declinedTitle: "银行卡支付未通过",
    declinedText: "本次未扣款。请尝试其他银行卡，或改用银行转账。",
    thanks: "感谢下单",
    ordered: "已下单",
    packed: "备货",
    arrived: "收货",
    order: "订单",
    sentTo: "收货地点",
    paidWith: "支付方式",
    track: "订单进度",
    again: "继续选购",
    state: "状态",
    stateEmpty: "为空",
    stateChanged: "有变动",
    stateDeclined: "已拒绝",
    currency: "CNY",
    prices: [329, 139, 59],
    before: 169,
    express: 20,
  },
  en: {
    exampleCheckout: "Cart to confirmation",
    exampleStates: "Empty, changed, and declined",
    title: "Checkout",
    steps: "Checkout steps",
    basket: "Cart",
    delivery: "Delivery",
    payment: "Payment",
    declined: "Declined",
    shirt: "Oxford shirt",
    beanie: "Ribbed beanie",
    socks: "Everyday socks",
    shirtNote: "Sage, size M",
    beanieNote: "One size",
    socksNote: "Size M",
    quantity: (name: string) => `Quantity of ${name}`,
    remove: (name: string) => `Remove ${name}`,
    removed: (name: string) => `${name} removed`,
    undo: "Undo",
    soldOut: "Sold out",
    items: (count: number) =>
      count === 1 ? `${count} item` : `${count} items`,
    free: "Free",
    next: "Continue",
    pay: (amount: string) => `Pay ${amount}`,
    emptyBasket: "Your cart is empty",
    shop: "Browse clothing",
    deliverTo: "Deliver to",
    home: "Home",
    homeAddress: "48 Alder Street, Apt 5, Portland, OR 97205",
    office: "Office",
    officeAddress: "210 Mill Road, Floor 3, Portland, OR 97214",
    pickup: "Pick up in store",
    pickupAddress: "12 Harbor Lane",
    pickupReady: "Ready Sat, Jan 2",
    arrives: "Arrives",
    standardDay: "Wed, Jan 6",
    expressDay: "Sat, Jan 2",
    saved: "Card ending in 4242",
    savedNote: "Expires Aug 2029",
    otherCard: "Another card",
    bank: "Bank transfer",
    bankNote: "Ships once payment clears",
    numberError: "Check the card number",
    nameError: "Enter the name on the card",
    expiryError: "Check the expiration date",
    codeError: "Enter the security code",
    declinedTitle: "Your card was declined",
    declinedText:
      "You haven’t been charged. Try another card or pay by bank transfer.",
    thanks: "Thank you for your order",
    ordered: "Ordered",
    packed: "Packed",
    arrived: "Arrives",
    order: "Order",
    sentTo: "Sent to",
    paidWith: "Paid with",
    track: "Order progress",
    again: "Keep shopping",
    state: "State",
    stateEmpty: "Empty",
    stateChanged: "Changed",
    stateDeclined: "Declined",
    currency: "USD",
    prices: [58, 28, 12],
    before: 34,
    express: 9,
  },
});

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
  const t = useTexts(texts);
  return [
    {
      shape: "shirt",
      name: t.shirt,
      note: t.shirtNote,
      price: t.prices[0]!,
      count: 1,
    },
    {
      shape: "beanie",
      name: t.beanie,
      note: t.beanieNote,
      price: t.prices[1]!,
      count: 1,
    },
    {
      shape: "socks",
      name: t.socks,
      note: t.socksNote,
      price: t.prices[2]!,
      count: 2,
    },
  ];
}

function useMoney() {
  const t = useTexts(texts);
  const locale = useUiLocale();
  return (amount: number) =>
    formatMoney(amount, { currency: t.currency, locale, short: true });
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
  const t = useTexts(texts);
  const [leaving, setLeaving] = useState<Shape>();
  return (
    <Card>
      <CardHeader>
        <CardTitle render={<h2 />}>{t.basket}</CardTitle>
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
                    label={t.remove(each.name)}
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
                    <Badge>{t.soldOut}</Badge>
                  ) : (
                    <>
                      <NumberField
                        size="small"
                        label={t.quantity(each.name)}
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
                        currency={t.currency}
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
  const t = useTexts(texts);
  return (
    <Card>
      <EmptyState
        icon={ShoppingBag}
        title={t.emptyBasket}
        actions={
          <Button
            tone="primary"
            nativeButton={false}
            render={<a href="#/product-listing/goods-with-filters" />}
          >
            {t.shop}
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
  const t = useTexts(texts);
  const money = useMoney();
  return (
    <Card>
      <Fieldset>
        <FieldsetLegend>{t.deliverTo}</FieldsetLegend>
        <RadioGroup
          aria-label={t.deliverTo}
          value={place}
          onValueChange={onPlace}
        >
          <FormControlLabel
            card
            control={<Radio value="home" />}
            description={t.homeAddress}
          >
            {t.home}
          </FormControlLabel>
          <FormControlLabel
            card
            control={<Radio value="office" />}
            description={t.officeAddress}
          >
            {t.office}
          </FormControlLabel>
          <FormControlLabel
            card
            control={<Radio value="pickup" />}
            description={
              <>
                {t.pickupAddress}
                <br />
                {t.pickupReady}
              </>
            }
          >
            {t.pickup}
          </FormControlLabel>
        </RadioGroup>
      </Fieldset>
      <Collapsible open={place !== "pickup"}>
        <CollapsiblePanel>
          <Fieldset>
            <FieldsetLegend>{t.arrives}</FieldsetLegend>
            <RadioGroup
              aria-label={t.arrives}
              value={speed}
              onValueChange={onSpeed}
            >
              <FormControlLabel
                card
                control={<Radio value="standard" />}
                description={t.free}
              >
                {t.standardDay}
              </FormControlLabel>
              <FormControlLabel
                card
                control={<Radio value="express" />}
                description={money(t.express)}
              >
                {t.expressDay}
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
  const t = useTexts(texts);
  const notice = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (isDeclined) {
      notice.current?.scrollIntoView({ block: "center", behavior: "smooth" });
    }
  }, [isDeclined]);
  const errors = isChecked
    ? {
        ...(numberProblem(card.number) && { number: t.numberError }),
        ...(card.name.trim() === "" && { name: t.nameError }),
        ...(expiryProblem(card.expiry, new Date()) && {
          expiry: t.expiryError,
        }),
        ...(card.code.length < 3 && { code: t.codeError }),
      }
    : {};
  return (
    <Card>
      <CardHeader>
        <CardTitle render={<h2 />}>{t.payment}</CardTitle>
      </CardHeader>
      {isDeclined && (
        <div ref={notice} role="alert">
          <Notice tone="danger" title={t.declinedTitle}>
            {t.declinedText}
          </Notice>
        </div>
      )}
      <PaymentMethodList
        value={method}
        byLocale={false}
        onValueChange={(next) => onMethod(next as Method)}
      >
        <PaymentMethod
          value="saved"
          kind="saved"
          name={t.saved}
          note={isRefused ? t.declined : t.savedNote}
        />
        <PaymentMethod value="card" kind="card" name={t.otherCard}>
          <PaymentCardFields
            value={card}
            onValueChange={onCard}
            errors={errors}
          />
        </PaymentMethod>
        <PaymentMethod
          value="bank"
          name={t.bank}
          note={t.bankNote}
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
  const t = useTexts(texts);
  const money = useMoney();
  return (
    <Card>
      <OrderSummary
        items={[]}
        parts={[
          [t.items(countOf(goods)), money(sumOf(goods))],
          [t.delivery, delivery === 0 ? t.free : money(delivery)],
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
  const t = useTexts(texts);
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
          {t.thanks}
        </h2>
      </div>
      <StepTrack
        label={t.track}
        current="ordered"
        steps={[
          { id: "ordered", label: t.ordered },
          { id: "packed", label: t.packed },
          { id: "arrived", label: t.arrived, note: day },
        ]}
      />
      <DescriptionList
        items={[
          [
            t.order,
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
          [t.sentTo, place],
          [t.paidWith, method],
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
        parts={[[t.delivery, delivery === 0 ? t.free : money(delivery)]]}
        total={money(sumOf(goods) + delivery)}
      />
      <Button
        tone="primary"
        nativeButton={false}
        style={{ alignSelf: "center" }}
        render={<a href="#/product-listing/goods-with-filters" />}
      >
        {t.again}
      </Button>
    </Card>
  );
}

// What is asked and the sum beside each other, one below the other on a phone.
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
  const t = useTexts(texts);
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
  const { state, run } = useFeedback();

  const delivery = place !== "pickup" && speed === "express" ? t.express : 0;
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
      description: t.removed(gone.name),
      actionProps: {
        children: t.undo,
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
    if (isPaid) window.setTimeout(() => go("done"), 900);
    return isPaid;
  };
  const isCardWrong =
    numberProblem(card.number) !== undefined ||
    card.name.trim() === "" ||
    expiryProblem(card.expiry, new Date()) !== undefined ||
    card.code.length < 3;
  const press = () => {
    if (method === "card" && isCardWrong) {
      setChecked(true);
      requestAnimationFrame(() =>
        viewport.current
          ?.querySelector<HTMLElement>("input[aria-invalid=true]")
          ?.focus(),
      );
      return;
    }
    setDeclined(false);
    void run(pay);
  };

  return (
    <Page>
      <PageHeader>
        <PageTitle title={step === "done" ? t.order : t.title} />
      </PageHeader>
      <PageBody>
        <ScrollArea viewportRef={viewport}>
          <PageColumn>
            {goods.length > 0 && step !== "done" && (
              <StepTrack
                label={t.steps}
                current={step}
                reached={reached}
                onCurrentChange={(id) => go(id as Step)}
                steps={[
                  { id: "basket", label: t.basket },
                  { id: "delivery", label: t.delivery },
                  { id: "payment", label: t.payment, failed: isDeclined },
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
                    ? t.expressDay
                    : t.standardDay
                }
                place={
                  place === "home"
                    ? t.home
                    : place === "office"
                      ? t.office
                      : t.pickup
                }
                method={
                  method === "saved"
                    ? t.saved
                    : method === "card"
                      ? t.otherCard
                      : t.bank
                }
              />
            ) : (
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
                    <FeedbackButton
                      tone="primary"
                      feedback={state}
                      onClick={() => {
                        if (step === "payment") press();
                        else go(step === "basket" ? "delivery" : "payment");
                      }}
                    >
                      {step === "payment" ? t.pay(money(total)) : t.next}
                    </FeedbackButton>
                  </Sum>
                </div>
              </div>
            )}
          </PageColumn>
        </ScrollArea>
      </PageBody>
    </Page>
  );
}

function BasketToConfirmation() {
  return (
    <div style={{ width: "100%", height: 760 }}>
      <ToastProvider>
        <CheckoutScreen />
      </ToastProvider>
    </div>
  );
}

function ChangedBasket() {
  const t = useTexts(texts);
  const [first, second, third] = useGoods();
  const [goods, setGoods] = useState<readonly Goods[]>([
    { ...first!, soldOut: true },
    { ...second!, before: t.before },
    third!,
  ]);
  if (goods.length === 0) return <EmptyBasket />;
  return (
    <Basket
      goods={goods}
      onCount={(shape, count) =>
        setGoods((now) =>
          now.map((each) => (each.shape === shape ? { ...each, count } : each)),
        )
      }
      onRemove={({ shape }) =>
        setGoods((now) => now.filter((each) => each.shape !== shape))
      }
    />
  );
}

function DeclinedPayment() {
  const [method, setMethod] = useState<Method>("saved");
  const [card, setCard] = useState(emptyCard);
  return (
    <Payment
      method={method}
      onMethod={setMethod}
      isRefused
      isDeclined={method === "saved"}
      card={card}
      onCard={setCard}
      isChecked={false}
    />
  );
}

function CheckoutStates() {
  const t = useTexts(texts);
  const [state, setState] = useState("changed");
  return (
    <div style={{ ...column, alignItems: "center", width: "100%" }}>
      <SegmentedControl
        label={t.state}
        options={[
          { value: "empty", label: t.stateEmpty },
          { value: "changed", label: t.stateChanged },
          { value: "declined", label: t.stateDeclined },
        ]}
        value={state}
        onValueChange={setState}
      />
      <ContentTransition
        value={state}
        style={{ width: 440, maxWidth: "100%", minHeight: 420 }}
      >
        {state === "empty" && <EmptyBasket />}
        {state === "changed" && <ChangedBasket />}
        {state === "declined" && <DeclinedPayment />}
      </ContentTransition>
    </div>
  );
}

export default function CheckoutDemo() {
  const t = useTexts(texts);
  return (
    <Examples>
      <Example title={t.exampleCheckout} flush of={BasketToConfirmation} />
      <Example title={t.exampleStates} ground="desk" of={CheckoutStates} />
    </Examples>
  );
}
