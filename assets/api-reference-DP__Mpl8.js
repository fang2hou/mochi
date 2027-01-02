var e={texts:{exampleEndpoint:`Point d’entrée avec requête et réponse`,exampleOutcomes:`Résultats d’une requête de test`,title:`API Factures`,endpoint:`Point d’entrée`,createShort:`Créer`,getShort:`Consulter`,listShort:`Lister`,create:`Créer une facture`,createLead:`Enregistre la facture comme brouillon. Rien n’est encore envoyé au client.`,get:`Consulter une facture`,getLead:`Renvoie une facture accompagnée de son statut de paiement actuel.`,list:`Lister les factures`,listLead:`Renvoie vos factures, de la plus récente à la plus ancienne.`,parameters:`Paramètres`,required:`Requis`,fields:`Champs`,language:`Langage`,copyPath:`Copier l’URL`,customer:`Identifiant du client facturé.`,lines:`Postes facturés, dans leur ordre d’impression.`,description:`Libellé de la ligne, jusqu’à 200 caractères.`,quantity:`Accepte jusqu’à trois décimales.`,unitPrice:`Dans la plus petite unité de la devise, par exemple 1240 pour 12,40\xA0€.`,currency:`Code à trois lettres tel que EUR. Par défaut, la devise de votre compte s’applique.`,due:`Date limite de règlement. Par défaut, 30 jours après l’envoi.`,reminder:`Relance le client si la facture reste impayée.`,daysAfter:`Nombre de jours après l’échéance.`,copyTo:`Adresse e-mail recevant une copie.`,id:`Identifiant de la facture.`,expand:`Renvoie l’objet client complet plutôt que son seul identifiant.`,status:`Filtre sur ce statut\xA0: draft, sent, paid ou overdue.`,limit:`Nombre d’éléments par page, de 1 à 100. La valeur par défaut est 20.`,after:`Reprend la liste après la facture portant cet identifiant.`,response:`Réponse`,sendTest:`Tester l’appel`,sending:`Envoi`,testResult:e=>`Réponse de test en ${e}`,created:`Facture créée`,createdText:`Le brouillon est enregistré. Envoyez-le dès que vous êtes prêt.`,found:`Facture trouvée`,foundText:`La réponse indique toujours le statut à jour.`,listed:`Factures récupérées`,listedText:`Si has_more vaut true, d’autres factures suivent.`,invalid:`Champ invalide`,invalidText:`L’erreur précise le champ à corriger.`,unauthorized:`Clé API refusée`,unauthorizedText:`La clé est absente ou a été révoquée.`,missing:`Facture introuvable`,missingText:`Une clé de test ne peut pas accéder aux factures réelles.`,limited:`Trop de requêtes`,limitedText:`Patientez le nombre de secondes indiqué par retry_after avant de réessayer.`,outcome:`Résultat`,outcomeSending:`Envoi`,outcomeCreated:`Créée`,outcomeRefused:`Refusée`,outcomeOffline:`Sans réponse`,refusedText:`Cette clé de test a été révoquée le 12 décembre.`,newKey:`Créer une clé`,offline:`Le serveur n’a pas répondu`,offlineText:`Aucune facture n’a été créée. Vous pouvez relancer la requête sans risque.`,tryAgain:`Réessayer`,currencyCode:`EUR`,lineText:`Atelier pratique de deux jours`},code:{"endpoint-page":`import { Braces, Play } from "lucide-react";
import { useState } from "react";
import { Badge, type BadgeTone } from "./ui/badge";
import { CodeBlock } from "./ui/code-block";
import { CodeVersions } from "./ui/code-versions";
import {
  Collapsible,
  CollapsiblePanel,
  CollapsibleTrigger,
} from "./ui/collapsible";
import { ContentTransition } from "./ui/content-transition";
import { CopyButton } from "./ui/copy-button";
import { FeedbackButton } from "./ui/feedback";
import { Icon } from "./ui/icon";
import { DescriptionList } from "./ui/metadata";
import { Page } from "./ui/page";
import { ScrollArea } from "./ui/scroll-area";
import { SegmentedControl } from "./ui/segmented-control";
import { Surface } from "./ui/surface";
import { useNarrow } from "./ui/use-narrow";

const address = "https://api.example.com/v4";

type EndpointId = "create" | "get" | "list";

interface Parameter {
  readonly name: string;
  readonly type: string;
  readonly required?: boolean;
  readonly text: string;
  readonly fields?: readonly Parameter[];
}

interface Answer {
  readonly status: string;
  readonly tone: BadgeTone;
  readonly title: string;
  readonly text: string;
  readonly body: string;
}

interface Endpoint {
  readonly id: EndpointId;
  readonly method: string;
  readonly path: string;
  readonly title: string;
  readonly lead: string;
  readonly parameters: readonly Parameter[];
  readonly curl: string;
  readonly typescript: string;
  readonly python: string;
  readonly answers: readonly Answer[];
}

const inLines = (value: unknown) => JSON.stringify(value, null, 2);

function useEndpoints(): readonly Endpoint[] {
  const invoice = {
    id: "inv_1042",
    status: "draft",
    customer: "cus_4182",
    currency: "EUR",
    total: 248000,
    due_on: "2027-01-31",
  };
  const unauthorized: Answer = {
    status: "401",
    tone: "danger",
    title: "Clé API refusée",
    text: "La clé est absente ou a été révoquée.",
    body: inLines({ error: { code: "key_not_accepted" } }),
  };
  const invalid = (field: string): Answer => ({
    status: "400",
    tone: "danger",
    title: "Champ invalide",
    text: "L’erreur précise le champ à corriger.",
    body: inLines({ error: { code: "invalid_field", field } }),
  });
  const limited: Answer = {
    status: "429",
    tone: "warning",
    title: "Trop de requêtes",
    text: "Patientez le nombre de secondes indiqué par retry_after avant de réessayer.",
    body: inLines({ error: { code: "too_many_requests", retry_after: 12 } }),
  };
  return [
    {
      id: "create",
      method: "POST",
      path: "/invoices",
      title: "Créer une facture",
      lead: "Enregistre la facture comme brouillon. Rien n’est encore envoyé au client.",
      parameters: [
        {
          name: "customer",
          type: "string",
          required: true,
          text: "Identifiant du client facturé.",
        },
        {
          name: "lines",
          type: "array",
          required: true,
          text: "Postes facturés, dans leur ordre d’impression.",
          fields: [
            {
              name: "description",
              type: "string",
              required: true,
              text: "Libellé de la ligne, jusqu’à 200 caractères.",
            },
            {
              name: "unit_price",
              type: "integer",
              required: true,
              text: "Dans la plus petite unité de la devise, par exemple 1240 pour 12,40\xA0€.",
            },
            {
              name: "quantity",
              type: "number",
              text: "Accepte jusqu’à trois décimales.",
            },
          ],
        },
        {
          name: "currency",
          type: "string",
          text: "Code à trois lettres tel que EUR. Par défaut, la devise de votre compte s’applique.",
        },
        {
          name: "due_on",
          type: "date",
          text: "Date limite de règlement. Par défaut, 30 jours après l’envoi.",
        },
        {
          name: "reminder",
          type: "object",
          text: "Relance le client si la facture reste impayée.",
          fields: [
            {
              name: "days_after",
              type: "integer",
              text: "Nombre de jours après l’échéance.",
            },
            {
              name: "copy_to",
              type: "string",
              text: "Adresse e-mail recevant une copie.",
            },
          ],
        },
      ],
      curl: \`curl \${address}/invoices \\\\
  -H "Authorization: Bearer $API_KEY" \\\\
  --json '{
    "customer": "cus_4182",
    "lines": [{
      "description": "\${"Atelier pratique de deux jours"}",
      "unit_price": 124000,
      "quantity": 2
    }]
  }'\`,
      typescript: \`await client.invoices.create({
  customer: "cus_4182",
  lines: [{
    description: "\${"Atelier pratique de deux jours"}",
    unitPrice: 124000,
    quantity: 2,
  }],
});\`,
      python: \`client.invoices.create(
    customer="cus_4182",
    lines=[{
        "description": "\${"Atelier pratique de deux jours"}",
        "unit_price": 124000,
        "quantity": 2,
    }],
)\`,
      answers: [
        {
          status: "201",
          tone: "success",
          title: "Facture créée",
          text: "Le brouillon est enregistré. Envoyez-le dès que vous êtes prêt.",
          body: inLines(invoice),
        },
        invalid("lines[0].unit_price"),
        unauthorized,
        limited,
      ],
    },
    {
      id: "get",
      method: "GET",
      path: "/invoices/{id}",
      title: "Consulter une facture",
      lead: "Renvoie une facture accompagnée de son statut de paiement actuel.",
      parameters: [
        {
          name: "id",
          type: "string",
          required: true,
          text: "Identifiant de la facture.",
        },
        {
          name: "expand",
          type: "boolean",
          text: "Renvoie l’objet client complet plutôt que son seul identifiant.",
        },
      ],
      curl: \`curl \${address}/invoices/inv_1042 \\\\
  -H "Authorization: Bearer $API_KEY"\`,
      typescript: \`await client.invoices.get("inv_1042");\`,
      python: \`client.invoices.get("inv_1042")\`,
      answers: [
        {
          status: "200",
          tone: "success",
          title: "Facture trouvée",
          text: "La réponse indique toujours le statut à jour.",
          body: inLines({ ...invoice, status: "paid" }),
        },
        unauthorized,
        {
          status: "404",
          tone: "danger",
          title: "Facture introuvable",
          text: "Une clé de test ne peut pas accéder aux factures réelles.",
          body: inLines({ error: { code: "invoice_not_found" } }),
        },
      ],
    },
    {
      id: "list",
      method: "GET",
      path: "/invoices",
      title: "Lister les factures",
      lead: "Renvoie vos factures, de la plus récente à la plus ancienne.",
      parameters: [
        {
          name: "status",
          type: "string",
          text: "Filtre sur ce statut\xA0: draft, sent, paid ou overdue.",
        },
        {
          name: "limit",
          type: "integer",
          text: "Nombre d’éléments par page, de 1 à 100. La valeur par défaut est 20.",
        },
        {
          name: "after",
          type: "string",
          text: "Reprend la liste après la facture portant cet identifiant.",
        },
      ],
      curl: \`curl "\${address}/invoices?status=overdue" \\\\
  -H "Authorization: Bearer $API_KEY"\`,
      typescript: \`await client.invoices.list({
  status: "overdue",
});\`,
      python: \`client.invoices.list(status="overdue")\`,
      answers: [
        {
          status: "200",
          tone: "success",
          title: "Factures récupérées",
          text: "Si has_more vaut true, d’autres factures suivent.",
          body: inLines({
            has_more: true,
            invoices: [
              { id: "inv_1038", total: 86000 },
              { id: "inv_1031", total: 412000 },
            ],
          }),
        },
        invalid("status"),
        unauthorized,
      ],
    },
  ];
}

const column = {
  display: "flex",
  flexDirection: "column",
  gap: "var(--space-8)",
  minWidth: 0,
} as const;

const heading = {
  margin: 0,
  color: "var(--color-text-strong)",
  fontSize: "var(--text-title)",
  lineHeight: "var(--leading-title)",
} as const;

function Parameters({
  parameters,
}: {
  readonly parameters: readonly Parameter[];
}) {
  return (
    <DescriptionList
      layout="stacked"
      items={parameters.map(({ name, type, required, text, fields }) => [
        name,
        fields === undefined ? (
          text
        ) : (
          <>
            {text}
            <Collapsible defaultOpen={name === "lines"}>
              <CollapsibleTrigger trailing={fields.length}>
                Champs
              </CollapsibleTrigger>
              <CollapsiblePanel framed>
                <Parameters parameters={fields} />
              </CollapsiblePanel>
            </Collapsible>
          </>
        ),
        <>
          <code>{type}</code>
          {required && <Badge leading={null}>Requis</Badge>}
        </>,
      ])}
    />
  );
}

function AnswerText({ tone, title, text }: Omit<Answer, "status" | "body">) {
  return (
    <div style={{ ...column, gap: "var(--space-2)", alignItems: "start" }}>
      <Badge tone={tone}>{title}</Badge>
      <span
        style={{
          color: "var(--color-text-2)",
          fontSize: "var(--text-note)",
          lineHeight: "var(--leading-note)",
        }}
      >
        {text}
      </span>
    </div>
  );
}

function RequestAndAnswer({ endpoint }: { readonly endpoint: Endpoint }) {
  const [status, setStatus] = useState(endpoint.answers[0]!.status);
  const [isSending, setIsSending] = useState(false);
  const [took, setTook] = useState<number>();
  const answer = endpoint.answers.find((each) => each.status === status)!;
  const send = async () => {
    setIsSending(true);
    await new Promise((resolve) => {
      window.setTimeout(resolve, 1200);
    });
    setIsSending(false);
    setStatus(endpoint.answers[0]!.status);
    setTook(148 + Math.round(Math.random() * 60));
  };
  return (
    <div style={column}>
      <CodeVersions
        label="Langage"
        storageKey="code-language"
        versions={[
          { value: "curl", label: "cURL", code: endpoint.curl },
          {
            value: "typescript",
            label: "TypeScript",
            code: endpoint.typescript,
          },
          { value: "python", label: "Python", code: endpoint.python },
        ]}
      />
      <FeedbackButton
        tone="primary"
        feedback={isSending ? "working" : "idle"}
        workingLabel="Envoi"
        leading={<Icon icon={Play} />}
        style={{ width: "100%" }}
        onClick={() => void send()}
      >
        Tester l’appel
      </FeedbackButton>
      <div
        style={{
          display: "flex",
          flexWrap: "wrap",
          alignItems: "center",
          justifyContent: "space-between",
          gap: "var(--space-4)",
          marginTop: "var(--space-4)",
        }}
      >
        <h2 style={heading}>Réponse</h2>
        <SegmentedControl
          label="Réponse"
          size="compact"
          options={endpoint.answers.map((each) => ({
            value: each.status,
            label: each.status,
          }))}
          value={status}
          onValueChange={(next) => {
            setStatus(next);
            setTook(undefined);
          }}
        />
      </div>
      <ContentTransition value={\`\${status} \${took ?? ""}\`}>
        <div style={column}>
          <AnswerText {...answer} />
          <CodeBlock
            fileName={
              took === undefined
                ? undefined
                : \`R\\xE9ponse de test en \${\`\${took} ms\`}\`
            }
            label="Réponse"
            code={answer.body}
          />
        </div>
      </ContentTransition>
    </div>
  );
}

export function EndpointPage() {
  const endpoints = useEndpoints();
  const [chosen, setChosen] = useState<EndpointId>("create");
  const endpoint = endpoints.find(({ id }) => id === chosen)!;
  const isPhone = useNarrow(600);
  return (
    <div style={{ height: "100dvh" }}>
      <Page>
        <header
          style={{
            display: "flex",
            flexWrap: "wrap",
            alignItems: "center",
            justifyContent: "space-between",
            gap: "var(--space-4) var(--space-8)",
            padding: "var(--space-6) var(--space-8)",
          }}
        >
          <strong
            style={{
              display: "flex",
              alignItems: "center",
              gap: "var(--space-4)",
            }}
          >
            <Icon icon={Braces} size={20} />
            API Factures
          </strong>
          <SegmentedControl
            label="Point d’entrée"
            options={[
              { value: "create", label: "Créer" },
              { value: "get", label: "Consulter" },
              { value: "list", label: "Lister" },
            ]}
            value={chosen}
            onValueChange={setChosen}
          />
        </header>
        <Surface
          radius="section"
          render={<main />}
          style={{
            display: "flex",
            flex: 1,
            minHeight: 0,
            overflow: "clip",
            margin: "0 var(--space-4) var(--space-4)",
          }}
        >
          <ScrollArea key={chosen} style={{ flex: 1 }}>
            <div
              style={{
                display: "grid",
                gridTemplateColumns:
                  "repeat(auto-fit, minmax(min(100%, 300px), 1fr))",
                gap: "var(--space-16) var(--space-12)",
                // The scroll bar has its own 16 px at the end.
                padding: isPhone
                  ? "var(--space-8) 0 var(--space-8) var(--space-8)"
                  : "var(--space-12) var(--space-4) var(--space-12) var(--space-12)",
              }}
            >
              <div style={column}>
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "var(--space-4)",
                  }}
                >
                  <Badge leading={null}>{endpoint.method}</Badge>
                  <code style={{ overflowWrap: "anywhere" }}>
                    {endpoint.path}
                  </code>
                  <CopyButton
                    text={\`\${address}\${endpoint.path}\`}
                    label="Copier l’URL"
                  />
                </div>
                <div>
                  <h1
                    style={{
                      ...heading,
                      fontSize: "var(--text-page)",
                      lineHeight: "var(--leading-page)",
                    }}
                  >
                    {endpoint.title}
                  </h1>
                  <p style={{ margin: "var(--space-3) 0 0" }}>
                    {endpoint.lead}
                  </p>
                </div>
                <h2 style={{ ...heading, marginTop: "var(--space-4)" }}>
                  Paramètres
                </h2>
                <Parameters parameters={endpoint.parameters} />
              </div>
              <RequestAndAnswer endpoint={endpoint} />
            </div>
          </ScrollArea>
        </Surface>
      </Page>
    </div>
  );
}`,outcomes:`import { KeyRound, Play } from "lucide-react";
import { type ReactNode, useEffect, useRef, useState } from "react";
import { Button } from "./ui/button";
import { Card, CardHeader, CardTitle } from "./ui/card";
import { CodeBlock } from "./ui/code-block";
import { ContentTransition } from "./ui/content-transition";
import { FeedbackButton } from "./ui/feedback";
import { Icon } from "./ui/icon";
import { Notice } from "./ui/notice";
import { SegmentedControl } from "./ui/segmented-control";
import { SkeletonGroup, SkeletonShape } from "./ui/skeleton-shape";

const column = {
  display: "flex",
  flexDirection: "column",
  gap: "var(--space-8)",
  minWidth: 0,
} as const;

type Outcome = "sending" | "created" | "refused" | "offline";

export function Outcomes() {
  const [outcome, setOutcome] = useState<Outcome>("refused");
  // Only a press on the button brings an answer; the state chosen by hand stays.
  const timer = useRef(0);
  useEffect(() => () => window.clearTimeout(timer.current), []);
  const send = () => {
    setOutcome("sending");
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setOutcome("created"), 1600);
  };
  const results: Readonly<Record<Outcome, ReactNode>> = {
    sending: null,
    created: (
      <div style={column}>
        <Notice tone="success" title="Facture créée">
          Le brouillon est enregistré. Envoyez-le dès que vous êtes prêt.
        </Notice>
        <CodeBlock
          label="Réponse"
          code={\`{
  "id": "inv_1042",
  "status": "draft",
  "total": 248000
}\`}
        />
      </div>
    ),
    refused: (
      <Notice
        tone="danger"
        title="Clé API refusée"
        actions={
          <Button
            tone="secondary"
            size="compact"
            leading={<Icon icon={KeyRound} />}
            onClick={send}
          >
            Créer une clé
          </Button>
        }
      >
        Cette clé de test a été révoquée le 12 décembre.
      </Notice>
    ),
    offline: (
      <Notice tone="danger" title="Le serveur n’a pas répondu">
        Aucune facture n’a été créée. Vous pouvez relancer la requête sans
        risque.
      </Notice>
    ),
  };
  return (
    <div style={{ ...column, alignItems: "center", width: 480 }}>
      <SegmentedControl
        label="Résultat"
        widths="own"
        options={[
          { value: "sending", label: "Envoi" },
          { value: "created", label: "Créée" },
          { value: "refused", label: "Refusée" },
          { value: "offline", label: "Sans réponse" },
        ]}
        value={outcome}
        onValueChange={(next) => {
          window.clearTimeout(timer.current);
          setOutcome(next);
        }}
      />
      <Card style={{ width: "100%" }}>
        <CardHeader>
          <CardTitle>Créer une facture</CardTitle>
        </CardHeader>
        <FeedbackButton
          tone="primary"
          feedback={outcome === "sending" ? "working" : "idle"}
          workingLabel="Envoi"
          leading={<Icon icon={Play} />}
          onClick={send}
        >
          {outcome === "offline" ? "Réessayer" : "Tester l’appel"}
        </FeedbackButton>
        <ContentTransition
          value={outcome}
          loading={outcome === "sending"}
          skeleton={
            <SkeletonGroup>
              <SkeletonShape shape="text" count={3} />
            </SkeletonGroup>
          }
        >
          {results[outcome]}
        </ContentTransition>
      </Card>
    </div>
  );
}`}};export{e as default};