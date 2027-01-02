var e={texts:{basic:`基本用法`,basicNote:`當一個選單開啟時，移動指標或按左右方向鍵會立即切換到相鄰選單。`,choices:`核取與單選項目`,disabled:`停用`,commands:`文件指令`,file:`檔案`,edit:`編輯`,view:`檢視`,zoom:`縮放`,help:`說明`,newDocument:`新增文件`,open:`開啟…`,export:`匯出`,plainText:`純文字`,print:`列印…`,undo:`復原`,redo:`重做`,cut:`剪下`,copy:`複製`,paste:`貼上`,shortcuts:`鍵盤快速鍵`,contact:`聯絡支援`,ruler:`尺規`,outline:`大綱`,pageSize:`頁面大小`},code:{basic:`import {
  Menubar,
  MenubarContent,
  MenubarItem,
  MenubarMenu,
  MenubarSeparator,
  MenubarShortcut,
  MenubarSub,
  MenubarSubContent,
  MenubarSubTrigger,
  MenubarTrigger,
} from "./ui/menubar";

export function Basic() {
  return (
    <Menubar aria-label="文件指令">
      <MenubarMenu>
        <MenubarTrigger>檔案</MenubarTrigger>
        <MenubarContent>
          <MenubarItem>
            新增文件
            <MenubarShortcut>⌘N</MenubarShortcut>
          </MenubarItem>
          <MenubarItem>
            開啟…
            <MenubarShortcut>⌘O</MenubarShortcut>
          </MenubarItem>
          <MenubarSeparator />
          <MenubarSub>
            <MenubarSubTrigger>匯出</MenubarSubTrigger>
            <MenubarSubContent>
              <MenubarItem>PDF</MenubarItem>
              <MenubarItem>Markdown</MenubarItem>
              <MenubarItem>純文字</MenubarItem>
            </MenubarSubContent>
          </MenubarSub>
          <MenubarItem>
            列印…
            <MenubarShortcut>⌘P</MenubarShortcut>
          </MenubarItem>
        </MenubarContent>
      </MenubarMenu>
      <MenubarMenu>
        <MenubarTrigger>編輯</MenubarTrigger>
        <MenubarContent>
          <MenubarItem>
            復原
            <MenubarShortcut>⌘Z</MenubarShortcut>
          </MenubarItem>
          <MenubarItem disabled>
            重做
            <MenubarShortcut>⇧⌘Z</MenubarShortcut>
          </MenubarItem>
          <MenubarSeparator />
          <MenubarItem>
            剪下
            <MenubarShortcut>⌘X</MenubarShortcut>
          </MenubarItem>
          <MenubarItem>
            複製
            <MenubarShortcut>⌘C</MenubarShortcut>
          </MenubarItem>
          <MenubarItem>
            貼上
            <MenubarShortcut>⌘V</MenubarShortcut>
          </MenubarItem>
        </MenubarContent>
      </MenubarMenu>
      <MenubarMenu>
        <MenubarTrigger>說明</MenubarTrigger>
        <MenubarContent>
          <MenubarItem>鍵盤快速鍵</MenubarItem>
          <MenubarItem>聯絡支援</MenubarItem>
        </MenubarContent>
      </MenubarMenu>
    </Menubar>
  );
}`,choices:`import { useState } from "react";
import {
  Menubar,
  MenubarCheckboxItem,
  MenubarContent,
  MenubarGroupLabel,
  MenubarMenu,
  MenubarRadioGroup,
  MenubarRadioItem,
  MenubarTrigger,
} from "./ui/menubar";

export function Choices() {
  const [hasRuler, setRuler] = useState(true);
  const [hasOutline, setOutline] = useState(false);
  const [zoom, setZoom] = useState("100");
  return (
    <Menubar aria-label="文件指令">
      <MenubarMenu>
        <MenubarTrigger>檢視</MenubarTrigger>
        <MenubarContent>
          <MenubarCheckboxItem checked={hasRuler} onCheckedChange={setRuler}>
            尺規
          </MenubarCheckboxItem>
          <MenubarCheckboxItem
            checked={hasOutline}
            onCheckedChange={setOutline}
          >
            大綱
          </MenubarCheckboxItem>
        </MenubarContent>
      </MenubarMenu>
      <MenubarMenu>
        <MenubarTrigger>縮放</MenubarTrigger>
        <MenubarContent>
          <MenubarRadioGroup value={zoom} onValueChange={setZoom}>
            <MenubarGroupLabel>頁面大小</MenubarGroupLabel>
            <MenubarRadioItem value="75">75%</MenubarRadioItem>
            <MenubarRadioItem value="100">100%</MenubarRadioItem>
            <MenubarRadioItem value="150">150%</MenubarRadioItem>
          </MenubarRadioGroup>
        </MenubarContent>
      </MenubarMenu>
    </Menubar>
  );
}`,"disabled-menu":`import {
  Menubar,
  MenubarContent,
  MenubarItem,
  MenubarMenu,
  MenubarTrigger,
} from "./ui/menubar";

export function DisabledMenu() {
  return (
    <Menubar aria-label="文件指令">
      <MenubarMenu>
        <MenubarTrigger>檔案</MenubarTrigger>
        <MenubarContent>
          <MenubarItem>新增文件</MenubarItem>
          <MenubarItem>開啟…</MenubarItem>
        </MenubarContent>
      </MenubarMenu>
      <MenubarMenu disabled>
        <MenubarTrigger>編輯</MenubarTrigger>
        <MenubarContent>
          <MenubarItem>複製</MenubarItem>
        </MenubarContent>
      </MenubarMenu>
      <MenubarMenu>
        <MenubarTrigger>說明</MenubarTrigger>
        <MenubarContent>
          <MenubarItem>聯絡支援</MenubarItem>
        </MenubarContent>
      </MenubarMenu>
    </Menubar>
  );
}`}};export{e as default};