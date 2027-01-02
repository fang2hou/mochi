var e={texts:{exampleGuide:`Guide avec navigation et recherche`,exampleStates:`Chargement, introuvable, échec`,docs:`Docs facturation`,navigation:`Documentation`,search:`Rechercher`,searchDocs:`Rechercher dans la doc`,pages:`Pages`,version:`Version`,copyPage:`Copier pour IA`,updated:`Mis à jour le 14 décembre`,minutes:`4 min de lecture`,oldTitle:`Vous lisez la version 3`,oldText:`La version 4 réessaie pendant toute une journée.`,toLatest:`Voir la v4`,start:`Premiers pas`,intro:`Introduction`,introLead:`Créez vos factures, envoyez-les et suivez leur règlement depuis votre code.`,quickstart:`Démarrage rapide`,quickstartLead:`Envoyez-vous une première facture en cinq minutes. Rien n’est débité en mode test.`,keys:`Clés API`,keysLead:`Chaque requête porte une clé. Gardez-en une pour les tests et une pour la production.`,invoices:`Factures`,create:`Créer et envoyer`,createLead:`Préparez un brouillon, relisez-le, puis envoyez la facture par e-mail ou par lien.`,correct:`Corriger une facture`,correctLead:`Une facture envoyée ne change jamais. Émettez plutôt un avoir rectificatif qui la référence.`,files:`Fichiers PDF`,languages:`Langues`,languagesLead:`La facture est éditée dans la langue du client, selon ses formats de date et de nombre.`,logo:`Votre logo`,logoLead:`Importez votre logo une seule fois pour qu’il figure sur chaque nouvelle facture.`,webhooks:`Webhooks`,receive:`Recevoir des webhooks`,events:`Types d’événements`,eventsLead:`Tous les événements envoyés, de invoice.created à invoice.paid.`,limits:`Erreurs et limites`,limitsLead:`Le sens de chaque code d’erreur et le nombre de requêtes autorisées par minute.`,receiveLead:`Nous appelons votre serveur dès qu’une facture est payée, sans que vous ayez à vérifier.`,install:`Installer la bibliothèque`,installText:`La bibliothèque vérifie les signatures pour vous et n’a aucune dépendance.`,endpoint:`Ajouter une URL`,step1:`Ouvrez Webhooks dans votre tableau de bord et saisissez une adresse commençant par https.`,step2:`Choisissez les événements voulus. La plupart des équipes commencent par invoice.paid.`,step3:`Copiez le secret de signature dans vos variables d’environnement.`,verify:`Vérifier la signature`,verifyText:`Chaque requête est signée. Si la signature diffère, l’appel ne vient pas de nous.`,language:`Langage`,manager:`Gestionnaire de paquets`,rawTitle:`Transmettez le corps brut`,rawText:`Dès qu’un framework analyse le corps de la requête, la signature ne correspond plus.`,answer:`Répondez sous 10 secondes`,answerText:`Renvoyez d’abord un statut 2xx, puis traitez l’événement. Une réponse lente compte comme un échec.`,retries:`Si votre serveur est injoignable`,retriesText:`Nous réessayons jusqu’à obtenir une réponse. Après le dernier essai, l’événement reste 30 jours dans le tableau de bord.`,attempt:`Essai`,sentAfter:`Envoi`,at1:`Immédiat`,at2:`Après 5 minutes`,at3:`Après 2 heures`,at4:`Après 8 heures`,at5:`Après 24 heures`,test:`Tester sur votre poste`,testText:`Cette commande redirige les événements de test vers un serveur local.`,helpful:`Cette page vous a-t-elle aidé ?`,yes:`Utile`,no:`Pas utile`,missing:`Que manque-t-il ?`,missingHint:`Je cherchais…`,send:`Envoyer`,thanks:`Merci pour votre retour`,state:`État`,stateLoading:`Chargement`,stateMissing:`Introuvable`,stateFailed:`Échec`,missingTitle:`«\xA0Corriger une facture\xA0» n’existe pas en version 3`,missingText:`Les corrections ont été ajoutées dans la version 4.`,openLatest:`Ouvrir la v4`,failedTitle:`Impossible de charger cette page`,failedText:`Vérifiez votre connexion puis réessayez.`,tryAgain:`Réessayer`},code:{guide:`import { ArrowLeft, ArrowRight, BookOpen, Search } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { Button, IconButton } from "./ui/button";
import { ButtonPair } from "./ui/button-pair";
import { CodeCommand } from "./ui/code-block";
import { CodeVersions, CommandVersions } from "./ui/code-versions";
import {
  Command,
  CommandDialog,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from "./ui/command";
import { ContentTransition } from "./ui/content-transition";
import { CopyButton } from "./ui/copy-button";
import { Notice } from "./ui/notice";
import { FeedbackButton, useFeedback } from "./ui/feedback";
import { Icon } from "./ui/icon";
import { Shortcut } from "./ui/kbd";
import { MessageRating, type Rating } from "./ui/message";
import { InlineMeta } from "./ui/metadata";
import { Page } from "./ui/page";
import { PageContents } from "./ui/page-contents";
import { Prose, ProseTable } from "./ui/prose";
import { ScrollArea } from "./ui/scroll-area";
import { Separator } from "./ui/separator";
import {
  Sidebar,
  SidebarBranch,
  SidebarContent,
  SidebarGroup,
  SidebarItem,
  SidebarProvider,
  SidebarTrigger,
} from "./ui/sidebar";
import { Select } from "./ui/select";
import { Surface } from "./ui/surface";
import { Textarea } from "./ui/textarea";
import { useNarrow } from "./ui/use-narrow";

const installs = [
  { value: "npm", label: "npm", code: "npm install @example/invoices" },
  { value: "pnpm", label: "pnpm", code: "pnpm add @example/invoices" },
  { value: "yarn", label: "yarn", code: "yarn add @example/invoices" },
  { value: "bun", label: "bun", code: "bun add @example/invoices" },
];

const checks = [
  {
    value: "typescript",
    label: "TypeScript",
    code: \`import { readEvent } from "@example/invoices";

app.post("/webhooks", (request, response) => {
  const event = readEvent(
    request.rawBody,
    request.headers["x-signature"],
    process.env.WEBHOOK_SECRET,
  );
  response.sendStatus(204);
  queue.add(event);
});\`,
  },
  {
    value: "python",
    label: "Python",
    code: \`from example_invoices import read_event

@app.post("/webhooks")
def webhooks():
    event = read_event(
        request.get_data(),
        request.headers["X-Signature"],
        os.environ["WEBHOOK_SECRET"],
    )
    queue.add(event)
    return "", 204\`,
  },
  {
    value: "go",
    label: "Go",
    code: \`func webhooks(w http.ResponseWriter, r *http.Request) {
	body, _ := io.ReadAll(r.Body)
	event, err := invoices.ReadEvent(
		body,
		r.Header.Get("X-Signature"),
		os.Getenv("WEBHOOK_SECRET"),
	)
	if err != nil {
		w.WriteHeader(http.StatusBadRequest)
		return
	}
	w.WriteHeader(http.StatusNoContent)
	queue.Add(event)
}\`,
  },
];

type Version = "4" | "3";

const column = {
  display: "flex",
  flexDirection: "column",
  gap: "var(--space-8)",
} as const;

function useGuidePages() {
  return [
    {
      id: "intro",
      title: "Introduction",
      lead: "Créez vos factures, envoyez-les et suivez leur règlement depuis votre code.",
    },
    {
      id: "quickstart",
      title: "Démarrage rapide",
      lead: "Envoyez-vous une première facture en cinq minutes. Rien n’est débité en mode test.",
    },
    {
      id: "keys",
      title: "Clés API",
      lead: "Chaque requête porte une clé. Gardez-en une pour les tests et une pour la production.",
    },
    {
      id: "create",
      title: "Créer et envoyer",
      lead: "Préparez un brouillon, relisez-le, puis envoyez la facture par e-mail ou par lien.",
    },
    {
      id: "correct",
      title: "Corriger une facture",
      lead: "Une facture envoyée ne change jamais. Émettez plutôt un avoir rectificatif qui la référence.",
    },
    {
      id: "languages",
      title: "Langues",
      lead: "La facture est éditée dans la langue du client, selon ses formats de date et de nombre.",
    },
    {
      id: "logo",
      title: "Votre logo",
      lead: "Importez votre logo une seule fois pour qu’il figure sur chaque nouvelle facture.",
    },
    {
      id: "receive",
      title: "Recevoir des webhooks",
      lead: "Nous appelons votre serveur dès qu’une facture est payée, sans que vous ayez à vérifier.",
    },
    {
      id: "events",
      title: "Types d’événements",
      lead: "Tous les événements envoyés, de invoice.created à invoice.paid.",
    },
    {
      id: "limits",
      title: "Erreurs et limites",
      lead: "Le sens de chaque code d’erreur et le nombre de requêtes autorisées par minute.",
    },
  ];
}

function useSections() {
  return [
    { id: "install", label: "Installer la bibliothèque" },
    { id: "endpoint", label: "Ajouter une URL" },
    { id: "verify", label: "Vérifier la signature" },
    { id: "answer", label: "Répondez sous 10 secondes" },
    { id: "retries", label: "Si votre serveur est injoignable" },
    { id: "test", label: "Tester sur votre poste" },
  ];
}

function ReceiveWebhooks({ version }: { readonly version: Version }) {
  const attempts = ["Immédiat", "Après 5 minutes", "Après 2 heures"];
  return (
    <>
      <h2 id="install">Installer la bibliothèque</h2>
      <p>
        La bibliothèque vérifie les signatures pour vous et n’a aucune
        dépendance.
      </p>
      <CommandVersions
        label="Gestionnaire de paquets"
        storageKey="package-manager"
        versions={installs}
      />
      <h2 id="endpoint">Ajouter une URL</h2>
      <ol>
        <li>
          Ouvrez Webhooks dans votre tableau de bord et saisissez une adresse
          commençant par https.
        </li>
        <li>
          Choisissez les événements voulus. La plupart des équipes commencent
          par invoice.paid.
        </li>
        <li>
          Copiez le secret de signature dans vos variables d’environnement.
        </li>
      </ol>
      <h2 id="verify">Vérifier la signature</h2>
      <p>
        Chaque requête est signée. Si la signature diffère, l’appel ne vient pas
        de nous.
      </p>
      <CodeVersions
        label="Langage"
        storageKey="code-language"
        versions={checks}
      />
      <Notice tone="warning" title="Transmettez le corps brut">
        Dès qu’un framework analyse le corps de la requête, la signature ne
        correspond plus.
      </Notice>
      <h2 id="answer">Répondez sous 10 secondes</h2>
      <p>
        Renvoyez d’abord un statut 2xx, puis traitez l’événement. Une réponse
        lente compte comme un échec.
      </p>
      <h2 id="retries">Si votre serveur est injoignable</h2>
      <p>
        Nous réessayons jusqu’à obtenir une réponse. Après le dernier essai,
        l’événement reste 30 jours dans le tableau de bord.
      </p>
      <ProseTable label="Si votre serveur est injoignable">
        <thead>
          <tr>
            <th>Essai</th>
            <th>Envoi</th>
          </tr>
        </thead>
        <tbody>
          {(version === "4"
            ? [...attempts, "Après 8 heures", "Après 24 heures"]
            : attempts
          ).map((after, index) => (
            <tr key={after}>
              <th scope="row">{index + 1}</th>
              <td>{after}</td>
            </tr>
          ))}
        </tbody>
      </ProseTable>
      <h2 id="test">Tester sur votre poste</h2>
      <p>
        Cette commande redirige les événements de test vers un serveur local.
      </p>
      <CodeCommand command="invoices listen --forward-to localhost:3000/webhooks" />
    </>
  );
}

const row = {
  display: "flex",
  flexWrap: "wrap",
  alignItems: "center",
  gap: "var(--space-4)",
} as const;

function Helpful() {
  const [rating, setRating] = useState<Rating>();
  const [isSent, setIsSent] = useState(false);
  const { state, run } = useFeedback();
  const isDone = isSent || rating === "good";
  return (
    <ContentTransition value={isDone ? "thanks" : (rating ?? "ask")}>
      {isDone ? (
        <p style={{ margin: 0, lineHeight: "28px" }}>Merci pour votre retour</p>
      ) : (
        <>
          <div style={row}>
            <strong style={{ marginInlineEnd: "auto" }}>
              Cette page vous a-t-elle aidé ?
            </strong>
            <MessageRating
              value={rating}
              onValueChange={setRating}
              goodLabel="Utile"
              badLabel="Pas utile"
            />
          </div>
          {rating === "bad" && (
            <Textarea
              aria-label="Que manque-t-il ?"
              placeholder="Je cherchais…"
              minRows={2}
              style={{ marginTop: "var(--space-6)" }}
              footer={
                <FeedbackButton
                  tone="secondary"
                  size="small"
                  feedback={state}
                  style={{ marginInlineStart: "auto" }}
                  onClick={() =>
                    void run(async () => {
                      await new Promise((resolve) => {
                        window.setTimeout(resolve, 900);
                      });
                      window.setTimeout(() => setIsSent(true), 1200);
                    })
                  }
                >
                  Envoyer
                </FeedbackButton>
              }
            />
          )}
        </>
      )}
    </ContentTransition>
  );
}

export function Guide() {
  const pages = useGuidePages();
  const sections = useSections();
  const [pageId, setPageId] = useState("receive");
  const [version, setVersion] = useState<Version>("4");
  const [isSearching, setIsSearching] = useState(false);
  const [asked, setAsked] = useState<{ readonly section?: string }>({});
  const article = useRef<HTMLElement>(null);
  const view = useRef<HTMLDivElement>(null);
  const isNarrow = useNarrow(1400);
  const isPhone = useNarrow(600);

  const at = Math.max(
    0,
    pages.findIndex(({ id }) => id === pageId),
  );
  const page = pages[at]!;
  const before = pages[at - 1] ?? pages.at(-1)!;
  const after = pages[at + 1] ?? pages[0]!;
  const hasSections = page.id === "receive";
  const go = (id: string, section?: string) => {
    setPageId(id);
    setAsked({ section });
  };
  useEffect(() => {
    if (asked.section === undefined) view.current?.scrollTo({ top: 0 });
    else
      document
        .getElementById(asked.section)
        ?.scrollIntoView({ block: "start" });
  }, [asked, pageId]);
  const link = (id: string) => ({
    current: id === pageId,
    onClick: () => go(id),
    children: pages.find((each) => each.id === id)?.title,
  });
  const contents = hasSections && (
    <PageContents
      breakpoint={1400}
      items={sections}
      style={
        isNarrow
          ? undefined
          : {
              flex: "none",
              width: 176,
              margin: "var(--space-12) var(--space-6) 0 0",
            }
      }
    />
  );
  return (
    <SidebarProvider>
      <div style={{ height: "100dvh" }}>
        <Page>
          <header
            style={{
              display: "flex",
              alignItems: "center",
              gap: "var(--space-4)",
              padding: "var(--space-6) var(--space-8)",
            }}
          >
            <SidebarTrigger />
            {!isPhone && <Icon icon={BookOpen} size={20} />}
            <strong style={{ marginInlineEnd: "auto" }}>
              Docs facturation
            </strong>
            {isPhone ? (
              <IconButton
                label="Rechercher"
                tone="plain"
                onClick={() => setIsSearching(true)}
              >
                <Icon icon={Search} size={20} />
              </IconButton>
            ) : (
              <Button
                tone="secondary"
                leading={<Icon icon={Search} />}
                trailing={<Shortcut keys={["mod", "K"]} />}
                onClick={() => setIsSearching(true)}
              >
                Rechercher
              </Button>
            )}
            <Select
              label="Version"
              value={version}
              onValueChange={setVersion}
              options={[
                { value: "4", label: "4.2" },
                { value: "3", label: "3.9" },
              ]}
              style={{ width: 80 }}
            />
          </header>
          <div style={{ display: "flex", flex: 1, minHeight: 0 }}>
            <Sidebar label="Documentation" style={{ width: 216 }}>
              <SidebarContent>
                <SidebarGroup heading="Premiers pas">
                  <SidebarItem {...link("intro")} />
                  <SidebarItem {...link("quickstart")} />
                  <SidebarItem {...link("keys")} />
                </SidebarGroup>
                <SidebarGroup>
                  <SidebarBranch label="Factures">
                    <SidebarItem {...link("create")} />
                    <SidebarItem {...link("correct")} />
                    <SidebarBranch label="Fichiers PDF">
                      <SidebarItem {...link("languages")} />
                      <SidebarItem {...link("logo")} />
                    </SidebarBranch>
                  </SidebarBranch>
                  <SidebarBranch label="Webhooks">
                    <SidebarItem {...link("receive")} />
                    <SidebarItem {...link("events")} />
                  </SidebarBranch>
                  <SidebarItem {...link("limits")} />
                </SidebarGroup>
              </SidebarContent>
            </Sidebar>
            <Surface
              radius="section"
              render={<main />}
              style={{
                display: "flex",
                flex: 1,
                flexDirection: isNarrow ? "column" : "row-reverse",
                minWidth: 0,
                overflow: "clip",
                margin: "0 var(--space-4) var(--space-4)",
              }}
            >
              {!isNarrow && contents}
              <ScrollArea
                key={page.id}
                viewportRef={view}
                style={{ flex: 1 }}
                viewportProps={
                  isPhone ? { style: { marginInlineEnd: 0 } } : undefined
                }
              >
                <div
                  style={{
                    maxWidth: 640,
                    padding: isPhone
                      ? "var(--space-5) var(--space-8) var(--space-8)"
                      : \`\${isNarrow ? "var(--space-5)" : "var(--space-12)"} var(--space-16) var(--space-12)\`,
                  }}
                >
                  {isNarrow && contents}
                  <article
                    ref={article}
                    style={{
                      ...column,
                      gap: "var(--space-12)",
                    }}
                  >
                    {version === "3" && (
                      <Notice
                        title="Vous lisez la version 3"
                        actions={
                          <Button
                            tone="secondary"
                            size="compact"
                            onClick={() => setVersion("4")}
                          >
                            Voir la v4
                          </Button>
                        }
                      >
                        La version 4 réessaie pendant toute une journée.
                      </Notice>
                    )}
                    <Prose>
                      <h1>{page.title}</h1>
                      <p>{page.lead}</p>
                      <div style={row}>
                        <InlineMeta
                          uniform
                          items={[
                            "Mis à jour le 14 décembre",
                            "4 min de lecture",
                          ]}
                          style={{
                            marginInlineEnd: "auto",
                            color: "var(--color-text-2)",
                            fontSize: "var(--text-note)",
                          }}
                        />
                        <CopyButton
                          labelled
                          tone="quiet"
                          label="Copier pour IA"
                          text={() => article.current?.innerText ?? ""}
                        />
                      </div>
                      {hasSections && <ReceiveWebhooks version={version} />}
                    </Prose>
                    <Separator />
                    <Helpful key={page.id} />
                    <ButtonPair
                      first={{
                        label: before.title,
                        icon: ArrowLeft,
                        tone: "secondary",
                        onClick: () => go(before.id),
                      }}
                      second={{
                        label: after.title,
                        icon: ArrowRight,
                        tone: "primary",
                        onClick: () => go(after.id),
                      }}
                    />
                  </article>
                </div>
              </ScrollArea>
            </Surface>
          </div>
        </Page>
      </div>
      <CommandDialog
        open={isSearching}
        onOpenChange={setIsSearching}
        hotkey="k"
        label="Rechercher dans la doc"
      >
        <Command>
          <CommandInput placeholder="Rechercher dans la doc" />
          <CommandList>
            <CommandEmpty />
            <CommandGroup heading="Pages">
              {pages.map(({ id, title, lead }) => (
                <CommandItem
                  key={id}
                  keywords={[lead]}
                  description={lead}
                  value={title}
                  onSelect={() => go(id)}
                >
                  {title}
                </CommandItem>
              ))}
            </CommandGroup>
            <CommandGroup heading="Recevoir des webhooks">
              {sections.map(({ id, label }) => (
                <CommandItem key={id} onSelect={() => go("receive", id)}>
                  {label}
                </CommandItem>
              ))}
            </CommandGroup>
          </CommandList>
        </Command>
      </CommandDialog>
    </SidebarProvider>
  );
}`,"before-the-text":`import { FileX } from "lucide-react";
import { useEffect, useState } from "react";
import { Button } from "./ui/button";
import { Card } from "./ui/card";
import { ContentTransition } from "./ui/content-transition";
import { EmptyState } from "./ui/empty-state";
import { ErrorBanner } from "./ui/notice";
import { SegmentedControl } from "./ui/segmented-control";
import { SkeletonGroup, SkeletonShape } from "./ui/skeleton-shape";

const column = {
  display: "flex",
  flexDirection: "column",
  gap: "var(--space-8)",
} as const;

export function BeforeTheText() {
  const [state, setState] = useState("missing");
  useEffect(() => {
    if (state !== "retrying") return undefined;
    const timer = window.setTimeout(() => setState("missing"), 1600);
    return () => window.clearTimeout(timer);
  }, [state]);
  const isLoading = state === "loading" || state === "retrying";
  return (
    <div style={{ ...column, alignItems: "center", width: "100%" }}>
      <SegmentedControl
        label="État"
        options={[
          { value: "loading", label: "Chargement" },
          { value: "missing", label: "Introuvable" },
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
              <SkeletonShape shape="text" count={3} />
              <SkeletonShape
                shape="text"
                count={4}
                style={{ marginTop: "var(--space-12)" }}
              />
            </SkeletonGroup>
          }
          style={{ flex: 1 }}
        >
          {state === "failed" ? (
            <ErrorBanner
              title="Impossible de charger cette page"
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
              Vérifiez votre connexion puis réessayez.
            </ErrorBanner>
          ) : (
            <EmptyState
              icon={FileX}
              title="«\xA0Corriger une facture\xA0» n’existe pas en version 3"
              description="Les corrections ont été ajoutées dans la version 4."
              actions={
                <Button tone="primary" onClick={() => setState("loading")}>
                  Ouvrir la v4
                </Button>
              }
            />
          )}
        </ContentTransition>
      </Card>
    </div>
  );
}`}};export{e as default};