import { History } from "lucide-react";
import { useState } from "react";
import { Button } from "../../registry/ui/button";
import { Icon } from "../../registry/ui/icon";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "../../registry/ui/popover";
import { type TextVersion, VersionList } from "../../registry/ui/version-list";
import {
  Example,
  Examples,
  defineTexts,
  type DemoMeta,
  useTexts,
} from "../src/demo";

export const meta: DemoMeta = {
  title: { ja: "バージョン一覧", zh: "文本历史版本", en: "Text versions" },
  group: "evidence",
};

export const texts = defineTexts({
  ja: {
    basic: "過去の版を確認して戻す",
    basicNote:
      "過去の版に戻すと新しい版として先頭に追加されるため、これまでの履歴は消えません。",
    popover: "ポップオーバーで開く",
    versions: "履歴",
    shorter: "文章を短縮",
    edited: "冒頭の挨拶を修正",
    first: "初稿",
    shorterExtent: "3か所",
    editedExtent: "1か所",
    restored: (name: string) => `${name}から復元`,
  },
  zh: {
    basic: "查看并恢复历史版本",
    basicNote: "恢复旧版本会在列表顶部生成一条新记录，原有版本不会丢失。",
    popover: "放在弹出层中",
    versions: "历史版本",
    shorter: "精简篇幅",
    edited: "修改了开头问候语",
    first: "初稿",
    shorterExtent: "3 处",
    editedExtent: "1 处",
    restored: (name: string) => `已恢复：${name}`,
  },
  en: {
    basic: "Browsing and restoring versions",
    basicNote:
      "Restoring adds a new version at the top so earlier history stays intact.",
    popover: "In a popover",
    versions: "Versions",
    shorter: "Shortened",
    edited: "Updated greeting",
    first: "First draft",
    shorterExtent: "3 places",
    editedExtent: "1 place",
    restored: (name: string) => `Restored: ${name}`,
  },
});

function Restoring() {
  const t = useTexts(texts);
  const [versions, setVersions] = useState<readonly TextVersion[]>([
    {
      id: "3",
      name: t.shorter,
      at: new Date(2027, 0, 14, 10, 42).getTime(),
      byAgent: true,
      extent: t.shorterExtent,
    },
    {
      id: "2",
      name: t.edited,
      at: new Date(2027, 0, 14, 10, 35).getTime(),
      extent: t.editedExtent,
    },
    {
      id: "1",
      name: t.first,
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
          { id: next, name: t.restored(name), at: Date.now() },
          ...versions,
        ]);
        setShown(next);
      }}
    />
  );
}

function InPopover() {
  const t = useTexts(texts);
  const [shown, setShown] = useState("2");
  return (
    <Popover>
      <PopoverTrigger
        render={<Button tone="secondary" leading={<Icon icon={History} />} />}
      >
        {t.versions}
      </PopoverTrigger>
      <PopoverContent style={{ width: 300 }}>
        <VersionList
          versions={[
            {
              id: "2",
              name: t.edited,
              at: new Date(2027, 0, 14, 10, 35).getTime(),
            },
            {
              id: "1",
              name: t.first,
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
}

export default function VersionListDemo() {
  const t = useTexts(texts);
  return (
    <Examples>
      <Example title={t.basic} note={t.basicNote} of={Restoring} />
      <Example title={t.popover} of={InPopover} />
    </Examples>
  );
}
