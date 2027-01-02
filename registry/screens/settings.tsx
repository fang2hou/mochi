"use client";

import {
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
} from "@/registry/mochi/ui/alert-dialog";
import { Avatar } from "@/registry/mochi/ui/avatar";
import { Badge } from "@/registry/mochi/ui/badge";
import { Button } from "@/registry/mochi/ui/button";
import {
  Card,
  CardActions,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/registry/mochi/ui/card";
import { EmptyState } from "@/registry/mochi/ui/empty-state";
import { Notice } from "@/registry/mochi/ui/notice";
import { FeedbackButton, useFeedback } from "@/registry/mochi/ui/feedback";
import { Field, FieldLabel, FieldMessage } from "@/registry/mochi/ui/field";
import { FormControlLabel } from "@/registry/mochi/ui/form-control-label";
import { Icon } from "@/registry/mochi/ui/icon";
import { Input } from "@/registry/mochi/ui/input";
import { InlineMeta } from "@/registry/mochi/ui/metadata";
import { Page, PageBody, PageColumn } from "@/registry/mochi/ui/page";
import { PageHeader, PageTitle } from "@/registry/mochi/ui/page-header";
import { ScrollArea } from "@/registry/mochi/ui/scroll-area";
import { SegmentedControl } from "@/registry/mochi/ui/segmented-control";
import { Select } from "@/registry/mochi/ui/select";
import { Switch } from "@/registry/mochi/ui/switch";
import { Tabs, TabsList, TabsPanel, TabsTab } from "@/registry/mochi/ui/tabs";
import { ToastProvider, useToast } from "@/registry/mochi/ui/toast";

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
          Upload a picture
        </Button>
        {value.picture !== undefined && (
          <Button
            tone="ghost"
            size="small"
            onClick={() => onChange({ ...value, picture: undefined })}
          >
            Remove
          </Button>
        )}
        <input
          ref={chooser}
          hidden
          type="file"
          accept="image/*"
          aria-label="Picture"
          onChange={(event) => {
            const [file] = event.target.files ?? [];
            if (file !== undefined)
              onChange({ ...value, picture: URL.createObjectURL(file) });
            event.target.value = "";
          }}
        />
      </div>
      <Field>
        <FieldLabel>Name</FieldLabel>
        <Input
          autoComplete="name"
          value={value.name}
          onValueChange={(name) => onChange({ ...value, name })}
        />
      </Field>
      <Field invalid={mailError !== undefined}>
        <FieldLabel>Email address</FieldLabel>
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
          <FieldLabel>Language</FieldLabel>
          <Select
            label="Language"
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
          <FieldLabel>Time zone</FieldLabel>
          <Select
            label="Time zone"
            value={value.zone}
            options={[
              { value: "near", label: "New York" },
              { value: "far", label: "London" },
              { value: "other", label: "Singapore" },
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
    name: "Maya Reed",
    mail: "maya@example.com",
    language: "en",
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
    if (!/^\S+@\S+\.\S+$/.test(draft.mail)) {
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
          mailError={isWrong ? "Enter a valid email address" : undefined}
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
              Discard
            </Button>
          )}
          <FeedbackButton
            type="submit"
            tone="primary"
            feedback={state}
            disabled={!isChanged && state === "idle"}
          >
            Save changes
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
            ? "Notifications are on in this browser"
            : "Notifications are off in this browser"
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
                  title: "Notifications are working",
                });
              else
                void run(async () => {
                  await answer(700);
                  setOn(true);
                  return false;
                });
            }}
          >
            {isOn ? "Send a test" : "Turn on"}
          </FeedbackButton>
        }
      />
      <Card>
        <div style={{ ...column, gap: "var(--space-10)" }}>
          <FormControlLabel controlAtEnd control={<Switch defaultChecked />}>
            Mentions and replies
          </FormControlLabel>
          <FormControlLabel controlAtEnd control={<Switch defaultChecked />}>
            Tasks assigned to you
          </FormControlLabel>
          <FormControlLabel controlAtEnd control={<Switch defaultChecked />}>
            Meeting invitations
          </FormControlLabel>
          <FormControlLabel controlAtEnd control={<Switch />}>
            Product news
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
            <span style={{ fontWeight: 500 }}>Email summary</span>
            <SegmentedControl
              label="Email summary"
              size="compact"
              options={[
                { value: "daily", label: "Daily" },
                { value: "weekly", label: "Weekly" },
                { value: "never", label: "Never" },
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
    { id: "laptop", icon: Laptop, name: "Laptop", added: "Added Mar 12" },
    { id: "phone", icon: Smartphone, name: "Phone", added: "Added Nov 3" },
  ]);
  const [asked, setAsked] = useState<(typeof keys)[number]>();
  const [isOpen, setOpen] = useState(false);
  const { state, run } = useFeedback();
  const hasNew = keys.some(({ id }) => id === "new");
  return (
    <Card>
      <CardHeader>
        <CardTitle>Passkeys</CardTitle>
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
                    name: "This device",
                    added: "Added just now",
                  },
                ]);
              })
            }
          >
            Add a passkey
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
              Remove
            </Button>
          </PlainRow>
        ))}
      </ul>
      <ConfirmDialog
        open={isOpen}
        tone="danger"
        icon={Trash2}
        title={`Remove the passkey on “${asked?.name ?? ""}”?`}
        body="You can still sign in with a code sent by email."
        confirmLabel="Remove"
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
      name: "Phone",
      facts: ["Milwaukee", "Today at 9:40 AM"],
    },
    {
      id: "tablet",
      icon: Tablet,
      name: "Tablet",
      facts: ["Denver", "Dec 2"],
    },
  ].filter(({ id }) => !gone.includes(id));
  return (
    <Card>
      <CardHeader>
        <CardTitle>Signed-in devices</CardTitle>
      </CardHeader>
      <ul style={rows}>
        <PlainRow
          icon={Laptop}
          title="Laptop"
          facts={["Chicago", "Active now"]}
        >
          <Badge tone="success">This device</Badge>
        </PlainRow>
        {others.map(({ id, icon, name, facts }) => (
          <PlainRow key={id} icon={icon} title={name} facts={facts}>
            <Button
              tone="ghost"
              size="compact"
              onClick={() => setGone([...gone, id])}
            >
              Sign out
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
        <CardTitle>Delete account</CardTitle>
        <CardDescription>
          Your files and messages will be deleted after 30 days.
        </CardDescription>
      </CardHeader>
      <AlertDialog
        onOpenChange={(open) => {
          if (open) setTyped("");
        }}
      >
        <AlertDialogTrigger render={<Button tone="danger-soft" />}>
          Delete
        </AlertDialogTrigger>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Delete your account?</AlertDialogTitle>
            <AlertDialogDescription>
              Your files and messages will be deleted after 30 days.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogBody>
            <Field>
              <FieldLabel>{`Type ${"maya@example.com"} to confirm`}</FieldLabel>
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
              Cancel
            </AlertDialogClose>
            <Button
              tone="danger"
              disabled={typed.trim() !== "maya@example.com"}
              onClick={onDelete}
            >
              Delete
            </Button>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </Card>
  );
}

const screen = { width: "100%", height: "100dvh" } as const;

const narrow = { justifyContent: "center" } as const;

export function Settings() {
  const [isDeleted, setDeleted] = useState(false);
  return (
    <div style={screen}>
      <ToastProvider>
        <Page>
          <PageHeader>
            <PageTitle title="Settings" />
          </PageHeader>
          <PageBody columns="minmax(0, 560px)" style={narrow}>
            <ScrollArea>
              {isDeleted ? (
                <Card>
                  <EmptyState
                    icon={UserRoundX}
                    title="Account deleted"
                    description="You can restore it until Jan 27, 2027."
                    actions={
                      <Button tone="primary" onClick={() => setDeleted(false)}>
                        Restore account
                      </Button>
                    }
                  />
                </Card>
              ) : (
                <Tabs defaultValue="profile">
                  <PageColumn>
                    <TabsList label="Settings" fill widths="own">
                      <TabsTab value="profile">Profile</TabsTab>
                      <TabsTab value="notifications">Notifications</TabsTab>
                      <TabsTab value="security">Security</TabsTab>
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
}
