var e={texts:{exampleAdd:`Ajout d’un serveur`,exampleConfiguration:`À partir d’une configuration`,exampleServer:`Un serveur et ses outils`,exampleStates:`En cas de problème`,addServer:`Ajouter un serveur MCP`,source:`Adresse, commande ou configuration JSON`,brokenJson:`Ce JSON ne contient aucun serveur. Copiez tout le bloc, accolades comprises.`,unreadable:`Collez une adresse commençant par https:// ou une commande.`,runsHere:`S’exécute sur cet ordinateur`,runsHereText:`Cette commande a accès à tout ce que vous pouvez faire. Continuez uniquement si vous faites confiance à son éditeur.`,name:`Nom`,key:`Clé API`,needsKey:`Ce serveur demande une clé API. Vous pouvez en créer une dans ses paramètres.`,wrongKey:`Le serveur a refusé cette clé. Vérifiez que vous l’avez copiée en entier.`,reach:`Joindre le serveur`,signIn:`Se connecter`,readTools:`Lire ses outils`,notFound:`Aucun serveur MCP à cette adresse`,notFoundText:`Beaucoup de serveurs répondent à une adresse terminée par /mcp.`,tryPath:`Essayer /mcp`,reads:`Peut voir`,foundReads:`Rechercher et ouvrir des pages, lister les modifications récentes`,changes:`Peut modifier`,foundChanges:`Créer, modifier, publier et supprimer des pages`,before:`Avant d’agir`,asksFirst:`Demande votre accord`,connect:`Associer`,add:`Ajouter`,added:e=>`« ${e} » a été ajouté`,addedText:`L’agent peut l’utiliser dès votre prochain message.`,addAnother:`Ajouter un autre`,always:`Accepter`,ask:`Demander`,never:`Refuser`,forAll:e=>`${e} : appliquer à tous`,changed:`Modifié`,toolChanged:e=>`« ${e} » a changé`,until:`Jusqu’ici`,now:`Maintenant`,publishBefore:`Publie une page dans le wiki`,publishNow:`Publie une page et l’envoie par e-mail hors de l’entreprise`,keepOff:`Garder désactivé`,review:`Examiner`,staysOff:`Il reste désactivé tant que vous ne l’autorisez pas à nouveau.`,search:`Rechercher des pages`,searchWhat:`Trouve des pages par mots-clés`,open:`Ouvrir une page`,openWhat:`Lit texte, images et commentaires`,recent:`Lister les modifications`,recentWhat:`Qui a modifié quoi, et quand`,create:`Créer une page`,createWhat:`En brouillon visible par vous seul`,edit:`Modifier une page`,editWhat:`Conserve la version précédente`,publish:`Publier une page`,publishWhat:`Dans le wiki et par e-mail`,remove:`Supprimer une page`,removeWhat:`Restaurable pendant 30 jours`,server:`Wiki d’équipe`,connected:`Associé`,more:`Plus`,reconnect:`Réassocier`,changeKey:`Changer la clé`,rename:`Renommer`,removeServer:`Retirer ce serveur`,address:`Adresse`,account:`Compte`,lastUse:`Dernier usage`,lastUseValue:`Il y a 5 min, Rechercher des pages`,readGroup:`Lecture`,changeGroup:`Modification`,state:`État`,stateLoading:`Chargement`,stateSignIn:`Déconnecté`,stateAway:`Injoignable`,stateNoTools:`Aucun outil`,signInAgain:`Reconnectez-vous`,signInAgainText:`Votre connexion a expiré le 21 déc. Les autorisations des outils sont conservées.`,signInButton:`Se connecter`,away:`Le serveur ne répond pas`,awayText:`Aucune réponse depuis 9 h 40. L’agent fonctionne sans lui en attendant.`,tryAgain:`Réessayer`,noTools:`Ce serveur ne propose aucun outil`,noToolsText:`Votre compte n’y a peut-être pas accès. Vérifiez auprès du responsable du wiki, puis réassociez le serveur.`,since:`Ajouté le`,sinceValue:`3 novembre`,allowAsking:`Accepter, mais demander`},code:{"add-server":`import { Check } from "lucide-react";
import { useEffect, useState } from "react";
import { AgentStepList, type AgentStepState } from "./ui/agent-steps";
import { Button } from "./ui/button";
import { Card, CardHeader, CardTitle } from "./ui/card";
import { CodeCommand } from "./ui/code-block";
import { EmptyState } from "./ui/empty-state";
import { FeedbackButton } from "./ui/feedback";
import { Field, FieldLabel, FieldMessage } from "./ui/field";
import { Input } from "./ui/input";
import { DescriptionList } from "./ui/metadata";
import { Notice } from "./ui/notice";
import { CenteredPage } from "./ui/page";
import { SecretField } from "./ui/secret-field";
import { Textarea } from "./ui/textarea";

interface ServerInput {
  readonly name: string;
  readonly url?: string;
  readonly command?: string;
  // What came as \`env\` or \`headers\` in a configuration.
  readonly secrets: Readonly<Record<string, string>>;
}

interface WrittenServer {
  readonly url?: string;
  readonly command?: string;
  readonly args?: readonly string[];
  readonly env?: Readonly<Record<string, string>>;
  readonly headers?: Readonly<Record<string, string>>;
}

function withoutSecrets(text: string): {
  readonly text: string;
  readonly secrets: Readonly<Record<string, string>>;
} {
  const found = Object.entries(readConfiguration(text)?.secrets ?? {}).filter(
    ([, secret]) => secret !== "" && !secret.startsWith("$"),
  );
  return {
    text: found.reduce(
      (rest, [name, secret]) =>
        rest.replaceAll(JSON.stringify(secret), () => \`"$\${name}"\`),
      text,
    ),
    secrets: Object.fromEntries(found),
  };
}

const nameFrom = (text: string) =>
  text.replace(/^(?:www|mcp|api)\\./, "").split(/[./]/)[0] ?? text;

function readConfiguration(text: string): ServerInput | undefined {
  try {
    const written = JSON.parse(text) as Record<string, unknown>;
    const servers = (written["mcpServers"] ?? written) as Readonly<
      Record<string, WrittenServer>
    >;
    const [first] = Object.entries(servers);
    if (first === undefined) return undefined;
    const [name, { url, command, args = [], env, headers }] = first;
    if (url === undefined && command === undefined) return undefined;
    return {
      name,
      ...(url === undefined
        ? { command: [command, ...args].join(" ") }
        : { url }),
      secrets: { ...headers, ...env },
    };
  } catch {
    return undefined;
  }
}

function readServer(pasted: string): ServerInput | undefined {
  const text = pasted.trim();
  if (text.startsWith("{")) return readConfiguration(text);
  if (/^https?:\\/\\/\\S+$/.test(text) && URL.canParse(text))
    return { name: nameFrom(new URL(text).hostname), url: text, secrets: {} };
  if (/^[\\w./-]+ \\S/.test(text)) {
    const package_ = text.split(" ").find((word) => word.includes("/"));
    return {
      name: package_?.split("/").at(-1) ?? text.split(" ")[0]!,
      command: text,
      secrets: {},
    };
  }
  return undefined;
}

type Problem = "notFound" | "needsKey" | "wrongKey";

function problemOf(server: ServerInput, key: string): Problem | undefined {
  if (server.url === undefined) return undefined;
  if (!new URL(server.url).pathname.startsWith("/mcp")) return "notFound";
  if (key === "") return "needsKey";
  return key.length < 8 ? "wrongKey" : undefined;
}

const column = {
  display: "flex",
  flexDirection: "column",
  gap: "var(--space-8)",
} as const;

interface ServerFormProps {
  readonly start: string;
}

function ServerForm({ start }: ServerFormProps) {
  const [text, setText] = useState(() => withoutSecrets(start).text);
  const [secrets, setSecrets] = useState(() => withoutSecrets(start).secrets);
  const [name, setName] = useState<string>();
  const [key, setKey] = useState("");
  const [asksKey, setAsksKey] = useState(false);
  const [step, setStep] = useState<number>();
  const [problem, setProblem] = useState<Problem>();
  const [isAdded, setAdded] = useState(false);
  const server = readServer(text);
  const isDone = step === 3;
  const isTrying = step !== undefined && !isDone && problem === undefined;

  // One step after the other; it stays at the one that failed.
  useEffect(() => {
    if (!isTrying || server === undefined) return undefined;
    const timer = window.setTimeout(() => {
      const found = problemOf(server, key);
      if (found === "notFound" && step === 0) setProblem(found);
      else if (found !== undefined && found !== "notFound" && step === 1) {
        setProblem(found);
        setAsksKey(true);
      } else setStep(step + 1);
    }, 900);
    return () => window.clearTimeout(timer);
  });

  const change = (next: string) => {
    const read = withoutSecrets(next);
    setText(read.text);
    setSecrets((now) => ({ ...now, ...read.secrets }));
    setStep(undefined);
    setProblem(undefined);
  };
  const tryIt = () => {
    setProblem(undefined);
    setStep(0);
  };
  const stateOf = (at: number): AgentStepState =>
    step === undefined || at > step
      ? "waiting"
      : at < step
        ? "done"
        : problem === undefined
          ? "running"
          : problem === "needsKey"
            ? "waiting"
            : "failed";

  if (isAdded)
    return (
      <Card size="large">
        <EmptyState
          icon={Check}
          title={\`\\xAB \${name ?? server?.name ?? ""} \\xBB a \\xE9t\\xE9 ajout\\xE9\`}
          description="L’agent peut l’utiliser dès votre prochain message."
          actions={
            <Button
              tone="primary"
              onClick={() => {
                setAdded(false);
                setAsksKey(false);
                setKey("");
                setName(undefined);
                change("");
              }}
            >
              Ajouter un autre
            </Button>
          }
        />
      </Card>
    );
  return (
    <Card size="large">
      <CardHeader>
        <CardTitle>Ajouter un serveur MCP</CardTitle>
      </CardHeader>
      <Field invalid={text.trim() !== "" && server === undefined}>
        <FieldLabel>Adresse, commande ou configuration JSON</FieldLabel>
        <Textarea
          minRows={1}
          maxRows={12}
          value={text}
          onValueChange={change}
          readOnly={isTrying}
          placeholder="https://mcp.example.com/mcp"
          spellCheck={false}
          autoCapitalize="none"
          style={{ fontFamily: "ui-monospace, Menlo, Consolas, monospace" }}
        />
        {server === undefined && (
          <FieldMessage
            error={
              text.trim() === ""
                ? undefined
                : text.trim().startsWith("{")
                  ? "Ce JSON ne contient aucun serveur. Copiez tout le bloc, accolades comprises."
                  : "Collez une adresse commençant par https:// ou une commande."
            }
          />
        )}
      </Field>
      {server !== undefined && (
        <>
          {server.command !== undefined && (
            <Notice tone="warning" title="S’exécute sur cet ordinateur">
              <div style={{ ...column, gap: "var(--space-4)" }}>
                Cette commande a accès à tout ce que vous pouvez faire.
                Continuez uniquement si vous faites confiance à son éditeur.
                {text.trim().startsWith("{") && (
                  <CodeCommand command={server.command} />
                )}
              </div>
            </Notice>
          )}
          <Field>
            <FieldLabel>Nom</FieldLabel>
            <Input value={name ?? server.name} onValueChange={setName} />
          </Field>
          {Object.keys(server.secrets).map((label) => (
            <Field key={label}>
              <FieldLabel>
                <code translate="no">{label}</code>
              </FieldLabel>
              <SecretField saved={secrets[label]?.slice(-4)} />
            </Field>
          ))}
          {asksKey && (
            <Field invalid={problem === "wrongKey"}>
              <FieldLabel>Clé API</FieldLabel>
              <SecretField value={key} onValueChange={setKey} autoFocus />
              <FieldMessage
                error={
                  problem === "wrongKey"
                    ? "Le serveur a refusé cette clé. Vérifiez que vous l’avez copiée en entier."
                    : undefined
                }
              >
                Ce serveur demande une clé API. Vous pouvez en créer une dans
                ses paramètres.
              </FieldMessage>
            </Field>
          )}
        </>
      )}
      <div style={{ display: "flex", justifyContent: "flex-end" }}>
        {isDone ? (
          <Button tone="primary" onClick={() => setAdded(true)}>
            Ajouter
          </Button>
        ) : (
          <FeedbackButton
            tone="primary"
            feedback={isTrying ? "working" : "idle"}
            disabled={server === undefined || (asksKey && key === "")}
            onClick={tryIt}
          >
            Associer
          </FeedbackButton>
        )}
      </div>
      {step !== undefined && (
        <AgentStepList
          steps={[
            { id: "reach", state: stateOf(0), text: "Joindre le serveur" },
            { id: "sign-in", state: stateOf(1), text: "Se connecter" },
            { id: "tools", state: stateOf(2), text: "Lire ses outils" },
          ]}
        />
      )}
      {problem === "notFound" && server?.url !== undefined && (
        <Notice
          tone="danger"
          title="Aucun serveur MCP à cette adresse"
          actions={
            <Button
              tone="secondary"
              size="compact"
              onClick={() => {
                setText(new URL("/mcp", server.url).href);
                tryIt();
              }}
            >
              Essayer /mcp
            </Button>
          }
        >
          Beaucoup de serveurs répondent à une adresse terminée par /mcp.
        </Notice>
      )}
      {isDone && (
        <DescriptionList
          items={[
            [
              "Peut voir",
              "Rechercher et ouvrir des pages, lister les modifications récentes",
            ],
            [
              "Peut modifier",
              "Créer, modifier, publier et supprimer des pages",
            ],
            ["Avant d’agir", "Demande votre accord"],
          ]}
        />
      )}
    </Card>
  );
}

export function AddServer() {
  return (
    <div style={{ display: "grid", width: "100%", minHeight: 720 }}>
      <CenteredPage style={{ placeItems: "start center" }}>
        <ServerForm start="https://wiki.example.com" />
      </CenteredPage>
    </div>
  );
}`,"from-configuration":`import { Check } from "lucide-react";
import { useEffect, useState } from "react";
import { AgentStepList, type AgentStepState } from "./ui/agent-steps";
import { Button } from "./ui/button";
import { Card, CardHeader, CardTitle } from "./ui/card";
import { CodeCommand } from "./ui/code-block";
import { EmptyState } from "./ui/empty-state";
import { FeedbackButton } from "./ui/feedback";
import { Field, FieldLabel, FieldMessage } from "./ui/field";
import { Input } from "./ui/input";
import { DescriptionList } from "./ui/metadata";
import { Notice } from "./ui/notice";
import { CenteredPage } from "./ui/page";
import { SecretField } from "./ui/secret-field";
import { Textarea } from "./ui/textarea";

interface ServerInput {
  readonly name: string;
  readonly url?: string;
  readonly command?: string;
  // What came as \`env\` or \`headers\` in a configuration.
  readonly secrets: Readonly<Record<string, string>>;
}

interface WrittenServer {
  readonly url?: string;
  readonly command?: string;
  readonly args?: readonly string[];
  readonly env?: Readonly<Record<string, string>>;
  readonly headers?: Readonly<Record<string, string>>;
}

function withoutSecrets(text: string): {
  readonly text: string;
  readonly secrets: Readonly<Record<string, string>>;
} {
  const found = Object.entries(readConfiguration(text)?.secrets ?? {}).filter(
    ([, secret]) => secret !== "" && !secret.startsWith("$"),
  );
  return {
    text: found.reduce(
      (rest, [name, secret]) =>
        rest.replaceAll(JSON.stringify(secret), () => \`"$\${name}"\`),
      text,
    ),
    secrets: Object.fromEntries(found),
  };
}

const nameFrom = (text: string) =>
  text.replace(/^(?:www|mcp|api)\\./, "").split(/[./]/)[0] ?? text;

function readConfiguration(text: string): ServerInput | undefined {
  try {
    const written = JSON.parse(text) as Record<string, unknown>;
    const servers = (written["mcpServers"] ?? written) as Readonly<
      Record<string, WrittenServer>
    >;
    const [first] = Object.entries(servers);
    if (first === undefined) return undefined;
    const [name, { url, command, args = [], env, headers }] = first;
    if (url === undefined && command === undefined) return undefined;
    return {
      name,
      ...(url === undefined
        ? { command: [command, ...args].join(" ") }
        : { url }),
      secrets: { ...headers, ...env },
    };
  } catch {
    return undefined;
  }
}

function readServer(pasted: string): ServerInput | undefined {
  const text = pasted.trim();
  if (text.startsWith("{")) return readConfiguration(text);
  if (/^https?:\\/\\/\\S+$/.test(text) && URL.canParse(text))
    return { name: nameFrom(new URL(text).hostname), url: text, secrets: {} };
  if (/^[\\w./-]+ \\S/.test(text)) {
    const package_ = text.split(" ").find((word) => word.includes("/"));
    return {
      name: package_?.split("/").at(-1) ?? text.split(" ")[0]!,
      command: text,
      secrets: {},
    };
  }
  return undefined;
}

type Problem = "notFound" | "needsKey" | "wrongKey";

function problemOf(server: ServerInput, key: string): Problem | undefined {
  if (server.url === undefined) return undefined;
  if (!new URL(server.url).pathname.startsWith("/mcp")) return "notFound";
  if (key === "") return "needsKey";
  return key.length < 8 ? "wrongKey" : undefined;
}

const column = {
  display: "flex",
  flexDirection: "column",
  gap: "var(--space-8)",
} as const;

interface ServerFormProps {
  readonly start: string;
}

function ServerForm({ start }: ServerFormProps) {
  const [text, setText] = useState(() => withoutSecrets(start).text);
  const [secrets, setSecrets] = useState(() => withoutSecrets(start).secrets);
  const [name, setName] = useState<string>();
  const [key, setKey] = useState("");
  const [asksKey, setAsksKey] = useState(false);
  const [step, setStep] = useState<number>();
  const [problem, setProblem] = useState<Problem>();
  const [isAdded, setAdded] = useState(false);
  const server = readServer(text);
  const isDone = step === 3;
  const isTrying = step !== undefined && !isDone && problem === undefined;

  // One step after the other; it stays at the one that failed.
  useEffect(() => {
    if (!isTrying || server === undefined) return undefined;
    const timer = window.setTimeout(() => {
      const found = problemOf(server, key);
      if (found === "notFound" && step === 0) setProblem(found);
      else if (found !== undefined && found !== "notFound" && step === 1) {
        setProblem(found);
        setAsksKey(true);
      } else setStep(step + 1);
    }, 900);
    return () => window.clearTimeout(timer);
  });

  const change = (next: string) => {
    const read = withoutSecrets(next);
    setText(read.text);
    setSecrets((now) => ({ ...now, ...read.secrets }));
    setStep(undefined);
    setProblem(undefined);
  };
  const tryIt = () => {
    setProblem(undefined);
    setStep(0);
  };
  const stateOf = (at: number): AgentStepState =>
    step === undefined || at > step
      ? "waiting"
      : at < step
        ? "done"
        : problem === undefined
          ? "running"
          : problem === "needsKey"
            ? "waiting"
            : "failed";

  if (isAdded)
    return (
      <Card size="large">
        <EmptyState
          icon={Check}
          title={\`\\xAB \${name ?? server?.name ?? ""} \\xBB a \\xE9t\\xE9 ajout\\xE9\`}
          description="L’agent peut l’utiliser dès votre prochain message."
          actions={
            <Button
              tone="primary"
              onClick={() => {
                setAdded(false);
                setAsksKey(false);
                setKey("");
                setName(undefined);
                change("");
              }}
            >
              Ajouter un autre
            </Button>
          }
        />
      </Card>
    );
  return (
    <Card size="large">
      <CardHeader>
        <CardTitle>Ajouter un serveur MCP</CardTitle>
      </CardHeader>
      <Field invalid={text.trim() !== "" && server === undefined}>
        <FieldLabel>Adresse, commande ou configuration JSON</FieldLabel>
        <Textarea
          minRows={1}
          maxRows={12}
          value={text}
          onValueChange={change}
          readOnly={isTrying}
          placeholder="https://mcp.example.com/mcp"
          spellCheck={false}
          autoCapitalize="none"
          style={{ fontFamily: "ui-monospace, Menlo, Consolas, monospace" }}
        />
        {server === undefined && (
          <FieldMessage
            error={
              text.trim() === ""
                ? undefined
                : text.trim().startsWith("{")
                  ? "Ce JSON ne contient aucun serveur. Copiez tout le bloc, accolades comprises."
                  : "Collez une adresse commençant par https:// ou une commande."
            }
          />
        )}
      </Field>
      {server !== undefined && (
        <>
          {server.command !== undefined && (
            <Notice tone="warning" title="S’exécute sur cet ordinateur">
              <div style={{ ...column, gap: "var(--space-4)" }}>
                Cette commande a accès à tout ce que vous pouvez faire.
                Continuez uniquement si vous faites confiance à son éditeur.
                {text.trim().startsWith("{") && (
                  <CodeCommand command={server.command} />
                )}
              </div>
            </Notice>
          )}
          <Field>
            <FieldLabel>Nom</FieldLabel>
            <Input value={name ?? server.name} onValueChange={setName} />
          </Field>
          {Object.keys(server.secrets).map((label) => (
            <Field key={label}>
              <FieldLabel>
                <code translate="no">{label}</code>
              </FieldLabel>
              <SecretField saved={secrets[label]?.slice(-4)} />
            </Field>
          ))}
          {asksKey && (
            <Field invalid={problem === "wrongKey"}>
              <FieldLabel>Clé API</FieldLabel>
              <SecretField value={key} onValueChange={setKey} autoFocus />
              <FieldMessage
                error={
                  problem === "wrongKey"
                    ? "Le serveur a refusé cette clé. Vérifiez que vous l’avez copiée en entier."
                    : undefined
                }
              >
                Ce serveur demande une clé API. Vous pouvez en créer une dans
                ses paramètres.
              </FieldMessage>
            </Field>
          )}
        </>
      )}
      <div style={{ display: "flex", justifyContent: "flex-end" }}>
        {isDone ? (
          <Button tone="primary" onClick={() => setAdded(true)}>
            Ajouter
          </Button>
        ) : (
          <FeedbackButton
            tone="primary"
            feedback={isTrying ? "working" : "idle"}
            disabled={server === undefined || (asksKey && key === "")}
            onClick={tryIt}
          >
            Associer
          </FeedbackButton>
        )}
      </div>
      {step !== undefined && (
        <AgentStepList
          steps={[
            { id: "reach", state: stateOf(0), text: "Joindre le serveur" },
            { id: "sign-in", state: stateOf(1), text: "Se connecter" },
            { id: "tools", state: stateOf(2), text: "Lire ses outils" },
          ]}
        />
      )}
      {problem === "notFound" && server?.url !== undefined && (
        <Notice
          tone="danger"
          title="Aucun serveur MCP à cette adresse"
          actions={
            <Button
              tone="secondary"
              size="compact"
              onClick={() => {
                setText(new URL("/mcp", server.url).href);
                tryIt();
              }}
            >
              Essayer /mcp
            </Button>
          }
        >
          Beaucoup de serveurs répondent à une adresse terminée par /mcp.
        </Notice>
      )}
      {isDone && (
        <DescriptionList
          items={[
            [
              "Peut voir",
              "Rechercher et ouvrir des pages, lister les modifications récentes",
            ],
            [
              "Peut modifier",
              "Créer, modifier, publier et supprimer des pages",
            ],
            ["Avant d’agir", "Demande votre accord"],
          ]}
        />
      )}
    </Card>
  );
}

const configuration = \`{
  "mcpServers": {
    "warehouse": {
      "command": "npx",
      "args": ["-y", "@example/warehouse-mcp"],
      "env": { "WAREHOUSE_TOKEN": "wh_live_51f8a07c4e2b" }
    }
  }
}\`;

export function FromConfiguration() {
  return (
    <div style={{ display: "grid", width: "100%", minHeight: 860 }}>
      <CenteredPage style={{ placeItems: "start center" }}>
        <ServerForm start={configuration} />
      </CenteredPage>
    </div>
  );
}`,"one-server":`import {
  Ellipsis,
  KeyRound,
  Pencil,
  RotateCw,
  Server,
  Trash2,
} from "lucide-react";
import { useState } from "react";
import { Badge } from "./ui/badge";
import { Button, IconButton } from "./ui/button";
import { Card, CardTitle } from "./ui/card";
import {
  Dialog,
  DialogClose,
  DialogCloseButton,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "./ui/dialog";
import { Icon } from "./ui/icon";
import {
  Menu,
  MenuContent,
  MenuItem,
  MenuSeparator,
  MenuTrigger,
} from "./ui/menu";
import { DescriptionList } from "./ui/metadata";
import { Notice } from "./ui/notice";
import { Page, PageBody, PageColumn } from "./ui/page";
import { PageHeader, PageHeaderActions, PageTitle } from "./ui/page-header";
import { ScrollArea } from "./ui/scroll-area";
import { SegmentedControl } from "./ui/segmented-control";
import { Separator } from "./ui/separator";

const column = {
  display: "flex",
  flexDirection: "column",
  gap: "var(--space-8)",
} as const;

type Permission = "always" | "ask" | "never";

interface Tool {
  readonly id: string;
  readonly name: string;
  readonly what: string;
  readonly writes: boolean;
}

interface PermissionChoiceProps {
  readonly label: string;
  // Without one the tools below it have different ones.
  readonly value: Permission | undefined;
  readonly onChange: (value: Permission) => void;
  readonly disabled?: boolean;
}

function PermissionChoice({
  label,
  value,
  onChange,
  disabled = false,
}: PermissionChoiceProps) {
  return (
    <SegmentedControl
      size="compact"
      label={label}
      widths="own"
      disabled={disabled}
      options={[
        { value: "always", label: "Accepter" },
        { value: "ask", label: "Demander" },
        { value: "never", label: "Refuser" },
      ]}
      value={value}
      onValueChange={onChange}
    />
  );
}

const row = {
  display: "flex",
  alignItems: "center",
  gap: "var(--space-6)",
} as const;

const choiceRow = {
  ...row,
  flexWrap: "wrap",
  rowGap: "var(--space-3)",
} as const;

const quiet = {
  display: "block",
  color: "var(--color-text-2)",
  fontSize: "var(--text-label)",
  lineHeight: "var(--leading-label)",
} as const;

interface ToolGroupProps {
  readonly heading: string;
  readonly tools: readonly Tool[];
  readonly permissions: Readonly<Record<string, Permission>>;
  readonly changed: string | undefined;
  readonly onChange: (ids: readonly string[], value: Permission) => void;
}

function ToolGroup({
  heading,
  tools,
  permissions,
  changed,
  onChange,
}: ToolGroupProps) {
  const free = tools.map(({ id }) => id).filter((id) => id !== changed);
  const chosen = new Set(free.map((id) => permissions[id]));
  return (
    <Card>
      <div style={choiceRow}>
        <CardTitle render={<h3 />} style={{ flex: "1 1 180px" }}>
          {heading}
        </CardTitle>
        <PermissionChoice
          label={\`\${heading} : appliquer \\xE0 tous\`}
          value={chosen.size === 1 ? [...chosen][0] : undefined}
          onChange={(value) => onChange(free, value)}
        />
      </div>
      <Separator />
      <ul style={{ ...column, margin: 0, padding: 0, listStyle: "none" }}>
        {tools.map(({ id, name, what }) => (
          <li key={id} style={choiceRow}>
            <span className="ui-ink-box" style={{ flex: "1 1 180px" }}>
              <span style={{ ...row, gap: "var(--space-4)" }}>
                <strong>{name}</strong>
                {id === changed && <Badge tone="warning">Modifié</Badge>}
              </span>
              <span style={quiet}>{what}</span>
            </span>
            <PermissionChoice
              label={name}
              value={id === changed ? "never" : permissions[id]}
              disabled={id === changed}
              onChange={(value) => onChange([id], value)}
            />
          </li>
        ))}
      </ul>
    </Card>
  );
}

const sideBySide = {
  gridAutoFlow: "row",
  gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 200px), 1fr))",
  alignSelf: "stretch",
} as const;

interface ChangedToolProps {
  readonly open: boolean;
  readonly onOpenChange: (open: boolean) => void;
  readonly onAllow: () => void;
}

function ChangedTool({ open, onOpenChange, onAllow }: ChangedToolProps) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>{\`\\xAB \${"Publier une page"} \\xBB a chang\\xE9\`}</DialogTitle>
          <DialogCloseButton />
        </DialogHeader>
        <DescriptionList
          items={[
            ["Jusqu’ici", "Publie une page dans le wiki"],
            [
              "Maintenant",
              <strong key="now">
                Publie une page et l’envoie par e-mail hors de l’entreprise
              </strong>,
            ],
          ]}
        />
        <DialogFooter style={sideBySide}>
          <DialogClose render={<Button tone="ghost" />}>
            Garder désactivé
          </DialogClose>
          <Button tone="primary" onClick={onAllow}>
            Accepter, mais demander
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

export function OneServer() {
  const tools: readonly Tool[] = [
    {
      id: "search",
      name: "Rechercher des pages",
      what: "Trouve des pages par mots-clés",
      writes: false,
    },
    {
      id: "open",
      name: "Ouvrir une page",
      what: "Lit texte, images et commentaires",
      writes: false,
    },
    {
      id: "recent",
      name: "Lister les modifications",
      what: "Qui a modifié quoi, et quand",
      writes: false,
    },
    {
      id: "create",
      name: "Créer une page",
      what: "En brouillon visible par vous seul",
      writes: true,
    },
    {
      id: "edit",
      name: "Modifier une page",
      what: "Conserve la version précédente",
      writes: true,
    },
    {
      id: "publish",
      name: "Publier une page",
      what: "Dans le wiki et par e-mail",
      writes: true,
    },
    {
      id: "delete",
      name: "Supprimer une page",
      what: "Restaurable pendant 30 jours",
      writes: true,
    },
  ];
  const [permissions, setPermissions] = useState<
    Readonly<Record<string, Permission>>
  >({
    search: "always",
    open: "always",
    recent: "always",
    create: "ask",
    edit: "ask",
    publish: "never",
    delete: "never",
  });
  const [changed, setChanged] = useState<string | undefined>("publish");
  const [isReviewing, setReviewing] = useState(false);
  const change = (ids: readonly string[], value: Permission) =>
    setPermissions((now) => ({
      ...now,
      ...Object.fromEntries(ids.map((id) => [id, value])),
    }));
  const group = { permissions, changed, onChange: change };
  return (
    <div style={{ width: "100%", height: 760 }}>
      <Page>
        <PageHeader>
          <PageTitle
            icon={Server}
            title="Wiki d’équipe"
            status={<Badge tone="success">Associé</Badge>}
          />
          <PageHeaderActions>
            <Menu>
              <MenuTrigger
                render={
                  <IconButton label="Plus" tone="ghost" tooltipAlign="end">
                    <Icon icon={Ellipsis} size={20} />
                  </IconButton>
                }
              />
              <MenuContent label="Plus" align="end">
                <MenuItem>
                  <Icon icon={RotateCw} />
                  Réassocier
                </MenuItem>
                <MenuItem>
                  <Icon icon={KeyRound} />
                  Changer la clé
                </MenuItem>
                <MenuItem>
                  <Icon icon={Pencil} />
                  Renommer
                </MenuItem>
                <MenuSeparator />
                <MenuItem tone="danger">
                  <Icon icon={Trash2} />
                  Retirer ce serveur
                </MenuItem>
              </MenuContent>
            </Menu>
          </PageHeaderActions>
        </PageHeader>
        <PageBody
          columns="minmax(0, 640px)"
          style={{ justifyContent: "center" }}
        >
          <ScrollArea>
            <PageColumn>
              {changed !== undefined && (
                <Notice
                  tone="warning"
                  title={\`\\xAB \${"Publier une page"} \\xBB a chang\\xE9\`}
                  actions={
                    <Button
                      tone="primary"
                      size="compact"
                      onClick={() => setReviewing(true)}
                    >
                      Examiner
                    </Button>
                  }
                >
                  Il reste désactivé tant que vous ne l’autorisez pas à nouveau.
                </Notice>
              )}
              <Card>
                <DescriptionList
                  items={[
                    ["Ajouté le", "3 novembre"],
                    ["Adresse", "https://wiki.example.com/mcp"],
                    ["Compte", "maya@example.com"],
                    ["Dernier usage", "Il y a 5 min, Rechercher des pages"],
                  ]}
                />
              </Card>
              <ToolGroup
                heading="Lecture"
                tools={tools.filter(({ writes }) => !writes)}
                {...group}
              />
              <ToolGroup
                heading="Modification"
                tools={tools.filter(({ writes }) => writes)}
                {...group}
              />
            </PageColumn>
          </ScrollArea>
        </PageBody>
      </Page>
      <ChangedTool
        open={isReviewing}
        onOpenChange={setReviewing}
        onAllow={() => {
          setReviewing(false);
          setChanged(undefined);
          change(["publish"], "ask");
        }}
      />
    </div>
  );
}`,"server-states":`import { useEffect, useRef, useState } from "react";
import { Card, CardDescription, CardHeader, CardTitle } from "./ui/card";
import { ContentTransition } from "./ui/content-transition";
import { FeedbackButton } from "./ui/feedback";
import { Notice } from "./ui/notice";
import { SegmentedControl } from "./ui/segmented-control";
import { SkeletonGroup, SkeletonShape } from "./ui/skeleton-shape";

const column = {
  display: "flex",
  flexDirection: "column",
  gap: "var(--space-8)",
} as const;

export function ServerStates() {
  const [state, setState] = useState("signIn");
  const [isTrying, setTrying] = useState(false);
  const timer = useRef<number>(undefined);
  useEffect(() => () => window.clearTimeout(timer.current), []);
  const again = () => {
    setTrying(true);
    timer.current = window.setTimeout(() => setTrying(false), 1600);
  };
  const said = {
    signIn: [
      "Reconnectez-vous",
      "Votre connexion a expiré le 21 déc. Les autorisations des outils sont conservées.",
      "Se connecter",
    ],
    away: [
      "Le serveur ne répond pas",
      "Aucune réponse depuis 9 h 40. L’agent fonctionne sans lui en attendant.",
      "Réessayer",
    ],
    noTools: [
      "Ce serveur ne propose aucun outil",
      "Votre compte n’y a peut-être pas accès. Vérifiez auprès du responsable du wiki, puis réassociez le serveur.",
      "Réassocier",
    ],
  }[state];
  return (
    <div style={{ ...column, alignItems: "center", width: "100%" }}>
      <SegmentedControl
        label="État"
        widths="own"
        options={[
          { value: "loading", label: "Chargement" },
          { value: "signIn", label: "Déconnecté" },
          { value: "away", label: "Injoignable" },
          { value: "noTools", label: "Aucun outil" },
        ]}
        value={state}
        onValueChange={(next) => {
          window.clearTimeout(timer.current);
          setTrying(false);
          setState(next);
        }}
      />
      <Card style={{ width: 640, maxWidth: "100%", minHeight: 220 }}>
        <CardHeader>
          <CardTitle>Wiki d’équipe</CardTitle>
          <CardDescription>https://wiki.example.com/mcp</CardDescription>
        </CardHeader>
        <ContentTransition
          value={state}
          loading={state === "loading"}
          skeleton={
            <SkeletonGroup>
              <SkeletonShape shape="row" count={2} />
            </SkeletonGroup>
          }
        >
          {said !== undefined && (
            <Notice
              tone={state === "away" ? "danger" : "warning"}
              title={said[0]}
              actions={
                <FeedbackButton
                  tone="primary"
                  size="compact"
                  feedback={isTrying ? "working" : "idle"}
                  onClick={again}
                >
                  {said[2]}
                </FeedbackButton>
              }
            >
              {said[1]}
            </Notice>
          )}
        </ContentTransition>
      </Card>
    </div>
  );
}`}};export{e as default};