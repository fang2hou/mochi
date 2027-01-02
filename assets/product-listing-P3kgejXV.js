var e={texts:{exampleListing:`Catalogue avec filtres`,exampleCompare:`Comparer des produits`,exampleStates:`Chargement, échec et épuisé`,title:`Vêtements`,basket:`Panier`,g1:`Chemise oxford`,g2:`Pull laine`,g3:`T-shirt coton`,g4:`Veste imperméable`,g5:`Pantalon droit`,g6:`Bonnet côtelé`,g7:`Cabas toile`,g8:`Écharpe laine`,g9:`Chaussettes classiques`,tops:`Hauts`,outer:`Vestes`,bottoms:`Bas`,extras:`Accessoires`,save:e=>`Ajouter ${e} aux favoris`,filters:`Filtres`,kind:`Catégorie`,size:`Taille`,price:`Prix`,upTo:e=>`Jusqu’à ${e}`,inStock:`En stock uniquement`,clearAll:`Tout effacer`,showResults:e=>e===1?`Voir ${e} article`:`Voir ${e} articles`,items:e=>e===1?`${e} article`:`${e} articles`,sort:`Trier par`,sortPopular:`Popularité`,sortCheap:`Prix croissant`,sortDear:`Prix décroissant`,sortBest:`Meilleures notes`,none:`Aucun article ne correspond à ces filtres`,soldOut:`Épuisé`,oneSize:`Taille unique`,chooseSize:`Choisissez une taille`,add:`Ajouter au panier`,added:`Ajouté au panier`,sizeOf:e=>`Taille ${e}`,emptyBasket:`Votre panier est vide`,checkout:`Commander`,close:`Continuer mes achats`,compareTitle:`Sacs à dos`,b1:`Ville 18`,b2:`Jour 24`,b3:`Rando 32`,choice:`Votre choix`,rated:`Note`,room:`Rangement`,volume:`Volume`,v1:`18\xA0L`,v2:`24\xA0L`,v3:`32\xA0L`,laptop:`Ordinateur portable`,l1:`14\xA0pouces`,l2:`16\xA0pouces`,l3:`16\xA0pouces`,pockets:`Poches`,wear:`Portage`,weight:`Poids`,w1:`0,6\xA0kg`,w2:`0,8\xA0kg`,w3:`1,3\xA0kg`,hipBelt:`Ceinture ventrale`,cabin:`Format cabine`,care:`Matériaux et garantie`,rain:`Housse de pluie`,warranty:`Garantie`,y1:`2\xA0ans`,y2:`5\xA0ans`,y3:`5\xA0ans`,material:`Matière`,recycled:`Nylon recyclé`,state:`État`,stateLoading:`Chargement`,stateFailed:`Échec`,stateSoldOut:`Épuisé`,notLoaded:`Impossible de charger les articles`,notLoadedText:`Votre panier est conservé.`,tryAgain:`Réessayer`,currency:`EUR`,prices:[59,85,25,149,75,29,45,35,12],before:109,most:150,step:10,bagPrices:[79,115,169]},code:{"goods-with-filters":`import { Heart, SearchX, ShoppingBag, SlidersHorizontal } from "lucide-react";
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
      name: "Chemise oxford",
      kind: "tops",
      price: 59!,
      stars: 4.6,
      count: 212,
      sizes: all,
    },
    {
      id: "sweater",
      shape: "sweater",
      color: "#b9694a",
      name: "Pull laine",
      kind: "tops",
      price: 85!,
      before: 109,
      stars: 4.8,
      count: 164,
      sizes: ["S", "M", "L"],
    },
    {
      id: "jacket",
      shape: "jacket",
      color: "#46586b",
      name: "Veste imperméable",
      kind: "outer",
      price: 149!,
      stars: 4.5,
      count: 88,
      sizes: ["S", "M", "L", "XL"],
    },
    {
      id: "tee",
      shape: "tee",
      color: "#88a0ae",
      name: "T-shirt coton",
      kind: "tops",
      price: 25!,
      stars: 4.3,
      count: 341,
      sizes: all,
    },
    {
      id: "trousers",
      shape: "trousers",
      color: "#8c7a5f",
      name: "Pantalon droit",
      kind: "bottoms",
      price: 75!,
      stars: 4.2,
      count: 97,
      sizes: ["S", "M", "L"],
    },
    {
      id: "beanie",
      shape: "beanie",
      color: "#d1a24a",
      name: "Bonnet côtelé",
      kind: "extras",
      price: 29!,
      stars: 4.7,
      count: 58,
      sizes: [],
    },
    {
      id: "tote",
      shape: "tote",
      color: "#cbb68e",
      name: "Cabas toile",
      kind: "extras",
      price: 45!,
      stars: 4.4,
      count: 126,
      sizes: [],
    },
    {
      id: "scarf",
      shape: "scarf",
      color: "#8a7391",
      name: "Écharpe laine",
      kind: "extras",
      price: 35!,
      stars: 4.9,
      count: 73,
      sizes: [],
      soldOut: true,
    },
    {
      id: "socks",
      shape: "socks",
      color: "#7f8f78",
      name: "Chaussettes classiques",
      kind: "extras",
      price: 12!,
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
          {goods.soldOut && <Badge>Épuisé</Badge>}
          <Toggle
            label={\`Ajouter \${goods.name} aux favoris\`}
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
      <Price amount={goods.price} before={goods.before} currency="EUR" />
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
    formatMoney(amount, { currency: "EUR", locale, short: true });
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
          <DrawerTitle>Filtres</DrawerTitle>
          <DrawerClose />
        </DrawerHeader>
        <DrawerBody style={{ ...column, gap: "var(--space-12)" }}>
          <Fieldset>
            <FieldsetLegend>Catégorie</FieldsetLegend>
            <CheckboxGroup
              value={[...filters.kinds]}
              onValueChange={(kinds) => onChange({ ...filters, kinds })}
            >
              <FormControlLabel control={<Checkbox name="tops" />}>
                Hauts
              </FormControlLabel>
              <FormControlLabel control={<Checkbox name="outer" />}>
                Vestes
              </FormControlLabel>
              <FormControlLabel control={<Checkbox name="bottoms" />}>
                Bas
              </FormControlLabel>
              <FormControlLabel control={<Checkbox name="extras" />}>
                Accessoires
              </FormControlLabel>
            </CheckboxGroup>
          </Fieldset>
          <Fieldset>
            <FieldsetLegend>Taille</FieldsetLegend>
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
            label="Prix"
            showValue={() => \`Jusqu’\\xE0 \${money(filters.most)}\`}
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
            En stock uniquement
          </FormControlLabel>
        </DrawerBody>
        <DrawerFooter>
          <Button tone="ghost" onClick={onClear}>
            Tout effacer
          </Button>
          <Button
            tone="primary"
            className="ui-tabular"
            onClick={() => onOpenChange(false)}
          >
            {count === 1 ? \`Voir \${count} article\` : \`Voir \${count} articles\`}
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
                currency="EUR"
              />
              <Rating value={last.stars} count={last.count} />
              {last.soldOut ? (
                <Badge style={{ alignSelf: "start" }}>Épuisé</Badge>
              ) : (
                last.sizes.length === 0 && "Taille unique"
              )}
            </div>
          </div>
          {last.sizes.length > 0 && (
            <Field invalid={isMissing} render={<Fieldset />}>
              <FieldsetLegend>Taille</FieldsetLegend>
              <RadioGroup
                aria-label="Taille"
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
                error={isMissing ? "Choisissez une taille" : undefined}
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
            Ajouter au panier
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
          <DrawerTitle>Panier</DrawerTitle>
          <DrawerClose />
        </DrawerHeader>
        <DrawerBody>
          {bought.length === 0 ? (
            <EmptyState icon={ShoppingBag} title="Votre panier est vide" />
          ) : (
            <OrderSummary
              items={bought.map(({ key, goods, size }) => ({
                id: String(key),
                name: goods.name,
                note: size === undefined ? "Taille unique" : \`Taille \${size}\`,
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
            Continuer mes achats
          </DrawerClose>
          {bought.length > 0 && (
            <Button
              tone="primary"
              nativeButton={false}
              render={<a href="#/checkout/basket-to-confirmation" />}
            >
              Commander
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
    tops: "Hauts",
    outer: "Vestes",
    bottoms: "Bas",
    extras: "Accessoires",
  };
  const applied = [
    ...filters.kinds.map((kind) => ({
      id: kind,
      name: kindNames[kind] ?? kind,
      off: { kinds: filters.kinds.filter((each) => each !== kind) },
    })),
    ...filters.sizes.map((size) => ({
      id: size,
      name: \`Taille \${size}\`,
      off: { sizes: filters.sizes.filter((each) => each !== size) },
    })),
    ...(filters.most < 150
      ? [
          {
            id: "most",
            name: \`Jusqu’\\xE0 \${money(filters.most)}\`,
            off: { most: 150 },
          },
        ]
      : []),
    ...(filters.inStock
      ? [{ id: "stock", name: "En stock uniquement", off: { inStock: false } }]
      : []),
  ];
  return (
    <Page>
      <PageHeader>
        <PageTitle title="Vêtements" />
        <PageHeaderActions>
          <IconButton
            tone="primary"
            label="Panier"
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
                Filtres
              </Button>
              <Select
                label="Trier par"
                value={sort}
                options={[
                  { value: "popular", label: "Popularité" },
                  { value: "cheap", label: "Prix croissant" },
                  { value: "dear", label: "Prix décroissant" },
                  { value: "best", label: "Meilleures notes" },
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
                  Tout effacer
                </Button>
              </div>
            )}
            {shown.length === 0 ? (
              <EmptyState
                icon={SearchX}
                title="Aucun article ne correspond à ces filtres"
                actions={
                  <Button
                    tone="secondary"
                    onClick={() => setFilters(noFilters)}
                  >
                    Tout effacer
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
          toast.add({ type: "success", title: "Ajouté au panier" });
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
    { id: "city", label: "Ville 18", price: 79! },
    { id: "day", label: "Jour 24", price: 115! },
    { id: "trail", label: "Rando 32", price: 169! },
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
          <PageTitle title="Sacs à dos" />
          <PageHeaderActions>
            <IconButton
              label="Panier"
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
                aria-label="Votre choix"
                value={chosen}
                onValueChange={(next) => setChosen(String(next))}
              >
                <Comparison
                  stickyHead
                  label="Sacs à dos"
                  current={chosen}
                  items={[
                    {
                      id: "city",
                      label: "Ville 18",
                      picture: <Backpack color="#b9694a" size={0.76} />,
                    },
                    {
                      id: "day",
                      label: "Jour 24",
                      picture: <Backpack color="#7f9474" size={0.88} />,
                    },
                    {
                      id: "trail",
                      label: "Rando 32",
                      picture: <Backpack color="#5f7a91" size={1} />,
                    },
                  ]}
                  rows={[
                    {
                      id: "choice",
                      label: "Votre choix",
                      values: inEach(
                        <Radio value="city" label="Ville 18" />,
                        <Radio value="day" label="Jour 24" />,
                        <Radio value="trail" label="Rando 32" />,
                      ),
                    },
                    {
                      id: "price",
                      label: "Prix",
                      values: inEach(
                        <Price amount={79!} currency="EUR" />,
                        <Price amount={115!} currency="EUR" />,
                        <Price amount={169!} currency="EUR" />,
                      ),
                    },
                    {
                      id: "rating",
                      label: "Note",
                      values: inEach(
                        rate.format(4.2),
                        rate.format(4.7),
                        rate.format(4.6),
                      ),
                      best: "day",
                    },
                    {
                      id: "volume",
                      group: "Rangement",
                      label: "Volume",
                      values: inEach("18\xA0L", "24\xA0L", "32\xA0L"),
                      best: "trail",
                    },
                    {
                      id: "laptop",
                      group: "Rangement",
                      label: "Ordinateur portable",
                      values: inEach("14\xA0pouces", "16\xA0pouces", "16\xA0pouces"),
                    },
                    {
                      id: "pockets",
                      group: "Rangement",
                      label: "Poches",
                      values: inEach("4", "6", "9"),
                      best: "trail",
                    },
                    {
                      id: "weight",
                      group: "Portage",
                      label: "Poids",
                      values: inEach("0,6\xA0kg", "0,8\xA0kg", "1,3\xA0kg"),
                      best: "city",
                    },
                    {
                      id: "belt",
                      group: "Portage",
                      label: "Ceinture ventrale",
                      values: inEach(false, false, true),
                    },
                    {
                      id: "cabin",
                      group: "Portage",
                      label: "Format cabine",
                      values: inEach(true, true, false),
                    },
                    {
                      id: "rain",
                      group: "Matériaux et garantie",
                      label: "Housse de pluie",
                      values: inEach(false, true, true),
                    },
                    {
                      id: "warranty",
                      group: "Matériaux et garantie",
                      label: "Garantie",
                      values: inEach("2\xA0ans", "5\xA0ans", "5\xA0ans"),
                    },
                    {
                      id: "material",
                      group: "Matériaux et garantie",
                      label: "Matière",
                      values: inEach(
                        "Nylon recyclé",
                        "Nylon recyclé",
                        "Nylon recyclé",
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
                <Price amount={bag?.price ?? 0} currency="EUR" />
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
                Ajouter au panier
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
      name: "Chemise oxford",
      kind: "tops",
      price: 59!,
      stars: 4.6,
      count: 212,
      sizes: all,
    },
    {
      id: "sweater",
      shape: "sweater",
      color: "#b9694a",
      name: "Pull laine",
      kind: "tops",
      price: 85!,
      before: 109,
      stars: 4.8,
      count: 164,
      sizes: ["S", "M", "L"],
    },
    {
      id: "jacket",
      shape: "jacket",
      color: "#46586b",
      name: "Veste imperméable",
      kind: "outer",
      price: 149!,
      stars: 4.5,
      count: 88,
      sizes: ["S", "M", "L", "XL"],
    },
    {
      id: "tee",
      shape: "tee",
      color: "#88a0ae",
      name: "T-shirt coton",
      kind: "tops",
      price: 25!,
      stars: 4.3,
      count: 341,
      sizes: all,
    },
    {
      id: "trousers",
      shape: "trousers",
      color: "#8c7a5f",
      name: "Pantalon droit",
      kind: "bottoms",
      price: 75!,
      stars: 4.2,
      count: 97,
      sizes: ["S", "M", "L"],
    },
    {
      id: "beanie",
      shape: "beanie",
      color: "#d1a24a",
      name: "Bonnet côtelé",
      kind: "extras",
      price: 29!,
      stars: 4.7,
      count: 58,
      sizes: [],
    },
    {
      id: "tote",
      shape: "tote",
      color: "#cbb68e",
      name: "Cabas toile",
      kind: "extras",
      price: 45!,
      stars: 4.4,
      count: 126,
      sizes: [],
    },
    {
      id: "scarf",
      shape: "scarf",
      color: "#8a7391",
      name: "Écharpe laine",
      kind: "extras",
      price: 35!,
      stars: 4.9,
      count: 73,
      sizes: [],
      soldOut: true,
    },
    {
      id: "socks",
      shape: "socks",
      color: "#7f8f78",
      name: "Chaussettes classiques",
      kind: "extras",
      price: 12!,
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
          {goods.soldOut && <Badge>Épuisé</Badge>}
          <Toggle
            label={\`Ajouter \${goods.name} aux favoris\`}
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
      <Price amount={goods.price} before={goods.before} currency="EUR" />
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
                currency="EUR"
              />
              <Rating value={last.stars} count={last.count} />
              {last.soldOut ? (
                <Badge style={{ alignSelf: "start" }}>Épuisé</Badge>
              ) : (
                last.sizes.length === 0 && "Taille unique"
              )}
            </div>
          </div>
          {last.sizes.length > 0 && (
            <Field invalid={isMissing} render={<Fieldset />}>
              <FieldsetLegend>Taille</FieldsetLegend>
              <RadioGroup
                aria-label="Taille"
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
                error={isMissing ? "Choisissez une taille" : undefined}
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
            Ajouter au panier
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
        label="État"
        options={[
          { value: "loading", label: "Chargement" },
          { value: "failed", label: "Échec" },
          { value: "soldOut", label: "Épuisé" },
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
              title="Impossible de charger les articles"
              actions={
                <Button
                  tone="danger"
                  size="compact"
                  onClick={() => setState("retrying")}
                >
                  Réessayer
                </Button>
              }
            >
              Votre panier est conservé.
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