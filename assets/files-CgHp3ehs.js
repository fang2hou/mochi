var e={texts:{exampleFiles:`資料夾與檔案`,exampleUploads:`上傳檔案`,exampleStates:`載入中、空白與錯誤`,files:`檔案`,folders:`資料夾`,search:`搜尋檔案`,upload:`上傳`,uploadTo:e=>`上傳至「${e}」`,done:`完成`,move:`辦公室搬遷`,contracts:`合約`,plans:`平面圖`,finance:`財務`,photos:`相片`,checklist:`搬遷檢核表.xlsx`,quote:`搬家公司報價單.pdf`,entrance:`新辦公室入口.jpg`,minutes:`與大樓房東及建築師第二次現場會勘會議紀錄（含裝修工程與機電配置確認）.docx`,welcome:`啟用首日致詞稿.docx`,lease:`房屋租賃合約.pdf`,floor:`三樓平面圖.pdf`,seats:`座位配置圖.pdf`,budget:`2027年度預算.xlsx`,receipts:`2026年收據彙整.zip`,rooftop:`頂樓露台.jpg`,lunch:`團隊聚餐.jpg`,name:`名稱`,changed:`修改日期`,size:`大小`,folder:`資料夾`,view:`檢視方式`,list:`清單`,tiles:`格狀`,select:e=>`選取${e}`,selected:e=>`已選取${e}個項目`,share:`共用`,moveTo:`移動至`,remove:`刪除`,clear:`取消選取`,removed:`已移至垃圾桶`,movedTo:e=>`已移至「${e}」`,undo:`復原`,nothingFound:e=>`找不到符合「${e}」的檔案`,clearSearch:`清除搜尋`,shareOne:e=>`共用「${e}」`,shareMany:e=>`共用${e}個項目`,invite:`成員`,inviteHint:`姓名或電子郵件地址`,right:`權限`,canRead:`可檢視`,canEdit:`可編輯`,owner:`擁有者`,inviteButton:`邀請`,withAccess:`具有存取權的成員`,me:`林知夏`,maya:`周予安`,theo:`陳景行`,nora:`沈清禾`,link:`知道連結的任何人`,linkOn:`無須登入即可檢視`,linkOff:`僅受邀成員可存取`,copyLink:`複製連結`,lost:`連線中斷`,tooBig:`超過50MB上限`,video:`場勘導覽.mp4`,state:`狀態`,stateLoading:`載入中`,stateEmpty:`空白`,stateFailed:`錯誤`,empty:`這個資料夾是空的`,emptyText:`將檔案拖曳至此處，或點擊上傳。`,failed:`無法開啟此資料夾`,failedText:`請檢查網路連線，你的檔案完好無損。`,tryAgain:`重試`},code:{"team-files":`import {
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
    { id: "all", name: "檔案", drawing: "folder", changed: on(11, 17) },
    folder("move", "辦公室搬遷", on(11, 17)),
    folder("finance", "財務", on(11, 11)),
    folder("photos", "相片", on(11, 9)),
    folder("contracts", "合約", on(11, 2), "move"),
    folder("plans", "平面圖", on(11, 14), "move"),
    {
      id: "checklist",
      folder: "move",
      name: "搬遷檢核表.xlsx",
      drawing: "table",
      bytes: 24_000,
      changed: on(11, 17),
    },
    {
      id: "entrance",
      folder: "move",
      name: "新辦公室入口.jpg",
      drawing: "door",
      bytes: 3_400_000,
      changed: on(11, 16),
    },
    {
      id: "minutes",
      folder: "move",
      name: "與大樓房東及建築師第二次現場會勘會議紀錄（含裝修工程與機電配置確認）.docx",
      drawing: "text",
      bytes: 88_000,
      changed: on(11, 12),
    },
    {
      id: "quote",
      folder: "move",
      name: "搬家公司報價單.pdf",
      drawing: "text",
      bytes: 210_000,
      changed: on(11, 8),
    },
    {
      id: "lease",
      folder: "contracts",
      name: "房屋租賃合約.pdf",
      drawing: "text",
      bytes: 1_200_000,
      changed: on(11, 2),
    },
    {
      id: "floor",
      folder: "plans",
      name: "三樓平面圖.pdf",
      drawing: "plan",
      bytes: 2_600_000,
      changed: on(11, 14),
    },
    {
      id: "seats",
      folder: "plans",
      name: "座位配置圖.pdf",
      drawing: "plan",
      bytes: 940_000,
      changed: on(11, 14),
    },
    {
      id: "budget",
      folder: "finance",
      name: "2027年度預算.xlsx",
      drawing: "table",
      bytes: 61_000,
      changed: on(11, 11),
    },
    {
      id: "receipts",
      folder: "finance",
      name: "2026年收據彙整.zip",
      drawing: "table",
      bytes: 420_000,
      changed: on(10, 30),
    },
    {
      id: "rooftop",
      folder: "photos",
      name: "頂樓露台.jpg",
      drawing: "roof",
      bytes: 4_100_000,
      changed: on(11, 9),
    },
    {
      id: "lunch",
      folder: "photos",
      name: "團隊聚餐.jpg",
      drawing: "table-laid",
      bytes: 3_800_000,
      changed: on(11, 4),
    },
    {
      id: "welcome",
      folder: "all",
      name: "啟用首日致詞稿.docx",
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
              ? { ...file, sent, failed: "連線中斷", breaksAt: undefined }
              : { ...file, sent };
          }),
        ),
      200,
    );
    return () => window.clearInterval(timer);
  }, [isSending, "連線中斷"]);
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
    { value: "nora", label: "沈清禾" },
    { value: "theo", label: "陳景行" },
  ];
  const [typed, setTyped] = useState<Person[]>([]);
  const [right, setRight] = useState<Right>("read");
  const [guests, setGuests] = useState<
    readonly (Person & { readonly right: Right })[]
  >([{ value: "maya", label: "周予安", right: "edit" }]);
  const [hasLink, setHasLink] = useState(false);
  const rights = [
    { value: "read" as const, label: "可檢視" },
    { value: "edit" as const, label: "可編輯" },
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
              ? \`共用「\${first.name}」\`
              : \`共用\${entries.length}個項目\`}
          </DialogTitle>
          <DialogCloseButton />
        </DialogHeader>
        <DialogBody style={column}>
          <Field>
            <FieldLabel>成員</FieldLabel>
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
              <ComboboxChips<Person> placeholder="姓名或電子郵件地址">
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
              label="權限"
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
              邀請
            </Button>
          </div>
          <section style={{ ...column, gap: "var(--space-4)" }}>
            <strong>具有存取權的成員</strong>
            <div style={row}>
              <Avatar name="林知夏" face="plain" size="small" aria-hidden />
              <span style={{ flex: 1 }}>林知夏</span>
              <span style={{ color: "var(--color-text-2)" }}>擁有者</span>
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
                  label="權限"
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
              <strong style={{ display: "block" }}>知道連結的任何人</strong>
              <span
                style={{
                  display: "block",
                  color: "var(--color-text-2)",
                  fontSize: "var(--text-note)",
                  lineHeight: "var(--leading-note)",
                }}
              >
                {hasLink ? "無須登入即可檢視" : "僅受邀成員可存取"}
              </span>
            </span>
            {hasLink && (
              <CopyButton
                label="複製連結"
                text="https://files.example.com/s/4k9d2m"
              />
            )}
            <Switch
              label="知道連結的任何人"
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
          <span>名稱</span>
          <span>修改日期</span>
          <span style={{ textAlign: "end" }}>大小</span>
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
                label={\`選取\${entry.name}\`}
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
                  label={\`選取\${entry.name}\`}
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
              ["資料夾", folder],
              ["修改日期", formatDate(last.changed, locale)],
              ["大小", formatFileSize(last.bytes ?? 0, locale)],
            ]}
          />
        </DialogBody>
        <DialogFooter>
          <Button
            tone="primary"
            leading={<Icon icon={UserPlus} />}
            onClick={() => onShare(last)}
          >
            共用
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
  const nameOf = (id: string | undefined) => of(id)?.name ?? "檔案";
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
        children: "復原",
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
                <strong style={{ marginInlineEnd: "auto" }}>檔案</strong>
              </>
            )}
            <SearchField
              placeholder="搜尋檔案"
              value={word}
              onValueChange={(next) => {
                setWord(next);
                setChosen([]);
              }}
              style={isPhone ? { flex: 1 } : { width: 240 }}
            />
            {isPhone ? (
              <IconButton
                label="上傳"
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
                上傳
              </Button>
            )}
          </header>
          <div style={{ display: "flex", flex: 1, minHeight: 0 }}>
            <Sidebar label="資料夾" style={{ width: 200 }}>
              <SidebarContent>
                <SidebarGroup>
                  <SidebarItem {...link("all")}>檔案</SidebarItem>
                  <SidebarBranch
                    label={nameOf("move")}
                    defaultOpen
                    render={<button type="button" />}
                    {...link("move")}
                  >
                    <SidebarItem {...link("contracts")}>合約</SidebarItem>
                    <SidebarItem {...link("plans")}>平面圖</SidebarItem>
                  </SidebarBranch>
                  <SidebarItem {...link("finance")}>財務</SidebarItem>
                  <SidebarItem {...link("photos")}>相片</SidebarItem>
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
                      label="檢視方式"
                      options={[
                        { value: "list", label: "清單", icon: ListIcon },
                        { value: "tiles", label: "格狀", icon: LayoutGrid },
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
                      {\`已選取\${chosen.length}個項目\`}
                    </strong>
                    <IconButton
                      label="共用"
                      onClick={() =>
                        share(entries.filter(({ id }) => chosen.includes(id)))
                      }
                    >
                      <Icon icon={UserPlus} />
                    </IconButton>
                    <Menu>
                      <MenuTrigger
                        render={
                          <IconButton label="移動至">
                            <Icon icon={FolderInput} />
                          </IconButton>
                        }
                      />
                      <MenuContent label="移動至">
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
                                \`已移至「\${name}」\`,
                              )
                            }
                          >
                            {name}
                          </MenuItem>
                        ))}
                      </MenuContent>
                    </Menu>
                    <IconButton
                      label="刪除"
                      onClick={() =>
                        change(
                          entries.filter(
                            ({ id }) =>
                              !chosen.some((each) => isWithin(id, each)),
                          ),
                          "已移至垃圾桶",
                        )
                      }
                    >
                      <Icon icon={Trash2} />
                    </IconButton>
                    <IconButton
                      label="取消選取"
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
                      title="這個資料夾是空的"
                      description="將檔案拖曳至此處，或點擊上傳。"
                    />
                  ) : (
                    <EmptyState
                      icon={SearchX}
                      title={\`找不到符合「\${word.trim()}」的檔案\`}
                      actions={
                        <Button tone="secondary" onClick={() => setWord("")}>
                          清除搜尋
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
            <DialogTitle>{\`上傳至「\${nameOf(place)}」\`}</DialogTitle>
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
            <DialogClose render={<Button tone="primary" />}>完成</DialogClose>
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
              ? { ...file, sent, failed: "連線中斷", breaksAt: undefined }
              : { ...file, sent };
          }),
        ),
      200,
    );
    return () => window.clearInterval(timer);
  }, [isSending, "連線中斷"]);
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
          { id: "floor", name: "三樓平面圖.pdf", bytes: 2_600_000, sent: 100 },
          {
            id: "entrance",
            name: "新辦公室入口.jpg",
            bytes: 3_400_000,
            sent: 40,
          },
          {
            id: "minutes",
            name: "與大樓房東及建築師第二次現場會勘會議紀錄（含裝修工程與機電配置確認）.docx",
            bytes: 88_000,
            sent: 60,
            failed: "連線中斷",
          },
          {
            id: "video",
            name: "場勘導覽.mp4",
            bytes: 84_000_000,
            sent: 0,
            failed: "超過50MB上限",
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
        label="狀態"
        options={[
          { value: "loading", label: "載入中" },
          { value: "empty", label: "空白" },
          { value: "failed", label: "錯誤" },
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
              title="無法開啟此資料夾"
              actions={
                <Button
                  tone="danger"
                  size="compact"
                  onClick={() => setState("retrying")}
                >
                  重試
                </Button>
              }
            >
              請檢查網路連線，你的檔案完好無損。
            </ErrorBanner>
          ) : (
            <EmptyState
              icon={FolderOpen}
              title="這個資料夾是空的"
              description="將檔案拖曳至此處，或點擊上傳。"
            />
          )}
        </ContentTransition>
      </Card>
    </div>
  );
}`}};export{e as default};