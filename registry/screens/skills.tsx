"use client";

import {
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
import { Badge } from "@/registry/mochi/ui/badge";
import { Button } from "@/registry/mochi/ui/button";
import { Card } from "@/registry/mochi/ui/card";
import { ContentTransition } from "@/registry/mochi/ui/content-transition";
import {
  Dialog,
  DialogBody,
  DialogCloseButton,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/registry/mochi/ui/dialog";
import {
  Drawer,
  DrawerBody,
  DrawerClose,
  DrawerContent,
  DrawerFooter,
  DrawerHeader,
  DrawerTitle,
} from "@/registry/mochi/ui/drawer";
import { Notice } from "@/registry/mochi/ui/notice";
import { FeedbackButton } from "@/registry/mochi/ui/feedback";
import { Field, FieldLabel, FieldMessage } from "@/registry/mochi/ui/field";
import {
  type ChangedFile,
  FileChanges,
} from "@/registry/mochi/ui/file-changes";
import { Icon } from "@/registry/mochi/ui/icon";
import { Input } from "@/registry/mochi/ui/input";
import {
  List,
  ListItem,
  ListRow,
  ListRowActions,
  ListText,
} from "@/registry/mochi/ui/list";
import { DescriptionList } from "@/registry/mochi/ui/metadata";
import { Page, PageBody, PageColumn } from "@/registry/mochi/ui/page";
import {
  PageHeader,
  PageHeaderActions,
  PageTitle,
} from "@/registry/mochi/ui/page-header";
import { Prose } from "@/registry/mochi/ui/prose";
import { ScrollArea } from "@/registry/mochi/ui/scroll-area";
import { Switch } from "@/registry/mochi/ui/switch";
import { Tabs, TabsList, TabsPanel, TabsTab } from "@/registry/mochi/ui/tabs";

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
      <h3>Steps</h3>
      <ol>
        <li>Gather the figures and documents mentioned in the request.</li>
        <li>Compare them with the previous version and note what changed.</li>
        <li>Write up the result, citing a source for every figure.</li>
      </ol>
      <h3>Rules</h3>
      <ul>
        <li>Flag anything missing instead of guessing.</li>
        <li>Never send anything without asking first.</li>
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
                title={`Version ${update.version} is available`}
                actions={
                  <Button
                    tone="primary"
                    size="compact"
                    onClick={() => onUpdate(last)}
                  >
                    Update
                  </Button>
                }
              >
                {`Now uses: ${update.uses}`}
              </Notice>
              <FileChanges files={update.files} style={{ maxWidth: "none" }} />
            </>
          )}
          <DescriptionList
            items={[
              ["May use", last.uses],
              ["From", last.from],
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
              Remove
            </Button>
          ) : (
            <Button tone="primary" onClick={() => onAdd(last)}>
              Add skill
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
  new RegExp(`^${name}:\\s*(.+)$`, "m").exec(head)?.[1]?.trim();

function readSkill(text: string, from: string): FoundSkill | undefined {
  const head = /^---\r?\n([\s\S]*?)\r?\n---/.exec(text)?.[1] ?? "";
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
      skill === undefined ? "SKILL.md needs a name and description" : undefined,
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
            name: "Travel request",
            what: "Fills out the form and totals the costs",
            from: new URL(address).hostname,
            uses: "Calendar, Mail",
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
          <DialogTitle>{found?.name ?? "Add skill"}</DialogTitle>
          <DialogCloseButton />
        </DialogHeader>
        <DialogBody>
          <ContentTransition value={found === undefined}>
            {found === undefined ? (
              <div style={column}>
                <Field invalid={error !== undefined}>
                  <FieldLabel>Address</FieldLabel>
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
                    Choose file
                  </Button>
                  <Button
                    tone="secondary"
                    leading={<Icon icon={FolderUp} />}
                    onClick={() => folder.current?.click()}
                  >
                    Choose folder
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
                  ["Purpose", found.what],
                  [
                    "May use",
                    found.uses === "" ? "Only its own text" : found.uses,
                  ],
                  ["From", found.from],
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
            {found ? "Back" : "Cancel"}
          </Button>
          {found ? (
            <Button
              tone="primary"
              onClick={() => {
                onAdd(found);
                close(false);
              }}
            >
              Add skill
            </Button>
          ) : (
            <FeedbackButton
              tone="primary"
              feedback={isReading ? "working" : "idle"}
              disabled={address.trim() === ""}
              onClick={() => void readAddress()}
            >
              Next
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
      name: "Weekly report",
      icon: FileChartColumn,
      what: "Summarizes sales and open tasks every Friday",
      from: "You",
      version: "1.4",
      uses: "Customer records, Cloud drive",
      on: true,
    },
    {
      id: "invoices",
      name: "Invoice check",
      icon: ReceiptText,
      what: "Compares invoices against orders and payments",
      from: "skills.example.com",
      version: "2.0",
      uses: "Invoices",
      on: true,
      update: {
        version: "2.1",
        uses: "Mail, to send reminders",
        files: [
          { path: "SKILL.md", change: "edited", added: 14, removed: 6 },
          { path: "scripts/remind.py", change: "added", added: 38 },
        ],
      },
    },
    {
      id: "minutes",
      name: "Minutes of the management and department meetings",
      icon: NotebookPen,
      what: "Turns a recording into decisions and tasks",
      from: "Your team",
      version: "3.2",
      uses: "Calendar, Cloud drive",
      on: true,
    },
    {
      id: "voice",
      name: "Tone of voice",
      icon: Megaphone,
      what: "Keeps messages to customers in our style",
      from: "Your team",
      version: "1.0",
      uses: "Only its own text",
      on: false,
    },
  ]);
  const [available, setAvailable] = useState<readonly Skill[]>([
    {
      id: "travel",
      name: "Travel request",
      icon: Luggage,
      what: "Fills out the form and totals the costs",
      from: "skills.example.com",
      version: "1.2",
      uses: "Calendar, Mail",
    },
    {
      id: "slides",
      name: "Slide check",
      icon: Presentation,
      what: "Spots typos and numbers that don’t match",
      from: "skills.example.com",
      version: "1.1",
      uses: "Cloud drive",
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
    <div style={{ width: "100%", height: "100dvh" }}>
      <Page>
        <PageHeader>
          <PageTitle icon={Puzzle} title="Skills" />
          <PageHeaderActions>
            <Button
              tone="primary"
              leading={<Icon icon={Plus} />}
              onClick={() => setAdding(true)}
            >
              Add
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
                  <TabsTab value="installed">Installed</TabsTab>
                  <TabsTab value="available">Available</TabsTab>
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
                                  <Badge>New version</Badge>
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
            uses: `${uses}${", "}${update.uses}`,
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
            id: `added-${nextId.current++}`,
            icon: FileText,
            version: "1.0",
            uses: found.uses === "" ? "Only its own text" : found.uses,
          })
        }
      />
    </div>
  );
}
