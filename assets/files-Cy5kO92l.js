var e={texts:{exampleFiles:`Dossiers et fichiers`,exampleUploads:`Téléversements`,exampleStates:`Chargement, vide, erreur`,files:`Fichiers`,folders:`Dossiers`,search:`Rechercher`,upload:`Téléverser`,uploadTo:e=>`Téléverser dans ${e}`,done:`Terminé`,move:`Déménagement des bureaux`,contracts:`Contrats`,plans:`Plans d’étage`,finance:`Finances`,photos:`Photos`,checklist:`Liste de suivi déménagement.xlsx`,quote:`Devis déménageurs.pdf`,entrance:`Nouvelle entrée.jpg`,minutes:`Compte rendu de la deuxième réunion avec le propriétaire et l’architecte.docx`,welcome:`Discours d’inauguration.docx`,lease:`Bail commercial.pdf`,floor:`Troisième étage.pdf`,seats:`Placement des bureaux.pdf`,budget:`Budget 2027.xlsx`,receipts:`Justificatifs 2026.zip`,rooftop:`Toit-terrasse.jpg`,lunch:`Déjeuner d’équipe.jpg`,name:`Nom`,changed:`Modifié`,size:`Taille`,folder:`Dossier`,view:`Affichage`,list:`Liste`,tiles:`Grille`,select:e=>`Sélectionner ${e}`,selected:e=>`${e} sélectionné(s)`,share:`Partager`,moveTo:`Déplacer vers`,remove:`Supprimer`,clear:`Tout désélectionner`,removed:`Déplacé dans la corbeille`,movedTo:e=>`Déplacé dans ${e}`,undo:`Annuler`,nothingFound:e=>`Aucun fichier ne correspond à « ${e} »`,clearSearch:`Effacer la recherche`,shareOne:e=>`Partager ${e}`,shareMany:e=>`Partager ${e} éléments`,invite:`Personnes`,inviteHint:`Nom ou adresse e-mail`,right:`Accès`,canRead:`Lecture`,canEdit:`Modification`,owner:`Propriétaire`,inviteButton:`Inviter`,withAccess:`Personnes ayant accès`,me:`Claire Moreau`,maya:`Camille Laurent`,theo:`Théo Marchand`,nora:`Nora Lindqvist`,link:`Toute personne disposant du lien`,linkOn:`Consultation possible sans connexion`,linkOff:`Seules les personnes invitées ont accès`,copyLink:`Copier le lien`,lost:`Connexion interrompue`,tooBig:`Dépasse 50 Mo`,video:`Visite-locaux.mp4`,state:`État`,stateLoading:`Chargement`,stateEmpty:`Vide`,stateFailed:`Erreur`,empty:`Ce dossier est vide`,emptyText:`Déposez des fichiers ici ou téléversez-les.`,failed:`Impossible d’ouvrir ce dossier`,failedText:`Vérifiez votre connexion. Vos fichiers sont en sécurité.`,tryAgain:`Réessayer`},code:{"team-files":`import {
  FolderInput,
  FolderOpen,
  LayoutGrid,
  Link2,
  List as ListIcon,
  SearchX,
  Trash2,
  Upload,
  UserPlus,
  X,
} from "lucide-react";
import {
  type CSSProperties,
  type ReactNode,
  useEffect,
  useRef,
  useState,
} from "react";
import { Attachment } from "./ui/attachment";
import { Avatar } from "./ui/avatar";
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
} from "./ui/breadcrumb";
import { Button, IconButton } from "./ui/button";
import { Card, CardActions, CardLink, CardMedia, CardTitle } from "./ui/card";
import { Checkbox } from "./ui/checkbox";
import {
  Combobox,
  ComboboxChip,
  ComboboxChips,
  ComboboxContent,
  ComboboxItem,
} from "./ui/combobox";
import { ContentTransition } from "./ui/content-transition";
import { CopyButton } from "./ui/copy-button";
import {
  Dialog,
  DialogBody,
  DialogClose,
  DialogCloseButton,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "./ui/dialog";
import { EmptyState } from "./ui/empty-state";
import { Field, FieldLabel } from "./ui/field";
import { FileDrop } from "./ui/file-drop";
import { formatFileSize } from "./ui/file-name";
import { Icon } from "./ui/icon";
import {
  List,
  ListCell,
  ListHeader,
  ListItem,
  ListRow,
  ListRowActions,
} from "./ui/list";
import { Menu, MenuContent, MenuItem, MenuTrigger } from "./ui/menu";
import { DescriptionList } from "./ui/metadata";
import { Page } from "./ui/page";
import { ScrollArea } from "./ui/scroll-area";
import { SearchField } from "./ui/search-field";
import { SegmentedControl } from "./ui/segmented-control";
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
import { Switch } from "./ui/switch";
import { formatDate } from "./ui/time-format";
import { ToastProvider, useToast } from "./ui/toast";
import { useUiLocale } from "./ui/ui-text";
import { useNarrow } from "./ui/use-narrow";

type Drawing =
  "folder" | "text" | "table" | "door" | "roof" | "plan" | "table-laid";

interface Entry {
  readonly id: string;
  readonly name: string;
  // The folder it lies in; the outermost one has none.
  readonly folder?: string;
  readonly drawing: Drawing;
  readonly bytes?: number;
  readonly changed: number;
}

const on = (month: number, day: number) => new Date(2026, month, day).getTime();

function useEntries(): readonly Entry[] {
  const folder = (
    id: string,
    name: string,
    changed: number,
    within = "all",
  ) => ({
    id,
    name,
    changed,
    folder: within,
    drawing: "folder" as const,
  });
  return [
    { id: "all", name: "Fichiers", drawing: "folder", changed: on(11, 17) },
    folder("move", "Déménagement des bureaux", on(11, 17)),
    folder("finance", "Finances", on(11, 11)),
    folder("photos", "Photos", on(11, 9)),
    folder("contracts", "Contrats", on(11, 2), "move"),
    folder("plans", "Plans d’étage", on(11, 14), "move"),
    {
      id: "checklist",
      folder: "move",
      name: "Liste de suivi déménagement.xlsx",
      drawing: "table",
      bytes: 24_000,
      changed: on(11, 17),
    },
    {
      id: "entrance",
      folder: "move",
      name: "Nouvelle entrée.jpg",
      drawing: "door",
      bytes: 3_400_000,
      changed: on(11, 16),
    },
    {
      id: "minutes",
      folder: "move",
      name: "Compte rendu de la deuxième réunion avec le propriétaire et l’architecte.docx",
      drawing: "text",
      bytes: 88_000,
      changed: on(11, 12),
    },
    {
      id: "quote",
      folder: "move",
      name: "Devis déménageurs.pdf",
      drawing: "text",
      bytes: 210_000,
      changed: on(11, 8),
    },
    {
      id: "lease",
      folder: "contracts",
      name: "Bail commercial.pdf",
      drawing: "text",
      bytes: 1_200_000,
      changed: on(11, 2),
    },
    {
      id: "floor",
      folder: "plans",
      name: "Troisième étage.pdf",
      drawing: "plan",
      bytes: 2_600_000,
      changed: on(11, 14),
    },
    {
      id: "seats",
      folder: "plans",
      name: "Placement des bureaux.pdf",
      drawing: "plan",
      bytes: 940_000,
      changed: on(11, 14),
    },
    {
      id: "budget",
      folder: "finance",
      name: "Budget 2027.xlsx",
      drawing: "table",
      bytes: 61_000,
      changed: on(11, 11),
    },
    {
      id: "receipts",
      folder: "finance",
      name: "Justificatifs 2026.zip",
      drawing: "table",
      bytes: 420_000,
      changed: on(10, 30),
    },
    {
      id: "rooftop",
      folder: "photos",
      name: "Toit-terrasse.jpg",
      drawing: "roof",
      bytes: 4_100_000,
      changed: on(11, 9),
    },
    {
      id: "lunch",
      folder: "photos",
      name: "Déjeuner d’équipe.jpg",
      drawing: "table-laid",
      bytes: 3_800_000,
      changed: on(11, 4),
    },
    {
      id: "welcome",
      folder: "all",
      name: "Discours d’inauguration.docx",
      drawing: "text",
      bytes: 32_000,
      changed: on(11, 15),
    },
  ];
}

const paper = (
  <>
    <path fill="#e9e3d6" d="M0 0h160v120H0Z" />
    <path fill="#fffdf8" d="M44 16h72v104H44Z" />
  </>
);

const drawings: Readonly<Record<Drawing, ReactNode>> = {
  folder: (
    <>
      <path fill="#f3e6c4" d="M0 0h160v120H0Z" />
      <path
        fill="#d9a441"
        d="M42 36a6 6 0 0 1 6-6h20l8 8h36a6 6 0 0 1 6 6v8H42Z"
      />
      <path
        fill="#efc263"
        d="M42 46h76a4 4 0 0 1 4 4v34a6 6 0 0 1-6 6H44a6 6 0 0 1-6-6V50a4 4 0 0 1 4-4Z"
      />
    </>
  ),
  text: (
    <>
      {paper}
      <path fill="#5c5348" d="M54 28h34v6H54Z" />
      <path
        fill="#cfc6b5"
        d="M54 44h52v4H54ZM54 54h52v4H54ZM54 64h44v4H54ZM54 80h52v4H54ZM54 90h48v4H54ZM54 100h52v4H54Z"
      />
    </>
  ),
  table: (
    <>
      <path fill="#dbe5d6" d="M0 0h160v120H0Z" />
      <path fill="#fffdf8" d="M28 22h104v98H28Z" />
      <path fill="#7c9c74" d="M28 22h104v16H28Z" />
      <path
        fill="#d5dccf"
        d="M28 52h104v2H28ZM28 68h104v2H28ZM28 84h104v2H28ZM28 100h104v2H28ZM62 38h2v82h-2ZM97 38h2v82h-2Z"
      />
      <path
        fill="#a7bda0"
        d="M69 43h18v5H69ZM69 59h12v5H69ZM104 59h20v5h-20ZM69 75h20v5H69ZM104 91h14v5h-14Z"
      />
    </>
  ),
  door: (
    <>
      <path fill="#d9b59a" d="M0 0h160v120H0Z" />
      <path fill="#c89d80" d="M0 104h160v16H0Z" />
      <path fill="#fff4dc" d="M16 24h26v36H16ZM118 24h26v36h-26Z" />
      <path fill="#8b5e45" d="M54 18h52v86H54Z" />
      <path fill="#3f6b6d" d="M58 22h44v82H58Z" />
      <path fill="#a9cfd0" d="M64 30h14v36H64ZM82 30h14v36H82Z" />
      <circle cx="94" cy="78" r="2.5" fill="#f0c766" />
      <path fill="#b98a6c" d="M48 104h64v6H48Z" />
      <circle cx="30" cy="88" r="10" fill="#6f8f5b" />
      <path fill="#7a4d38" d="M22 94h16l-2 14H24Z" />
    </>
  ),
  roof: (
    <>
      <path fill="#f4c9a0" d="M0 0h160v120H0Z" />
      <circle cx="112" cy="50" r="17" fill="#fbe7a8" />
      <path
        fill="#b9776a"
        d="M0 70h22V54h20v22h18V46h16v30h26V60h22v18h36v42H0Z"
      />
      <path fill="#5b4650" d="M0 94h160v26H0Z" />
      <path fill="#7b9a58" d="M14 84h30v10H14ZM118 84h28v10h-28Z" />
      <path fill="#8e5d3c" d="M12 92h34v8H12ZM116 92h32v8h-32Z" />
    </>
  ),
  plan: (
    <>
      <path fill="#dfe7ec" d="M0 0h160v120H0Z" />
      <path
        fill="#fffdf8"
        stroke="#4a5b69"
        strokeWidth="4"
        d="M26 20h108v80H26Z"
      />
      <path
        fill="none"
        stroke="#4a5b69"
        strokeWidth="3"
        d="M78 20v28M78 64v36M78 64h22M116 64h18"
      />
      <path
        fill="#efc263"
        d="M36 32h12v8H36ZM54 32h12v8H54ZM36 48h12v8H36ZM54 48h12v8H54ZM92 34h28v14H92Z"
      />
      <path fill="#a7bda0" d="M36 78h30v12H36ZM92 78h32v12H92Z" />
    </>
  ),
  "table-laid": (
    <>
      <path fill="#a9bf9d" d="M0 0h160v120H0Z" />
      <path fill="#f7ead2" d="M0 44h160v52H0Z" />
      <path fill="#e2cfa9" d="M0 96h160v8H0Z" />
      <circle cx="34" cy="70" r="16" fill="#fffdf8" />
      <circle cx="34" cy="70" r="9" fill="#d9774f" />
      <circle cx="126" cy="70" r="16" fill="#fffdf8" />
      <circle cx="126" cy="70" r="9" fill="#e9b949" />
      <path fill="#5f8a8b" d="M68 56h24v26a4 4 0 0 1-4 4H72a4 4 0 0 1-4-4Z" />
      <path fill="#6f8f5b" d="M78 36h4v20h-4Z" />
      <circle cx="80" cy="34" r="8" fill="#e58b7b" />
    </>
  ),
};

const Picture = ({ drawing }: { readonly drawing: Drawing }) => (
  <svg viewBox="0 0 160 120" preserveAspectRatio="xMidYMid slice" aria-hidden>
    {drawings[drawing]}
  </svg>
);

const column = {
  display: "flex",
  flexDirection: "column",
  gap: "var(--space-8)",
} as const;

interface Sending {
  readonly id: string;
  readonly name: string;
  readonly bytes: number;
  readonly sent: number;
  // Where the connection breaks the first time.
  readonly breaksAt?: number | undefined;
  readonly failed?: string | undefined;
}

interface UploadBoxProps {
  readonly begun?: readonly Sending[];
  readonly onDone?: (file: Sending) => void;
}

function UploadBox({ begun = [], onDone }: UploadBoxProps) {
  const [files, setFiles] = useState(begun);
  const nextId = useRef(1);
  const told = useRef(new Set<string>());
  const isSending = files.some(
    ({ sent, failed }) => sent < 100 && failed === undefined,
  );
  useEffect(() => {
    if (!isSending) return undefined;
    const timer = window.setInterval(
      () =>
        setFiles((now) =>
          now.map((file) => {
            if (file.failed !== undefined || file.sent >= 100) return file;
            const sent = Math.min(file.sent + 4, 100);
            return file.breaksAt !== undefined && sent >= file.breaksAt
              ? {
                  ...file,
                  sent,
                  failed: "Connexion interrompue",
                  breaksAt: undefined,
                }
              : { ...file, sent };
          }),
        ),
      200,
    );
    return () => window.clearInterval(timer);
  }, [isSending, "Connexion interrompue"]);
  useEffect(() => {
    for (const file of files) {
      if (file.sent < 100 || told.current.has(file.id)) continue;
      told.current.add(file.id);
      onDone?.(file);
    }
  }, [files, onDone]);
  return (
    <FileDrop
      multiple
      maxBytes={50_000_000}
      onFiles={(added) =>
        setFiles((now) => [
          ...now,
          ...added.map((file, index) => ({
            id: \`sent-\${nextId.current++}\`,
            name: file.name,
            bytes: file.size,
            sent: 0,
            // The second of several breaks off, so that one sees what happens then.
            breaksAt: index === 1 ? 60 : undefined,
          })),
        ])
      }
    >
      {files.map(({ id, name, bytes, sent, failed }) => (
        <Attachment
          key={id}
          name={name}
          bytes={bytes}
          {...(failed !== undefined
            ? {
                failed,
                ...(sent > 0 && {
                  onRetry: () =>
                    setFiles((now) =>
                      now.map((each) =>
                        each.id === id ? { ...each, failed: undefined } : each,
                      ),
                    ),
                }),
              }
            : sent < 100 && { progress: sent })}
          onRemove={() =>
            setFiles((now) => now.filter((each) => each.id !== id))
          }
        />
      ))}
    </FileDrop>
  );
}

type Right = "read" | "edit";

interface Person {
  readonly value: string;
  readonly label: string;
}

interface ShareDialogProps {
  readonly entries: readonly Entry[];
  readonly open: boolean;
  readonly onOpenChange: (open: boolean) => void;
}

function ShareDialog({ entries, open, onOpenChange }: ShareDialogProps) {
  const colleagues: readonly Person[] = [
    { value: "nora", label: "Nora Lindqvist" },
    { value: "theo", label: "Théo Marchand" },
  ];
  const [typed, setTyped] = useState<Person[]>([]);
  const [right, setRight] = useState<Right>("read");
  const [guests, setGuests] = useState<
    readonly (Person & { readonly right: Right })[]
  >([{ value: "maya", label: "Camille Laurent", right: "edit" }]);
  const [hasLink, setHasLink] = useState(false);
  const rights = [
    { value: "read" as const, label: "Lecture" },
    { value: "edit" as const, label: "Modification" },
  ];
  const row = {
    display: "flex",
    alignItems: "center",
    gap: "var(--space-5)",
    minHeight: 40,
  };
  const [first] = entries;
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>
            {entries.length === 1 && first !== undefined
              ? \`Partager \${first.name}\`
              : \`Partager \${entries.length} \\xE9l\\xE9ments\`}
          </DialogTitle>
          <DialogCloseButton />
        </DialogHeader>
        <DialogBody style={column}>
          <Field>
            <FieldLabel>Personnes</FieldLabel>
            <Combobox
              multiple
              items={colleagues.filter(
                ({ value }) => !guests.some((guest) => guest.value === value),
              )}
              value={typed}
              onValueChange={setTyped}
              create={(text) =>
                /^\\S+@\\S+\\.\\S+$/.test(text)
                  ? { value: text, label: text }
                  : undefined
              }
            >
              <ComboboxChips<Person> placeholder="Nom ou adresse e-mail">
                {(chosen) =>
                  chosen.map(({ value, label }) => (
                    <ComboboxChip key={value}>{label}</ComboboxChip>
                  ))
                }
              </ComboboxChips>
              <ComboboxContent>
                {(person: Person) => (
                  <ComboboxItem key={person.value} value={person}>
                    {person.label}
                  </ComboboxItem>
                )}
              </ComboboxContent>
            </Combobox>
          </Field>
          <div
            style={{
              display: "flex",
              justifyContent: "flex-end",
              gap: "var(--group-gap)",
            }}
          >
            <Select
              label="Accès"
              value={right}
              options={rights}
              onValueChange={setRight}
            />
            <Button
              tone="primary"
              leading={<Icon icon={UserPlus} />}
              disabled={typed.length === 0}
              onClick={() => {
                setGuests((now) => [
                  ...now,
                  ...typed.map((person) => ({ ...person, right })),
                ]);
                setTyped([]);
              }}
            >
              Inviter
            </Button>
          </div>
          <section style={{ ...column, gap: "var(--space-4)" }}>
            <strong>Personnes ayant accès</strong>
            <div style={row}>
              <Avatar
                name="Claire Moreau"
                face="plain"
                size="small"
                aria-hidden
              />
              <span style={{ flex: 1 }}>Claire Moreau</span>
              <span style={{ color: "var(--color-text-2)" }}>Propriétaire</span>
            </div>
            {guests.map((guest) => (
              <div key={guest.value} style={row}>
                <Avatar
                  name={guest.label}
                  identity={guest.value}
                  size="small"
                  aria-hidden
                />
                <span
                  style={{ flex: 1, minWidth: 0, overflowWrap: "anywhere" }}
                >
                  {guest.label}
                </span>
                <Select
                  label="Accès"
                  size="small"
                  align="end"
                  style={{ flex: "none", width: "auto" }}
                  value={guest.right}
                  options={rights}
                  onValueChange={(next) =>
                    setGuests((now) =>
                      now.map((each) =>
                        each.value === guest.value
                          ? { ...each, right: next }
                          : each,
                      ),
                    )
                  }
                />
              </div>
            ))}
          </section>
          <Separator
            style={{
              marginBlock: "calc(var(--section-air) - var(--space-8))",
            }}
          />
          <div style={row}>
            <Icon icon={Link2} size={20} />
            <span className="ui-ink-box" style={{ flex: 1 }}>
              <strong style={{ display: "block" }}>
                Toute personne disposant du lien
              </strong>
              <span
                style={{
                  display: "block",
                  color: "var(--color-text-2)",
                  fontSize: "var(--text-note)",
                  lineHeight: "var(--leading-note)",
                }}
              >
                {hasLink
                  ? "Consultation possible sans connexion"
                  : "Seules les personnes invitées ont accès"}
              </span>
            </span>
            {hasLink && (
              <CopyButton
                label="Copier le lien"
                text="https://files.example.com/s/4k9d2m"
              />
            )}
            <Switch
              label="Toute personne disposant du lien"
              checked={hasLink}
              onCheckedChange={setHasLink}
            />
          </div>
        </DialogBody>
      </DialogContent>
    </Dialog>
  );
}

const layout = { columns: "minmax(140px, 1fr) 72px 64px", actions: 1 };

interface EntriesProps {
  readonly entries: readonly Entry[];
  readonly chosen: readonly string[];
  readonly onChoose: (id: string, chosen: boolean) => void;
  readonly onOpen: (entry: Entry) => void;
}

function AsList({ entries, chosen, onChoose, onOpen }: EntriesProps) {
  const locale = useUiLocale();
  return (
    <ScrollArea
      style={inPadding}
      header={
        <ListHeader {...layout}>
          <span>Nom</span>
          <span>Modifié</span>
          <span style={{ textAlign: "end" }}>Taille</span>
        </ListHeader>
      }
    >
      <List divided {...layout}>
        {entries.map((entry) => (
          <ListItem key={entry.id}>
            <ListRow
              selected={chosen.includes(entry.id)}
              onClick={() => onOpen(entry)}
            >
              <span
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "var(--space-6)",
                  minWidth: 0,
                }}
              >
                <span
                  style={{
                    display: "grid",
                    flex: "none",
                    overflow: "hidden",
                    width: 40,
                    height: 30,
                    borderRadius: "var(--radius-tag)",
                  }}
                >
                  <Picture drawing={entry.drawing} />
                </span>
                <strong
                  className="ui-ink-box"
                  style={{ overflowWrap: "anywhere" }}
                >
                  {entry.name}
                </strong>
              </span>
              <ListCell className="ui-tabular">
                {formatDate(entry.changed, locale)}
              </ListCell>
              <ListCell className="ui-tabular" style={{ textAlign: "end" }}>
                {entry.bytes !== undefined &&
                  formatFileSize(entry.bytes, locale)}
              </ListCell>
            </ListRow>
            <ListRowActions always>
              <Checkbox
                label={\`S\\xE9lectionner \${entry.name}\`}
                checked={chosen.includes(entry.id)}
                onCheckedChange={(checked) => onChoose(entry.id, checked)}
              />
            </ListRowActions>
          </ListItem>
        ))}
      </List>
    </ScrollArea>
  );
}

const inPadding = {
  height: "100%",
  "--scroll-track-inset": "-14px",
} as CSSProperties;

function AsTiles({ entries, chosen, onChoose, onOpen }: EntriesProps) {
  return (
    <ScrollArea style={inPadding}>
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fill, minmax(136px, 1fr))",
          gap: "var(--space-6)",
        }}
      >
        {entries.map((entry) => (
          <Card key={entry.id} size="small" outlined>
            <CardMedia ratio={4 / 3}>
              <Picture drawing={entry.drawing} />
              <CardActions>
                <Checkbox
                  label={\`S\\xE9lectionner \${entry.name}\`}
                  checked={chosen.includes(entry.id)}
                  onCheckedChange={(checked) => onChoose(entry.id, checked)}
                />
              </CardActions>
            </CardMedia>
            <CardTitle lines={1}>
              <CardLink
                render={<button type="button" />}
                onClick={() => onOpen(entry)}
              >
                {entry.name}
              </CardLink>
            </CardTitle>
          </Card>
        ))}
      </div>
    </ScrollArea>
  );
}

interface FileDialogProps {
  readonly file: Entry | undefined;
  readonly folder: string;
  readonly onClose: () => void;
  readonly onShare: (file: Entry) => void;
}

function FileDialog({ file, folder, onClose, onShare }: FileDialogProps) {
  const locale = useUiLocale();
  // What was open last stays in the dialog while it closes.
  const [last, setLast] = useState(file);
  if (file !== undefined && file !== last) setLast(file);
  if (last === undefined) return null;
  return (
    <Dialog
      open={file !== undefined}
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
              overflow: "hidden",
              borderRadius: "var(--surface-radius-inside)",
              aspectRatio: 1.6,
            }}
          >
            <Picture drawing={last.drawing} />
          </div>
          <DescriptionList
            items={[
              ["Dossier", folder],
              ["Modifié", formatDate(last.changed, locale)],
              ["Taille", formatFileSize(last.bytes ?? 0, locale)],
            ]}
          />
        </DialogBody>
        <DialogFooter>
          <Button
            tone="primary"
            leading={<Icon icon={UserPlus} />}
            onClick={() => onShare(last)}
          >
            Partager
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

function Team() {
  const toast = useToast();
  const [entries, setEntries] = useState(useEntries());
  const [place, setPlace] = useState("move");
  const [word, setWord] = useState("");
  const [view, setView] = useState<"list" | "tiles">("list");
  const [chosen, setChosen] = useState<readonly string[]>([]);
  const [opened, setOpened] = useState<Entry>();
  const [shared, setShared] = useState<readonly Entry[]>([]);
  const [isSharing, setIsSharing] = useState(false);
  const [isUploading, setIsUploading] = useState(false);
  const isPhone = useNarrow(600);

  const of = (id: string | undefined) => entries.find((each) => each.id === id);
  const nameOf = (id: string | undefined) => of(id)?.name ?? "Fichiers";
  const folders = entries.filter(({ drawing }) => drawing === "folder");
  const needle = word.trim().toLowerCase();
  const shown = entries.filter((each) =>
    needle === ""
      ? each.folder === place
      : each.id !== "all" && each.name.toLowerCase().includes(needle),
  );
  const above: Entry[] = [];
  for (let at = of(of(place)?.folder); at; at = of(at.folder))
    above.unshift(at);

  const go = (id: string) => {
    setPlace(id);
    setWord("");
    setChosen([]);
  };
  const share = (picked: readonly Entry[]) => {
    setOpened(undefined);
    setShared(picked);
    setIsSharing(true);
  };
  // Says what has been done and can take it back.
  const change = (next: readonly Entry[], said: string) => {
    const before = entries;
    setEntries(next);
    setChosen([]);
    const id = toast.add({
      description: said,
      actionProps: {
        children: "Annuler",
        onClick: () => {
          toast.close(id);
          setEntries(before);
        },
      },
    });
  };
  const isWithin = (id: string, folder: string): boolean => {
    const own = of(id);
    return (
      id === folder || (own?.folder ? isWithin(own.folder, folder) : false)
    );
  };
  const targets = folders.filter(
    ({ id }) => id !== place && !chosen.some((each) => isWithin(id, each)),
  );
  const link = (id: string) => ({
    current: id === place && needle === "",
    onClick: () => go(id),
  });
  const list = {
    entries: shown,
    chosen,
    onChoose: (id: string, isChosen: boolean) =>
      setChosen((now) =>
        isChosen ? [...now, id] : now.filter((each) => each !== id),
      ),
    onOpen: (entry: Entry) =>
      entry.drawing === "folder" ? go(entry.id) : setOpened(entry),
  };
  return (
    <SidebarProvider>
      <div style={{ width: "100%", height: 680 }}>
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
            {!isPhone && (
              <>
                <Icon icon={FolderOpen} size={20} />
                <strong style={{ marginInlineEnd: "auto" }}>Fichiers</strong>
              </>
            )}
            <SearchField
              placeholder="Rechercher"
              value={word}
              onValueChange={(next) => {
                setWord(next);
                setChosen([]);
              }}
              style={isPhone ? { flex: 1 } : { width: 240 }}
            />
            {isPhone ? (
              <IconButton
                label="Téléverser"
                tone="primary"
                onClick={() => setIsUploading(true)}
              >
                <Icon icon={Upload} />
              </IconButton>
            ) : (
              <Button
                tone="primary"
                leading={<Icon icon={Upload} />}
                onClick={() => setIsUploading(true)}
              >
                Téléverser
              </Button>
            )}
          </header>
          <div style={{ display: "flex", flex: 1, minHeight: 0 }}>
            <Sidebar label="Dossiers" style={{ width: 200 }}>
              <SidebarContent>
                <SidebarGroup>
                  <SidebarItem {...link("all")}>Fichiers</SidebarItem>
                  <SidebarBranch
                    label={nameOf("move")}
                    defaultOpen
                    render={<button type="button" />}
                    {...link("move")}
                  >
                    <SidebarItem {...link("contracts")}>Contrats</SidebarItem>
                    <SidebarItem {...link("plans")}>Plans d’étage</SidebarItem>
                  </SidebarBranch>
                  <SidebarItem {...link("finance")}>Finances</SidebarItem>
                  <SidebarItem {...link("photos")}>Photos</SidebarItem>
                </SidebarGroup>
              </SidebarContent>
            </Sidebar>
            <Surface
              radius="section"
              render={<main />}
              style={{
                display: "flex",
                flex: 1,
                flexDirection: "column",
                gap: "var(--space-6)",
                minWidth: 0,
                margin: "0 var(--space-4) var(--space-4)",
                padding: "var(--space-8)",
              }}
            >
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "var(--group-gap)",
                  minHeight: 36,
                }}
              >
                {chosen.length === 0 ? (
                  <>
                    <Breadcrumb style={{ flex: 1, minWidth: 0 }}>
                      <BreadcrumbList>
                        {above.map(({ id, name }) => (
                          <BreadcrumbItem key={id}>
                            <BreadcrumbLink
                              render={<button type="button" />}
                              onClick={() => go(id)}
                            >
                              {name}
                            </BreadcrumbLink>
                          </BreadcrumbItem>
                        ))}
                        <BreadcrumbItem>
                          <BreadcrumbPage>{nameOf(place)}</BreadcrumbPage>
                        </BreadcrumbItem>
                      </BreadcrumbList>
                    </Breadcrumb>
                    <SegmentedControl
                      iconOnly
                      label="Affichage"
                      options={[
                        { value: "list", label: "Liste", icon: ListIcon },
                        { value: "tiles", label: "Grille", icon: LayoutGrid },
                      ]}
                      value={view}
                      onValueChange={setView}
                    />
                  </>
                ) : (
                  <>
                    <strong
                      className="ui-tabular"
                      style={{ flex: 1 }}
                      role="status"
                    >
                      {\`\${chosen.length} s\\xE9lectionn\\xE9(s)\`}
                    </strong>
                    <IconButton
                      label="Partager"
                      onClick={() =>
                        share(entries.filter(({ id }) => chosen.includes(id)))
                      }
                    >
                      <Icon icon={UserPlus} />
                    </IconButton>
                    <Menu>
                      <MenuTrigger
                        render={
                          <IconButton label="Déplacer vers">
                            <Icon icon={FolderInput} />
                          </IconButton>
                        }
                      />
                      <MenuContent label="Déplacer vers">
                        {targets.map(({ id, name }) => (
                          <MenuItem
                            key={id}
                            onClick={() =>
                              change(
                                entries.map((each) =>
                                  chosen.includes(each.id)
                                    ? { ...each, folder: id }
                                    : each,
                                ),
                                \`D\\xE9plac\\xE9 dans \${name}\`,
                              )
                            }
                          >
                            {name}
                          </MenuItem>
                        ))}
                      </MenuContent>
                    </Menu>
                    <IconButton
                      label="Supprimer"
                      onClick={() =>
                        change(
                          entries.filter(
                            ({ id }) =>
                              !chosen.some((each) => isWithin(id, each)),
                          ),
                          "Déplacé dans la corbeille",
                        )
                      }
                    >
                      <Icon icon={Trash2} />
                    </IconButton>
                    <IconButton
                      label="Tout désélectionner"
                      tooltipAlign="end"
                      onClick={() => setChosen([])}
                    >
                      <Icon icon={X} />
                    </IconButton>
                  </>
                )}
              </div>
              <ContentTransition
                animateHeight={false}
                value={\`\${needle === "" ? place : ""} \${view}\`}
                style={{ flex: 1, minHeight: 0 }}
              >
                {shown.length === 0 ? (
                  needle === "" ? (
                    <EmptyState
                      icon={FolderOpen}
                      title="Ce dossier est vide"
                      description="Déposez des fichiers ici ou téléversez-les."
                    />
                  ) : (
                    <EmptyState
                      icon={SearchX}
                      title={\`Aucun fichier ne correspond \\xE0 \\xAB \${word.trim()} \\xBB\`}
                      actions={
                        <Button tone="secondary" onClick={() => setWord("")}>
                          Effacer la recherche
                        </Button>
                      }
                    />
                  )
                ) : view === "list" ? (
                  <AsList {...list} />
                ) : (
                  <AsTiles {...list} />
                )}
              </ContentTransition>
            </Surface>
          </div>
        </Page>
      </div>
      <FileDialog
        file={opened}
        folder={nameOf(opened?.folder)}
        onClose={() => setOpened(undefined)}
        onShare={(file) => share([file])}
      />
      <ShareDialog
        entries={shared}
        open={isSharing}
        onOpenChange={setIsSharing}
      />
      <Dialog open={isUploading} onOpenChange={setIsUploading}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>{\`T\\xE9l\\xE9verser dans \${nameOf(place)}\`}</DialogTitle>
            <DialogCloseButton />
          </DialogHeader>
          <DialogBody>
            <UploadBox
              onDone={({ id, name, bytes }) =>
                setEntries((now) => [
                  ...now,
                  {
                    id: \`\${id}-\${now.length}\`,
                    folder: place,
                    name,
                    bytes,
                    drawing: "text",
                    changed: Date.now(),
                  },
                ])
              }
            />
          </DialogBody>
          <DialogFooter>
            <DialogClose render={<Button tone="primary" />}>
              Terminé
            </DialogClose>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </SidebarProvider>
  );
}

export function TeamFiles() {
  return (
    <ToastProvider>
      <Team />
    </ToastProvider>
  );
}`,uploads:`import { useEffect, useRef, useState } from "react";
import { Attachment } from "./ui/attachment";
import { Card } from "./ui/card";
import { FileDrop } from "./ui/file-drop";

interface Sending {
  readonly id: string;
  readonly name: string;
  readonly bytes: number;
  readonly sent: number;
  // Where the connection breaks the first time.
  readonly breaksAt?: number | undefined;
  readonly failed?: string | undefined;
}

interface UploadBoxProps {
  readonly begun?: readonly Sending[];
  readonly onDone?: (file: Sending) => void;
}

function UploadBox({ begun = [], onDone }: UploadBoxProps) {
  const [files, setFiles] = useState(begun);
  const nextId = useRef(1);
  const told = useRef(new Set<string>());
  const isSending = files.some(
    ({ sent, failed }) => sent < 100 && failed === undefined,
  );
  useEffect(() => {
    if (!isSending) return undefined;
    const timer = window.setInterval(
      () =>
        setFiles((now) =>
          now.map((file) => {
            if (file.failed !== undefined || file.sent >= 100) return file;
            const sent = Math.min(file.sent + 4, 100);
            return file.breaksAt !== undefined && sent >= file.breaksAt
              ? {
                  ...file,
                  sent,
                  failed: "Connexion interrompue",
                  breaksAt: undefined,
                }
              : { ...file, sent };
          }),
        ),
      200,
    );
    return () => window.clearInterval(timer);
  }, [isSending, "Connexion interrompue"]);
  useEffect(() => {
    for (const file of files) {
      if (file.sent < 100 || told.current.has(file.id)) continue;
      told.current.add(file.id);
      onDone?.(file);
    }
  }, [files, onDone]);
  return (
    <FileDrop
      multiple
      maxBytes={50_000_000}
      onFiles={(added) =>
        setFiles((now) => [
          ...now,
          ...added.map((file, index) => ({
            id: \`sent-\${nextId.current++}\`,
            name: file.name,
            bytes: file.size,
            sent: 0,
            // The second of several breaks off, so that one sees what happens then.
            breaksAt: index === 1 ? 60 : undefined,
          })),
        ])
      }
    >
      {files.map(({ id, name, bytes, sent, failed }) => (
        <Attachment
          key={id}
          name={name}
          bytes={bytes}
          {...(failed !== undefined
            ? {
                failed,
                ...(sent > 0 && {
                  onRetry: () =>
                    setFiles((now) =>
                      now.map((each) =>
                        each.id === id ? { ...each, failed: undefined } : each,
                      ),
                    ),
                }),
              }
            : sent < 100 && { progress: sent })}
          onRemove={() =>
            setFiles((now) => now.filter((each) => each.id !== id))
          }
        />
      ))}
    </FileDrop>
  );
}

export function Uploads() {
  return (
    <Card style={{ width: 480, maxWidth: "100%" }}>
      <UploadBox
        begun={[
          {
            id: "floor",
            name: "Troisième étage.pdf",
            bytes: 2_600_000,
            sent: 100,
          },
          {
            id: "entrance",
            name: "Nouvelle entrée.jpg",
            bytes: 3_400_000,
            sent: 40,
          },
          {
            id: "minutes",
            name: "Compte rendu de la deuxième réunion avec le propriétaire et l’architecte.docx",
            bytes: 88_000,
            sent: 60,
            failed: "Connexion interrompue",
          },
          {
            id: "video",
            name: "Visite-locaux.mp4",
            bytes: 84_000_000,
            sent: 0,
            failed: "Dépasse 50 Mo",
          },
        ]}
      />
    </Card>
  );
}`,"before-the-files":`import { FolderOpen } from "lucide-react";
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

export function BeforeTheFiles() {
  const [state, setState] = useState("empty");
  useEffect(() => {
    if (state !== "retrying") return undefined;
    const timer = window.setTimeout(() => setState("empty"), 1600);
    return () => window.clearTimeout(timer);
  }, [state]);
  const isLoading = state === "loading" || state === "retrying";
  return (
    <div style={{ ...column, alignItems: "center", width: "100%" }}>
      <SegmentedControl
        label="État"
        options={[
          { value: "loading", label: "Chargement" },
          { value: "empty", label: "Vide" },
          { value: "failed", label: "Erreur" },
        ]}
        value={isLoading ? "loading" : state}
        onValueChange={setState}
      />
      <Card style={{ width: 560, maxWidth: "100%", minHeight: 300 }}>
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
              title="Impossible d’ouvrir ce dossier"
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
              Vérifiez votre connexion. Vos fichiers sont en sécurité.
            </ErrorBanner>
          ) : (
            <EmptyState
              icon={FolderOpen}
              title="Ce dossier est vide"
              description="Déposez des fichiers ici ou téléversez-les."
            />
          )}
        </ContentTransition>
      </Card>
    </div>
  );
}`}};export{e as default};