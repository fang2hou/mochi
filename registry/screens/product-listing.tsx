"use client";

import { Heart, SearchX, ShoppingBag, SlidersHorizontal } from "lucide-react";
import { type CSSProperties, useState } from "react";
import { HeartFilled } from "lucide-extended-react";
import { Badge } from "@/registry/mochi/ui/badge";
import { Button, IconButton } from "@/registry/mochi/ui/button";
import {
  Card,
  CardActions,
  CardLink,
  CardMedia,
  CardTitle,
} from "@/registry/mochi/ui/card";
import { Checkbox, CheckboxGroup } from "@/registry/mochi/ui/checkbox";
import { Chip } from "@/registry/mochi/ui/chip";
import {
  Dialog,
  DialogBody,
  DialogCloseButton,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/registry/mochi/ui/dialog";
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
import { FormControlLabel } from "@/registry/mochi/ui/form-control-label";
import { Icon } from "@/registry/mochi/ui/icon";
import { formatMoney } from "@/registry/mochi/ui/money-format";
import { OrderSummary } from "@/registry/mochi/ui/order-summary";
import { Page, PageBody, PageColumn } from "@/registry/mochi/ui/page";
import {
  PageHeader,
  PageHeaderActions,
  PageTitle,
} from "@/registry/mochi/ui/page-header";
import { Price } from "@/registry/mochi/ui/price";
import { RadioGroup, RadioTile } from "@/registry/mochi/ui/radio-group";
import { Rating } from "@/registry/mochi/ui/rating";
import { ScrollArea } from "@/registry/mochi/ui/scroll-area";
import { Select } from "@/registry/mochi/ui/select";
import { Slider } from "@/registry/mochi/ui/slider";
import { Switch } from "@/registry/mochi/ui/switch";
import { ToastProvider, useToast } from "@/registry/mochi/ui/toast";
import { Toggle } from "@/registry/mochi/ui/toggle";
import { useUiLocale } from "@/registry/mochi/ui/ui-text";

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
      name: "Oxford shirt",
      kind: "tops",
      price: 58,
      stars: 4.6,
      count: 212,
      sizes: all,
    },
    {
      id: "sweater",
      shape: "sweater",
      color: "#b9694a",
      name: "Lambswool sweater",
      kind: "tops",
      price: 84,
      before: 110,
      stars: 4.8,
      count: 164,
      sizes: ["S", "M", "L"],
    },
    {
      id: "jacket",
      shape: "jacket",
      color: "#46586b",
      name: "Rain jacket",
      kind: "outer",
      price: 148,
      stars: 4.5,
      count: 88,
      sizes: ["S", "M", "L", "XL"],
    },
    {
      id: "tee",
      shape: "tee",
      color: "#88a0ae",
      name: "Cotton T-shirt",
      kind: "tops",
      price: 24,
      stars: 4.3,
      count: 341,
      sizes: all,
    },
    {
      id: "trousers",
      shape: "trousers",
      color: "#8c7a5f",
      name: "Straight pants",
      kind: "bottoms",
      price: 72,
      stars: 4.2,
      count: 97,
      sizes: ["S", "M", "L"],
    },
    {
      id: "beanie",
      shape: "beanie",
      color: "#d1a24a",
      name: "Ribbed beanie",
      kind: "extras",
      price: 28,
      stars: 4.7,
      count: 58,
      sizes: [],
    },
    {
      id: "tote",
      shape: "tote",
      color: "#cbb68e",
      name: "Canvas tote",
      kind: "extras",
      price: 42,
      stars: 4.4,
      count: 126,
      sizes: [],
    },
    {
      id: "scarf",
      shape: "scarf",
      color: "#8a7391",
      name: "Wool scarf",
      kind: "extras",
      price: 34,
      stars: 4.9,
      count: 73,
      sizes: [],
      soldOut: true,
    },
    {
      id: "socks",
      shape: "socks",
      color: "#7f8f78",
      name: "Everyday socks",
      kind: "extras",
      price: 12,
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
          {goods.soldOut && <Badge>Sold out</Badge>}
          <Toggle
            label={`Save ${goods.name}`}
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
      <Price amount={goods.price} before={goods.before} currency="USD" />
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
    formatMoney(amount, { currency: "USD", locale, short: true });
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
          <DrawerTitle>Filters</DrawerTitle>
          <DrawerClose />
        </DrawerHeader>
        <DrawerBody style={{ ...column, gap: "var(--space-12)" }}>
          <Fieldset>
            <FieldsetLegend>Category</FieldsetLegend>
            <CheckboxGroup
              value={[...filters.kinds]}
              onValueChange={(kinds) => onChange({ ...filters, kinds })}
            >
              <FormControlLabel control={<Checkbox name="tops" />}>
                Tops
              </FormControlLabel>
              <FormControlLabel control={<Checkbox name="outer" />}>
                Outerwear
              </FormControlLabel>
              <FormControlLabel control={<Checkbox name="bottoms" />}>
                Bottoms
              </FormControlLabel>
              <FormControlLabel control={<Checkbox name="extras" />}>
                Accessories
              </FormControlLabel>
            </CheckboxGroup>
          </Fieldset>
          <Fieldset>
            <FieldsetLegend>Size</FieldsetLegend>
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
            label="Price"
            showValue={() => `Up to ${money(filters.most)}`}
            min={10}
            max={150}
            step={10}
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
            In stock only
          </FormControlLabel>
        </DrawerBody>
        <DrawerFooter>
          <Button tone="ghost" onClick={onClear}>
            Clear all
          </Button>
          <Button
            tone="primary"
            className="ui-tabular"
            onClick={() => onOpenChange(false)}
          >
            {count === 1 ? `Show ${count} item` : `Show ${count} items`}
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
                currency="USD"
              />
              <Rating value={last.stars} count={last.count} />
              {last.soldOut ? (
                <Badge style={{ alignSelf: "start" }}>Sold out</Badge>
              ) : (
                last.sizes.length === 0 && "One size"
              )}
            </div>
          </div>
          {last.sizes.length > 0 && (
            <Field invalid={isMissing} render={<Fieldset />}>
              <FieldsetLegend>Size</FieldsetLegend>
              <RadioGroup
                aria-label="Size"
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
              <FieldMessage error={isMissing ? "Choose a size" : undefined} />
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
            Add to cart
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
          <DrawerTitle>Cart</DrawerTitle>
          <DrawerClose />
        </DrawerHeader>
        <DrawerBody>
          {bought.length === 0 ? (
            <EmptyState icon={ShoppingBag} title="Your cart is empty" />
          ) : (
            <OrderSummary
              items={bought.map(({ key, goods, size }) => ({
                id: String(key),
                name: goods.name,
                note: size === undefined ? "One size" : `Size ${size}`,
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

function ListingScreen() {
  const toast = useToast();
  const money = useMoney();
  const goods = useGoods();
  const noFilters = { kinds: [], sizes: [], most: 150, inStock: false };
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
    tops: "Tops",
    outer: "Outerwear",
    bottoms: "Bottoms",
    extras: "Accessories",
  };
  const applied = [
    ...filters.kinds.map((kind) => ({
      id: kind,
      name: kindNames[kind] ?? kind,
      off: { kinds: filters.kinds.filter((each) => each !== kind) },
    })),
    ...filters.sizes.map((size) => ({
      id: size,
      name: `Size ${size}`,
      off: { sizes: filters.sizes.filter((each) => each !== size) },
    })),
    ...(filters.most < 150
      ? [
          {
            id: "most",
            name: `Up to ${money(filters.most)}`,
            off: { most: 150 },
          },
        ]
      : []),
    ...(filters.inStock
      ? [{ id: "stock", name: "In stock only", off: { inStock: false } }]
      : []),
  ];
  return (
    <Page>
      <PageHeader>
        <PageTitle title="Clothing" />
        <PageHeaderActions>
          <IconButton
            tone="primary"
            label="Cart"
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
                Filters
              </Button>
              <Select
                label="Sort by"
                value={sort}
                options={[
                  { value: "popular", label: "Most popular" },
                  { value: "cheap", label: "Lowest price" },
                  { value: "dear", label: "Highest price" },
                  { value: "best", label: "Highest rated" },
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
                  Clear all
                </Button>
              </div>
            )}
            {shown.length === 0 ? (
              <EmptyState
                icon={SearchX}
                title="No items match these filters"
                actions={
                  <Button
                    tone="secondary"
                    onClick={() => setFilters(noFilters)}
                  >
                    Clear all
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
          toast.add({ type: "success", title: "Added to cart" });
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
    <div style={{ width: "100%", height: "100dvh" }}>
      <ToastProvider>
        <ListingScreen />
      </ToastProvider>
    </div>
  );
}
