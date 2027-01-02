var e={texts:{basic:`檢視並還原歷史版本`,basicNote:`還原舊版時會在清單頂端新增一筆版本，不會覆蓋既有紀錄。`,popover:`收合於彈出面板`,versions:`版本紀錄`,shorter:`精簡篇幅`,edited:`修改開場問候`,first:`初稿`,shorterExtent:`3 處`,editedExtent:`1 處`,restored:e=>`已還原：${e}`},code:{restoring:`import { useState } from "react";
import { type TextVersion, VersionList } from "./ui/version-list";

export function Restoring() {
  const [versions, setVersions] = useState<readonly TextVersion[]>([
    {
      id: "3",
      name: "精簡篇幅",
      at: new Date(2027, 0, 14, 10, 42).getTime(),
      byAgent: true,
      extent: "3 處",
    },
    {
      id: "2",
      name: "修改開場問候",
      at: new Date(2027, 0, 14, 10, 35).getTime(),
      extent: "1 處",
    },
    {
      id: "1",
      name: "初稿",
      at: new Date(2027, 0, 14, 10, 20).getTime(),
      byAgent: true,
    },
  ]);
  const [shown, setShown] = useState("3");
  return (
    <VersionList
      style={{ width: 340 }}
      versions={versions}
      shown={shown}
      onShow={setShown}
      onReturn={(id) => {
        const name = versions.find((version) => version.id === id)?.name ?? "";
        const next = String(versions.length + 1);
        setVersions([
          { id: next, name: \`已還原：\${name}\`, at: Date.now() },
          ...versions,
        ]);
        setShown(next);
      }}
    />
  );
}`,"in-popover":`import { History } from "lucide-react";
import { useState } from "react";
import { Button } from "./ui/button";
import { Icon } from "./ui/icon";
import { Popover, PopoverContent, PopoverTrigger } from "./ui/popover";
import { VersionList } from "./ui/version-list";

export function InPopover() {
  const [shown, setShown] = useState("2");
  return (
    <Popover>
      <PopoverTrigger
        render={<Button tone="secondary" leading={<Icon icon={History} />} />}
      >
        版本紀錄
      </PopoverTrigger>
      <PopoverContent style={{ width: 300 }}>
        <VersionList
          versions={[
            {
              id: "2",
              name: "修改開場問候",
              at: new Date(2027, 0, 14, 10, 35).getTime(),
            },
            {
              id: "1",
              name: "初稿",
              at: new Date(2027, 0, 14, 10, 20).getTime(),
              byAgent: true,
            },
          ]}
          shown={shown}
          onShow={setShown}
        />
      </PopoverContent>
    </Popover>
  );
}`}};export{e as default};