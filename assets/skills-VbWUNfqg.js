var e={texts:{exampleSkills:`Tous les skills`,exampleStates:`Chargement, vide, illisible`,title:`Skills`,add:`Ajouter`,addSkill:`Ajouter un skill`,installed:`Installés`,available:`Disponibles`,steps:`Étapes`,step1:`Rassembler les chiffres et les documents cités dans la demande.`,step2:`Les comparer à la version précédente et noter les écarts.`,step3:`Rédiger le résultat en indiquant la source de chaque chiffre.`,rules:`Règles`,rule1:`Signaler ce qui manque au lieu de deviner.`,rule2:`Ne rien envoyer sans demander d’abord.`,newVersion:e=>`La version ${e} est disponible`,newlyUses:e=>`Utilise désormais : ${e}`,update:`Mettre à jour`,uses:`Peut utiliser`,usesNothing:`Son propre texte uniquement`,from:`Origine`,version:`Version`,remove:`Retirer`,purpose:`Rôle`,noSkill:`Aucun fichier SKILL.md avec un nom et une description n’y a été trouvé.`,address:`Adresse`,chooseFile:`Choisir un fichier`,chooseFolder:`Choisir un dossier`,back:`Revenir`,cancel:`Annuler`,next:`Continuer`,fromYou:`Vous`,fromTeam:`Votre équipe`,report:`Rapport hebdomadaire`,reportWhat:`Résume ventes et tâches ouvertes le vendredi`,reportUses:`Fichier clients, Stockage cloud`,invoices:`Vérification de factures`,invoicesWhat:`Compare les factures aux commandes et paiements`,invoicesUses:`Factures`,invoicesNewUses:`Messagerie, pour envoyer des rappels`,minutes:`Comptes rendus des réunions de direction et de service`,minutesWhat:`Tire décisions et tâches d’un enregistrement`,minutesUses:`Agenda, Stockage cloud`,voice:`Ton et style`,voiceWhat:`Adapte les textes clients à notre style`,travel:`Demande de déplacement`,travelWhat:`Remplit le formulaire et calcule le total`,travelUses:`Agenda, Messagerie`,slides:`Vérification de diapositives`,slidesWhat:`Repère les fautes et chiffres incohérents`,slidesUses:`Stockage cloud`,comma:`, `,state:`État`,stateLoading:`Chargement`,stateEmpty:`Vide`,stateBroken:`Illisible`,broken:`Impossible de lire « Rapport hebdomadaire »`,brokenText:`Il manque une description dans les premières lignes de SKILL.md. Ajoutez-en une, puis relisez le fichier.`,readAgain:`Relire`,none:`Aucun skill pour le moment`,noneText:`Un skill indique à l’agent votre façon d’accomplir une tâche précise.`,hasUpdate:`Mise à jour`},code:{"all-skills":`import {
  FileChartColumn,
  FileText,
  FileUp,
  FolderUp,
  type LucideIcon,
  Luggage,
  Megaphone,
  NotebookPen,
  Plus,
  Presentation,
  Puzzle,
  ReceiptText,
  Trash2,
} from "lucide-react";
import { type ComponentProps, useRef, useState } from "react";
import { Badge } from "./ui/badge";
import { Button } from "./ui/button";
import { Card } from "./ui/card";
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
import {
  Drawer,
  DrawerBody,
  DrawerClose,
  DrawerContent,
  DrawerFooter,
  DrawerHeader,
  DrawerTitle,
} from "./ui/drawer";
import { Notice } from "./ui/notice";
import { FeedbackButton } from "./ui/feedback";
import { Field, FieldLabel, FieldMessage } from "./ui/field";
import { type ChangedFile, FileChanges } from "./ui/file-changes";
import { Icon } from "./ui/icon";
import { Input } from "./ui/input";
import { List, ListItem, ListRow, ListRowActions, ListText } from "./ui/list";
import { DescriptionList } from "./ui/metadata";
import { Page, PageBody, PageColumn } from "./ui/page";
import { PageHeader, PageHeaderActions, PageTitle } from "./ui/page-header";
import { Prose } from "./ui/prose";
import { ScrollArea } from "./ui/scroll-area";
import { Switch } from "./ui/switch";
import { Tabs, TabsList, TabsPanel, TabsTab } from "./ui/tabs";

interface Skill {
  readonly id: string;
  readonly name: string;
  readonly icon: LucideIcon;
  readonly what: string;
  readonly from: string;
  readonly version: string;
  // What it may use of the agent's tools.
  readonly uses: string;
  readonly on?: boolean;
  readonly update?: {
    readonly version: string;
    readonly uses: string;
    readonly files: readonly ChangedFile[];
  };
}

const column = {
  display: "flex",
  flexDirection: "column",
  gap: "var(--space-8)",
} as const;

function SkillText({ skill }: { readonly skill: Skill }) {
  return (
    <Prose size="compact">
      <p>{skill.what}</p>
      <h3>Étapes</h3>
      <ol>
        <li>Rassembler les chiffres et les documents cités dans la demande.</li>
        <li>Les comparer à la version précédente et noter les écarts.</li>
        <li>Rédiger le résultat en indiquant la source de chaque chiffre.</li>
      </ol>
      <h3>Règles</h3>
      <ul>
        <li>Signaler ce qui manque au lieu de deviner.</li>
        <li>Ne rien envoyer sans demander d’abord.</li>
      </ul>
    </Prose>
  );
}

interface SkillDrawerProps {
  readonly skill: Skill | undefined;
  readonly isInstalled: boolean;
  readonly onClose: () => void;
  readonly onAdd: (skill: Skill) => void;
  readonly onUpdate: (skill: Skill) => void;
  readonly onRemove: (skill: Skill) => void;
}

function SkillDrawer({
  skill,
  isInstalled,
  onClose,
  onAdd,
  onUpdate,
  onRemove,
}: SkillDrawerProps) {
  // What was open last stays in the drawer while it closes.
  const [last, setLast] = useState(skill);
  if (skill !== undefined && skill !== last) setLast(skill);
  if (last === undefined) return null;
  const { update } = last;
  return (
    <Drawer
      open={skill !== undefined}
      onOpenChange={(open) => {
        if (!open) onClose();
      }}
    >
      <DrawerContent size="large">
        <DrawerHeader>
          <DrawerTitle>{last.name}</DrawerTitle>
          <DrawerClose />
        </DrawerHeader>
        <DrawerBody style={column}>
          {update !== undefined && (
            <>
              <Notice
                title={\`La version \${update.version} est disponible\`}
                actions={
                  <Button
                    tone="primary"
                    size="compact"
                    onClick={() => onUpdate(last)}
                  >
                    Mettre à jour
                  </Button>
                }
              >
                {\`Utilise d\\xE9sormais : \${update.uses}\`}
              </Notice>
              <FileChanges files={update.files} style={{ maxWidth: "none" }} />
            </>
          )}
          <DescriptionList
            items={[
              ["Peut utiliser", last.uses],
              ["Origine", last.from],
              ["Version", last.version],
            ]}
          />
          <SkillText skill={last} />
        </DrawerBody>
        <DrawerFooter>
          {isInstalled ? (
            <Button
              tone="ghost"
              leading={<Icon icon={Trash2} />}
              onClick={() => onRemove(last)}
            >
              Retirer
            </Button>
          ) : (
            <Button tone="primary" onClick={() => onAdd(last)}>
              Ajouter un skill
            </Button>
          )}
        </DrawerFooter>
      </DrawerContent>
    </Drawer>
  );
}

interface FoundSkill {
  readonly name: string;
  readonly what: string;
  readonly from: string;
  readonly uses: string;
}

const lineOf = (head: string, name: string) =>
  new RegExp(\`^\${name}:\\\\s*(.+)$\`, "m").exec(head)?.[1]?.trim();

function readSkill(text: string, from: string): FoundSkill | undefined {
  const head = /^---\\r?\\n([\\s\\S]*?)\\r?\\n---/.exec(text)?.[1] ?? "";
  const name = lineOf(head, "name");
  const what = lineOf(head, "description");
  return name === undefined || what === undefined
    ? undefined
    : { name, what, from, uses: lineOf(head, "allowed-tools") ?? "" };
}

interface AddSkillProps {
  readonly open: boolean;
  readonly onOpenChange: (open: boolean) => void;
  readonly onAdd: (found: FoundSkill) => void;
}

function AddSkill({ open, onOpenChange, onAdd }: AddSkillProps) {
  const file = useRef<HTMLInputElement>(null);
  const folder = useRef<HTMLInputElement>(null);
  const [address, setAddress] = useState("");
  const [isReading, setReading] = useState(false);
  const [error, setError] = useState<string>();
  const [found, setFound] = useState<FoundSkill>();

  const close = (next: boolean) => {
    onOpenChange(next);
    if (next) return;
    setAddress("");
    setError(undefined);
    setFound(undefined);
    setReading(false);
  };
  const take = (skill: FoundSkill | undefined) => {
    setFound(skill);
    setError(
      skill === undefined
        ? "Aucun fichier SKILL.md avec un nom et une description n’y a été trouvé."
        : undefined,
    );
  };
  const readFiles = async (files: readonly File[]) => {
    const skill =
      files.find(({ name }) => name === "SKILL.md") ??
      files.find(({ name }) => name.endsWith(".md"));
    if (files.length === 0) return;
    take(
      skill === undefined
        ? undefined
        : readSkill(await skill.text(), skill.webkitRelativePath || skill.name),
    );
  };
  // Stands in for fetching the address.
  const readAddress = async () => {
    setReading(true);
    await new Promise((resolve) => {
      window.setTimeout(resolve, 1400);
    });
    setReading(false);
    take(
      URL.canParse(address)
        ? {
            name: "Demande de déplacement",
            what: "Remplit le formulaire et calcule le total",
            from: new URL(address).hostname,
            uses: "Agenda, Messagerie",
          }
        : undefined,
    );
  };
  const chooser: ComponentProps<"input"> = {
    type: "file",
    hidden: true,
    onChange: (event) => {
      void readFiles([...(event.target.files ?? [])]);
      event.target.value = "";
    },
  };
  return (
    <Dialog open={open} onOpenChange={close}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>{found?.name ?? "Ajouter un skill"}</DialogTitle>
          <DialogCloseButton />
        </DialogHeader>
        <DialogBody>
          <ContentTransition value={found === undefined}>
            {found === undefined ? (
              <div style={column}>
                <Field invalid={error !== undefined}>
                  <FieldLabel>Adresse</FieldLabel>
                  <Input
                    type="url"
                    value={address}
                    onValueChange={(next) => {
                      setAddress(next);
                      setError(undefined);
                    }}
                    onEnter={() => void readAddress()}
                    placeholder="https://example.com/skills/travel"
                  />
                  {error !== undefined && <FieldMessage error={error} />}
                </Field>
                <div
                  style={{
                    display: "grid",
                    gridTemplateColumns:
                      "repeat(auto-fit, minmax(min(100%, 152px), 1fr))",
                    gap: "var(--space-4)",
                  }}
                >
                  <Button
                    tone="secondary"
                    leading={<Icon icon={FileUp} />}
                    onClick={() => file.current?.click()}
                  >
                    Choisir un fichier
                  </Button>
                  <Button
                    tone="secondary"
                    leading={<Icon icon={FolderUp} />}
                    onClick={() => folder.current?.click()}
                  >
                    Choisir un dossier
                  </Button>
                </div>
                <input ref={file} accept=".md" {...chooser} />
                <input
                  ref={(input) => {
                    folder.current = input;
                    input?.setAttribute("webkitdirectory", "");
                  }}
                  {...chooser}
                />
              </div>
            ) : (
              <DescriptionList
                items={[
                  ["Rôle", found.what],
                  [
                    "Peut utiliser",
                    found.uses === ""
                      ? "Son propre texte uniquement"
                      : found.uses,
                  ],
                  ["Origine", found.from],
                ]}
              />
            )}
          </ContentTransition>
        </DialogBody>
        <DialogFooter>
          <Button
            tone="ghost"
            onClick={() => (found ? setFound(undefined) : close(false))}
          >
            {found ? "Revenir" : "Annuler"}
          </Button>
          {found ? (
            <Button
              tone="primary"
              onClick={() => {
                onAdd(found);
                close(false);
              }}
            >
              Ajouter un skill
            </Button>
          ) : (
            <FeedbackButton
              tone="primary"
              feedback={isReading ? "working" : "idle"}
              disabled={address.trim() === ""}
              onClick={() => void readAddress()}
            >
              Continuer
            </FeedbackButton>
          )}
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

export function AllSkills() {
  const [installed, setInstalled] = useState<readonly Skill[]>([
    {
      id: "report",
      name: "Rapport hebdomadaire",
      icon: FileChartColumn,
      what: "Résume ventes et tâches ouvertes le vendredi",
      from: "Vous",
      version: "1.4",
      uses: "Fichier clients, Stockage cloud",
      on: true,
    },
    {
      id: "invoices",
      name: "Vérification de factures",
      icon: ReceiptText,
      what: "Compare les factures aux commandes et paiements",
      from: "skills.example.com",
      version: "2.0",
      uses: "Factures",
      on: true,
      update: {
        version: "2.1",
        uses: "Messagerie, pour envoyer des rappels",
        files: [
          { path: "SKILL.md", change: "edited", added: 14, removed: 6 },
          { path: "scripts/remind.py", change: "added", added: 38 },
        ],
      },
    },
    {
      id: "minutes",
      name: "Comptes rendus des réunions de direction et de service",
      icon: NotebookPen,
      what: "Tire décisions et tâches d’un enregistrement",
      from: "Votre équipe",
      version: "3.2",
      uses: "Agenda, Stockage cloud",
      on: true,
    },
    {
      id: "voice",
      name: "Ton et style",
      icon: Megaphone,
      what: "Adapte les textes clients à notre style",
      from: "Votre équipe",
      version: "1.0",
      uses: "Son propre texte uniquement",
      on: false,
    },
  ]);
  const [available, setAvailable] = useState<readonly Skill[]>([
    {
      id: "travel",
      name: "Demande de déplacement",
      icon: Luggage,
      what: "Remplit le formulaire et calcule le total",
      from: "skills.example.com",
      version: "1.2",
      uses: "Agenda, Messagerie",
    },
    {
      id: "slides",
      name: "Vérification de diapositives",
      icon: Presentation,
      what: "Repère les fautes et chiffres incohérents",
      from: "skills.example.com",
      version: "1.1",
      uses: "Stockage cloud",
    },
  ]);
  const [tab, setTab] = useState("installed");
  const [opened, setOpened] = useState<string>();
  const [isAdding, setAdding] = useState(false);
  const nextId = useRef(1);

  const add = (skill: Skill) => {
    setInstalled((now) => [{ ...skill, on: true }, ...now]);
    setAvailable((now) => now.filter(({ id }) => id !== skill.id));
    setTab("installed");
    setOpened(undefined);
  };
  const change = (id: string, next: Partial<Skill>) =>
    setInstalled((now) =>
      now.map((each) => (each.id === id ? { ...each, ...next } : each)),
    );
  return (
    <div style={{ width: "100%", height: 640 }}>
      <Page>
        <PageHeader>
          <PageTitle icon={Puzzle} title="Skills" />
          <PageHeaderActions>
            <Button
              tone="primary"
              leading={<Icon icon={Plus} />}
              onClick={() => setAdding(true)}
            >
              Ajouter
            </Button>
          </PageHeaderActions>
        </PageHeader>
        <PageBody
          columns="minmax(0, 640px)"
          style={{ justifyContent: "center" }}
        >
          <ScrollArea>
            <PageColumn>
              <Tabs value={tab} onValueChange={setTab}>
                <TabsList label="Skills">
                  <TabsTab value="installed">Installés</TabsTab>
                  <TabsTab value="available">Disponibles</TabsTab>
                </TabsList>
                <TabsPanel value="installed">
                  <Card style={{ padding: "var(--space-6)" }}>
                    <List divided actions={2}>
                      {installed.map((skill) => (
                        <ListItem key={skill.id}>
                          <ListRow onClick={() => setOpened(skill.id)}>
                            <Icon icon={skill.icon} sign />
                            <ListText
                              title={skill.name}
                              description={skill.what}
                              status={
                                skill.update !== undefined && (
                                  <Badge>Mise à jour</Badge>
                                )
                              }
                            />
                          </ListRow>
                          <ListRowActions always>
                            <Switch
                              label={skill.name}
                              checked={skill.on ?? false}
                              onCheckedChange={(on) => change(skill.id, { on })}
                            />
                          </ListRowActions>
                        </ListItem>
                      ))}
                    </List>
                  </Card>
                </TabsPanel>
                <TabsPanel value="available">
                  <Card style={{ padding: "var(--space-6)" }}>
                    <List divided arrow>
                      {available.map((skill) => (
                        <ListItem key={skill.id}>
                          <ListRow onClick={() => setOpened(skill.id)}>
                            <Icon icon={skill.icon} sign />
                            <ListText
                              title={skill.name}
                              description={skill.what}
                            />
                          </ListRow>
                        </ListItem>
                      ))}
                    </List>
                  </Card>
                </TabsPanel>
              </Tabs>
            </PageColumn>
          </ScrollArea>
        </PageBody>
      </Page>
      <SkillDrawer
        skill={[...installed, ...available].find(({ id }) => id === opened)}
        isInstalled={!available.some(({ id }) => id === opened)}
        onClose={() => setOpened(undefined)}
        onAdd={add}
        onUpdate={({ id, uses, update }) =>
          update &&
          change(id, {
            version: update.version,
            uses: \`\${uses}\${", "}\${update.uses}\`,
            update: undefined,
          })
        }
        onRemove={({ id }) => {
          setOpened(undefined);
          setInstalled((now) => now.filter((each) => each.id !== id));
        }}
      />
      <AddSkill
        open={isAdding}
        onOpenChange={setAdding}
        onAdd={(found) =>
          add({
            ...found,
            id: \`added-\${nextId.current++}\`,
            icon: FileText,
            version: "1.0",
            uses:
              found.uses === "" ? "Son propre texte uniquement" : found.uses,
          })
        }
      />
    </div>
  );
}`,"skill-states":`import { Plus, Puzzle } from "lucide-react";
import { useEffect, useState } from "react";
import { Button } from "./ui/button";
import { Card } from "./ui/card";
import { ContentTransition } from "./ui/content-transition";
import { EmptyState } from "./ui/empty-state";
import { ErrorBanner } from "./ui/notice";
import { Icon } from "./ui/icon";
import { SegmentedControl } from "./ui/segmented-control";
import { SkeletonGroup, SkeletonShape } from "./ui/skeleton-shape";

const column = {
  display: "flex",
  flexDirection: "column",
  gap: "var(--space-8)",
} as const;

export function SkillStates() {
  const [state, setState] = useState("broken");
  const [isTrying, setTrying] = useState(false);
  useEffect(() => {
    if (!isTrying) return undefined;
    const timer = window.setTimeout(() => {
      setTrying(false);
      setState("empty");
    }, 1600);
    return () => window.clearTimeout(timer);
  }, [isTrying]);
  return (
    <div style={{ ...column, alignItems: "center", width: "100%" }}>
      <SegmentedControl
        label="État"
        options={[
          { value: "loading", label: "Chargement" },
          { value: "empty", label: "Vide" },
          { value: "broken", label: "Illisible" },
        ]}
        value={isTrying ? "loading" : state}
        onValueChange={(next) => {
          setTrying(false);
          setState(next);
        }}
      />
      <Card style={{ width: 640, maxWidth: "100%", minHeight: 280 }}>
        <ContentTransition
          value={state}
          loading={isTrying || state === "loading"}
          skeleton={
            <SkeletonGroup>
              <SkeletonShape shape="row" count={4} />
            </SkeletonGroup>
          }
          style={{ flex: 1 }}
        >
          {state === "broken" ? (
            <ErrorBanner
              title="Impossible de lire « Rapport hebdomadaire »"
              actions={
                <Button
                  tone="danger"
                  size="compact"
                  onClick={() => setTrying(true)}
                >
                  Relire
                </Button>
              }
            >
              Il manque une description dans les premières lignes de SKILL.md.
              Ajoutez-en une, puis relisez le fichier.
            </ErrorBanner>
          ) : (
            <EmptyState
              icon={Puzzle}
              title="Aucun skill pour le moment"
              description="Un skill indique à l’agent votre façon d’accomplir une tâche précise."
              actions={
                <Button tone="primary" leading={<Icon icon={Plus} />}>
                  Ajouter un skill
                </Button>
              }
              style={{ height: "100%" }}
            />
          )}
        </ContentTransition>
      </Card>
    </div>
  );
}`}};export{e as default};