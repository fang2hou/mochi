var e={texts:{basic:`이전 버전 확인과 복원`,basicNote:`복원한 버전은 새 버전으로 맨 위에 쌓이므로 기존 기록이 사라지지 않습니다.`,popover:`팝오버에 넣기`,versions:`버전 기록`,shorter:`분량 축소`,edited:`인사말 다듬기`,first:`초안`,shorterExtent:`3곳`,editedExtent:`1곳`,restored:e=>`복원됨: ${e}`},code:{restoring:`import { useState } from "react";
import { type TextVersion, VersionList } from "./ui/version-list";

export function Restoring() {
  const [versions, setVersions] = useState<readonly TextVersion[]>([
    {
      id: "3",
      name: "분량 축소",
      at: new Date(2027, 0, 14, 10, 42).getTime(),
      byAgent: true,
      extent: "3곳",
    },
    {
      id: "2",
      name: "인사말 다듬기",
      at: new Date(2027, 0, 14, 10, 35).getTime(),
      extent: "1곳",
    },
    {
      id: "1",
      name: "초안",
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
          { id: next, name: \`복원됨: \${name}\`, at: Date.now() },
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
        버전 기록
      </PopoverTrigger>
      <PopoverContent style={{ width: 300 }}>
        <VersionList
          versions={[
            {
              id: "2",
              name: "인사말 다듬기",
              at: new Date(2027, 0, 14, 10, 35).getTime(),
            },
            {
              id: "1",
              name: "초안",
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