var e={texts:{centred:`선택 작업 바`,centredNote:`framed를 전달하면 작업 버튼들이 하나의 떠 있는 바 안에 묶입니다.`,selection:`선택 작업`,backButton:`뒤로 가기 버튼`,three:`3개 선택됨`,move:`이동`,remove:`삭제`,clear:`선택 해제`,back:`목록으로`},code:{selection:`import { FolderInput, Trash2, X } from "lucide-react";
import { useState } from "react";
import { Button, IconButton } from "./ui/button";
import { ActionBar, ActionBarText } from "./ui/action-bar";
import { Icon } from "./ui/icon";

export function Selection() {
  const [open, setOpen] = useState(true);
  return (
    <>
      <Button tone="ghost" onClick={() => setOpen(!open)}>
        선택 작업
      </Button>
      <ActionBar framed open={open}>
        <ActionBarText>3개 선택됨</ActionBarText>
        <Button tone="quiet" size="small" leading={<Icon icon={FolderInput} />}>
          이동
        </Button>
        <Button
          tone="danger-tint"
          size="small"
          leading={<Icon icon={Trash2} />}
        >
          삭제
        </Button>
        <IconButton
          label="선택 해제"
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
        뒤로 가기 버튼
      </Button>
      <ActionBar open={open}>
        <Button
          tone="ghost"
          leading={<Icon icon={ArrowLeft} />}
          onClick={() => setOpen(false)}
        >
          목록으로
        </Button>
      </ActionBar>
    </>
  );
}`}};export{e as default};