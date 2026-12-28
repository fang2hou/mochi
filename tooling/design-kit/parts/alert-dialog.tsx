import { Archive, Trash2, TriangleAlert } from "lucide-react";
import {
  AlertDialog,
  AlertDialogContent,
  AlertDialogCloseButton,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogIcon,
  AlertDialogTitle,
} from "../../../registry/ui/alert-dialog";
import { Button } from "../../../registry/ui/button";
import { Icon } from "../../../registry/ui/icon";
import { describePart } from "../description";

const inPlace = `
  [data-cell] .ui-dialog__backdrop { display: none !important; }
  [data-cell] .ui-dialog { position: relative !important; margin: 0 !important; opacity: 1 !important; scale: none !important; }`;

const tones = {
  primary: {
    icon: Archive,
    dialog: "accent",
    title: "Archive this project?",
    words: "You can restore it from the archive at any time.",
    action: "Archive",
  },
  danger: {
    icon: Trash2,
    dialog: "danger",
    title: "Delete this draft?",
    words: "The draft and its comments are removed for good.",
    action: "Delete",
  },
  warning: {
    icon: TriangleAlert,
    dialog: "warning",
    title: "Send without review?",
    words: "Nobody has checked the figures in this report.",
    action: "Send",
  },
} as const;

export default describePart({
  component: "AlertDialog",
  code: '<ConfirmDialog tone={tone} title="{title}" body="{description text}" confirmLabel="{action}" … />',
  root: ".ui-dialog",
  variants: { tone: ["primary", "danger", "warning"] },
  about:
    "Asks before something is done. It closes only by a button or Escape, not by a press beside it.",
  sheet: inPlace,
  restsAfter: 600,
  render: ({ tone }, cell) => {
    const each = tones[tone as keyof typeof tones];
    return (
      <AlertDialog open>
        <AlertDialogContent container={cell} initialFocus={false}>
          <AlertDialogHeader>
            <AlertDialogIcon tone={each.dialog}>
              <Icon icon={each.icon} size={20} />
            </AlertDialogIcon>
            <AlertDialogTitle>{each.title}</AlertDialogTitle>
            <AlertDialogDescription>{each.words}</AlertDialogDescription>
            <AlertDialogCloseButton />
          </AlertDialogHeader>
          <AlertDialogFooter>
            <Button tone="ghost">Cancel</Button>
            <Button
              tone={tone as "primary" | "danger" | "warning"}
              leading={<Icon icon={each.icon} />}
            >
              {each.action}
            </Button>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    );
  },
  layers: {
    ".ui-dialog__header": {
      column: {
        name: "words",
        of: [".ui-dialog__title", ".ui-dialog__description"],
      },
      height: "hug",
    },
    ".ui-dialog__icon": { shown: "icon", width: "hug" },
    ".ui-dialog__title": { text: "title" },
    ".ui-dialog__description": { text: "description text" },
    ".ui-dialog__footer": { name: "footer", slot: "footer" },
    ".ui-dialog__footer > .ui-button": { width: "fixed", minWidth: 96 },
  },
});
