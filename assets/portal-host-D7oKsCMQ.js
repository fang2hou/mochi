var e={texts:{pip:`Fenêtre Picture-in-Picture`,follows:`Dans une iframe`,followsNote:`Les superpositions ouvertes dans une iframe s’affichent d’elles-mêmes dans son document, sans PortalHost.`,pipNote:`Entourez le contenu de la fenêtre flottante avec PortalHost pour que menus, infobulles et boîtes de dialogue s’y ouvrent.`,elapsed:`Temps écoulé`,elapsedText:`La réunion a commencé il y a 24 minutes.`,end:`Terminer`,endTitle:`Terminer la réunion ?`,endText:`L’enregistrement sera arrêté.`,back:`Retour`,endIt:`Terminer`,actions:`Actions`,write:`Prendre une note`,later:`Suivre plus tard`,inWindow:`S’ouvre dans cette fenêtre`,hint:`Info`,other:`Document de l’iframe`,openPip:`Détacher la fenêtre`,closePip:`Ramener dans la page`,away:`Affiché dans la fenêtre flottante`,missing:`Ce navigateur ne prend pas en charge Document Picture-in-Picture.`},code:{"picture-in-picture-window":`import {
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
          Temps écoulé
        </PopoverTrigger>
        <PopoverContent align="start">
          <PopoverTitle>Temps écoulé</PopoverTitle>
          <PopoverDescription>
            La réunion a commencé il y a 24 minutes.
          </PopoverDescription>
        </PopoverContent>
      </Popover>
      <Dialog>
        <DialogTrigger render={<Button tone="danger-soft" />}>
          Terminer
        </DialogTrigger>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Terminer la réunion ?</DialogTitle>
            <DialogDescription>L’enregistrement sera arrêté.</DialogDescription>
            <DialogCloseButton />
          </DialogHeader>
          <DialogFooter>
            <DialogClose render={<Button tone="ghost" />}>Retour</DialogClose>
            <DialogClose render={<Button tone="danger" />}>
              Terminer
            </DialogClose>
          </DialogFooter>
        </DialogContent>
      </Dialog>
      <Menu>
        <MenuTrigger
          render={
            <IconButton label="Actions" tooltip={false}>
              <Icon icon={MoreHorizontal} size={20} />
            </IconButton>
          }
        />
        <MenuContent>
          <MenuItem>
            <Icon icon={Pencil} />
            Prendre une note
          </MenuItem>
          <MenuItem>
            <Icon icon={Archive} />
            Suivre plus tard
          </MenuItem>
        </MenuContent>
      </Menu>
      <Tooltip label="S’ouvre dans cette fenêtre">
        <Button tone="ghost">Info</Button>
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
          text={small ? "Ramener dans la page" : "Détacher la fenêtre"}
          variants={["Détacher la fenêtre", "Ramener dans la page"]}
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
        {small ? "Affiché dans la fenêtre flottante" : <Overlays />}
      </Surface>
      {api === undefined && (
        <span>
          Ce navigateur ne prend pas en charge Document Picture-in-Picture.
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
          Temps écoulé
        </PopoverTrigger>
        <PopoverContent align="start">
          <PopoverTitle>Temps écoulé</PopoverTitle>
          <PopoverDescription>
            La réunion a commencé il y a 24 minutes.
          </PopoverDescription>
        </PopoverContent>
      </Popover>
      <Dialog>
        <DialogTrigger render={<Button tone="danger-soft" />}>
          Terminer
        </DialogTrigger>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Terminer la réunion ?</DialogTitle>
            <DialogDescription>L’enregistrement sera arrêté.</DialogDescription>
            <DialogCloseButton />
          </DialogHeader>
          <DialogFooter>
            <DialogClose render={<Button tone="ghost" />}>Retour</DialogClose>
            <DialogClose render={<Button tone="danger" />}>
              Terminer
            </DialogClose>
          </DialogFooter>
        </DialogContent>
      </Dialog>
      <Menu>
        <MenuTrigger
          render={
            <IconButton label="Actions" tooltip={false}>
              <Icon icon={MoreHorizontal} size={20} />
            </IconButton>
          }
        />
        <MenuContent>
          <MenuItem>
            <Icon icon={Pencil} />
            Prendre une note
          </MenuItem>
          <MenuItem>
            <Icon icon={Archive} />
            Suivre plus tard
          </MenuItem>
        </MenuContent>
      </Menu>
      <Tooltip label="S’ouvre dans cette fenêtre">
        <Button tone="ghost">Info</Button>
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
      title="Document de l’iframe"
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