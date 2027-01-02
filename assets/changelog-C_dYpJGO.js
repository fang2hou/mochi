var e={texts:{exampleLog:`Nouveautés avec filtres`,exampleStates:`Chargement, vide, échec`,title:`Nouveautés`,subscribe:`S’abonner`,subscribed:`Abonné`,filter:`Filtrer par produit`,api:`API`,dashboard:`Tableau de bord`,app:`Appli mobile`,lastVisit:`Dernière visite le 1er décembre`,actionNeeded:`Action requise avant le 31 mars`,before:`Avant`,after:`Après`,beforeAfter:`Avant et après`,showOlder:`Plus anciens`,retryTitle:`Nouveaux essais de webhooks sur 24 heures`,retry1:`Si votre serveur ne répond pas, nous réessayons désormais cinq fois en 24 heures.`,retry2:`Les événements en échec restent 30 jours dans le tableau de bord pour être renvoyés.`,filterTitle:`Recherche de factures par client`,filter1:`La recherche porte maintenant sur le nom, l’adresse e-mail et le numéro client.`,filter2:`Enregistrez une recherche pour la rouvrir depuis la barre latérale.`,amountTitle:`Montants exprimés en nombres entiers`,amount1:`L’API reçoit et renvoie les montants dans la plus petite unité de la devise afin d’éviter toute erreur d’arrondi.`,amount2:`La version 3 continue de fonctionner jusqu’au 31 mars 2027.`,approveTitle:`Validation des factures sur mobile`,approve1:`Vous recevez une notification dès qu’une facture attend votre accord.`,approve2:`Validez-la ou renvoyez-la directement depuis l’écran verrouillé.`,darkTitle:`Mode sombre`,dark1:`Le tableau de bord suit le réglage du système. Vous pouvez aussi forcer le thème clair ou sombre.`,correctTitle:`Correction d’une facture après envoi`,correct1:`La facture rectificative référence l’originale, et toutes deux restent dans vos archives.`,scanTitle:`Numérisation des reçus papier`,scan1:`L’application lit la date, le montant et la TVA, puis vous vérifiez avant d’enregistrer.`,state:`État`,stateLoading:`Chargement`,stateEmpty:`Vide`,stateFailed:`Échec`,emptyTitle:`Aucune nouveauté pour l’appli mobile`,showAll:`Tout afficher`,failedTitle:`Impossible de charger les nouveautés`,failedText:`Vos factures ne sont pas affectées.`,tryAgain:`Réessayer`},code:{changelog:`import { BellPlus, Check } from "lucide-react";
import { type ReactNode, useState } from "react";
import { Badge } from "./ui/badge";
import { Button } from "./ui/button";
import { CodeVersions } from "./ui/code-versions";
import { ContentTransition } from "./ui/content-transition";
import { DateLabel } from "./ui/date-label";
import { FeedbackButton, useFeedback } from "./ui/feedback";
import { Icon } from "./ui/icon";
import { InlineMeta } from "./ui/metadata";
import { Page } from "./ui/page";
import { Prose } from "./ui/prose";
import { ScrollArea } from "./ui/scroll-area";
import { Separator } from "./ui/separator";
import { Surface } from "./ui/surface";
import { Timeline, TimelineItem } from "./ui/timeline";
import { Toggle, ToggleGroup } from "./ui/toggle";
import { useNarrow } from "./ui/use-narrow";

type Product = "api" | "dashboard" | "app";

function AmountChange() {
  const [shown, setShown] = useState("after");
  return (
    <CodeVersions
      label="Avant et après"
      value={shown}
      onValueChange={setShown}
      versions={[
        { value: "before", label: "Avant", code: \`"total": "124.00"\` },
        { value: "after", label: "Après", code: \`"total": 12400\` },
      ]}
    />
  );
}

interface Update {
  readonly at: Date;
  readonly product: Product;
  readonly name: string;
  readonly version: string;
  readonly title: string;
  readonly points: readonly string[];
  readonly trailing?: ReactNode;
  readonly code?: ReactNode;
}

const lastVisit = new Date(2026, 11, 1);

function useUpdates(): readonly Update[] {
  return [
    {
      at: new Date(2026, 11, 14),
      product: "api",
      name: "API",
      version: "4.2",
      title: "Nouveaux essais de webhooks sur 24 heures",
      points: [
        "Si votre serveur ne répond pas, nous réessayons désormais cinq fois en 24 heures.",
        "Les événements en échec restent 30 jours dans le tableau de bord pour être renvoyés.",
      ],
    },
    {
      at: new Date(2026, 11, 3),
      product: "dashboard",
      name: "Tableau de bord",
      version: "7.1",
      title: "Recherche de factures par client",
      points: [
        "La recherche porte maintenant sur le nom, l’adresse e-mail et le numéro client.",
        "Enregistrez une recherche pour la rouvrir depuis la barre latérale.",
      ],
    },
    {
      at: new Date(2026, 10, 19),
      product: "api",
      name: "API",
      version: "4.0",
      title: "Montants exprimés en nombres entiers",
      points: [
        "L’API reçoit et renvoie les montants dans la plus petite unité de la devise afin d’éviter toute erreur d’arrondi.",
        "La version 3 continue de fonctionner jusqu’au 31 mars 2027.",
      ],
      trailing: <Badge tone="warning">Action requise avant le 31 mars</Badge>,
      code: <AmountChange />,
    },
    {
      at: new Date(2026, 10, 5),
      product: "app",
      name: "Appli mobile",
      version: "3.4",
      title: "Validation des factures sur mobile",
      points: [
        "Vous recevez une notification dès qu’une facture attend votre accord.",
        "Validez-la ou renvoyez-la directement depuis l’écran verrouillé.",
      ],
    },
    {
      at: new Date(2026, 9, 22),
      product: "dashboard",
      name: "Tableau de bord",
      version: "7.0",
      title: "Mode sombre",
      points: [
        "Le tableau de bord suit le réglage du système. Vous pouvez aussi forcer le thème clair ou sombre.",
      ],
    },
    {
      at: new Date(2026, 9, 8),
      product: "api",
      name: "API",
      version: "3.9",
      title: "Correction d’une facture après envoi",
      points: [
        "La facture rectificative référence l’originale, et toutes deux restent dans vos archives.",
      ],
    },
    {
      at: new Date(2026, 8, 17),
      product: "app",
      name: "Appli mobile",
      version: "3.3",
      title: "Numérisation des reçus papier",
      points: [
        "L’application lit la date, le montant et la TVA, puis vous vérifiez avant d’enregistrer.",
      ],
    },
  ];
}

const wait = (ms: number) =>
  new Promise((resolve) => {
    window.setTimeout(resolve, ms);
  });

function Entries({ updates }: { readonly updates: readonly Update[] }) {
  return (
    <Timeline>
      {updates.map((update) => (
        <TimelineItem
          key={update.version + update.product}
          title={<h3>{update.title}</h3>}
          at={
            <InlineMeta
              uniform
              items={[
                <DateLabel key="at" at={update.at.getTime()} size="small" />,
                update.name,
                update.version,
              ]}
            />
          }
          trailing={update.trailing}
        >
          <Prose size="compact">
            <ul>
              {update.points.map((point) => (
                <li key={point}>{point}</li>
              ))}
            </ul>
            {update.code}
          </Prose>
        </TimelineItem>
      ))}
    </Timeline>
  );
}

function SubscribeButton() {
  const { state, run } = useFeedback();
  const [isOn, setIsOn] = useState(false);
  return isOn ? (
    <Button
      tone="secondary"
      leading={<Icon icon={Check} />}
      onClick={() => setIsOn(false)}
    >
      Abonné
    </Button>
  ) : (
    <FeedbackButton
      tone="primary"
      feedback={state}
      leading={<Icon icon={BellPlus} />}
      onClick={() =>
        void run(async () => {
          await wait(900);
          window.setTimeout(() => setIsOn(true), 1200);
        })
      }
    >
      S’abonner
    </FeedbackButton>
  );
}

export function Changelog() {
  const updates = useUpdates();
  const [products, setProducts] = useState<Product[]>([]);
  const [isWhole, setIsWhole] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const isPhone = useNarrow(600);
  const shown = updates
    .slice(0, isWhole ? undefined : 5)
    .filter(
      ({ product }) => products.length === 0 || products.includes(product),
    );
  const fresh = shown.filter(({ at }) => at > lastVisit);
  const seen = shown.filter(({ at }) => at <= lastVisit);
  return (
    <div style={{ height: "100dvh" }}>
      <Page>
        <header
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            gap: "var(--space-8)",
            padding: "var(--space-6) var(--space-8)",
          }}
        >
          <h1
            style={{
              margin: 0,
              fontSize: "var(--text-title)",
              lineHeight: "var(--leading-title)",
            }}
          >
            Nouveautés
          </h1>
          <SubscribeButton />
        </header>
        <Surface
          radius="section"
          render={<main />}
          style={{
            display: "flex",
            flex: 1,
            minHeight: 0,
            margin: "0 var(--space-4) var(--space-4)",
            overflow: "clip",
          }}
        >
          <ScrollArea style={{ flex: 1 }}>
            <div
              style={{
                display: "flex",
                flexDirection: "column",
                gap: "var(--space-12)",
                maxWidth: 576,
                margin: "0 auto",
                padding: isPhone
                  ? "var(--space-8) 0 var(--space-8) var(--space-8)"
                  : "var(--space-12)",
              }}
            >
              <ToggleGroup
                multiple
                label="Filtrer par produit"
                value={products}
                onValueChange={setProducts}
              >
                <Toggle value="api">API</Toggle>
                <Toggle value="dashboard">Tableau de bord</Toggle>
                <Toggle value="app">Appli mobile</Toggle>
              </ToggleGroup>
              <ContentTransition
                value={products.toSorted().join(" ")}
                animateHeight={false}
              >
                <div style={{ display: "grid", gap: "var(--space-12)" }}>
                  {fresh.length > 0 && <Entries updates={fresh} />}
                  {fresh.length > 0 && seen.length > 0 && (
                    <Separator>Dernière visite le 1er décembre</Separator>
                  )}
                  {seen.length > 0 && <Entries updates={seen} />}
                </div>
              </ContentTransition>
              {!isWhole && (
                <FeedbackButton
                  tone="secondary"
                  feedback={isLoading ? "working" : "idle"}
                  style={{ alignSelf: "center" }}
                  onClick={() => {
                    setIsLoading(true);
                    void wait(1000).then(() => {
                      setIsLoading(false);
                      setIsWhole(true);
                    });
                  }}
                >
                  Plus anciens
                </FeedbackButton>
              )}
            </div>
          </ScrollArea>
        </Surface>
      </Page>
    </div>
  );
}`,"before-the-entries":`import { RotateCcw, Smartphone } from "lucide-react";
import { type ReactNode, useEffect, useState } from "react";
import { Badge } from "./ui/badge";
import { Button } from "./ui/button";
import { Card } from "./ui/card";
import { CodeVersions } from "./ui/code-versions";
import { ContentTransition } from "./ui/content-transition";
import { DateLabel } from "./ui/date-label";
import { EmptyState } from "./ui/empty-state";
import { ErrorBanner } from "./ui/notice";
import { Icon } from "./ui/icon";
import { InlineMeta } from "./ui/metadata";
import { Prose } from "./ui/prose";
import { SegmentedControl } from "./ui/segmented-control";
import { SkeletonGroup, SkeletonShape } from "./ui/skeleton-shape";
import { Timeline, TimelineItem } from "./ui/timeline";

type Product = "api" | "dashboard" | "app";

function AmountChange() {
  const [shown, setShown] = useState("after");
  return (
    <CodeVersions
      label="Avant et après"
      value={shown}
      onValueChange={setShown}
      versions={[
        { value: "before", label: "Avant", code: \`"total": "124.00"\` },
        { value: "after", label: "Après", code: \`"total": 12400\` },
      ]}
    />
  );
}

interface Update {
  readonly at: Date;
  readonly product: Product;
  readonly name: string;
  readonly version: string;
  readonly title: string;
  readonly points: readonly string[];
  readonly trailing?: ReactNode;
  readonly code?: ReactNode;
}

function useUpdates(): readonly Update[] {
  return [
    {
      at: new Date(2026, 11, 14),
      product: "api",
      name: "API",
      version: "4.2",
      title: "Nouveaux essais de webhooks sur 24 heures",
      points: [
        "Si votre serveur ne répond pas, nous réessayons désormais cinq fois en 24 heures.",
        "Les événements en échec restent 30 jours dans le tableau de bord pour être renvoyés.",
      ],
    },
    {
      at: new Date(2026, 11, 3),
      product: "dashboard",
      name: "Tableau de bord",
      version: "7.1",
      title: "Recherche de factures par client",
      points: [
        "La recherche porte maintenant sur le nom, l’adresse e-mail et le numéro client.",
        "Enregistrez une recherche pour la rouvrir depuis la barre latérale.",
      ],
    },
    {
      at: new Date(2026, 10, 19),
      product: "api",
      name: "API",
      version: "4.0",
      title: "Montants exprimés en nombres entiers",
      points: [
        "L’API reçoit et renvoie les montants dans la plus petite unité de la devise afin d’éviter toute erreur d’arrondi.",
        "La version 3 continue de fonctionner jusqu’au 31 mars 2027.",
      ],
      trailing: <Badge tone="warning">Action requise avant le 31 mars</Badge>,
      code: <AmountChange />,
    },
    {
      at: new Date(2026, 10, 5),
      product: "app",
      name: "Appli mobile",
      version: "3.4",
      title: "Validation des factures sur mobile",
      points: [
        "Vous recevez une notification dès qu’une facture attend votre accord.",
        "Validez-la ou renvoyez-la directement depuis l’écran verrouillé.",
      ],
    },
    {
      at: new Date(2026, 9, 22),
      product: "dashboard",
      name: "Tableau de bord",
      version: "7.0",
      title: "Mode sombre",
      points: [
        "Le tableau de bord suit le réglage du système. Vous pouvez aussi forcer le thème clair ou sombre.",
      ],
    },
    {
      at: new Date(2026, 9, 8),
      product: "api",
      name: "API",
      version: "3.9",
      title: "Correction d’une facture après envoi",
      points: [
        "La facture rectificative référence l’originale, et toutes deux restent dans vos archives.",
      ],
    },
    {
      at: new Date(2026, 8, 17),
      product: "app",
      name: "Appli mobile",
      version: "3.3",
      title: "Numérisation des reçus papier",
      points: [
        "L’application lit la date, le montant et la TVA, puis vous vérifiez avant d’enregistrer.",
      ],
    },
  ];
}

function Entries({ updates }: { readonly updates: readonly Update[] }) {
  return (
    <Timeline>
      {updates.map((update) => (
        <TimelineItem
          key={update.version + update.product}
          title={<h3>{update.title}</h3>}
          at={
            <InlineMeta
              uniform
              items={[
                <DateLabel key="at" at={update.at.getTime()} size="small" />,
                update.name,
                update.version,
              ]}
            />
          }
          trailing={update.trailing}
        >
          <Prose size="compact">
            <ul>
              {update.points.map((point) => (
                <li key={point}>{point}</li>
              ))}
            </ul>
            {update.code}
          </Prose>
        </TimelineItem>
      ))}
    </Timeline>
  );
}

export function BeforeTheEntries() {
  const updates = useUpdates();
  const [state, setState] = useState("empty");
  useEffect(() => {
    if (state !== "retrying") return undefined;
    const timer = window.setTimeout(() => setState("all"), 1600);
    return () => window.clearTimeout(timer);
  }, [state]);
  const isLoading = state === "loading" || state === "retrying";
  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        gap: "var(--space-8)",
        width: "100%",
      }}
    >
      <SegmentedControl
        label="État"
        options={[
          { value: "loading", label: "Chargement" },
          { value: "empty", label: "Vide" },
          { value: "failed", label: "Échec" },
        ]}
        value={isLoading ? "loading" : state}
        onValueChange={setState}
      />
      <Card style={{ width: 640, maxWidth: "100%", minHeight: 320 }}>
        <ContentTransition
          value={state}
          loading={isLoading}
          skeleton={
            <SkeletonGroup>
              <SkeletonShape shape="row" count={4} />
            </SkeletonGroup>
          }
          style={{ flex: 1 }}
        >
          {state === "failed" ? (
            <ErrorBanner
              title="Impossible de charger les nouveautés"
              actions={
                <Button
                  tone="danger"
                  size="compact"
                  leading={<Icon icon={RotateCcw} />}
                  onClick={() => setState("retrying")}
                >
                  Réessayer
                </Button>
              }
            >
              Vos factures ne sont pas affectées.
            </ErrorBanner>
          ) : state === "empty" ? (
            <EmptyState
              icon={Smartphone}
              title="Aucune nouveauté pour l’appli mobile"
              actions={
                <Button tone="primary" onClick={() => setState("retrying")}>
                  Tout afficher
                </Button>
              }
            />
          ) : (
            <Entries updates={updates.slice(0, 2)} />
          )}
        </ContentTransition>
      </Card>
    </div>
  );
}`}};export{e as default};