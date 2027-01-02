var e={texts:{danger:`高風險刪除操作`,warning:`覆寫警告`,locked:`執行中鎖定關閉`,lockedNote:`操作完成前按鈕會維持停用，對話方塊也不會提前關閉。`,confirm:`基本確認`,confirmNote:`初始焦點預設停在取消按鈕，且點擊背景遮罩不會關閉，避免使用者誤觸確認。`,end:`結束會議`,endTitle:`要結束這場會議嗎？`,endText:`結束後將停止錄音，並開始整理會議記錄。`,endIt:`結束會議`,remove:`刪除會議`,removeTitle:`確定要刪除這場會議嗎？`,removeText:`錄音檔與會議記錄都會永久刪除，無法復原。`,removeIt:`刪除`,overwrite:`覆寫內容`,overwriteTitle:`要覆寫其他成員的修改嗎？`,overwriteText:`其他成員在 3 分鐘前剛編輯過這份筆記。`,overwriteIt:`覆寫`,parts:`子元件組合`,partsNote:`當 ConfirmDialog 的版面彈性不敷使用時，可改用 AlertDialog 各個子元件自由組合。`,discard:`捨棄草稿`,discardTitle:`要捨棄這份草稿嗎？`,discardText:`剛剛輸入的筆記內容尚未儲存。`,backToEdit:`繼續編輯`,discardIt:`捨棄`,strongDanger:`後果嚴重且無法復原`,strongNote:`只有後果嚴重且無法復原時，才使用 emphasis="strong"。`,strongWarning:`重要警示`,erase:`刪除工作區`,eraseTitle:`要刪除工作區嗎？`,eraseText:`42 位成員將全部失去存取權限，所有資料會永久刪除。`,typeName:`輸入「北星設計」以確認`,workspace:`北星設計`,cancel:`取消`,eraseIt:`永久刪除`,transfer:`全額轉帳`,transferTitle:`要轉帳 NT$1,500,000 嗎？`,transferText:`款項會立即入帳，轉出後無法撤回。`,transferIt:`確認轉帳`},code:{basic:`import { LogOut } from "lucide-react";
import { useState } from "react";
import { ConfirmDialog } from "./ui/alert-dialog";
import { Button } from "./ui/button";

export function Basic() {
  const [open, setOpen] = useState(false);
  return (
    <>
      <Button tone="secondary" onClick={() => setOpen(true)}>
        結束會議
      </Button>
      <ConfirmDialog
        open={open}
        icon={LogOut}
        title="要結束這場會議嗎？"
        body="結束後將停止錄音，並開始整理會議記錄。"
        confirmLabel="結束會議"
        onCancel={() => setOpen(false)}
        onConfirm={() => setOpen(false)}
      />
    </>
  );
}`,danger:`import { Trash2 } from "lucide-react";
import { useState } from "react";
import { ConfirmDialog } from "./ui/alert-dialog";
import { Button } from "./ui/button";

export function Danger() {
  const [open, setOpen] = useState(false);
  return (
    <>
      <Button tone="danger-soft" onClick={() => setOpen(true)}>
        刪除會議
      </Button>
      <ConfirmDialog
        open={open}
        tone="danger"
        icon={Trash2}
        title="確定要刪除這場會議嗎？"
        body="錄音檔與會議記錄都會永久刪除，無法復原。"
        confirmLabel="刪除"
        onCancel={() => setOpen(false)}
        onConfirm={() => setOpen(false)}
      />
    </>
  );
}`,warning:`import { useState } from "react";
import { ConfirmDialog } from "./ui/alert-dialog";
import { Button } from "./ui/button";

export function Warning() {
  const [open, setOpen] = useState(false);
  return (
    <>
      <Button tone="warning-soft" onClick={() => setOpen(true)}>
        覆寫內容
      </Button>
      <ConfirmDialog
        open={open}
        tone="warning"
        title="要覆寫其他成員的修改嗎？"
        body="其他成員在 3 分鐘前剛編輯過這份筆記。"
        confirmLabel="覆寫"
        onCancel={() => setOpen(false)}
        onConfirm={() => setOpen(false)}
      />
    </>
  );
}`,"strong-danger":`import { Trash2 } from "lucide-react";
import { useState } from "react";
import {
  AlertDialog,
  AlertDialogBody,
  AlertDialogClose,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogIcon,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "./ui/alert-dialog";
import { Button } from "./ui/button";
import { Field, FieldLabel } from "./ui/field";
import { Icon } from "./ui/icon";
import { Input } from "./ui/input";

export function StrongDanger() {
  const [open, setOpen] = useState(false);
  const [typed, setTyped] = useState("");
  return (
    <AlertDialog
      open={open}
      onOpenChange={(next) => {
        setOpen(next);
        if (next) setTyped("");
      }}
    >
      <AlertDialogTrigger render={<Button tone="danger-soft" />}>
        刪除工作區
      </AlertDialogTrigger>
      <AlertDialogContent emphasis="strong" tone="danger">
        <AlertDialogHeader>
          <AlertDialogIcon tone="danger">
            <Icon icon={Trash2} size={20} />
          </AlertDialogIcon>
          <AlertDialogTitle>要刪除工作區嗎？</AlertDialogTitle>
          <AlertDialogDescription>
            42 位成員將全部失去存取權限，所有資料會永久刪除。
          </AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogBody>
          <Field>
            <FieldLabel>輸入「北星設計」以確認</FieldLabel>
            <Input
              autoComplete="off"
              spellCheck={false}
              value={typed}
              onValueChange={setTyped}
            />
          </Field>
        </AlertDialogBody>
        <AlertDialogFooter>
          <AlertDialogClose render={<Button tone="ghost" />}>
            取消
          </AlertDialogClose>
          <Button
            tone="danger"
            disabled={typed.trim() !== "北星設計"}
            onClick={() => setOpen(false)}
          >
            永久刪除
          </Button>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
}`,"strong-warning":`import { TriangleAlert } from "lucide-react";
import { useState } from "react";
import { ConfirmDialog } from "./ui/alert-dialog";
import { Button } from "./ui/button";

export function StrongWarning() {
  const [open, setOpen] = useState(false);
  return (
    <>
      <Button tone="warning-soft" onClick={() => setOpen(true)}>
        全額轉帳
      </Button>
      <ConfirmDialog
        open={open}
        emphasis="strong"
        tone="warning"
        icon={TriangleAlert}
        title="要轉帳 NT$1,500,000 嗎？"
        body="款項會立即入帳，轉出後無法撤回。"
        confirmLabel="確認轉帳"
        onCancel={() => setOpen(false)}
        onConfirm={() => setOpen(false)}
      />
    </>
  );
}`,locked:`import { Trash2 } from "lucide-react";
import { useEffect, useState } from "react";
import { ConfirmDialog } from "./ui/alert-dialog";
import { Button } from "./ui/button";

export function Locked() {
  const [open, setOpen] = useState(false);
  const [running, setRunning] = useState(false);
  useEffect(() => {
    if (!running) return undefined;
    const timer = window.setTimeout(() => {
      setRunning(false);
      setOpen(false);
    }, 2000);
    return () => window.clearTimeout(timer);
  }, [running]);
  return (
    <>
      <Button tone="danger-soft" onClick={() => setOpen(true)}>
        刪除會議
      </Button>
      <ConfirmDialog
        open={open}
        tone="danger"
        icon={Trash2}
        title="確定要刪除這場會議嗎？"
        body="錄音檔與會議記錄都會永久刪除，無法復原。"
        confirmLabel="刪除"
        locked={running}
        onCancel={() => setOpen(false)}
        onConfirm={() => setRunning(true)}
      />
    </>
  );
}`,"from-parts":`import { Trash2 } from "lucide-react";
import {
  AlertDialog,
  AlertDialogClose,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogIcon,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "./ui/alert-dialog";
import { Button } from "./ui/button";
import { Icon } from "./ui/icon";

export function FromParts() {
  return (
    <AlertDialog>
      <AlertDialogTrigger render={<Button tone="secondary" />}>
        捨棄草稿
      </AlertDialogTrigger>
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogIcon tone="danger">
            <Icon icon={Trash2} size={20} />
          </AlertDialogIcon>
          <AlertDialogTitle>要捨棄這份草稿嗎？</AlertDialogTitle>
          <AlertDialogDescription>
            剛剛輸入的筆記內容尚未儲存。
          </AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogClose render={<Button tone="ghost" />}>
            繼續編輯
          </AlertDialogClose>
          <AlertDialogClose render={<Button tone="danger" />}>
            捨棄
          </AlertDialogClose>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
}`}};export{e as default};