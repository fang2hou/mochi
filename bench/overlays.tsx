import { Accordion as BaseAccordion } from "@base-ui/react/accordion";
import { AlertDialog as BaseAlertDialog } from "@base-ui/react/alert-dialog";
import { Collapsible as BaseCollapsible } from "@base-ui/react/collapsible";
import { ContextMenu as BaseContextMenu } from "@base-ui/react/context-menu";
import { Dialog as BaseDialog } from "@base-ui/react/dialog";
import { Drawer as BaseDrawer } from "@base-ui/react/drawer";
import { Menu as BaseMenu } from "@base-ui/react/menu";
import { Popover as BasePopover } from "@base-ui/react/popover";
import { PreviewCard as BasePreviewCard } from "@base-ui/react/preview-card";
import { Toast as BaseToast } from "@base-ui/react/toast";
import { Tooltip as BaseTooltip } from "@base-ui/react/tooltip";
import { useRef, useState } from "react";
import {
  Accordion,
  AccordionItem,
  AccordionPanel,
  AccordionTrigger,
} from "../registry/ui/accordion";
import { ConfirmDialog } from "../registry/ui/alert-dialog";
import { AnchoredPopover } from "../registry/ui/anchored-popover";
import { Button } from "../registry/ui/button";
import {
  Collapsible,
  CollapsiblePanel,
  CollapsibleTrigger,
} from "../registry/ui/collapsible";
import {
  ContextMenu,
  ContextMenuContent,
  ContextMenuItem,
  ContextMenuTrigger,
} from "../registry/ui/context-menu";
import {
  Dialog,
  DialogCloseButton,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "../registry/ui/dialog";
import {
  Drawer,
  DrawerContent,
  DrawerHeader,
  DrawerTitle,
  DrawerTrigger,
} from "../registry/ui/drawer";
import { Menu, MenuContent, MenuItem, MenuTrigger } from "../registry/ui/menu";
import {
  Popover,
  PopoverContent,
  PopoverDescription,
  PopoverTitle,
  PopoverTrigger,
} from "../registry/ui/popover";
import {
  PreviewCard,
  PreviewCardContent,
  PreviewCardText,
  PreviewCardTrigger,
} from "../registry/ui/preview-card";
import { ToastProvider, useToast } from "../registry/ui/toast";
import { Tooltip } from "../registry/ui/tooltip";
import type { Cases, Turn } from "./case";

const questions = ["Invite", "Payment", "Leave"] as const;

function Confirm({ turn }: Turn) {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);
  return (
    <>
      <Button tone="secondary" onClick={() => setOpen(true)}>
        End {turn}
      </Button>
      <ConfirmDialog
        open={open}
        title="End it?"
        body="Nobody can join any more."
        confirmLabel="End"
        onCancel={close}
        onConfirm={close}
      />
    </>
  );
}

function Anchored({ turn }: Turn) {
  const [open, setOpen] = useState(false);
  const trigger = useRef<HTMLButtonElement>(null);
  return (
    <>
      <Button tone="secondary" ref={trigger} onClick={() => setOpen(!open)}>
        Remove {turn}
      </Button>
      <AnchoredPopover
        open={open}
        anchor={trigger}
        onClose={() => setOpen(false)}
        label="Remove"
      >
        <button type="button">Remove it</button>
      </AnchoredPopover>
    </>
  );
}

function BarePopover({ turn }: Turn) {
  return (
    <BasePopover.Root>
      <BasePopover.Trigger>Notices {turn}</BasePopover.Trigger>
      <BasePopover.Portal>
        <BasePopover.Positioner>
          <BasePopover.Popup>
            <BasePopover.Title>Notices</BasePopover.Title>
            <BasePopover.Description>Two are new.</BasePopover.Description>
          </BasePopover.Popup>
        </BasePopover.Positioner>
      </BasePopover.Portal>
    </BasePopover.Root>
  );
}

function Add({ turn }: Turn) {
  const toast = useToast();
  return (
    <Button
      tone="secondary"
      onClick={() => toast.add({ description: "Copied" })}
    >
      Copy {turn}
    </Button>
  );
}

function BareToasts() {
  const { toasts } = BaseToast.useToastManager();
  return (
    <BaseToast.Portal>
      <BaseToast.Viewport>
        {toasts.map((toast) => (
          <BaseToast.Root key={toast.id} toast={toast}>
            <BaseToast.Description />
          </BaseToast.Root>
        ))}
      </BaseToast.Viewport>
    </BaseToast.Portal>
  );
}

