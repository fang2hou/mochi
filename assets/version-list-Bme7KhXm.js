var e={texts:{basic:`Consulter et restaurer une version`,basicNote:`Une version restaurée s’ajoute en haut de la liste, si bien que rien ne se perd.`,popover:`Dans un popover`,versions:`Versions`,shorter:`Version raccourcie`,edited:`Formule d’appel revue`,first:`Premier jet`,shorterExtent:`3 passages`,editedExtent:`1 passage`,restored:e=>`Restaurée : ${e}`},code:{restoring:`import { useState } from "react";
import { type TextVersion, VersionList } from "./ui/version-list";

export function Restoring() {
  const [versions, setVersions] = useState<readonly TextVersion[]>([
    {
      id: "3",
      name: "Version raccourcie",
      at: new Date(2027, 0, 14, 10, 42).getTime(),
      byAgent: true,
      extent: "3 passages",
    },
    {
      id: "2",
      name: "Formule d’appel revue",
      at: new Date(2027, 0, 14, 10, 35).getTime(),
      extent: "1 passage",
    },
    {
      id: "1",
      name: "Premier jet",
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
          { id: next, name: \`Restaur\\xE9e : \${name}\`, at: Date.now() },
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
        Versions
      </PopoverTrigger>
      <PopoverContent style={{ width: 300 }}>
        <VersionList
          versions={[
            {
              id: "2",
              name: "Formule d’appel revue",
              at: new Date(2027, 0, 14, 10, 35).getTime(),
            },
            {
              id: "1",
              name: "Premier jet",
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