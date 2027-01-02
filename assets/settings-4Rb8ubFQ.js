var e={texts:{exampleSettings:`Tous les paramètres`,exampleStates:`Chargement et erreurs`,title:`Paramètres`,profile:`Profil`,notifications:`Notifications`,security:`Sécurité`,picture:`Photo`,upload:`Importer une photo`,remove:`Supprimer`,name:`Nom`,nameValue:`Camille Moreau`,mail:`Adresse e-mail`,mailWrong:`Saisissez une adresse comme camille@example.com`,language:`Langue`,timeZone:`Fuseau horaire`,zoneNear:`Paris`,zoneFar:`Londres`,zoneOther:`Singapour`,save:`Enregistrer`,discard:`Ignorer`,browserOff:`Les notifications sont désactivées dans ce navigateur`,turnOn:`Activer`,browserOn:`Les notifications sont activées dans ce navigateur`,sendTest:`Envoyer un test`,testSent:`Les notifications fonctionnent`,mentions:`Mentions et réponses`,assigned:`Tâches qui vous sont attribuées`,invitations:`Invitations aux réunions`,news:`Nouveautés du produit`,digest:`Résumé par e-mail`,daily:`Quotidien`,weekly:`Hebdomadaire`,never:`Jamais`,passkeys:`Clés d’accès`,addPasskey:`Ajouter une clé`,laptop:`Ordinateur portable`,phone:`Téléphone`,newKey:`Cet appareil`,addedLaptop:`Ajoutée le 12\xA0mars`,addedPhone:`Ajoutée le 3\xA0nov.`,addedNow:`Ajoutée à l’instant`,removeKey:e=>`Supprimer la clé d’accès sur « ${e} » ?`,removeKeyText:`Vous pourrez toujours vous connecter avec un code envoyé par e-mail.`,devices:`Appareils connectés`,thisDevice:`Cet appareil`,laptopPlace:`Paris`,phonePlace:`Rouen`,oldPlace:`Marseille`,activeNow:`Actif maintenant`,activeToday:`Aujourd’hui à 9\xA0h\xA040`,activeOld:`2\xA0déc.`,tablet:`Tablette`,signOut:`Déconnecter`,deleteAccount:`Supprimer le compte`,deleteNow:`Supprimer`,deleteText:`Vos fichiers et vos messages seront supprimés au bout de 30 jours.`,deleteTitle:`Supprimer votre compte ?`,typeAddress:e=>`Saisissez ${e} pour confirmer`,cancel:`Annuler`,deleted:`Compte supprimé`,deletedText:`Vous pouvez le restaurer jusqu’au 27\xA0janvier 2027.`,restore:`Restaurer le compte`,state:`État`,stateLoading:`Chargement`,stateTaken:`Utilisé`,stateOffline:`Échec`,taken:`Un autre compte utilise déjà cette adresse.`,notSaved:`Modifications non enregistrées`,notSavedText:`Vérifiez votre connexion. Tout ce que vous avez saisi est conservé.`,tryAgain:`Réessayer`,languageValue:`fr`,myMail:`camille@example.com`,takenMail:`moreau@example.com`},code:{settings:`import {
  Laptop,
  type LucideIcon,
  Plus,
  Smartphone,
  Tablet,
  Trash2,
  Upload,
  UserRoundX,
} from "lucide-react";
import { type ComponentProps, type ReactNode, useRef, useState } from "react";
import {
  AlertDialog,
  AlertDialogBody,
  AlertDialogClose,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
  ConfirmDialog,
} from "./ui/alert-dialog";
import { Avatar } from "./ui/avatar";
import { Badge } from "./ui/badge";
import { Button } from "./ui/button";
import {
  Card,
  CardActions,
  CardDescription,
  CardHeader,
  CardTitle,
} from "./ui/card";
import { EmptyState } from "./ui/empty-state";
import { Notice } from "./ui/notice";
import { FeedbackButton, useFeedback } from "./ui/feedback";
import { Field, FieldLabel, FieldMessage } from "./ui/field";
import { FormControlLabel } from "./ui/form-control-label";
import { Icon } from "./ui/icon";
import { Input } from "./ui/input";
import { InlineMeta } from "./ui/metadata";
import { Page, PageBody, PageColumn } from "./ui/page";
import { PageHeader, PageTitle } from "./ui/page-header";
import { ScrollArea } from "./ui/scroll-area";
import { SegmentedControl } from "./ui/segmented-control";
import { Select } from "./ui/select";
import { Switch } from "./ui/switch";
import { Tabs, TabsList, TabsPanel, TabsTab } from "./ui/tabs";
import { ToastProvider, useToast } from "./ui/toast";

const answer = (ms: number) =>
  new Promise<void>((resolve) => {
    window.setTimeout(resolve, ms);
  });

const column = {
  display: "flex",
  flexDirection: "column",
  gap: "var(--space-8)",
} as const;

const buttons = {
  display: "flex",
  justifyContent: "flex-end",
  gap: "var(--space-4)",
  paddingTop: "var(--space-2)",
} as const;

interface Profile {
  readonly picture: string | undefined;
  readonly name: string;
  readonly mail: string;
  readonly language: string;
  readonly zone: string;
}

type ProfileFieldsProps = Omit<ComponentProps<"div">, "onChange"> & {
  readonly value: Profile;
  readonly onChange: (next: Profile) => void;
  readonly mailError?: string;
};

function ProfileFields({
  value,
  onChange,
  mailError,
  ...rest
}: ProfileFieldsProps) {
  const chooser = useRef<HTMLInputElement>(null);
  return (
    <div {...rest} style={{ ...column, gap: "var(--space-6)" }}>
      <div
        style={{
          display: "flex",
          flexWrap: "wrap",
          alignItems: "center",
          gap: "var(--space-4) var(--space-6)",
        }}
      >
        <Avatar
          size="large"
          name={value.name}
          face="matcha"
          src={value.picture}
        />
        <Button
          tone="secondary"
          size="small"
          leading={<Icon icon={Upload} />}
          onClick={() => chooser.current?.click()}
        >
          Importer une photo
        </Button>
        {value.picture !== undefined && (
          <Button
            tone="ghost"
            size="small"
            onClick={() => onChange({ ...value, picture: undefined })}
          >
            Supprimer
          </Button>
        )}
        <input
          ref={chooser}
          hidden
          type="file"
          accept="image/*"
          aria-label="Photo"
          onChange={(event) => {
            const [file] = event.target.files ?? [];
            if (file !== undefined)
              onChange({ ...value, picture: URL.createObjectURL(file) });
            event.target.value = "";
          }}
        />
      </div>
      <Field>
        <FieldLabel>Nom</FieldLabel>
        <Input
          autoComplete="name"
          value={value.name}
          onValueChange={(name) => onChange({ ...value, name })}
        />
      </Field>
      <Field invalid={mailError !== undefined}>
        <FieldLabel>Adresse e-mail</FieldLabel>
        <Input
          type="email"
          autoComplete="email"
          value={value.mail}
          onValueChange={(mail) => onChange({ ...value, mail })}
        />
        {mailError !== undefined && <FieldMessage error={mailError} />}
      </Field>
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
          gap: "var(--space-6)",
        }}
      >
        <Field>
          <FieldLabel>Langue</FieldLabel>
          <Select
            label="Langue"
            value={value.language}
            options={[
              { value: "en", label: "English" },
              { value: "fr", label: "Français" },
              { value: "ja", label: "日本語" },
              { value: "ko", label: "한국어" },
              { value: "zh", label: "简体中文" },
              { value: "zh-Hant", label: "繁體中文" },
            ]}
            onValueChange={(language) => onChange({ ...value, language })}
          />
        </Field>
        <Field>
          <FieldLabel>Fuseau horaire</FieldLabel>
          <Select
            label="Fuseau horaire"
            value={value.zone}
            options={[
              { value: "near", label: "Paris" },
              { value: "far", label: "Londres" },
              { value: "other", label: "Singapour" },
            ]}
            onValueChange={(zone) => onChange({ ...value, zone })}
          />
        </Field>
      </div>
    </div>
  );
}

function useProfile(): Profile {
  return {
    picture: undefined,
    name: "Camille Moreau",
    mail: "camille@example.com",
    language: "fr",
    zone: "near",
  };
}

function ProfileForm() {
  const [saved, setSaved] = useState(useProfile());
  const [draft, setDraft] = useState(saved);
  const [isWrong, setWrong] = useState(false);
  const { state, run } = useFeedback();
  const isChanged = JSON.stringify(draft) !== JSON.stringify(saved);
  const save = () => {
    if (!/^\\S+@\\S+\\.\\S+$/.test(draft.mail)) {
      setWrong(true);
      return;
    }
    void run(async () => {
      await answer(1000);
      setSaved(draft);
    });
  };
  return (
    <Card>
      <form
        noValidate
        style={{ display: "contents" }}
        onSubmit={(event) => {
          event.preventDefault();
          save();
        }}
      >
        <ProfileFields
          value={draft}
          onChange={(next) => {
            setDraft(next);
            setWrong(false);
          }}
          mailError={
            isWrong
              ? "Saisissez une adresse comme camille@example.com"
              : undefined
          }
        />
        <div style={buttons}>
          {isChanged && state === "idle" && (
            <Button
              tone="ghost"
              onClick={() => {
                setDraft(saved);
                setWrong(false);
              }}
            >
              Ignorer
            </Button>
          )}
          <FeedbackButton
            type="submit"
            tone="primary"
            feedback={state}
            disabled={!isChanged && state === "idle"}
          >
            Enregistrer
          </FeedbackButton>
        </div>
      </form>
    </Card>
  );
}

function NotificationChoices() {
  const toast = useToast();
  const [isOn, setOn] = useState(false);
  const [digest, setDigest] = useState("weekly");
  const { state, run } = useFeedback();
  return (
    <>
      <Notice
        tone={isOn ? "success" : "info"}
        title={
          isOn
            ? "Les notifications sont activées dans ce navigateur"
            : "Les notifications sont désactivées dans ce navigateur"
        }
        actions={
          <FeedbackButton
            tone="primary"
            size="compact"
            feedback={state}
            onClick={() => {
              if (isOn)
                toast.add({
                  type: "success",
                  title: "Les notifications fonctionnent",
                });
              else
                void run(async () => {
                  await answer(700);
                  setOn(true);
                  return false;
                });
            }}
          >
            {isOn ? "Envoyer un test" : "Activer"}
          </FeedbackButton>
        }
      />
      <Card>
        <div style={{ ...column, gap: "var(--space-10)" }}>
          <FormControlLabel controlAtEnd control={<Switch defaultChecked />}>
            Mentions et réponses
          </FormControlLabel>
          <FormControlLabel controlAtEnd control={<Switch defaultChecked />}>
            Tâches qui vous sont attribuées
          </FormControlLabel>
          <FormControlLabel controlAtEnd control={<Switch defaultChecked />}>
            Invitations aux réunions
          </FormControlLabel>
          <FormControlLabel controlAtEnd control={<Switch />}>
            Nouveautés du produit
          </FormControlLabel>
          <div
            style={{
              display: "flex",
              flexWrap: "wrap",
              alignItems: "center",
              justifyContent: "space-between",
              gap: "var(--space-4) var(--space-8)",
            }}
          >
            <span style={{ fontWeight: 500 }}>Résumé par e-mail</span>
            <SegmentedControl
              label="Résumé par e-mail"
              size="compact"
              options={[
                { value: "daily", label: "Quotidien" },
                { value: "weekly", label: "Hebdomadaire" },
                { value: "never", label: "Jamais" },
              ]}
              value={digest}
              onValueChange={setDigest}
            />
          </div>
        </div>
      </Card>
    </>
  );
}

interface PlainRowProps {
  readonly icon: LucideIcon;
  readonly title: string;
  readonly facts: readonly string[];
  readonly children: ReactNode;
}

function PlainRow({ icon, title, facts, children }: PlainRowProps) {
  return (
    <li
      style={{
        display: "flex",
        alignItems: "center",
        gap: "var(--space-6)",
        minHeight: 44,
      }}
    >
      <Icon icon={icon} sign />
      <span className="ui-ink-box" style={{ flex: 1, minWidth: 0 }}>
        <strong style={{ display: "block" }}>{title}</strong>
        <InlineMeta uniform items={facts} />
      </span>
      {children}
    </li>
  );
}

const rows = {
  ...column,
  gap: "var(--space-6)",
  margin: 0,
  padding: 0,
  listStyle: "none",
} as const;

function Passkeys() {
  const [keys, setKeys] = useState([
    {
      id: "laptop",
      icon: Laptop,
      name: "Ordinateur portable",
      added: "Ajoutée le 12\xA0mars",
    },
    {
      id: "phone",
      icon: Smartphone,
      name: "Téléphone",
      added: "Ajoutée le 3\xA0nov.",
    },
  ]);
  const [asked, setAsked] = useState<(typeof keys)[number]>();
  const [isOpen, setOpen] = useState(false);
  const { state, run } = useFeedback();
  const hasNew = keys.some(({ id }) => id === "new");
  return (
    <Card>
      <CardHeader>
        <CardTitle>Clés d’accès</CardTitle>
        <CardActions>
          <FeedbackButton
            tone="primary"
            size="small"
            leading={<Icon icon={Plus} />}
            feedback={state}
            disabled={hasNew && state === "idle"}
            onClick={() =>
              void run(async () => {
                await answer(1200);
                setKeys((now) => [
                  ...now,
                  {
                    id: "new",
                    icon: Laptop,
                    name: "Cet appareil",
                    added: "Ajoutée à l’instant",
                  },
                ]);
              })
            }
          >
            Ajouter une clé
          </FeedbackButton>
        </CardActions>
      </CardHeader>
      <ul style={rows}>
        {keys.map((key) => (
          <PlainRow
            key={key.id}
            icon={key.icon}
            title={key.name}
            facts={[key.added]}
          >
            <Button
              tone="ghost"
              size="compact"
              onClick={() => {
                setAsked(key);
                setOpen(true);
              }}
            >
              Supprimer
            </Button>
          </PlainRow>
        ))}
      </ul>
      <ConfirmDialog
        open={isOpen}
        tone="danger"
        icon={Trash2}
        title={\`Supprimer la cl\\xE9 d’acc\\xE8s sur \\xAB \${asked?.name ?? ""} \\xBB ?\`}
        body="Vous pourrez toujours vous connecter avec un code envoyé par e-mail."
        confirmLabel="Supprimer"
        onCancel={() => setOpen(false)}
        onConfirm={() => {
          setKeys((now) => now.filter(({ id }) => id !== asked?.id));
          setOpen(false);
        }}
      />
    </Card>
  );
}

function Devices() {
  const [gone, setGone] = useState<readonly string[]>([]);
  const others = [
    {
      id: "phone",
      icon: Smartphone,
      name: "Téléphone",
      facts: ["Rouen", "Aujourd’hui à 9\xA0h\xA040"],
    },
    {
      id: "tablet",
      icon: Tablet,
      name: "Tablette",
      facts: ["Marseille", "2\xA0déc."],
    },
  ].filter(({ id }) => !gone.includes(id));
  return (
    <Card>
      <CardHeader>
        <CardTitle>Appareils connectés</CardTitle>
      </CardHeader>
      <ul style={rows}>
        <PlainRow
          icon={Laptop}
          title="Ordinateur portable"
          facts={["Paris", "Actif maintenant"]}
        >
          <Badge tone="success">Cet appareil</Badge>
        </PlainRow>
        {others.map(({ id, icon, name, facts }) => (
          <PlainRow key={id} icon={icon} title={name} facts={facts}>
            <Button
              tone="ghost"
              size="compact"
              onClick={() => setGone([...gone, id])}
            >
              Déconnecter
            </Button>
          </PlainRow>
        ))}
      </ul>
    </Card>
  );
}

interface DeleteAccountProps {
  readonly onDelete: () => void;
}

function DeleteAccount({ onDelete }: DeleteAccountProps) {
  const [typed, setTyped] = useState("");
  return (
    <Card
      style={{
        flexFlow: "row wrap",
        alignItems: "center",
        justifyContent: "space-between",
      }}
    >
      <CardHeader style={{ flex: "1 1 240px" }}>
        <CardTitle>Supprimer le compte</CardTitle>
        <CardDescription>
          Vos fichiers et vos messages seront supprimés au bout de 30 jours.
        </CardDescription>
      </CardHeader>
      <AlertDialog
        onOpenChange={(open) => {
          if (open) setTyped("");
        }}
      >
        <AlertDialogTrigger render={<Button tone="danger-soft" />}>
          Supprimer
        </AlertDialogTrigger>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Supprimer votre compte ?</AlertDialogTitle>
            <AlertDialogDescription>
              Vos fichiers et vos messages seront supprimés au bout de 30 jours.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogBody>
            <Field>
              <FieldLabel>{\`Saisissez \${"camille@example.com"} pour confirmer\`}</FieldLabel>
              <Input
                autoComplete="off"
                autoCapitalize="none"
                spellCheck={false}
                value={typed}
                onValueChange={setTyped}
              />
            </Field>
          </AlertDialogBody>
          <AlertDialogFooter>
            <AlertDialogClose render={<Button tone="ghost" />}>
              Annuler
            </AlertDialogClose>
            <Button
              tone="danger"
              disabled={typed.trim() !== "camille@example.com"}
              onClick={onDelete}
            >
              Supprimer
            </Button>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </Card>
  );
}

const screen = { width: "100%", height: 720 } as const;

const narrow = { justifyContent: "center" } as const;

export function Settings() {
  const [isDeleted, setDeleted] = useState(false);
  return (
    <div style={screen}>
      <ToastProvider>
        <Page>
          <PageHeader>
            <PageTitle title="Paramètres" />
          </PageHeader>
          <PageBody columns="minmax(0, 560px)" style={narrow}>
            <ScrollArea>
              {isDeleted ? (
                <Card>
                  <EmptyState
                    icon={UserRoundX}
                    title="Compte supprimé"
                    description="Vous pouvez le restaurer jusqu’au 27\xA0janvier 2027."
                    actions={
                      <Button tone="primary" onClick={() => setDeleted(false)}>
                        Restaurer le compte
                      </Button>
                    }
                  />
                </Card>
              ) : (
                <Tabs defaultValue="profile">
                  <PageColumn>
                    <TabsList label="Paramètres" fill widths="own">
                      <TabsTab value="profile">Profil</TabsTab>
                      <TabsTab value="notifications">Notifications</TabsTab>
                      <TabsTab value="security">Sécurité</TabsTab>
                    </TabsList>
                    <TabsPanel value="profile">
                      <ProfileForm />
                    </TabsPanel>
                    <TabsPanel value="notifications">
                      <PageColumn>
                        <NotificationChoices />
                      </PageColumn>
                    </TabsPanel>
                    <TabsPanel value="security">
                      <PageColumn>
                        <Passkeys />
                        <Devices />
                        <DeleteAccount onDelete={() => setDeleted(true)} />
                      </PageColumn>
                    </TabsPanel>
                  </PageColumn>
                </Tabs>
              )}
            </ScrollArea>
          </PageBody>
        </Page>
      </ToastProvider>
    </div>
  );
}`,"settings-states":`import { Upload } from "lucide-react";
import { type ComponentProps, useEffect, useRef, useState } from "react";
import { Avatar } from "./ui/avatar";
import { Button } from "./ui/button";
import { Card } from "./ui/card";
import { ContentTransition } from "./ui/content-transition";
import { ErrorBanner } from "./ui/notice";
import { FeedbackButton, useFeedback } from "./ui/feedback";
import { Field, FieldLabel, FieldMessage } from "./ui/field";
import { Icon } from "./ui/icon";
import { Input } from "./ui/input";
import { SegmentedControl } from "./ui/segmented-control";
import { Select } from "./ui/select";
import { SkeletonGroup, SkeletonShape } from "./ui/skeleton-shape";

const answer = (ms: number) =>
  new Promise<void>((resolve) => {
    window.setTimeout(resolve, ms);
  });

const column = {
  display: "flex",
  flexDirection: "column",
  gap: "var(--space-8)",
} as const;

const buttons = {
  display: "flex",
  justifyContent: "flex-end",
  gap: "var(--space-4)",
  paddingTop: "var(--space-2)",
} as const;

interface Profile {
  readonly picture: string | undefined;
  readonly name: string;
  readonly mail: string;
  readonly language: string;
  readonly zone: string;
}

type ProfileFieldsProps = Omit<ComponentProps<"div">, "onChange"> & {
  readonly value: Profile;
  readonly onChange: (next: Profile) => void;
  readonly mailError?: string;
};

function ProfileFields({
  value,
  onChange,
  mailError,
  ...rest
}: ProfileFieldsProps) {
  const chooser = useRef<HTMLInputElement>(null);
  return (
    <div {...rest} style={{ ...column, gap: "var(--space-6)" }}>
      <div
        style={{
          display: "flex",
          flexWrap: "wrap",
          alignItems: "center",
          gap: "var(--space-4) var(--space-6)",
        }}
      >
        <Avatar
          size="large"
          name={value.name}
          face="matcha"
          src={value.picture}
        />
        <Button
          tone="secondary"
          size="small"
          leading={<Icon icon={Upload} />}
          onClick={() => chooser.current?.click()}
        >
          Importer une photo
        </Button>
        {value.picture !== undefined && (
          <Button
            tone="ghost"
            size="small"
            onClick={() => onChange({ ...value, picture: undefined })}
          >
            Supprimer
          </Button>
        )}
        <input
          ref={chooser}
          hidden
          type="file"
          accept="image/*"
          aria-label="Photo"
          onChange={(event) => {
            const [file] = event.target.files ?? [];
            if (file !== undefined)
              onChange({ ...value, picture: URL.createObjectURL(file) });
            event.target.value = "";
          }}
        />
      </div>
      <Field>
        <FieldLabel>Nom</FieldLabel>
        <Input
          autoComplete="name"
          value={value.name}
          onValueChange={(name) => onChange({ ...value, name })}
        />
      </Field>
      <Field invalid={mailError !== undefined}>
        <FieldLabel>Adresse e-mail</FieldLabel>
        <Input
          type="email"
          autoComplete="email"
          value={value.mail}
          onValueChange={(mail) => onChange({ ...value, mail })}
        />
        {mailError !== undefined && <FieldMessage error={mailError} />}
      </Field>
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
          gap: "var(--space-6)",
        }}
      >
        <Field>
          <FieldLabel>Langue</FieldLabel>
          <Select
            label="Langue"
            value={value.language}
            options={[
              { value: "en", label: "English" },
              { value: "fr", label: "Français" },
              { value: "ja", label: "日本語" },
              { value: "ko", label: "한국어" },
              { value: "zh", label: "简体中文" },
              { value: "zh-Hant", label: "繁體中文" },
            ]}
            onValueChange={(language) => onChange({ ...value, language })}
          />
        </Field>
        <Field>
          <FieldLabel>Fuseau horaire</FieldLabel>
          <Select
            label="Fuseau horaire"
            value={value.zone}
            options={[
              { value: "near", label: "Paris" },
              { value: "far", label: "Londres" },
              { value: "other", label: "Singapour" },
            ]}
            onValueChange={(zone) => onChange({ ...value, zone })}
          />
        </Field>
      </div>
    </div>
  );
}

function useProfile(): Profile {
  return {
    picture: undefined,
    name: "Camille Moreau",
    mail: "camille@example.com",
    language: "fr",
    zone: "near",
  };
}

export function SettingsStates() {
  const start = useProfile();
  const [state, setState] = useState("offline");
  const [draft, setDraft] = useState({ ...start, mail: "moreau@example.com" });
  const { state: feedback, run } = useFeedback();
  const [isSaved, setSaved] = useState(false);
  useEffect(() => setSaved(false), [state]);
  const save = () =>
    void run(async () => {
      await answer(1200);
      if (state === "taken") return false;
      setSaved(true);
      return true;
    });
  return (
    <div style={{ ...column, alignItems: "center", width: 560 }}>
      <SegmentedControl
        label="État"
        options={[
          { value: "loading", label: "Chargement" },
          { value: "taken", label: "Utilisé" },
          { value: "offline", label: "Échec" },
        ]}
        value={state}
        onValueChange={setState}
      />
      <Card style={{ width: "100%", minHeight: 420 }}>
        <form
          noValidate
          style={{ display: "contents" }}
          onSubmit={(event) => {
            event.preventDefault();
            save();
          }}
        >
          <ContentTransition
            value={state}
            loading={state === "loading"}
            skeleton={
              <SkeletonGroup>
                <SkeletonShape shape="row" count={5} />
              </SkeletonGroup>
            }
          >
            <div style={column}>
              {state === "offline" && !isSaved && (
                <ErrorBanner title="Modifications non enregistrées">
                  Vérifiez votre connexion. Tout ce que vous avez saisi est
                  conservé.
                </ErrorBanner>
              )}
              <ProfileFields
                value={draft}
                onChange={(next) => {
                  setDraft(next);
                  if (state === "taken" && next.mail !== draft.mail)
                    setSaved(true);
                }}
                mailError={
                  state === "taken" && !isSaved
                    ? "Un autre compte utilise déjà cette adresse."
                    : undefined
                }
              />
            </div>
          </ContentTransition>
          {state !== "loading" && (
            <div style={buttons}>
              <FeedbackButton
                type="submit"
                tone="primary"
                feedback={feedback}
                disabled={state === "taken" && !isSaved}
              >
                {state === "offline" && !isSaved ? "Réessayer" : "Enregistrer"}
              </FeedbackButton>
            </div>
          )}
        </form>{" "}
      </Card>
    </div>
  );
}`}};export{e as default};