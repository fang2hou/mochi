import{n as e}from"./rolldown-runtime-Dl_DZoUm.js";import{t}from"./rotate-ccw-clock-Cm9_qDjL.js";import{Al as n,Au as r,Cs as i,Id as a,Ji as o,Os as s,Ts as c,Ul as l,b as u,qi as d,y as f}from"./index-CipTsyGi.js";import{t as p}from"./version-list-B9clizrr.js";var m=e(a(),1),h=r(),g={title:{ja:`バージョン一覧`,zh:`文本历史版本`,en:`Text versions`},group:`evidence`},_=o({ja:{basic:`過去の版を確認して戻す`,basicNote:`過去の版に戻すと新しい版として先頭に追加されるため、これまでの履歴は消えません。`,popover:`ポップオーバーで開く`,versions:`履歴`,shorter:`文章を短縮`,edited:`冒頭の挨拶を修正`,first:`初稿`,shorterExtent:`3か所`,editedExtent:`1か所`,restored:e=>`${e}から復元`},zh:{basic:`查看并恢复历史版本`,basicNote:`恢复旧版本会在列表顶部生成一条新记录，原有版本不会丢失。`,popover:`放在弹出层中`,versions:`历史版本`,shorter:`精简篇幅`,edited:`修改了开头问候语`,first:`初稿`,shorterExtent:`3 处`,editedExtent:`1 处`,restored:e=>`已恢复：${e}`},en:{basic:`Browsing and restoring versions`,basicNote:`Restoring adds a new version at the top so earlier history stays intact.`,popover:`In a popover`,versions:`Versions`,shorter:`Shortened`,edited:`Updated greeting`,first:`First draft`,shorterExtent:`3 places`,editedExtent:`1 place`,restored:e=>`Restored: ${e}`}},`version-list.texts`);function v(){let e=d(_),[t,n]=(0,m.useState)([{id:`3`,name:e.shorter,at:new Date(2027,0,14,10,42).getTime(),byAgent:!0,extent:e.shorterExtent},{id:`2`,name:e.edited,at:new Date(2027,0,14,10,35).getTime(),extent:e.editedExtent},{id:`1`,name:e.first,at:new Date(2027,0,14,10,20).getTime(),byAgent:!0}]),[r,i]=(0,m.useState)(`3`);return(0,h.jsx)(p,{style:{width:340},versions:t,shown:r,onShow:i,onReturn:r=>{let a=t.find(e=>e.id===r)?.name??``,o=String(t.length+1);n([{id:o,name:e.restored(a),at:Date.now()},...t]),i(o)}})}function y(){let e=d(_),[r,a]=(0,m.useState)(`2`);return(0,h.jsxs)(i,{children:[(0,h.jsx)(s,{render:(0,h.jsx)(l,{tone:`secondary`,leading:(0,h.jsx)(n,{icon:t})}),children:e.versions}),(0,h.jsx)(c,{style:{width:300},children:(0,h.jsx)(p,{versions:[{id:`2`,name:e.edited,at:new Date(2027,0,14,10,35).getTime()},{id:`1`,name:e.first,at:new Date(2027,0,14,10,20).getTime(),byAgent:!0}],shown:r,onShow:a})})]})}function b(){let e=d(_);return(0,h.jsxs)(u,{children:[(0,h.jsx)(f,{id:`restoring`,code:{ja:`import { useState } from "react";
import { type TextVersion, VersionList } from "./ui/version-list";

export function Restoring() {
  const [versions, setVersions] = useState<readonly TextVersion[]>([
    {
      id: "3",
      name: "文章を短縮",
      at: new Date(2027, 0, 14, 10, 42).getTime(),
      byAgent: true,
      extent: "3か所",
    },
    {
      id: "2",
      name: "冒頭の挨拶を修正",
      at: new Date(2027, 0, 14, 10, 35).getTime(),
      extent: "1か所",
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
          { id: next, name: \`\${name}から復元\`, at: Date.now() },
          ...versions,
        ]);
        setShown(next);
      }}
    />
  );
}`,zh:`import { useState } from "react";
import { type TextVersion, VersionList } from "./ui/version-list";

export function Restoring() {
  const [versions, setVersions] = useState<readonly TextVersion[]>([
    {
      id: "3",
      name: "精简篇幅",
      at: new Date(2027, 0, 14, 10, 42).getTime(),
      byAgent: true,
      extent: "3 处",
    },
    {
      id: "2",
      name: "修改了开头问候语",
      at: new Date(2027, 0, 14, 10, 35).getTime(),
      extent: "1 处",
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
          { id: next, name: \`已恢复：\${name}\`, at: Date.now() },
          ...versions,
        ]);
        setShown(next);
      }}
    />
  );
}`,en:`import { useState } from "react";
import { type TextVersion, VersionList } from "./ui/version-list";

export function Restoring() {
  const [versions, setVersions] = useState<readonly TextVersion[]>([
    {
      id: "3",
      name: "Shortened",
      at: new Date(2027, 0, 14, 10, 42).getTime(),
      byAgent: true,
      extent: "3 places",
    },
    {
      id: "2",
      name: "Updated greeting",
      at: new Date(2027, 0, 14, 10, 35).getTime(),
      extent: "1 place",
    },
    {
      id: "1",
      name: "First draft",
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
          { id: next, name: \`Restored: \${name}\`, at: Date.now() },
          ...versions,
        ]);
        setShown(next);
      }}
    />
  );
}`,key:`version-list.code.restoring`},needs:{parts:[],packages:[]},title:e.basic,note:e.basicNote,of:v}),(0,h.jsx)(f,{id:`in-popover`,code:{ja:`import { History } from "lucide-react";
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
        履歴
      </PopoverTrigger>
      <PopoverContent style={{ width: 300 }}>
        <VersionList
          versions={[
            {
              id: "2",
              name: "冒頭の挨拶を修正",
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
}`,zh:`import { History } from "lucide-react";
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
        历史版本
      </PopoverTrigger>
      <PopoverContent style={{ width: 300 }}>
        <VersionList
          versions={[
            {
              id: "2",
              name: "修改了开头问候语",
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
}`,en:`import { History } from "lucide-react";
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
              name: "Updated greeting",
              at: new Date(2027, 0, 14, 10, 35).getTime(),
            },
            {
              id: "1",
              name: "First draft",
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
}`,key:`version-list.code.in-popover`},needs:{parts:[`popover`],packages:[]},title:e.popover,of:y})]})}export{b as default,g as meta,_ as texts};