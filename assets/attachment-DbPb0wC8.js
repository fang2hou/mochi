import{n as e}from"./rolldown-runtime-Dl_DZoUm.js";import{Ji as t,Ld as n,Nn as r,Pn as i,Wl as a,Yi as o,b as s,ju as c,x as l,y as u}from"./index-glnm_Mig.js";var d=e(n(),1),f=c(),p={title:{ja:`添付ファイル`,zh:`附件`,en:`Attachment`},group:`conversation`},m=o({ja:{basic:`基本`,longName:`長いファイル名`,retry:`再試行`,sizes:`サイズ`,sizesNote:`長いファイル名は中間が省略され、末尾の版数や日付と拡張子は残ります。`,picture:`画像`,uploading:`アップロード中`,preparing:`準備中`,failed:`失敗`,scene:`複数の添付ファイル`,sceneNote:`アップロード中でも削除できます。`,restore:`元に戻す`,tooLarge:`20MBを超えています`,contract:`業務委託契約書.pdf`,expenses:`2026年度下期_営業部_経費精算一覧_確定版_第3版.xlsx`,slides:`取締役会説明資料.pptx`,recording:`12月22日_定例会議の録音.m4a`,photo:`会議室のホワイトボード.jpg`,archive:`過去3年分の請求書.zip`},zh:{basic:`基本用法`,longName:`超长文件名`,retry:`失败重试`,sizes:`尺寸`,sizesNote:`名称过长时省略中间，末尾的版本、日期和扩展名始终保留。`,picture:`图片`,uploading:`正在上传`,preparing:`准备中`,failed:`失败`,scene:`多个附件`,sceneNote:`用 AttachmentList 排列多个附件，上传中途也能随时移除。`,restore:`重试`,tooLarge:`超过 20 MB`,contract:`技术服务合同.pdf`,expenses:`2026年下半年_华东销售部_差旅费报销明细汇总_定稿_第3版.xlsx`,slides:`董事会汇报材料.pptx`,recording:`12 月 22 日例会录音.m4a`,photo:`会议室白板照片.jpg`,archive:`近三年的发票.zip`},en:{basic:`Basic`,longName:`Long filename`,retry:`Failed with retry`,sizes:`Sizes`,sizesNote:`Long filenames truncate in the middle so versions, dates, and extensions stay readable.`,picture:`Image`,uploading:`Uploading`,preparing:`Preparing`,failed:`Failed`,scene:`Multiple files`,sceneNote:`Users can remove a file even while it’s still uploading.`,restore:`Start over`,tooLarge:`Larger than 20 MB`,contract:`Service agreement.pdf`,expenses:`North_Region_Travel_Expenses_2026_H2_Final_v3.xlsx`,slides:`Board presentation.pptx`,recording:`Weekly meeting Dec 22.m4a`,photo:`Meeting room whiteboard.jpg`,archive:`Invoices of the last three years.zip`}},`attachment.texts`),h=`data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%2064%2064%22%3E%3Cpath%20fill%3D%22%238fa3b0%22%20d%3D%22M0%200h64v64H0z%22%2F%3E%3Cpath%20fill%3D%22%23f7f5ef%22%20d%3D%22M6%2010h52v36H6z%22%2F%3E%3Cpath%20fill%3D%22%23f2c94c%22%20d%3D%22M12%2016h11v11H12z%22%2F%3E%3Cpath%20fill%3D%22%23e88a7d%22%20d%3D%22M27%2020h11v11H27z%22%2F%3E%3Cpath%20fill%3D%22%237fb69a%22%20d%3D%22M42%2015h11v11H42z%22%2F%3E%3Cpath%20stroke%3D%22%235b6b75%22%20stroke-width%3D%222%22%20d%3D%22M12%2036h30M12%2041h20%22%2F%3E%3Cpath%20fill%3D%22%236b5a4a%22%20d%3D%22M0%2052h64v12H0z%22%2F%3E%3C%2Fsvg%3E`;function g(){let e=t(m);return(0,f.jsx)(r,{name:e.contract,bytes:842e3,onOpen:()=>console.log(`open`)})}function _(){let e=t(m);return(0,f.jsx)(r,{name:e.expenses,bytes:244e4})}function v(){let e=t(m);return(0,f.jsxs)(l,{by:`size`,wide:!0,children:[(0,f.jsx)(r,{size:`regular`,name:e.contract,bytes:842e3}),(0,f.jsx)(r,{size:`compact`,name:e.contract,bytes:842e3})]})}function y(){let e=t(m);return(0,f.jsxs)(l,{by:`size`,wide:!0,children:[(0,f.jsx)(r,{size:`regular`,name:e.photo,bytes:41e5,thumbnail:h,onOpen:()=>console.log(`open`)}),(0,f.jsx)(r,{size:`compact`,name:e.photo,bytes:41e5,thumbnail:h,onRemove:()=>console.log(`remove`)})]})}function b(){let e=t(m);return(0,f.jsxs)(l,{by:`size`,wide:!0,children:[(0,f.jsx)(r,{size:`regular`,name:e.slides,progress:64,onRemove:()=>console.log(`remove`)}),(0,f.jsx)(r,{size:`compact`,name:e.slides,progress:64,onRemove:()=>console.log(`remove`)})]})}function x(){let e=t(m);return(0,f.jsx)(r,{name:e.recording,progress:null,onRemove:()=>console.log(`remove`)})}function S(){let e=t(m);return(0,f.jsx)(r,{name:e.archive,failed:e.tooLarge,onRemove:()=>console.log(`remove`)})}function C(){let e=t(m),[n,i]=(0,d.useState)(!0);return(0,f.jsx)(r,{name:e.contract,failed:n,progress:n?void 0:null,onRetry:()=>i(!1),onRemove:()=>i(!0)})}function w(){let e=t(m),n=[{name:e.expenses,progress:12},{name:e.slides,progress:9},{name:e.recording,progress:6}],[o,s]=(0,d.useState)(n);return(0,d.useEffect)(()=>{let e=window.setInterval(()=>s(e=>e.map(e=>({...e,progress:Math.min(100,e.progress+7)}))),400);return()=>window.clearInterval(e)},[]),(0,f.jsxs)(`div`,{style:{display:`grid`,gridTemplateColumns:`minmax(0, 1fr)`,gap:`var(--space-6)`,width:520},children:[(0,f.jsx)(a,{tone:`quiet`,size:`compact`,onClick:()=>s(n),style:{justifySelf:`center`},children:e.restore}),(0,f.jsx)(i,{children:o.map(({name:e,progress:t})=>(0,f.jsx)(r,{name:e,bytes:324e4,progress:t<100?t:void 0,onRemove:()=>s(t=>t.filter(t=>t.name!==e))},e))})]})}function T(){let e=t(m);return(0,f.jsxs)(s,{children:[(0,f.jsx)(u,{id:`basic`,code:{ja:`import { Attachment } from "./ui/attachment";

export function Basic() {
  return (
    <Attachment
      name="業務委託契約書.pdf"
      bytes={842_000}
      onOpen={() => console.log("open")}
    />
  );
}`,zh:`import { Attachment } from "./ui/attachment";

export function Basic() {
  return (
    <Attachment
      name="技术服务合同.pdf"
      bytes={842_000}
      onOpen={() => console.log("open")}
    />
  );
}`,en:`import { Attachment } from "./ui/attachment";

export function Basic() {
  return (
    <Attachment
      name="Service agreement.pdf"
      bytes={842_000}
      onOpen={() => console.log("open")}
    />
  );
}`,key:`attachment.code.basic`},needs:{parts:[],packages:[]},title:e.basic,of:g}),(0,f.jsx)(u,{id:`long-name`,code:{ja:`import { Attachment } from "./ui/attachment";

export function LongName() {
  return (
    <Attachment
      name="2026年度下期_営業部_経費精算一覧_確定版_第3版.xlsx"
      bytes={2_440_000}
    />
  );
}`,zh:`import { Attachment } from "./ui/attachment";

export function LongName() {
  return (
    <Attachment
      name="2026年下半年_华东销售部_差旅费报销明细汇总_定稿_第3版.xlsx"
      bytes={2_440_000}
    />
  );
}`,en:`import { Attachment } from "./ui/attachment";

export function LongName() {
  return (
    <Attachment
      name="North_Region_Travel_Expenses_2026_H2_Final_v3.xlsx"
      bytes={2_440_000}
    />
  );
}`,key:`attachment.code.long-name`},needs:{parts:[],packages:[]},title:e.longName,note:e.sizesNote,of:_}),(0,f.jsx)(u,{id:`sizes`,code:{ja:`import { Attachment } from "./ui/attachment";

export function Sizes() {
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--space-5)" }}>
      <Attachment size="regular" name="業務委託契約書.pdf" bytes={842_000} />
      <Attachment size="compact" name="業務委託契約書.pdf" bytes={842_000} />
    </div>
  );
}`,zh:`import { Attachment } from "./ui/attachment";

export function Sizes() {
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--space-5)" }}>
      <Attachment size="regular" name="技术服务合同.pdf" bytes={842_000} />
      <Attachment size="compact" name="技术服务合同.pdf" bytes={842_000} />
    </div>
  );
}`,en:`import { Attachment } from "./ui/attachment";

export function Sizes() {
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--space-5)" }}>
      <Attachment size="regular" name="Service agreement.pdf" bytes={842_000} />
      <Attachment size="compact" name="Service agreement.pdf" bytes={842_000} />
    </div>
  );
}`,key:`attachment.code.sizes`},needs:{parts:[],packages:[]},title:e.sizes,of:v}),(0,f.jsx)(u,{id:`picture`,code:{ja:`import { Attachment } from "./ui/attachment";

const picture = \`data:image/svg+xml,\${encodeURIComponent(
  '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><path fill="#8fa3b0" d="M0 0h64v64H0z"/><path fill="#f7f5ef" d="M6 10h52v36H6z"/><path fill="#f2c94c" d="M12 16h11v11H12z"/><path fill="#e88a7d" d="M27 20h11v11H27z"/><path fill="#7fb69a" d="M42 15h11v11H42z"/><path stroke="#5b6b75" stroke-width="2" d="M12 36h30M12 41h20"/><path fill="#6b5a4a" d="M0 52h64v12H0z"/></svg>',
)}\`;

export function Picture() {
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--space-5)" }}>
      <Attachment
        size="regular"
        name="会議室のホワイトボード.jpg"
        bytes={4_100_000}
        thumbnail={picture}
        onOpen={() => console.log("open")}
      />
      <Attachment
        size="compact"
        name="会議室のホワイトボード.jpg"
        bytes={4_100_000}
        thumbnail={picture}
        onRemove={() => console.log("remove")}
      />
    </div>
  );
}`,zh:`import { Attachment } from "./ui/attachment";

const picture = \`data:image/svg+xml,\${encodeURIComponent(
  '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><path fill="#8fa3b0" d="M0 0h64v64H0z"/><path fill="#f7f5ef" d="M6 10h52v36H6z"/><path fill="#f2c94c" d="M12 16h11v11H12z"/><path fill="#e88a7d" d="M27 20h11v11H27z"/><path fill="#7fb69a" d="M42 15h11v11H42z"/><path stroke="#5b6b75" stroke-width="2" d="M12 36h30M12 41h20"/><path fill="#6b5a4a" d="M0 52h64v12H0z"/></svg>',
)}\`;

export function Picture() {
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--space-5)" }}>
      <Attachment
        size="regular"
        name="会议室白板照片.jpg"
        bytes={4_100_000}
        thumbnail={picture}
        onOpen={() => console.log("open")}
      />
      <Attachment
        size="compact"
        name="会议室白板照片.jpg"
        bytes={4_100_000}
        thumbnail={picture}
        onRemove={() => console.log("remove")}
      />
    </div>
  );
}`,en:`import { Attachment } from "./ui/attachment";

const picture = \`data:image/svg+xml,\${encodeURIComponent(
  '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><path fill="#8fa3b0" d="M0 0h64v64H0z"/><path fill="#f7f5ef" d="M6 10h52v36H6z"/><path fill="#f2c94c" d="M12 16h11v11H12z"/><path fill="#e88a7d" d="M27 20h11v11H27z"/><path fill="#7fb69a" d="M42 15h11v11H42z"/><path stroke="#5b6b75" stroke-width="2" d="M12 36h30M12 41h20"/><path fill="#6b5a4a" d="M0 52h64v12H0z"/></svg>',
)}\`;

export function Picture() {
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--space-5)" }}>
      <Attachment
        size="regular"
        name="Meeting room whiteboard.jpg"
        bytes={4_100_000}
        thumbnail={picture}
        onOpen={() => console.log("open")}
      />
      <Attachment
        size="compact"
        name="Meeting room whiteboard.jpg"
        bytes={4_100_000}
        thumbnail={picture}
        onRemove={() => console.log("remove")}
      />
    </div>
  );
}`,key:`attachment.code.picture`},needs:{parts:[],packages:[]},title:e.picture,of:y}),(0,f.jsx)(u,{id:`uploading`,code:{ja:`import { Attachment } from "./ui/attachment";

export function Uploading() {
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--space-5)" }}>
      <Attachment
        size="regular"
        name="取締役会説明資料.pptx"
        progress={64}
        onRemove={() => console.log("remove")}
      />
      <Attachment
        size="compact"
        name="取締役会説明資料.pptx"
        progress={64}
        onRemove={() => console.log("remove")}
      />
    </div>
  );
}`,zh:`import { Attachment } from "./ui/attachment";

export function Uploading() {
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--space-5)" }}>
      <Attachment
        size="regular"
        name="董事会汇报材料.pptx"
        progress={64}
        onRemove={() => console.log("remove")}
      />
      <Attachment
        size="compact"
        name="董事会汇报材料.pptx"
        progress={64}
        onRemove={() => console.log("remove")}
      />
    </div>
  );
}`,en:`import { Attachment } from "./ui/attachment";

export function Uploading() {
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--space-5)" }}>
      <Attachment
        size="regular"
        name="Board presentation.pptx"
        progress={64}
        onRemove={() => console.log("remove")}
      />
      <Attachment
        size="compact"
        name="Board presentation.pptx"
        progress={64}
        onRemove={() => console.log("remove")}
      />
    </div>
  );
}`,key:`attachment.code.uploading`},needs:{parts:[],packages:[]},title:e.uploading,of:b}),(0,f.jsx)(u,{id:`preparing`,code:{ja:`import { Attachment } from "./ui/attachment";

export function Preparing() {
  return (
    <Attachment
      name="12月22日_定例会議の録音.m4a"
      progress={null}
      onRemove={() => console.log("remove")}
    />
  );
}`,zh:`import { Attachment } from "./ui/attachment";

export function Preparing() {
  return (
    <Attachment
      name="12 月 22 日例会录音.m4a"
      progress={null}
      onRemove={() => console.log("remove")}
    />
  );
}`,en:`import { Attachment } from "./ui/attachment";

export function Preparing() {
  return (
    <Attachment
      name="Weekly meeting Dec 22.m4a"
      progress={null}
      onRemove={() => console.log("remove")}
    />
  );
}`,key:`attachment.code.preparing`},needs:{parts:[],packages:[]},title:e.preparing,of:x}),(0,f.jsx)(u,{id:`too-large`,code:{ja:`import { Attachment } from "./ui/attachment";

export function TooLarge() {
  return (
    <Attachment
      name="過去3年分の請求書.zip"
      failed="20MBを超えています"
      onRemove={() => console.log("remove")}
    />
  );
}`,zh:`import { Attachment } from "./ui/attachment";

export function TooLarge() {
  return (
    <Attachment
      name="近三年的发票.zip"
      failed="超过 20 MB"
      onRemove={() => console.log("remove")}
    />
  );
}`,en:`import { Attachment } from "./ui/attachment";

export function TooLarge() {
  return (
    <Attachment
      name="Invoices of the last three years.zip"
      failed="Larger than 20 MB"
      onRemove={() => console.log("remove")}
    />
  );
}`,key:`attachment.code.too-large`},needs:{parts:[],packages:[]},title:e.failed,of:S}),(0,f.jsx)(u,{id:`retry`,code:{ja:`import { useState } from "react";
import { Attachment } from "./ui/attachment";

export function Retry() {
  const [failed, setFailed] = useState(true);
  return (
    <Attachment
      name="業務委託契約書.pdf"
      failed={failed}
      progress={failed ? undefined : null}
      onRetry={() => setFailed(false)}
      onRemove={() => setFailed(true)}
    />
  );
}`,zh:`import { useState } from "react";
import { Attachment } from "./ui/attachment";

export function Retry() {
  const [failed, setFailed] = useState(true);
  return (
    <Attachment
      name="技术服务合同.pdf"
      failed={failed}
      progress={failed ? undefined : null}
      onRetry={() => setFailed(false)}
      onRemove={() => setFailed(true)}
    />
  );
}`,en:`import { useState } from "react";
import { Attachment } from "./ui/attachment";

export function Retry() {
  const [failed, setFailed] = useState(true);
  return (
    <Attachment
      name="Service agreement.pdf"
      failed={failed}
      progress={failed ? undefined : null}
      onRetry={() => setFailed(false)}
      onRemove={() => setFailed(true)}
    />
  );
}`,key:`attachment.code.retry`},needs:{parts:[],packages:[]},title:e.retry,of:C}),(0,f.jsx)(u,{id:`several-files`,code:{ja:`import { useEffect, useState } from "react";
import { Attachment, AttachmentList } from "./ui/attachment";
import { Button } from "./ui/button";

export function SeveralFiles() {
  const chosen = [
    {
      name: "2026年度下期_営業部_経費精算一覧_確定版_第3版.xlsx",
      progress: 12,
    },
    { name: "取締役会説明資料.pptx", progress: 9 },
    { name: "12月22日_定例会議の録音.m4a", progress: 6 },
  ];
  const [files, setFiles] = useState(chosen);
  useEffect(() => {
    const timer = window.setInterval(
      () =>
        setFiles((all) =>
          all.map((file) => ({
            ...file,
            progress: Math.min(100, file.progress + 7),
          })),
        ),
      400,
    );
    return () => window.clearInterval(timer);
  }, []);
  return (
    <div
      style={{
        display: "grid",
        gridTemplateColumns: "minmax(0, 1fr)",
        gap: "var(--space-6)",
        width: 520,
      }}
    >
      <Button
        tone="quiet"
        size="compact"
        onClick={() => setFiles(chosen)}
        style={{ justifySelf: "center" }}
      >
        元に戻す
      </Button>
      <AttachmentList>
        {files.map(({ name, progress }) => (
          <Attachment
            key={name}
            name={name}
            bytes={3_240_000}
            progress={progress < 100 ? progress : undefined}
            onRemove={() =>
              setFiles((all) => all.filter((file) => file.name !== name))
            }
          />
        ))}
      </AttachmentList>
    </div>
  );
}`,zh:`import { useEffect, useState } from "react";
import { Attachment, AttachmentList } from "./ui/attachment";
import { Button } from "./ui/button";

export function SeveralFiles() {
  const chosen = [
    {
      name: "2026年下半年_华东销售部_差旅费报销明细汇总_定稿_第3版.xlsx",
      progress: 12,
    },
    { name: "董事会汇报材料.pptx", progress: 9 },
    { name: "12 月 22 日例会录音.m4a", progress: 6 },
  ];
  const [files, setFiles] = useState(chosen);
  useEffect(() => {
    const timer = window.setInterval(
      () =>
        setFiles((all) =>
          all.map((file) => ({
            ...file,
            progress: Math.min(100, file.progress + 7),
          })),
        ),
      400,
    );
    return () => window.clearInterval(timer);
  }, []);
  return (
    <div
      style={{
        display: "grid",
        gridTemplateColumns: "minmax(0, 1fr)",
        gap: "var(--space-6)",
        width: 520,
      }}
    >
      <Button
        tone="quiet"
        size="compact"
        onClick={() => setFiles(chosen)}
        style={{ justifySelf: "center" }}
      >
        重试
      </Button>
      <AttachmentList>
        {files.map(({ name, progress }) => (
          <Attachment
            key={name}
            name={name}
            bytes={3_240_000}
            progress={progress < 100 ? progress : undefined}
            onRemove={() =>
              setFiles((all) => all.filter((file) => file.name !== name))
            }
          />
        ))}
      </AttachmentList>
    </div>
  );
}`,en:`import { useEffect, useState } from "react";
import { Attachment, AttachmentList } from "./ui/attachment";
import { Button } from "./ui/button";

export function SeveralFiles() {
  const chosen = [
    {
      name: "North_Region_Travel_Expenses_2026_H2_Final_v3.xlsx",
      progress: 12,
    },
    { name: "Board presentation.pptx", progress: 9 },
    { name: "Weekly meeting Dec 22.m4a", progress: 6 },
  ];
  const [files, setFiles] = useState(chosen);
  useEffect(() => {
    const timer = window.setInterval(
      () =>
        setFiles((all) =>
          all.map((file) => ({
            ...file,
            progress: Math.min(100, file.progress + 7),
          })),
        ),
      400,
    );
    return () => window.clearInterval(timer);
  }, []);
  return (
    <div
      style={{
        display: "grid",
        gridTemplateColumns: "minmax(0, 1fr)",
        gap: "var(--space-6)",
        width: 520,
      }}
    >
      <Button
        tone="quiet"
        size="compact"
        onClick={() => setFiles(chosen)}
        style={{ justifySelf: "center" }}
      >
        Start over
      </Button>
      <AttachmentList>
        {files.map(({ name, progress }) => (
          <Attachment
            key={name}
            name={name}
            bytes={3_240_000}
            progress={progress < 100 ? progress : undefined}
            onRemove={() =>
              setFiles((all) => all.filter((file) => file.name !== name))
            }
          />
        ))}
      </AttachmentList>
    </div>
  );
}`,key:`attachment.code.several-files`},needs:{parts:[],packages:[]},title:e.scene,note:e.sceneNote,of:w})]})}export{T as default,p as meta,m as texts};