var e={texts:{exampleCheckout:`Du panier à la confirmation`,exampleStates:`Vide, modifié et refusé`,title:`Commande`,steps:`Étapes de commande`,basket:`Panier`,delivery:`Livraison`,payment:`Paiement`,declined:`Refusé`,shirt:`Chemise oxford`,beanie:`Bonnet côtelé`,socks:`Chaussettes classiques`,shirtNote:`Sauge, taille M`,beanieNote:`Taille unique`,socksNote:`Taille M`,quantity:e=>`Quantité pour ${e}`,remove:e=>`Retirer ${e}`,removed:e=>`${e} retiré`,undo:`Annuler`,soldOut:`Épuisé`,items:e=>e===1?`${e} article`:`${e} articles`,free:`Gratuite`,next:`Continuer`,pay:e=>`Payer ${e}`,emptyBasket:`Votre panier est vide`,shop:`Voir les vêtements`,deliverTo:`Adresse de livraison`,home:`Domicile`,homeAddress:`48 rue des Aulnes, Appt 5, 69002\xA0Lyon`,office:`Bureau`,officeAddress:`210 cours du Moulin, 3e étage, 69003\xA0Lyon`,pickup:`Retrait en boutique`,pickupAddress:`12 rue du Port`,pickupReady:`Disponible sam.\xA02\xA0janv.`,arrives:`Livraison prévue`,standardDay:`Mer.\xA06\xA0janv.`,expressDay:`Sam.\xA02\xA0janv.`,saved:`Carte se terminant par 4242`,savedNote:`Expire en août 2029`,otherCard:`Autre carte`,bank:`Virement bancaire`,bankNote:`Expédié dès réception du virement`,numberError:`Vérifiez le numéro de carte`,nameError:`Saisissez le nom figurant sur la carte`,expiryError:`Vérifiez la date d’expiration`,codeError:`Saisissez le code de sécurité`,declinedTitle:`Votre carte a été refusée`,declinedText:`Aucun montant n’a été débité. Essayez une autre carte ou réglez par virement bancaire.`,thanks:`Merci pour votre commande`,ordered:`Commande`,packed:`Préparation`,arrived:`Réception`,order:`Commande`,sentTo:`Envoyé à`,paidWith:`Payé par`,track:`Suivi de commande`,again:`Continuer mes achats`,state:`État`,stateEmpty:`Vide`,stateChanged:`Modifié`,stateDeclined:`Refusé`,currency:`EUR`,prices:[59,29,12],before:35,express:8},code:{"basket-to-confirmation":`import { Landmark, ShoppingBag, Trash2 } from "lucide-react";
import { type ReactNode, useEffect, useRef, useState } from "react";
import { Badge } from "./ui/badge";
import { Button, IconButton } from "./ui/button";
import { Card, CardHeader, CardTitle } from "./ui/card";
import { Collapsible, CollapsiblePanel } from "./ui/collapsible";
import { ContentTransition } from "./ui/content-transition";
import { CopyButton } from "./ui/copy-button";
import { EmptyState } from "./ui/empty-state";
import { Form, FormSubmit } from "./ui/form";
import { Fieldset, FieldsetLegend } from "./ui/field";
import { FormControlLabel } from "./ui/form-control-label";
import { Icon } from "./ui/icon";
import { List, ListItem, listLeaveMs } from "./ui/list";
import { DescriptionList } from "./ui/metadata";
import { formatMoney } from "./ui/money-format";
import { Notice } from "./ui/notice";
import { NumberField } from "./ui/number-field";
import { OrderSummary } from "./ui/order-summary";
import { Page, PageBody, PageColumn } from "./ui/page";
import { PageHeader, PageTitle } from "./ui/page-header";
import {
  emptyCard,
  type PaymentCardDetails,
  PaymentCardFields,
} from "./ui/payment-card-fields";
import { PaymentMethod, PaymentMethodList } from "./ui/payment-method";
import { expiryProblem, numberProblem } from "./ui/payment-number";
import { Price } from "./ui/price";
import { Radio, RadioGroup } from "./ui/radio-group";
import { ScrollArea } from "./ui/scroll-area";
import { StateSign } from "./ui/state-sign";
import { StepTrack } from "./ui/step-track";
import { ToastProvider, useToast } from "./ui/toast";
import { useUiLocale } from "./ui/ui-text";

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
  return [
    {
      shape: "shirt",
      name: "Chemise oxford",
      note: "Sauge, taille M",
      price: 59!,
      count: 1,
    },
    {
      shape: "beanie",
      name: "Bonnet côtelé",
      note: "Taille unique",
      price: 29!,
      count: 1,
    },
    {
      shape: "socks",
      name: "Chaussettes classiques",
      note: "Taille M",
      price: 12!,
      count: 2,
    },
  ];
}

function useMoney() {
  const locale = useUiLocale();
  return (amount: number) =>
    formatMoney(amount, { currency: "EUR", locale, short: true });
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
  const [leaving, setLeaving] = useState<Shape>();
  return (
    <Card>
      <CardHeader>
        <CardTitle render={<h2 />}>Panier</CardTitle>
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
                    label={\`Retirer \${each.name}\`}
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
                    <Badge>Épuisé</Badge>
                  ) : (
                    <>
                      <NumberField
                        size="small"
                        label={\`Quantit\\xE9 pour \${each.name}\`}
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
                        currency="EUR"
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
  return (
    <Card>
      <EmptyState
        icon={ShoppingBag}
        title="Votre panier est vide"
        actions={
          <Button
            tone="primary"
            nativeButton={false}
            render={<a href="#/product-listing/goods-with-filters" />}
          >
            Voir les vêtements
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
  const money = useMoney();
  return (
    <Card>
      <Fieldset>
        <FieldsetLegend>Adresse de livraison</FieldsetLegend>
        <RadioGroup
          aria-label="Adresse de livraison"
          value={place}
          onValueChange={onPlace}
        >
          <FormControlLabel
            card
            control={<Radio value="home" />}
            description="48 rue des Aulnes, Appt 5, 69002\xA0Lyon"
          >
            Domicile
          </FormControlLabel>
          <FormControlLabel
            card
            control={<Radio value="office" />}
            description="210 cours du Moulin, 3e étage, 69003\xA0Lyon"
          >
            Bureau
          </FormControlLabel>
          <FormControlLabel
            card
            control={<Radio value="pickup" />}
            description={
              <>
                12 rue du Port
                <br />
                Disponible sam.\xA02\xA0janv.
              </>
            }
          >
            Retrait en boutique
          </FormControlLabel>
        </RadioGroup>
      </Fieldset>
      <Collapsible open={place !== "pickup"}>
        <CollapsiblePanel>
          <Fieldset>
            <FieldsetLegend>Livraison prévue</FieldsetLegend>
            <RadioGroup
              aria-label="Livraison prévue"
              value={speed}
              onValueChange={onSpeed}
            >
              <FormControlLabel
                card
                control={<Radio value="standard" />}
                description="Gratuite"
              >
                Mer.\xA06\xA0janv.
              </FormControlLabel>
              <FormControlLabel
                card
                control={<Radio value="express" />}
                description={money(8)}
              >
                Sam.\xA02\xA0janv.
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
  const notice = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (isDeclined) {
      notice.current?.scrollIntoView({ block: "center", behavior: "smooth" });
    }
  }, [isDeclined]);
  const errors = isChecked
    ? {
        ...(numberProblem(card.number) && {
          number: "Vérifiez le numéro de carte",
        }),
        ...(card.name.trim() === "" && {
          name: "Saisissez le nom figurant sur la carte",
        }),
        ...(expiryProblem(card.expiry, new Date()) && {
          expiry: "Vérifiez la date d’expiration",
        }),
        ...(card.code.length < 3 && { code: "Saisissez le code de sécurité" }),
      }
    : {};
  return (
    <Card>
      <CardHeader>
        <CardTitle render={<h2 />}>Paiement</CardTitle>
      </CardHeader>
      {isDeclined && (
        <Notice ref={notice} tone="danger" title="Votre carte a été refusée">
          Aucun montant n’a été débité. Essayez une autre carte ou réglez par
          virement bancaire.
        </Notice>
      )}
      <PaymentMethodList
        value={method}
        byLocale={false}
        onValueChange={(next) => onMethod(next as Method)}
      >
        <PaymentMethod
          value="saved"
          kind="saved"
          name="Carte se terminant par 4242"
          note={isRefused ? "Refusé" : "Expire en août 2029"}
        />
        <PaymentMethod value="card" kind="card" name="Autre carte">
          <PaymentCardFields
            value={card}
            onValueChange={onCard}
            errors={errors}
          />
        </PaymentMethod>
        <PaymentMethod
          value="bank"
          name="Virement bancaire"
          note="Expédié dès réception du virement"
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
  const money = useMoney();
  return (
    <Card>
      <OrderSummary
        items={[]}
        parts={[
          [
            countOf(goods) === 1
              ? \`\${countOf(goods)} article\`
              : \`\${countOf(goods)} articles\`,
            money(sumOf(goods)),
          ],
          ["Livraison", delivery === 0 ? "Gratuite" : money(delivery)],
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
          Merci pour votre commande
        </h2>
      </div>
      <StepTrack
        label="Suivi de commande"
        current="ordered"
        steps={[
          { id: "ordered", label: "Commande" },
          { id: "packed", label: "Préparation" },
          { id: "arrived", label: "Réception", note: day },
        ]}
      />
      <DescriptionList
        items={[
          [
            "Commande",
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
          ["Envoyé à", place],
          ["Payé par", method],
        ]}
      />
      <OrderSummary
        items={goods.map((each) => ({
          id: each.shape,
          name: each.count === 1 ? each.name : \`\${each.name} × \${each.count}\`,
          note: each.note,
          picture: <Garment shape={each.shape} />,
          amount: money(each.price * each.count),
        }))}
        parts={[["Livraison", delivery === 0 ? "Gratuite" : money(delivery)]]}
        total={money(sumOf(goods) + delivery)}
      />
      <Button
        tone="primary"
        nativeButton={false}
        style={{ alignSelf: "center" }}
        render={<a href="#/product-listing/goods-with-filters" />}
      >
        Continuer mes achats
      </Button>
    </Card>
  );
}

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

  const delivery = place !== "pickup" && speed === "express" ? 8 : 0;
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
      description: \`\${gone.name} retir\\xE9\`,
      actionProps: {
        children: "Annuler",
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
    if (!isPaid) return false;
    window.setTimeout(() => go("done"), 900);
    return undefined;
  };
  const isCardWrong =
    numberProblem(card.number) !== undefined ||
    card.name.trim() === "" ||
    expiryProblem(card.expiry, new Date()) !== undefined ||
    card.code.length < 3;
  const goOn = () => {
    if (step !== "payment") {
      go(step === "basket" ? "delivery" : "payment");
      return false;
    }
    if (method === "card" && isCardWrong) {
      setChecked(true);
      return false;
    }
    setDeclined(false);
    return pay();
  };

  return (
    <Page>
      <PageHeader>
        <PageTitle title={step === "done" ? "Commande" : "Commande"} />
      </PageHeader>
      <PageBody>
        <ScrollArea viewportRef={viewport}>
          <PageColumn>
            {goods.length > 0 && step !== "done" && (
              <StepTrack
                label="Étapes de commande"
                current={step}
                reached={reached}
                onCurrentChange={(id) => go(id as Step)}
                steps={[
                  { id: "basket", label: "Panier" },
                  { id: "delivery", label: "Livraison" },
                  { id: "payment", label: "Paiement", failed: isDeclined },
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
                    ? "Sam.\xA02\xA0janv."
                    : "Mer.\xA06\xA0janv."
                }
                place={
                  place === "home"
                    ? "Domicile"
                    : place === "office"
                      ? "Bureau"
                      : "Retrait en boutique"
                }
                method={
                  method === "saved"
                    ? "Carte se terminant par 4242"
                    : method === "card"
                      ? "Autre carte"
                      : "Virement bancaire"
                }
              />
            ) : (
              <Form onFormSubmit={goOn}>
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
                      <FormSubmit>
                        {step === "payment"
                          ? \`Payer \${money(total)}\`
                          : "Continuer"}
                      </FormSubmit>
                    </Sum>
                  </div>
                </div>
              </Form>
            )}
          </PageColumn>
        </ScrollArea>
      </PageBody>
    </Page>
  );
}

export function BasketToConfirmation() {
  return (
    <div style={{ width: "100%", height: 760 }}>
      <ToastProvider>
        <CheckoutScreen />
      </ToastProvider>
    </div>
  );
}`,"checkout-states":`import { Landmark, ShoppingBag, Trash2 } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { Badge } from "./ui/badge";
import { Button, IconButton } from "./ui/button";
import { Card, CardHeader, CardTitle } from "./ui/card";
import { ContentTransition } from "./ui/content-transition";
import { EmptyState } from "./ui/empty-state";
import { Icon } from "./ui/icon";
import { List, ListItem, listLeaveMs } from "./ui/list";
import { Notice } from "./ui/notice";
import { NumberField } from "./ui/number-field";
import {
  emptyCard,
  type PaymentCardDetails,
  PaymentCardFields,
} from "./ui/payment-card-fields";
import { PaymentMethod, PaymentMethodList } from "./ui/payment-method";
import { expiryProblem, numberProblem } from "./ui/payment-number";
import { Price } from "./ui/price";
import { SegmentedControl } from "./ui/segmented-control";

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
  return [
    {
      shape: "shirt",
      name: "Chemise oxford",
      note: "Sauge, taille M",
      price: 59!,
      count: 1,
    },
    {
      shape: "beanie",
      name: "Bonnet côtelé",
      note: "Taille unique",
      price: 29!,
      count: 1,
    },
    {
      shape: "socks",
      name: "Chaussettes classiques",
      note: "Taille M",
      price: 12!,
      count: 2,
    },
  ];
}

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
  const [leaving, setLeaving] = useState<Shape>();
  return (
    <Card>
      <CardHeader>
        <CardTitle render={<h2 />}>Panier</CardTitle>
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
                    label={\`Retirer \${each.name}\`}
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
                    <Badge>Épuisé</Badge>
                  ) : (
                    <>
                      <NumberField
                        size="small"
                        label={\`Quantit\\xE9 pour \${each.name}\`}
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
                        currency="EUR"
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
  return (
    <Card>
      <EmptyState
        icon={ShoppingBag}
        title="Votre panier est vide"
        actions={
          <Button
            tone="primary"
            nativeButton={false}
            render={<a href="#/product-listing/goods-with-filters" />}
          >
            Voir les vêtements
          </Button>
        }
      />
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
  const notice = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (isDeclined) {
      notice.current?.scrollIntoView({ block: "center", behavior: "smooth" });
    }
  }, [isDeclined]);
  const errors = isChecked
    ? {
        ...(numberProblem(card.number) && {
          number: "Vérifiez le numéro de carte",
        }),
        ...(card.name.trim() === "" && {
          name: "Saisissez le nom figurant sur la carte",
        }),
        ...(expiryProblem(card.expiry, new Date()) && {
          expiry: "Vérifiez la date d’expiration",
        }),
        ...(card.code.length < 3 && { code: "Saisissez le code de sécurité" }),
      }
    : {};
  return (
    <Card>
      <CardHeader>
        <CardTitle render={<h2 />}>Paiement</CardTitle>
      </CardHeader>
      {isDeclined && (
        <Notice ref={notice} tone="danger" title="Votre carte a été refusée">
          Aucun montant n’a été débité. Essayez une autre carte ou réglez par
          virement bancaire.
        </Notice>
      )}
      <PaymentMethodList
        value={method}
        byLocale={false}
        onValueChange={(next) => onMethod(next as Method)}
      >
        <PaymentMethod
          value="saved"
          kind="saved"
          name="Carte se terminant par 4242"
          note={isRefused ? "Refusé" : "Expire en août 2029"}
        />
        <PaymentMethod value="card" kind="card" name="Autre carte">
          <PaymentCardFields
            value={card}
            onValueChange={onCard}
            errors={errors}
          />
        </PaymentMethod>
        <PaymentMethod
          value="bank"
          name="Virement bancaire"
          note="Expédié dès réception du virement"
          mark={<Icon icon={Landmark} />}
        />
      </PaymentMethodList>
    </Card>
  );
}

function ChangedBasket() {
  const [first, second, third] = useGoods();
  const [goods, setGoods] = useState<readonly Goods[]>([
    { ...first!, soldOut: true },
    { ...second!, before: 35 },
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

export function CheckoutStates() {
  const [state, setState] = useState("changed");
  return (
    <div style={{ ...column, alignItems: "center", width: "100%" }}>
      <SegmentedControl
        label="État"
        options={[
          { value: "empty", label: "Vide" },
          { value: "changed", label: "Modifié" },
          { value: "declined", label: "Refusé" },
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
}`}};export{e as default};