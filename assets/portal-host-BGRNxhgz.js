var e={texts:{pip:`문서 Picture-in-Picture`,follows:`iframe 내부`,followsNote:`iframe 안에서 연 오버레이는 PortalHost가 없어도 해당 iframe 문서 안에 자동으로 렌더링됩니다.`,pipNote:`분리된 창 안의 콘텐츠를 PortalHost로 감싸야 메뉴, 툴팁, 다이얼로그가 원래 창이 아닌 해당 창 안에 열립니다.`,elapsed:`경과 시간`,elapsedText:`24분 지났습니다.`,end:`회의 종료`,endTitle:`회의를 종료할까요?`,endText:`녹음도 함께 중지됩니다.`,back:`돌아가기`,endIt:`종료`,actions:`작업`,write:`메모 추가`,later:`나중에 다시 확인`,inWindow:`현재 창 안에 열립니다`,hint:`안내`,other:`iframe 문서`,openPip:`별도 창으로 띄우기`,closePip:`페이지로 되돌리기`,away:`분리된 창에 표시 중입니다`,missing:`이 브라우저에서는 문서 Picture-in-Picture를 지원하지 않습니다.`},code:{"picture-in-picture-window":`import {
  Archive,
  MoreHorizontal,
  Pencil,
  PictureInPicture2,
} from "lucide-react";
import { useState, useSyncExternalStore } from "react";
import { createPortal } from "react-dom";
import { Button, IconButton } from "./ui/button";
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
} from "./ui/dialog";
import { Icon } from "./ui/icon";
import { Menu, MenuContent, MenuItem, MenuTrigger } from "./ui/menu";
import {
  Popover,
  PopoverContent,
  PopoverDescription,
  PopoverTitle,
  PopoverTrigger,
} from "./ui/popover";
import { PortalHost } from "./ui/portal-host";
import { TextMorph } from "./ui/text-morph";
import { Surface } from "./ui/surface";
import { Tooltip } from "./ui/tooltip";

function dress(target: Document) {
  target.documentElement.lang = document.documentElement.lang;
  for (const sheet of document.querySelectorAll(
    'style, link[rel="stylesheet"]',
  ))
    target.head.append(sheet.cloneNode(true));
}

function Overlays() {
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
          경과 시간
        </PopoverTrigger>
        <PopoverContent align="start">
          <PopoverTitle>경과 시간</PopoverTitle>
          <PopoverDescription>24분 지났습니다.</PopoverDescription>
        </PopoverContent>
      </Popover>
      <Dialog>
        <DialogTrigger render={<Button tone="danger-soft" />}>
          회의 종료
        </DialogTrigger>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>회의를 종료할까요?</DialogTitle>
            <DialogDescription>녹음도 함께 중지됩니다.</DialogDescription>
            <DialogCloseButton />
          </DialogHeader>
          <DialogFooter>
            <DialogClose render={<Button tone="ghost" />}>돌아가기</DialogClose>
            <DialogClose render={<Button tone="danger" />}>종료</DialogClose>
          </DialogFooter>
        </DialogContent>
      </Dialog>
      <Menu>
        <MenuTrigger
          render={
            <IconButton label="작업" tooltip={false}>
              <Icon icon={MoreHorizontal} size={20} />
            </IconButton>
          }
        />
        <MenuContent>
          <MenuItem>
            <Icon icon={Pencil} />
            메모 추가
          </MenuItem>
          <MenuItem>
            <Icon icon={Archive} />
            나중에 다시 확인
          </MenuItem>
        </MenuContent>
      </Menu>
      <Tooltip label="현재 창 안에 열립니다">
        <Button tone="ghost">안내</Button>
      </Tooltip>
    </div>
  );
}

export function PictureInPictureWindow() {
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
        <TextMorph
          text={small ? "페이지로 되돌리기" : "별도 창으로 띄우기"}
          variants={["별도 창으로 띄우기", "페이지로 되돌리기"]}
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
        {small ? "분리된 창에 표시 중입니다" : <Overlays />}
      </Surface>
      {api === undefined && (
        <span>
          이 브라우저에서는 문서 Picture-in-Picture를 지원하지 않습니다.
        </span>
      )}
      {small &&
        createPortal(
          <PortalHost container={small.document.body}>
            <Overlays />
          </PortalHost>,
          small.document.body,
        )}
    </div>
  );
}`,"in-a-frame":`import { Archive, MoreHorizontal, Pencil } from "lucide-react";
import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { Button, IconButton } from "./ui/button";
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
} from "./ui/dialog";
import { Icon } from "./ui/icon";
import { Menu, MenuContent, MenuItem, MenuTrigger } from "./ui/menu";
import {
  Popover,
  PopoverContent,
  PopoverDescription,
  PopoverTitle,
  PopoverTrigger,
} from "./ui/popover";
import { Tooltip } from "./ui/tooltip";

function dress(target: Document) {
  target.documentElement.lang = document.documentElement.lang;
  for (const sheet of document.querySelectorAll(
    'style, link[rel="stylesheet"]',
  ))
    target.head.append(sheet.cloneNode(true));
}

function Overlays() {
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
          경과 시간
        </PopoverTrigger>
        <PopoverContent align="start">
          <PopoverTitle>경과 시간</PopoverTitle>
          <PopoverDescription>24분 지났습니다.</PopoverDescription>
        </PopoverContent>
      </Popover>
      <Dialog>
        <DialogTrigger render={<Button tone="danger-soft" />}>
          회의 종료
        </DialogTrigger>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>회의를 종료할까요?</DialogTitle>
            <DialogDescription>녹음도 함께 중지됩니다.</DialogDescription>
            <DialogCloseButton />
          </DialogHeader>
          <DialogFooter>
            <DialogClose render={<Button tone="ghost" />}>돌아가기</DialogClose>
            <DialogClose render={<Button tone="danger" />}>종료</DialogClose>
          </DialogFooter>
        </DialogContent>
      </Dialog>
      <Menu>
        <MenuTrigger
          render={
            <IconButton label="작업" tooltip={false}>
              <Icon icon={MoreHorizontal} size={20} />
            </IconButton>
          }
        />
        <MenuContent>
          <MenuItem>
            <Icon icon={Pencil} />
            메모 추가
          </MenuItem>
          <MenuItem>
            <Icon icon={Archive} />
            나중에 다시 확인
          </MenuItem>
        </MenuContent>
      </Menu>
      <Tooltip label="현재 창 안에 열립니다">
        <Button tone="ghost">안내</Button>
      </Tooltip>
    </div>
  );
}

export function InAFrame() {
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
      title="iframe 문서"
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
}`}};export{e as default};