import {
  Archive,
  MoreHorizontal,
  Pencil,
  PictureInPicture2,
} from "lucide-react";
import { useEffect, useState, useSyncExternalStore } from "react";
import { createPortal } from "react-dom";
import { Button, IconButton } from "../../registry/ui/button";
import {
  Dialog,
  DialogClose,
  DialogCloseButton,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "../../registry/ui/dialog";
import { Icon } from "../../registry/ui/icon";
import {
  Menu,
  MenuContent,
  MenuItem,
  MenuTrigger,
} from "../../registry/ui/menu";
import {
  Popover,
  PopoverContent,
  PopoverDescription,
  PopoverTitle,
  PopoverTrigger,
} from "../../registry/ui/popover";
import { PortalHost } from "../../registry/ui/portal-host";
import { StableWidthText } from "../../registry/ui/stable-width-text";
import { Surface } from "../../registry/ui/surface";
import { Tooltip } from "../../registry/ui/tooltip";
import {
  Example,
  Examples,
  defineTexts,
  type DemoMeta,
  useTexts,
} from "../src/demo";

export const meta: DemoMeta = {
  title: { ja: "ポータル描画先", zh: "Portal 容器", en: "Portal host" },
  group: "setup",
};

export const texts = defineTexts({
  ja: {
    pip: "ピクチャーインピクチャー",
    follows: "iframe 内で使う",
    followsNote:
      "iframe 内のオーバーレイは、追加の設定なしでその iframe 内に表示されます。",
    pipNote:
      "PortalHost で囲むと、メニューやダイアログも元の画面ではなく別ウィンドウ内に表示されます。",
    elapsed: "経過時間",
    elapsedText: "開始から24分経過しています。",
    end: "会議を終了",
    endTitle: "会議を終了しますか？",
    endText: "録音を止めます。",
    back: "戻る",
    endIt: "終了する",
    actions: "操作",
    write: "メモを書く",
    later: "あとで確認",
    inWindow: "このウィンドウ内に表示されます",
    hint: "ツールチップ",
    other: "別ウィンドウと iframe",
    openPip: "別ウィンドウで開く",
    closePip: "ページに戻す",
    away: "別ウィンドウで表示中",
    missing: "このブラウザは Document Picture-in-Picture に対応していません。",
  },
  zh: {
    pip: "画中画小窗",
    follows: "在 iframe 内自动生效",
    followsNote:
      "下方是嵌在 iframe 内的内容，浮层默认渲染在 iframe 内部，无需包裹 PortalHost。",
    pipNote:
      "把界面移入画中画小窗后，菜单、文字提示和对话框都会在小窗内弹出，不会回到主窗口。",
    elapsed: "已用时间",
    elapsedText: "会议已进行 24 分钟。",
    end: "结束会议",
    endTitle: "要结束会议吗？",
    endText: "将停止录音。",
    back: "返回",
    endIt: "结束",
    actions: "操作",
    write: "写备忘",
    later: "稍后确认",
    inWindow: "显示在这个窗口里",
    hint: "提示",
    other: "另一个文档",
    openPip: "在小窗中打开",
    closePip: "放回主页面",
    away: "正在小窗中显示",
    missing: "当前浏览器不支持画中画小窗。",
  },
  en: {
    pip: "Document Picture-in-Picture",
    follows: "Inside an iframe",
    followsNote:
      "Overlays opened from inside an iframe render into that iframe’s document automatically, without a PortalHost.",
    pipNote:
      "Wrap floating window content in PortalHost so menus, tooltips, and dialogs render inside that window.",
    elapsed: "Elapsed time",
    elapsedText: "24 minutes elapsed.",
    end: "End meeting",
    endTitle: "End the meeting?",
    endText: "Stops the recording.",
    back: "Back",
    endIt: "End",
    actions: "Actions",
    write: "Add note",
    later: "Follow up later",
    inWindow: "Opens in this window",
    hint: "Info",
    other: "Iframe document",
    openPip: "Pop out window",
    closePip: "Return to page",
    away: "Showing in the floating window",
    missing: "Document Picture-in-Picture isn’t supported in this browser.",
  },
});

function dress(target: Document) {
  target.documentElement.lang = document.documentElement.lang;
  for (const sheet of document.querySelectorAll(
    'style, link[rel="stylesheet"]',
  ))
    target.head.append(sheet.cloneNode(true));
}

function Overlays() {
  const t = useTexts(texts);
  return (
    <div
      style={{
        display: "flex",
        flexWrap: "wrap",
        alignItems: "center",
        gap: "var(--space-4)",
        padding: "var(--space-8)",
      }}
    >
      <Popover>
        <PopoverTrigger render={<Button tone="secondary" />}>
          {t.elapsed}
        </PopoverTrigger>
        <PopoverContent align="start">
          <PopoverTitle>{t.elapsed}</PopoverTitle>
          <PopoverDescription>{t.elapsedText}</PopoverDescription>
        </PopoverContent>
      </Popover>
      <Dialog>
        <DialogTrigger render={<Button tone="danger-soft" />}>
          {t.end}
        </DialogTrigger>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>{t.endTitle}</DialogTitle>
            <DialogDescription>{t.endText}</DialogDescription>
            <DialogCloseButton />
          </DialogHeader>
          <DialogFooter>
            <DialogClose render={<Button tone="ghost" />}>{t.back}</DialogClose>
            <DialogClose render={<Button tone="danger" />}>
              {t.endIt}
            </DialogClose>
          </DialogFooter>
        </DialogContent>
      </Dialog>
      <Menu>
        <MenuTrigger
          render={
            <IconButton label={t.actions} tooltip={false}>
              <Icon icon={MoreHorizontal} size={20} />
            </IconButton>
          }
        />
        <MenuContent>
          <MenuItem>
            <Icon icon={Pencil} />
            {t.write}
          </MenuItem>
          <MenuItem>
            <Icon icon={Archive} />
            {t.later}
          </MenuItem>
        </MenuContent>
      </Menu>
      <Tooltip label={t.inWindow}>
        <Button tone="ghost">{t.hint}</Button>
      </Tooltip>
    </div>
  );
}

function InAFrame() {
  const t = useTexts(texts);
  const [frame, setFrame] = useState<HTMLIFrameElement | null>(null);
  const [body, setBody] = useState<HTMLElement>();
  useEffect(() => {
    const inner = frame?.contentDocument;
    if (!inner) return;
    dress(inner);
    setBody(inner.body);
  }, [frame]);
  return (
    <iframe
      ref={setFrame}
      title={t.other}
      style={{
        width: 560,
        maxWidth: "100%",
        height: 300,
        border: "1px solid var(--color-border)",
        borderRadius: "var(--surface-radius-control)",
        cornerShape: "squircle",
      }}
    >
      {body && createPortal(<Overlays />, body)}
    </iframe>
  );
}

function PictureInPictureWindow() {
  const t = useTexts(texts);
  const [small, setSmall] = useState<Window>();
  const api = useSyncExternalStore(
    () => () => undefined,
    () => window.documentPictureInPicture,
    () => undefined,
  );
  const open = async () => {
    if (api === undefined) return;
    const opened = await api.requestWindow({ width: 420, height: 320 });
    dress(opened.document);
    opened.addEventListener("pagehide", () => setSmall(undefined));
    setSmall(opened);
  };
  return (
    <div
      style={{
        display: "grid",
        gridTemplateColumns: "minmax(0, 1fr)",
        justifyItems: "center",
        gap: "var(--space-8)",
        width: 460,
      }}
    >
      <Button
        tone="primary"
        leading={<Icon icon={PictureInPicture2} />}
        disabled={api === undefined}
        onClick={() => (small ? small.close() : void open())}
      >
        <StableWidthText
          current={small ? t.closePip : t.openPip}
          variants={[t.openPip, t.closePip]}
          align="center"
        />
      </Button>
      <Surface
        tone="subtle"
        radius="control"
        style={{
          display: "grid",
          placeItems: "center",
          width: "100%",
          minHeight: 144,
          color: "var(--color-text-2)",
        }}
      >
        {small ? t.away : <Overlays />}
      </Surface>
      {api === undefined && <span>{t.missing}</span>}
      {small &&
        createPortal(
          <PortalHost container={small.document.body}>
            <Overlays />
          </PortalHost>,
          small.document.body,
        )}
    </div>
  );
}

export default function PortalHostDemo() {
  const t = useTexts(texts);
  return (
    <Examples>
      <Example title={t.pip} note={t.pipNote} of={PictureInPictureWindow} />
      <Example title={t.follows} note={t.followsNote} of={InAFrame} />
    </Examples>
  );
}
