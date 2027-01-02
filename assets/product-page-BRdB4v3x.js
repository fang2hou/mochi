var e={texts:{exampleProduct:`Fiche produit avec avis`,exampleStates:`Chargement, épuisé et sans avis`,crumb:`Chemises`,basket:`Panier`,name:`Chemise oxford`,gallery:`Photos du produit`,front:`Face`,collar:`Col`,cuff:`Poignet`,back:`Dos`,color:`Couleur`,sage:`Sauge`,ecru:`Écru`,navy:`Marine`,rust:`Rouille`,size:`Taille`,chooseSize:`Choisissez une taille`,sizeOf:e=>`Taille ${e}`,arrives:`Livraison le mer. 6\xA0janv.`,returns:`Retours gratuits sous 30 jours`,add:`Ajouter au panier`,added:`Ajouté au panier`,save:`Ajouter aux favoris`,close:`Continuer mes achats`,checkout:`Commander`,emptyBasket:`Votre panier est vide`,fit:`Coupe`,fitText:`Coupe droite légèrement ample aux épaules. Si vous hésitez entre deux tailles, prenez la plus petite.`,fabric:`Matière et entretien`,fabricText:`100\xA0% coton. Lavage en machine à 40 °C, séchage sur cintre et repassage sur tissu légèrement humide.`,delivery:`Livraison et retours`,deliveryText:`Les commandes passées avant 14\xA0h sont expédiées le jour même. Vous disposez de 30 jours pour nous renvoyer un article gratuitement.`,reviews:`Avis`,starsOf:e=>e===1?`${e} étoile`:`${e} étoiles`,r1by:`Claire Moreau`,r1:`Elle garde sa tenue après une dizaine de lavages. Les manches sont enfin assez longues pour moi, ce qui est rare.`,r2by:`Julien Lefèvre`,r2:`Très belle couleur, même si le col était un peu raide la première semaine.`,shop:`Service client`,r2answer:`Un premier lavage à l’eau tiède suffit à l’assouplir. S’il vous gêne encore, nous procéderons volontiers à un échange.`,r3by:`Camille Laurent`,r3:`Commandée en M, il me fallait du S. L’échange a pris trois jours.`,moreReviews:`Plus d’avis`,r4by:`Thomas Mercier`,r4:`Ma chemise de tous les jours depuis octobre.`,soldOut:`Épuisé`,tellMe:`Me prévenir`,willTell:`Alerte enregistrée`,state:`État`,stateLoading:`Chargement`,stateSoldOut:`Épuisé`,stateNew:`Nouveau`,currency:`EUR`,amount:59,before:75},code:{"product-with-reviews":`import {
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
    front: "Face",
    collar: "Col",
    cuff: "Poignet",
    back: "Dos",
  };
  const all = ["front", "collar", "cuff", "back"] as const;
  return (
    <Carousel label="Photos du produit" peek={0}>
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
          Chemise oxford
        </h1>
        <Rating value={rated.value} count={rated.count} />
        <Price size="large" amount={59} before={75} currency="EUR" />
        {isSoldOut && <Badge style={{ alignSelf: "flex-start" }}>Épuisé</Badge>}
      </div>
      <Fieldset>
        <FieldsetLegend>Couleur</FieldsetLegend>
        <RadioGroup
          aria-label="Couleur"
          value={color}
          onValueChange={(next) => onColor(next)}
        >
          <RadioTile value="sage" swatch={colors.sage} gone={isSoldOut}>
            Sauge
          </RadioTile>
          <RadioTile value="ecru" swatch={colors.ecru} gone={isSoldOut}>
            Écru
          </RadioTile>
          <RadioTile value="navy" swatch={colors.navy} gone={isSoldOut}>
            Marine
          </RadioTile>
          <RadioTile value="rust" swatch={colors.rust} gone>
            Rouille
          </RadioTile>
        </RadioGroup>
      </Fieldset>
      <Field invalid={isMissing} render={<Fieldset />}>
        <FieldsetLegend>Taille</FieldsetLegend>
        <RadioGroup
          aria-label="Taille"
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
        {isMissing && <FieldMessage error="Choisissez une taille" />}
      </Field>
      <div style={{ display: "flex", gap: "var(--space-4)" }}>
        {isSoldOut ? (
          <Button
            tone="primary"
            disabled={isWaiting}
            style={{ flex: 1 }}
            onClick={() => setWaiting(true)}
          >
            {isWaiting ? "Alerte enregistrée" : "Me prévenir"}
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
            Ajouter au panier
          </FeedbackButton>
        )}
        <Toggle
          label="Ajouter aux favoris"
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
            Livraison le mer. 6\xA0janv.
          </span>
          <span style={fact}>
            <Icon icon={Undo2} />
            Retours gratuits sous 30 jours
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
        <AccordionTrigger>Coupe</AccordionTrigger>
        <AccordionPanel>
          Coupe droite légèrement ample aux épaules. Si vous hésitez entre deux
          tailles, prenez la plus petite.
        </AccordionPanel>
      </AccordionItem>
      <AccordionItem value="fabric">
        <AccordionTrigger>Matière et entretien</AccordionTrigger>
        <AccordionPanel>
          100\xA0% coton. Lavage en machine à 40 °C, séchage sur cintre et
          repassage sur tissu légèrement humide.
        </AccordionPanel>
      </AccordionItem>
      <AccordionItem value="delivery">
        <AccordionTrigger>Livraison et retours</AccordionTrigger>
        <AccordionPanel>
          Les commandes passées avant 14\xA0h sont expédiées le jour même. Vous
          disposez de 30 jours pour nous renvoyer un article gratuitement.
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
        <CardTitle render={<h2 />}>Avis</CardTitle>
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
              <dt>
                {stars === 1 ? \`\${stars} \\xE9toile\` : \`\${stars} \\xE9toiles\`}
              </dt>
              <dd style={{ margin: 0 }}>
                <Meter
                  value={percent}
                  label={
                    stars === 1 ? \`\${stars} \\xE9toile\` : \`\${stars} \\xE9toiles\`
                  }
                />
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
          by="Claire Moreau"
          face="chestnut"
          at={new Date(2026, 11, 19, 18, 42).getTime()}
          trailing={<Rating size="small" value={5} />}
        >
          Elle garde sa tenue après une dizaine de lavages. Les manches sont
          enfin assez longues pour moi, ce qui est rare.
        </TimelineItem>
        <TimelineItem
          by="Julien Lefèvre"
          face="sakura"
          at={new Date(2026, 11, 11, 9, 15).getTime()}
          trailing={<Rating size="small" value={4} />}
          replies={
            <TimelineItem
              by="Service client"
              leading={<Icon icon={MessageSquareText} sign />}
              at={new Date(2026, 11, 11, 14, 3).getTime()}
            >
              Un premier lavage à l’eau tiède suffit à l’assouplir. S’il vous
              gêne encore, nous procéderons volontiers à un échange.
            </TimelineItem>
          }
        >
          Très belle couleur, même si le col était un peu raide la première
          semaine.
        </TimelineItem>
        {isWhole && (
          <>
            <TimelineItem
              by="Camille Laurent"
              face="matcha"
              at={new Date(2026, 10, 30, 12, 20).getTime()}
              trailing={<Rating size="small" value={4} />}
            >
              Commandée en M, il me fallait du S. L’échange a pris trois jours.
            </TimelineItem>
            <TimelineItem
              by="Thomas Mercier"
              face="sesame"
              at={new Date(2026, 10, 24, 20, 8).getTime()}
              trailing={<Rating size="small" value={5} />}
            >
              Ma chemise de tous les jours depuis octobre.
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
          Plus d’avis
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
    formatMoney(amount, { currency: "EUR", locale, short: true });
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
              items={bought.map(({ key, color, size }) => ({
                id: String(key),
                name: "Chemise oxford",
                note: \`Taille \${size}\`,
                picture: <Shirt color={colors[color]} view="front" />,
                amount: money(59),
              }))}
              total={money(59 * bought.length)}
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
          Chemises
        </Button>
        <PageHeaderActions>
          <IconButton
            label="Panier"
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
                    toast.add({ type: "success", title: "Ajouté au panier" });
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
    front: "Face",
    collar: "Col",
    cuff: "Poignet",
    back: "Dos",
  };
  const all = ["front", "collar", "cuff", "back"] as const;
  return (
    <Carousel label="Photos du produit" peek={0}>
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
          Chemise oxford
        </h1>
        <Rating value={rated.value} count={rated.count} />
        <Price size="large" amount={59} before={75} currency="EUR" />
        {isSoldOut && <Badge style={{ alignSelf: "flex-start" }}>Épuisé</Badge>}
      </div>
      <Fieldset>
        <FieldsetLegend>Couleur</FieldsetLegend>
        <RadioGroup
          aria-label="Couleur"
          value={color}
          onValueChange={(next) => onColor(next)}
        >
          <RadioTile value="sage" swatch={colors.sage} gone={isSoldOut}>
            Sauge
          </RadioTile>
          <RadioTile value="ecru" swatch={colors.ecru} gone={isSoldOut}>
            Écru
          </RadioTile>
          <RadioTile value="navy" swatch={colors.navy} gone={isSoldOut}>
            Marine
          </RadioTile>
          <RadioTile value="rust" swatch={colors.rust} gone>
            Rouille
          </RadioTile>
        </RadioGroup>
      </Fieldset>
      <Field invalid={isMissing} render={<Fieldset />}>
        <FieldsetLegend>Taille</FieldsetLegend>
        <RadioGroup
          aria-label="Taille"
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
        {isMissing && <FieldMessage error="Choisissez une taille" />}
      </Field>
      <div style={{ display: "flex", gap: "var(--space-4)" }}>
        {isSoldOut ? (
          <Button
            tone="primary"
            disabled={isWaiting}
            style={{ flex: 1 }}
            onClick={() => setWaiting(true)}
          >
            {isWaiting ? "Alerte enregistrée" : "Me prévenir"}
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
            Ajouter au panier
          </FeedbackButton>
        )}
        <Toggle
          label="Ajouter aux favoris"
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
            Livraison le mer. 6\xA0janv.
          </span>
          <span style={fact}>
            <Icon icon={Undo2} />
            Retours gratuits sous 30 jours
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
        label="État"
        options={[
          { value: "loading", label: "Chargement" },
          { value: "soldOut", label: "Épuisé" },
          { value: "new", label: "Nouveau" },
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