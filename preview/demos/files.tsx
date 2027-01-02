import {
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
import { Attachment } from "../../registry/ui/attachment";
import { Avatar } from "../../registry/ui/avatar";
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
} from "../../registry/ui/breadcrumb";
import { Button, IconButton } from "../../registry/ui/button";
import {
  Card,
  CardActions,
  CardLink,
  CardMedia,
  CardTitle,
} from "../../registry/ui/card";
import { Checkbox } from "../../registry/ui/checkbox";
import {
  Combobox,
  ComboboxChip,
  ComboboxChips,
  ComboboxContent,
  ComboboxItem,
} from "../../registry/ui/combobox";
import { ContentTransition } from "../../registry/ui/content-transition";
import { CopyButton } from "../../registry/ui/copy-button";
import {
  Dialog,
  DialogBody,
  DialogClose,
  DialogCloseButton,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "../../registry/ui/dialog";
import { EmptyState } from "../../registry/ui/empty-state";
import { ErrorBanner } from "../../registry/ui/notice";
import { Field, FieldLabel } from "../../registry/ui/field";
import { FileDrop } from "../../registry/ui/file-drop";
import { formatFileSize } from "../../registry/ui/file-name";
import { Icon } from "../../registry/ui/icon";
import {
  List,
  ListCell,
  ListHeader,
  ListItem,
  ListRow,
  ListRowActions,
} from "../../registry/ui/list";
import {
  Menu,
  MenuContent,
  MenuItem,
  MenuTrigger,
} from "../../registry/ui/menu";
import { DescriptionList } from "../../registry/ui/metadata";
import { Page } from "../../registry/ui/page";
import { ScrollArea } from "../../registry/ui/scroll-area";
import { SearchField } from "../../registry/ui/search-field";
import { SegmentedControl } from "../../registry/ui/segmented-control";
import { Separator } from "../../registry/ui/separator";
import {
  Sidebar,
  SidebarBranch,
  SidebarContent,
  SidebarGroup,
  SidebarItem,
  SidebarProvider,
  SidebarTrigger,
} from "../../registry/ui/sidebar";
import { Select } from "../../registry/ui/select";
import { SkeletonGroup, SkeletonShape } from "../../registry/ui/skeleton-shape";
import { Surface } from "../../registry/ui/surface";
import { Switch } from "../../registry/ui/switch";
import { formatDate } from "../../registry/ui/time-format";
import { ToastProvider, useToast } from "../../registry/ui/toast";
import { useUiLocale } from "../../registry/ui/ui-text";
import { useNarrow } from "../../registry/ui/use-narrow";
import {
  type DemoMeta,
  defineTexts,
  Example,
  Examples,
  useTexts,
} from "../src/demo";

export const meta: DemoMeta = {
  title: { ja: "ファイル", zh: "文件", en: "Files" },
  group: "screens",
  topic: "app",
};

export const texts = defineTexts({
  ja: {
    exampleFiles: "フォルダーとファイル",
    exampleUploads: "アップロード",
    exampleStates: "読み込み中・空・エラー",
    files: "ファイル",
    folders: "フォルダー",
    search: "ファイルを検索",
    upload: "アップロード",
    uploadTo: (name: string) => `「${name}」にアップロード`,
    done: "完了",
    move: "オフィス移転",
    contracts: "契約書",
    plans: "平面図",
    finance: "経理",
    photos: "写真",
    checklist: "移転チェックリスト.xlsx",
    quote: "引越業者見積書.pdf",
    entrance: "新エントランス.jpg",
    minutes:
      "ビルオーナーおよび設計士との第2回移転打ち合わせ議事録（内装・設備確認）.docx",
    welcome: "開所式挨拶案.docx",
    lease: "賃貸借契約書.pdf",
    floor: "3階フロア図.pdf",
    seats: "座席配置図.pdf",
    budget: "2027年度予算案.xlsx",
    receipts: "2026年領収書一式.zip",
    rooftop: "屋上テラス.jpg",
    lunch: "チームランチ.jpg",
    name: "名前",
    changed: "更新日時",
    size: "サイズ",
    folder: "フォルダー",
    view: "表示形式",
    list: "リスト",
    tiles: "グリッド",
    select: (name: string) => `${name}を選択`,
    selected: (count: number) => `${count}件を選択中`,
    share: "共有",
    moveTo: "移動",
    remove: "削除",
    clear: "選択を解除",
    removed: "ゴミ箱に移動しました",
    movedTo: (name: string) => `「${name}」に移動しました`,
    undo: "元に戻す",
    nothingFound: (word: string) => `「${word}」に一致するファイルはありません`,
    clearSearch: "検索をクリア",
    shareOne: (name: string) => `「${name}」を共有`,
    shareMany: (count: number) => `${count}件の項目を共有`,
    invite: "メンバーを追加",
    inviteHint: "名前またはメールアドレス",
    right: "権限",
    canRead: "閲覧可",
    canEdit: "編集可",
    owner: "オーナー",
    inviteButton: "招待",
    withAccess: "アクセス権のあるメンバー",
    me: "佐伯 結衣",
    maya: "藤原 葵",
    theo: "高橋 颯太",
    nora: "森 菜々子",
    link: "リンクを知っている全員",
    linkOn: "ログインなしで閲覧できます",
    linkOff: "招待されたメンバーのみアクセスできます",
    copyLink: "リンクをコピー",
    lost: "接続が切れました",
    tooBig: "50MBを超えています",
    video: "内覧動画.mp4",
    state: "状態",
    stateLoading: "読み込み中",
    stateEmpty: "空",
    stateFailed: "エラー",
    empty: "このフォルダーは空です",
    emptyText: "ここにファイルをドロップするか、アップロードしてください。",
    failed: "フォルダーを開けませんでした",
    failedText: "通信環境をご確認ください。ファイルは安全に保たれています。",
    tryAgain: "再試行",
  },
  zh: {
    exampleFiles: "文件夹与文件",
    exampleUploads: "上传文件",
    exampleStates: "加载中、空状态与错误",
    files: "文件",
    folders: "文件夹",
    search: "搜索文件",
    upload: "上传",
    uploadTo: (name: string) => `上传至“${name}”`,
    done: "完成",
    move: "办公室搬迁",
    contracts: "合同",
    plans: "平面图",
    finance: "财务",
    photos: "照片",
    checklist: "搬迁核对清单.xlsx",
    quote: "搬家公司报价单.pdf",
    entrance: "新办公室入口.jpg",
    minutes:
      "与大厦业主及建筑设计师第二次现场沟通会议纪要（含装修与消防改造确认）.docx",
    welcome: "乔迁首日致辞稿.docx",
    lease: "房屋租赁合同.pdf",
    floor: "三楼平面图.pdf",
    seats: "工位布局图.pdf",
    budget: "2027年度预算.xlsx",
    receipts: "2026年票据归档.zip",
    rooftop: "屋顶露台.jpg",
    lunch: "团队聚餐.jpg",
    name: "名称",
    changed: "修改时间",
    size: "大小",
    folder: "文件夹",
    view: "视图",
    list: "列表",
    tiles: "网格",
    select: (name: string) => `选择${name}`,
    selected: (count: number) => `已选${count}项`,
    share: "共享",
    moveTo: "移动到",
    remove: "删除",
    clear: "取消选择",
    removed: "已移至回收站",
    movedTo: (name: string) => `已移至“${name}”`,
    undo: "撤消",
    nothingFound: (word: string) => `未找到匹配“${word}”的文件`,
    clearSearch: "清除搜索",
    shareOne: (name: string) => `共享“${name}”`,
    shareMany: (count: number) => `共享${count}个项目`,
    invite: "成员",
    inviteHint: "姓名或邮箱地址",
    right: "权限",
    canRead: "可查看",
    canEdit: "可编辑",
    owner: "所有者",
    inviteButton: "邀请",
    withAccess: "有权访问的人员",
    me: "林知夏",
    maya: "周予安",
    theo: "陈景行",
    nora: "沈清禾",
    link: "获得链接的任何人",
    linkOn: "无需登录即可查看",
    linkOff: "仅受邀人员可访问",
    copyLink: "复制链接",
    lost: "连接已断开",
    tooBig: "超过50MB上限",
    video: "场地巡览.mp4",
    state: "状态",
    stateLoading: "加载中",
    stateEmpty: "空",
    stateFailed: "错误",
    empty: "此文件夹为空",
    emptyText: "将文件拖放到此处，或点击上传。",
    failed: "无法打开此文件夹",
    failedText: "请检查网络连接。你的文件安全无虞。",
    tryAgain: "重试",
  },
  en: {
    exampleFiles: "Folders and files",
    exampleUploads: "Uploading",
    exampleStates: "Loading, empty, error",
    files: "Files",
    folders: "Folders",
    search: "Search files",
    upload: "Upload",
    uploadTo: (name: string) => `Upload to ${name}`,
    done: "Done",
    move: "Office move",
    contracts: "Contracts",
    plans: "Floor plans",
    finance: "Finance",
    photos: "Photos",
    checklist: "Moving checklist.xlsx",
    quote: "Movers quote.pdf",
    entrance: "New entrance.jpg",
    minutes:
      "Minutes of the second meeting with the landlord and the architect.docx",
    welcome: "Opening day remarks.docx",
    lease: "Lease.pdf",
    floor: "Third floor.pdf",
    seats: "Seating.pdf",
    budget: "2027 budget.xlsx",
    receipts: "2026 receipts.zip",
    rooftop: "Rooftop.jpg",
    lunch: "Team lunch.jpg",
    name: "Name",
    changed: "Modified",
    size: "Size",
    folder: "Folder",
    view: "View",
    list: "List",
    tiles: "Grid",
    select: (name: string) => `Select ${name}`,
    selected: (count: number) => `${count} selected`,
    share: "Share",
    moveTo: "Move to",
    remove: "Delete",
    clear: "Clear selection",
    removed: "Moved to trash",
    movedTo: (name: string) => `Moved to ${name}`,
    undo: "Undo",
    nothingFound: (word: string) => `No files match “${word}”`,
    clearSearch: "Clear search",
    shareOne: (name: string) => `Share ${name}`,
    shareMany: (count: number) => `Share ${count} items`,
    invite: "People",
    inviteHint: "Name or email",
    right: "Permission",
    canRead: "Can view",
    canEdit: "Can edit",
    owner: "Owner",
    inviteButton: "Invite",
    withAccess: "Who has access",
    me: "Dana Reyes",
    maya: "Maya Reed",
    theo: "Theo Lang",
    nora: "Nora Lindgren",
    link: "Anyone with the link",
    linkOn: "Can view without signing in",
    linkOff: "Only invited people have access",
    copyLink: "Copy link",
    lost: "Connection lost",
    tooBig: "Over 50 MB",
    video: "Walkthrough.mp4",
    state: "State",
    stateLoading: "Loading",
    stateEmpty: "Empty",
    stateFailed: "Error",
    empty: "This folder is empty",
    emptyText: "Drop files here or upload them.",
    failed: "Couldn’t open this folder",
    failedText: "Check your connection. Your files are safe.",
    tryAgain: "Try again",
  },
});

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
  const t = useTexts(texts);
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
    { id: "all", name: t.files, drawing: "folder", changed: on(11, 17) },
    folder("move", t.move, on(11, 17)),
    folder("finance", t.finance, on(11, 11)),
    folder("photos", t.photos, on(11, 9)),
    folder("contracts", t.contracts, on(11, 2), "move"),
    folder("plans", t.plans, on(11, 14), "move"),
    {
      id: "checklist",
      folder: "move",
      name: t.checklist,
      drawing: "table",
      bytes: 24_000,
      changed: on(11, 17),
    },
    {
      id: "entrance",
      folder: "move",
      name: t.entrance,
      drawing: "door",
      bytes: 3_400_000,
      changed: on(11, 16),
    },
    {
      id: "minutes",
      folder: "move",
      name: t.minutes,
      drawing: "text",
      bytes: 88_000,
      changed: on(11, 12),
    },
    {
      id: "quote",
      folder: "move",
      name: t.quote,
      drawing: "text",
      bytes: 210_000,
      changed: on(11, 8),
    },
    {
      id: "lease",
      folder: "contracts",
      name: t.lease,
      drawing: "text",
      bytes: 1_200_000,
      changed: on(11, 2),
    },
    {
      id: "floor",
      folder: "plans",
      name: t.floor,
      drawing: "plan",
      bytes: 2_600_000,
      changed: on(11, 14),
    },
    {
      id: "seats",
      folder: "plans",
      name: t.seats,
      drawing: "plan",
      bytes: 940_000,
      changed: on(11, 14),
    },
    {
      id: "budget",
      folder: "finance",
      name: t.budget,
      drawing: "table",
      bytes: 61_000,
      changed: on(11, 11),
    },
    {
      id: "receipts",
      folder: "finance",
      name: t.receipts,
      drawing: "table",
      bytes: 420_000,
      changed: on(10, 30),
    },
    {
      id: "rooftop",
      folder: "photos",
      name: t.rooftop,
      drawing: "roof",
      bytes: 4_100_000,
      changed: on(11, 9),
    },
    {
      id: "lunch",
      folder: "photos",
      name: t.lunch,
      drawing: "table-laid",
      bytes: 3_800_000,
      changed: on(11, 4),
    },
    {
      id: "welcome",
      folder: "all",
      name: t.welcome,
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
  const t = useTexts(texts);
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
              ? { ...file, sent, failed: t.lost, breaksAt: undefined }
              : { ...file, sent };
          }),
        ),
      200,
    );
    return () => window.clearInterval(timer);
  }, [isSending, t.lost]);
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
            id: `sent-${nextId.current++}`,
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
  const t = useTexts(texts);
  const colleagues: readonly Person[] = [
    { value: "nora", label: t.nora },
    { value: "theo", label: t.theo },
  ];
  const [typed, setTyped] = useState<Person[]>([]);
  const [right, setRight] = useState<Right>("read");
  const [guests, setGuests] = useState<
    readonly (Person & { readonly right: Right })[]
  >([{ value: "maya", label: t.maya, right: "edit" }]);
  const [hasLink, setHasLink] = useState(false);
  const rights = [
    { value: "read" as const, label: t.canRead },
    { value: "edit" as const, label: t.canEdit },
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
              ? t.shareOne(first.name)
              : t.shareMany(entries.length)}
          </DialogTitle>
          <DialogCloseButton />
        </DialogHeader>
        <DialogBody style={column}>
          <Field>
            <FieldLabel>{t.invite}</FieldLabel>
            <Combobox
              multiple
              items={colleagues.filter(
                ({ value }) => !guests.some((guest) => guest.value === value),
              )}
              value={typed}
              onValueChange={setTyped}
              create={(text) =>
                /^\S+@\S+\.\S+$/.test(text)
                  ? { value: text, label: text }
                  : undefined
              }
            >
              <ComboboxChips<Person> placeholder={t.inviteHint}>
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
              label={t.right}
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
              {t.inviteButton}
            </Button>
          </div>
          <section style={{ ...column, gap: "var(--space-4)" }}>
            <strong>{t.withAccess}</strong>
            <div style={row}>
              <Avatar name={t.me} face="plain" size="small" aria-hidden />
              <span style={{ flex: 1 }}>{t.me}</span>
              <span style={{ color: "var(--color-text-2)" }}>{t.owner}</span>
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
                  label={t.right}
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
              <strong style={{ display: "block" }}>{t.link}</strong>
              <span
                style={{
                  display: "block",
                  color: "var(--color-text-2)",
                  fontSize: "var(--text-note)",
                  lineHeight: "var(--leading-note)",
                }}
              >
                {hasLink ? t.linkOn : t.linkOff}
              </span>
            </span>
            {hasLink && (
              <CopyButton
                label={t.copyLink}
                text="https://files.example.com/s/4k9d2m"
              />
            )}
            <Switch
              label={t.link}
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
  const t = useTexts(texts);
  const locale = useUiLocale();
  return (
    <ScrollArea
      style={inPadding}
      header={
        <ListHeader {...layout}>
          <span>{t.name}</span>
          <span>{t.changed}</span>
          <span style={{ textAlign: "end" }}>{t.size}</span>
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
                label={t.select(entry.name)}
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

// The bar stands in the padding of the panel, so both edges of the rows are level.
const inPadding = {
  height: "100%",
  "--scroll-track-inset": "-14px",
} as CSSProperties;

function AsTiles({ entries, chosen, onChoose, onOpen }: EntriesProps) {
  const t = useTexts(texts);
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
                  label={t.select(entry.name)}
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
  const t = useTexts(texts);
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
              [t.folder, folder],
              [t.changed, formatDate(last.changed, locale)],
              [t.size, formatFileSize(last.bytes ?? 0, locale)],
            ]}
          />
        </DialogBody>
        <DialogFooter>
          <Button
            tone="primary"
            leading={<Icon icon={UserPlus} />}
            onClick={() => onShare(last)}
          >
            {t.share}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

function Team() {
  const t = useTexts(texts);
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
  const nameOf = (id: string | undefined) => of(id)?.name ?? t.files;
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
        children: t.undo,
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
      <div style={{ width: "100%", height: "100dvh" }}>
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
                <strong style={{ marginInlineEnd: "auto" }}>{t.files}</strong>
              </>
            )}
            <SearchField
              placeholder={t.search}
              value={word}
              onValueChange={(next) => {
                setWord(next);
                setChosen([]);
              }}
              style={isPhone ? { flex: 1 } : { width: 240 }}
            />
            {isPhone ? (
              <IconButton
                label={t.upload}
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
                {t.upload}
              </Button>
            )}
          </header>
          <div style={{ display: "flex", flex: 1, minHeight: 0 }}>
            <Sidebar label={t.folders} style={{ width: 200 }}>
              <SidebarContent>
                <SidebarGroup>
                  <SidebarItem {...link("all")}>{t.files}</SidebarItem>
                  <SidebarBranch
                    label={nameOf("move")}
                    defaultOpen
                    render={<button type="button" />}
                    {...link("move")}
                  >
                    <SidebarItem {...link("contracts")}>
                      {t.contracts}
                    </SidebarItem>
                    <SidebarItem {...link("plans")}>{t.plans}</SidebarItem>
                  </SidebarBranch>
                  <SidebarItem {...link("finance")}>{t.finance}</SidebarItem>
                  <SidebarItem {...link("photos")}>{t.photos}</SidebarItem>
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
                      label={t.view}
                      options={[
                        { value: "list", label: t.list, icon: ListIcon },
                        { value: "tiles", label: t.tiles, icon: LayoutGrid },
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
                      {t.selected(chosen.length)}
                    </strong>
                    <IconButton
                      label={t.share}
                      onClick={() =>
                        share(entries.filter(({ id }) => chosen.includes(id)))
                      }
                    >
                      <Icon icon={UserPlus} />
                    </IconButton>
                    <Menu>
                      <MenuTrigger
                        render={
                          <IconButton label={t.moveTo}>
                            <Icon icon={FolderInput} />
                          </IconButton>
                        }
                      />
                      <MenuContent label={t.moveTo}>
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
                                t.movedTo(name),
                              )
                            }
                          >
                            {name}
                          </MenuItem>
                        ))}
                      </MenuContent>
                    </Menu>
                    <IconButton
                      label={t.remove}
                      onClick={() =>
                        change(
                          entries.filter(
                            ({ id }) =>
                              !chosen.some((each) => isWithin(id, each)),
                          ),
                          t.removed,
                        )
                      }
                    >
                      <Icon icon={Trash2} />
                    </IconButton>
                    <IconButton
                      label={t.clear}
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
                value={`${needle === "" ? place : ""} ${view}`}
                style={{ flex: 1, minHeight: 0 }}
              >
                {shown.length === 0 ? (
                  needle === "" ? (
                    <EmptyState
                      icon={FolderOpen}
                      title={t.empty}
                      description={t.emptyText}
                    />
                  ) : (
                    <EmptyState
                      icon={SearchX}
                      title={t.nothingFound(word.trim())}
                      actions={
                        <Button tone="secondary" onClick={() => setWord("")}>
                          {t.clearSearch}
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
            <DialogTitle>{t.uploadTo(nameOf(place))}</DialogTitle>
            <DialogCloseButton />
          </DialogHeader>
          <DialogBody>
            <UploadBox
              onDone={({ id, name, bytes }) =>
                setEntries((now) => [
                  ...now,
                  {
                    id: `${id}-${now.length}`,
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
              {t.done}
            </DialogClose>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </SidebarProvider>
  );
}

function TeamFiles() {
  return (
    <ToastProvider>
      <Team />
    </ToastProvider>
  );
}

function Uploads() {
  const t = useTexts(texts);
  return (
    <Card style={{ width: 480, maxWidth: "100%" }}>
      <UploadBox
        begun={[
          { id: "floor", name: t.floor, bytes: 2_600_000, sent: 100 },
          { id: "entrance", name: t.entrance, bytes: 3_400_000, sent: 40 },
          {
            id: "minutes",
            name: t.minutes,
            bytes: 88_000,
            sent: 60,
            failed: t.lost,
          },
          {
            id: "video",
            name: t.video,
            bytes: 84_000_000,
            sent: 0,
            failed: t.tooBig,
          },
        ]}
      />
    </Card>
  );
}

function BeforeTheFiles() {
  const t = useTexts(texts);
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
        label={t.state}
        options={[
          { value: "loading", label: t.stateLoading },
          { value: "empty", label: t.stateEmpty },
          { value: "failed", label: t.stateFailed },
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
              title={t.failed}
              actions={
                <Button
                  tone="danger"
                  size="compact"
                  onClick={() => setState("retrying")}
                >
                  {t.tryAgain}
                </Button>
              }
            >
              {t.failedText}
            </ErrorBanner>
          ) : (
            <EmptyState
              icon={FolderOpen}
              title={t.empty}
              description={t.emptyText}
            />
          )}
        </ContentTransition>
      </Card>
    </div>
  );
}

export default function FilesDemo() {
  const t = useTexts(texts);
  return (
    <Examples>
      <Example title={t.exampleFiles} flush of={TeamFiles} />
      <Example title={t.exampleUploads} ground="desk" of={Uploads} />
      <Example title={t.exampleStates} ground="desk" of={BeforeTheFiles} />
    </Examples>
  );
}
