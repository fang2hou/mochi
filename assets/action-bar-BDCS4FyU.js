var e={texts:{centred:`批次選取列`,centredNote:`傳入 framed 可將多項操作收攏在同一條浮動列中。`,selection:`選取操作`,backButton:`返回按鈕`,three:`已選取 3 項`,move:`移動`,remove:`刪除`,clear:`取消選取`,back:`返回列表`},code:{selection:`import { FolderInput, Trash2, X } from "lucide-react";
import { useState } from "react";
import { Button, IconButton } from "./ui/button";
import { ActionBar, ActionBarText } from "./ui/action-bar";
import { Icon } from "./ui/icon";

export function Selection() {
  const [open, setOpen] = useState(true);
  return (
    <>
      <Button tone="ghost" onClick={() => setOpen(!open)}>
        選取操作
      </Button>
      <ActionBar framed open={open}>
        <ActionBarText>已選取 3 項</ActionBarText>
        <Button tone="quiet" size="small" leading={<Icon icon={FolderInput} />}>
          移動
        </Button>
        <Button
          tone="danger-tint"
          size="small"
          leading={<Icon icon={Trash2} />}
        >
          刪除
        </Button>
        <IconButton
          label="取消選取"
          tone="plain"
          size="small"
          tooltipSide="top"
          onClick={() => setOpen(false)}
        >
          <Icon icon={X} />
        </IconButton>
      </ActionBar>
    </>
  );
}`,"back-button":`import { ArrowLeft } from "lucide-react";
import { useState } from "react";
import { Button } from "./ui/button";
import { ActionBar } from "./ui/action-bar";
import { Icon } from "./ui/icon";

export function BackButton() {
  const [open, setOpen] = useState(false);
  return (
    <>
      <Button tone="ghost" onClick={() => setOpen(!open)}>
        返回按鈕
      </Button>
      <ActionBar open={open}>
        <Button
          tone="ghost"
          leading={<Icon icon={ArrowLeft} />}
          onClick={() => setOpen(false)}
        >
          返回列表
        </Button>
      </ActionBar>
    </>
  );
}`}};export{e as default};