function BareAdd({ turn }: Turn) {
  const { add } = BaseToast.useToastManager();
  return (
    <button type="button" onClick={() => add({ description: "Copied" })}>
      Copy {turn}
    </button>
  );
}

export const overlays = {
  accordion: {
    mochi: ({ turn }) => (
      <Accordion>
        {questions.map((question) => (
          <AccordionItem key={question} value={question}>
            <AccordionTrigger>
              {question} {turn}
            </AccordionTrigger>
            <AccordionPanel>As written in the guide.</AccordionPanel>
          </AccordionItem>
        ))}
      </Accordion>
    ),
    bare: ({ turn }) => (
      <BaseAccordion.Root>
        {questions.map((question) => (
          <BaseAccordion.Item key={question} value={question}>
            <BaseAccordion.Header>
              <BaseAccordion.Trigger>
                {question} {turn}
              </BaseAccordion.Trigger>
            </BaseAccordion.Header>
            <BaseAccordion.Panel>As written in the guide.</BaseAccordion.Panel>
          </BaseAccordion.Item>
        ))}
      </BaseAccordion.Root>
    ),
  },
  "alert-dialog": {
    mochi: Confirm,
    bare: ({ turn }) => (
      <BaseAlertDialog.Root>
        <BaseAlertDialog.Trigger>End {turn}</BaseAlertDialog.Trigger>
        <BaseAlertDialog.Portal>
          <BaseAlertDialog.Backdrop />
          <BaseAlertDialog.Popup>
            <BaseAlertDialog.Title>End it?</BaseAlertDialog.Title>
            <BaseAlertDialog.Description>
              Nobody can join any more.
            </BaseAlertDialog.Description>
            <BaseAlertDialog.Close>Cancel</BaseAlertDialog.Close>
            <BaseAlertDialog.Close>End</BaseAlertDialog.Close>
          </BaseAlertDialog.Popup>
        </BaseAlertDialog.Portal>
      </BaseAlertDialog.Root>
    ),
  },
  "anchored-popover": { mochi: Anchored, bare: BarePopover },
  collapsible: {
    mochi: ({ turn }) => (
      <Collapsible>
        <CollapsibleTrigger>History {turn}</CollapsibleTrigger>
        <CollapsiblePanel>It began in spring.</CollapsiblePanel>
      </Collapsible>
    ),
    bare: ({ turn }) => (
      <BaseCollapsible.Root>
        <BaseCollapsible.Trigger>History {turn}</BaseCollapsible.Trigger>
        <BaseCollapsible.Panel>It began in spring.</BaseCollapsible.Panel>
      </BaseCollapsible.Root>
    ),
  },
  "context-menu": {
    mochi: ({ turn }) => (
      <ContextMenu>
        <ContextMenuTrigger data-target>Here {turn}</ContextMenuTrigger>
        <ContextMenuContent>
          <ContextMenuItem>Copy</ContextMenuItem>
          <ContextMenuItem>Edit</ContextMenuItem>
        </ContextMenuContent>
      </ContextMenu>
    ),
    bare: ({ turn }) => (
      <BaseContextMenu.Root>
        <BaseContextMenu.Trigger data-target>
          Here {turn}
        </BaseContextMenu.Trigger>
        <BaseContextMenu.Portal>
          <BaseContextMenu.Positioner>
            <BaseContextMenu.Popup>
              <BaseContextMenu.Item>Copy</BaseContextMenu.Item>
              <BaseContextMenu.Item>Edit</BaseContextMenu.Item>
            </BaseContextMenu.Popup>
          </BaseContextMenu.Positioner>
        </BaseContextMenu.Portal>
      </BaseContextMenu.Root>
    ),
    act: "menu",
    target: "[data-target]",
  },
  dialog: {
    mochi: ({ turn }) => (
      <Dialog>
        <DialogTrigger render={<Button tone="secondary" />}>
          Share {turn}
        </DialogTrigger>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Share it</DialogTitle>
            <DialogDescription>Everyone can read it.</DialogDescription>
            <DialogCloseButton />
          </DialogHeader>
        </DialogContent>
      </Dialog>
    ),
    bare: ({ turn }) => (
      <BaseDialog.Root>
        <BaseDialog.Trigger>Share {turn}</BaseDialog.Trigger>
        <BaseDialog.Portal>
          <BaseDialog.Backdrop />
          <BaseDialog.Popup>
            <BaseDialog.Title>Share it</BaseDialog.Title>
            <BaseDialog.Description>
              Everyone can read it.
            </BaseDialog.Description>
            <BaseDialog.Close>Close</BaseDialog.Close>
          </BaseDialog.Popup>
        </BaseDialog.Portal>
      </BaseDialog.Root>
    ),
  },
  drawer: {
    mochi: ({ turn }) => (
      <Drawer>
        <DrawerTrigger render={<Button tone="secondary" />}>
          Notices {turn}
        </DrawerTrigger>
        <DrawerContent>
          <DrawerHeader>
            <DrawerTitle>Notices</DrawerTitle>
          </DrawerHeader>
        </DrawerContent>
      </Drawer>
    ),
    bare: ({ turn }) => (
      <BaseDrawer.Root>
        <BaseDrawer.Trigger>Notices {turn}</BaseDrawer.Trigger>
        <BaseDrawer.Portal>
          <BaseDrawer.Backdrop />
          <BaseDrawer.Viewport>
            <BaseDrawer.Popup>
              <BaseDrawer.Title>Notices</BaseDrawer.Title>
            </BaseDrawer.Popup>
          </BaseDrawer.Viewport>
        </BaseDrawer.Portal>
      </BaseDrawer.Root>
    ),
  },
  menu: {
    mochi: ({ turn }) => (
      <Menu>
        <MenuTrigger render={<Button tone="secondary" />}>
          Create {turn}
        </MenuTrigger>
        <MenuContent>
          <MenuItem>Blank</MenuItem>
          <MenuItem>From a file</MenuItem>
        </MenuContent>
      </Menu>
    ),
    bare: ({ turn }) => (
      <BaseMenu.Root>
        <BaseMenu.Trigger>Create {turn}</BaseMenu.Trigger>
        <BaseMenu.Portal>
          <BaseMenu.Positioner>
            <BaseMenu.Popup>
              <BaseMenu.Item>Blank</BaseMenu.Item>
              <BaseMenu.Item>From a file</BaseMenu.Item>
            </BaseMenu.Popup>
          </BaseMenu.Positioner>
        </BaseMenu.Portal>
      </BaseMenu.Root>
    ),
  },
  popover: {
    mochi: ({ turn }) => (
      <Popover>
        <PopoverTrigger render={<Button tone="secondary" />}>
          Notices {turn}
        </PopoverTrigger>
        <PopoverContent>
          <PopoverTitle>Notices</PopoverTitle>
          <PopoverDescription>Two are new.</PopoverDescription>
        </PopoverContent>
      </Popover>
    ),
    bare: BarePopover,
  },
  "preview-card": {
    mochi: ({ turn }) => (
      <PreviewCard>
        <PreviewCardTrigger href="#" delay={0} closeDelay={0}>
          Emma {turn}
        </PreviewCardTrigger>
        <PreviewCardContent>
          <PreviewCardText>Plans the event.</PreviewCardText>
        </PreviewCardContent>
      </PreviewCard>
    ),
    bare: ({ turn }) => (
      <BasePreviewCard.Root>
        <BasePreviewCard.Trigger href="#" delay={0} closeDelay={0}>
          Emma {turn}
        </BasePreviewCard.Trigger>
        <BasePreviewCard.Portal>
          <BasePreviewCard.Positioner>
            <BasePreviewCard.Popup>Plans the event.</BasePreviewCard.Popup>
          </BasePreviewCard.Positioner>
        </BasePreviewCard.Portal>
      </BasePreviewCard.Root>
    ),
    act: "hover",
  },
  toast: {
    mochi: ({ turn }) => (
      <ToastProvider>
        <Add turn={turn} />
      </ToastProvider>
    ),
    bare: ({ turn }) => (
      <BaseToast.Provider>
        <BareAdd turn={turn} />
        <BareToasts />
      </BaseToast.Provider>
    ),
  },
  tooltip: {
    mochi: ({ turn }) => (
      <Tooltip label="Copies the link" delay={0}>
        <button type="button">Share {turn}</button>
      </Tooltip>
    ),
    bare: ({ turn }) => (
      <BaseTooltip.Provider delay={0}>
        <BaseTooltip.Root>
          <BaseTooltip.Trigger>Share {turn}</BaseTooltip.Trigger>
          <BaseTooltip.Portal>
            <BaseTooltip.Positioner>
              <BaseTooltip.Popup>Copies the link</BaseTooltip.Popup>
            </BaseTooltip.Positioner>
          </BaseTooltip.Portal>
        </BaseTooltip.Root>
      </BaseTooltip.Provider>
    ),
    act: "hover",
  },
} satisfies Cases;
