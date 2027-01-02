import{n as e}from"./rolldown-runtime-Dl_DZoUm.js";import{Au as t,Id as n,Ji as r,Mn as i,Sn as a,b as o,qi as s,xn as c,y as l}from"./index-BQNLF7kw.js";import{t as u}from"./file-drop-DuLe-RCP.js";var d=e(n(),1),f=t(),p={title:{ja:`ファイルドロップ`,zh:`文件拖放`,en:`File drop`},group:`fields`},m=r({ja:{basic:`基本`,limits:`形式とサイズの上限`,limitsNote:`acceptやmaxBytesに合わないファイルは理由とともに表示され、onFilesには渡されません。`,single:`単一ファイル`,disabled:`無効状態`,claim:`領収書のアップロード`,receipts:`領収書`,photo:`社員証の写真`,hotel:`ホテル領収書.pdf`,train:`乗車券.jpg`},zh:{basic:`基础`,limits:`格式与大小限制`,limitsNote:`不符合accept或maxBytes的文件会列出原因，且不会传给onFiles。`,single:`单个文件`,disabled:`禁用状态`,claim:`上传报销票据`,receipts:`报销票据`,photo:`工牌照片`,hotel:`酒店发票.pdf`,train:`火车票.jpg`},en:{basic:`Basic`,limits:`Type and size limits`,limitsNote:`Files that don’t match accept or maxBytes are listed with the reason and never reach onFiles.`,single:`Single file`,disabled:`Disabled`,claim:`Upload receipts`,receipts:`Receipts`,photo:`Badge photo`,hotel:`Hotel invoice.pdf`,train:`Train ticket.jpg`}},`file-drop.texts`);function h(){let[e,t]=(0,d.useState)([]);return(0,f.jsx)(u,{multiple:!0,onFiles:n=>t([...e,...n]),style:{width:400},children:e.map((n,r)=>(0,f.jsx)(i,{name:n.name,bytes:n.size,onRemove:()=>t(e.filter(e=>e!==n))},`${n.name} ${r}`))})}function g(){let[e,t]=(0,d.useState)([]);return(0,f.jsx)(u,{multiple:!0,accept:`image/*, .pdf`,maxBytes:1e7,onFiles:n=>t([...e,...n]),style:{width:400},children:e.map((n,r)=>(0,f.jsx)(i,{name:n.name,bytes:n.size,onRemove:()=>t(e.filter(e=>e!==n))},`${n.name} ${r}`))})}function _(){let e=s(m),[t,n]=(0,d.useState)();return(0,f.jsxs)(c,{style:{width:400},children:[(0,f.jsx)(a,{children:e.photo}),(0,f.jsx)(u,{accept:`.jpg, .png`,maxBytes:5e6,onFiles:([e])=>n(e),children:t!==void 0&&(0,f.jsx)(i,{name:t.name,bytes:t.size,onRemove:()=>n(void 0)},t.name)})]})}function v(){return(0,f.jsx)(u,{multiple:!0,disabled:!0,onFiles:()=>void 0,style:{width:400}})}function y(){let e=s(m),[t,n]=(0,d.useState)([{id:1,name:e.hotel,bytes:248e3,sent:100},{id:2,name:e.train,bytes:19e5,sent:40}]),r=t.some(({sent:e})=>e>40&&e<100);return(0,d.useEffect)(()=>{if(!r)return;let e=window.setInterval(()=>n(e=>e.map(e=>e.sent>40?{...e,sent:Math.min(e.sent+12,100)}:e)),300);return()=>window.clearInterval(e)},[r]),(0,f.jsxs)(c,{style:{width:400},children:[(0,f.jsx)(a,{children:e.receipts}),(0,f.jsx)(u,{multiple:!0,accept:`image/*, .pdf`,maxBytes:1e7,onFiles:e=>n([...t,...e.map(e=>({id:Math.random(),name:e.name,bytes:e.size,sent:41}))]),children:t.map(({id:e,name:t,bytes:r,sent:a})=>(0,f.jsx)(i,{name:t,bytes:r,progress:a<100?a:void 0,onRemove:()=>n(t=>t.filter(t=>t.id!==e))},e))})]})}function b(){let e=s(m);return(0,f.jsxs)(o,{children:[(0,f.jsx)(l,{id:`basic`,code:{ja:`import { useState } from "react";
import { Attachment } from "./ui/attachment";
import { FileDrop } from "./ui/file-drop";

export function Basic() {
  const [files, setFiles] = useState<readonly File[]>([]);
  return (
    <FileDrop
      multiple
      onFiles={(added) => setFiles([...files, ...added])}
      style={{ width: 400 }}
    >
      {files.map((file, index) => (
        <Attachment
          key={\`\${file.name} \${index}\`}
          name={file.name}
          bytes={file.size}
          onRemove={() => setFiles(files.filter((each) => each !== file))}
        />
      ))}
    </FileDrop>
  );
}`,zh:`import { useState } from "react";
import { Attachment } from "./ui/attachment";
import { FileDrop } from "./ui/file-drop";

export function Basic() {
  const [files, setFiles] = useState<readonly File[]>([]);
  return (
    <FileDrop
      multiple
      onFiles={(added) => setFiles([...files, ...added])}
      style={{ width: 400 }}
    >
      {files.map((file, index) => (
        <Attachment
          key={\`\${file.name} \${index}\`}
          name={file.name}
          bytes={file.size}
          onRemove={() => setFiles(files.filter((each) => each !== file))}
        />
      ))}
    </FileDrop>
  );
}`,en:`import { useState } from "react";
import { Attachment } from "./ui/attachment";
import { FileDrop } from "./ui/file-drop";

export function Basic() {
  const [files, setFiles] = useState<readonly File[]>([]);
  return (
    <FileDrop
      multiple
      onFiles={(added) => setFiles([...files, ...added])}
      style={{ width: 400 }}
    >
      {files.map((file, index) => (
        <Attachment
          key={\`\${file.name} \${index}\`}
          name={file.name}
          bytes={file.size}
          onRemove={() => setFiles(files.filter((each) => each !== file))}
        />
      ))}
    </FileDrop>
  );
}`,key:`file-drop.code.basic`},needs:{parts:[],packages:[]},title:e.basic,of:h}),(0,f.jsx)(l,{id:`limits`,code:{ja:`import { useState } from "react";
import { Attachment } from "./ui/attachment";
import { FileDrop } from "./ui/file-drop";

export function Limits() {
  const [files, setFiles] = useState<readonly File[]>([]);
  return (
    <FileDrop
      multiple
      accept="image/*, .pdf"
      maxBytes={10_000_000}
      onFiles={(added) => setFiles([...files, ...added])}
      style={{ width: 400 }}
    >
      {files.map((file, index) => (
        <Attachment
          key={\`\${file.name} \${index}\`}
          name={file.name}
          bytes={file.size}
          onRemove={() => setFiles(files.filter((each) => each !== file))}
        />
      ))}
    </FileDrop>
  );
}`,zh:`import { useState } from "react";
import { Attachment } from "./ui/attachment";
import { FileDrop } from "./ui/file-drop";

export function Limits() {
  const [files, setFiles] = useState<readonly File[]>([]);
  return (
    <FileDrop
      multiple
      accept="image/*, .pdf"
      maxBytes={10_000_000}
      onFiles={(added) => setFiles([...files, ...added])}
      style={{ width: 400 }}
    >
      {files.map((file, index) => (
        <Attachment
          key={\`\${file.name} \${index}\`}
          name={file.name}
          bytes={file.size}
          onRemove={() => setFiles(files.filter((each) => each !== file))}
        />
      ))}
    </FileDrop>
  );
}`,en:`import { useState } from "react";
import { Attachment } from "./ui/attachment";
import { FileDrop } from "./ui/file-drop";

export function Limits() {
  const [files, setFiles] = useState<readonly File[]>([]);
  return (
    <FileDrop
      multiple
      accept="image/*, .pdf"
      maxBytes={10_000_000}
      onFiles={(added) => setFiles([...files, ...added])}
      style={{ width: 400 }}
    >
      {files.map((file, index) => (
        <Attachment
          key={\`\${file.name} \${index}\`}
          name={file.name}
          bytes={file.size}
          onRemove={() => setFiles(files.filter((each) => each !== file))}
        />
      ))}
    </FileDrop>
  );
}`,key:`file-drop.code.limits`},needs:{parts:[],packages:[]},title:e.limits,note:e.limitsNote,of:g}),(0,f.jsx)(l,{id:`single`,code:{ja:`import { useState } from "react";
import { Attachment } from "./ui/attachment";
import { Field, FieldLabel } from "./ui/field";
import { FileDrop } from "./ui/file-drop";

export function Single() {
  const [photo, setPhoto] = useState<File>();
  return (
    <Field style={{ width: 400 }}>
      <FieldLabel>社員証の写真</FieldLabel>
      <FileDrop
        accept=".jpg, .png"
        maxBytes={5_000_000}
        onFiles={([file]) => setPhoto(file)}
      >
        {photo !== undefined && (
          <Attachment
            key={photo.name}
            name={photo.name}
            bytes={photo.size}
            onRemove={() => setPhoto(undefined)}
          />
        )}
      </FileDrop>
    </Field>
  );
}`,zh:`import { useState } from "react";
import { Attachment } from "./ui/attachment";
import { Field, FieldLabel } from "./ui/field";
import { FileDrop } from "./ui/file-drop";

export function Single() {
  const [photo, setPhoto] = useState<File>();
  return (
    <Field style={{ width: 400 }}>
      <FieldLabel>工牌照片</FieldLabel>
      <FileDrop
        accept=".jpg, .png"
        maxBytes={5_000_000}
        onFiles={([file]) => setPhoto(file)}
      >
        {photo !== undefined && (
          <Attachment
            key={photo.name}
            name={photo.name}
            bytes={photo.size}
            onRemove={() => setPhoto(undefined)}
          />
        )}
      </FileDrop>
    </Field>
  );
}`,en:`import { useState } from "react";
import { Attachment } from "./ui/attachment";
import { Field, FieldLabel } from "./ui/field";
import { FileDrop } from "./ui/file-drop";

export function Single() {
  const [photo, setPhoto] = useState<File>();
  return (
    <Field style={{ width: 400 }}>
      <FieldLabel>Badge photo</FieldLabel>
      <FileDrop
        accept=".jpg, .png"
        maxBytes={5_000_000}
        onFiles={([file]) => setPhoto(file)}
      >
        {photo !== undefined && (
          <Attachment
            key={photo.name}
            name={photo.name}
            bytes={photo.size}
            onRemove={() => setPhoto(undefined)}
          />
        )}
      </FileDrop>
    </Field>
  );
}`,key:`file-drop.code.single`},needs:{parts:[`field`],packages:[]},title:e.single,of:_}),(0,f.jsx)(l,{id:`disabled`,code:{ja:`import { FileDrop } from "./ui/file-drop";

export function Disabled() {
  return (
    <FileDrop
      multiple
      disabled
      onFiles={() => undefined}
      style={{ width: 400 }}
    />
  );
}`,zh:`import { FileDrop } from "./ui/file-drop";

export function Disabled() {
  return (
    <FileDrop
      multiple
      disabled
      onFiles={() => undefined}
      style={{ width: 400 }}
    />
  );
}`,en:`import { FileDrop } from "./ui/file-drop";

export function Disabled() {
  return (
    <FileDrop
      multiple
      disabled
      onFiles={() => undefined}
      style={{ width: 400 }}
    />
  );
}`,key:`file-drop.code.disabled`},needs:{parts:[],packages:[]},title:e.disabled,of:v}),(0,f.jsx)(l,{id:`receipts`,code:{ja:`import { useEffect, useState } from "react";
import { Attachment } from "./ui/attachment";
import { Field, FieldLabel } from "./ui/field";
import { FileDrop } from "./ui/file-drop";

interface Receipt {
  readonly id: number;
  readonly name: string;
  readonly bytes: number;
  readonly sent: number;
}

export function Receipts() {
  const [receipts, setReceipts] = useState<readonly Receipt[]>([
    { id: 1, name: "ホテル領収書.pdf", bytes: 248_000, sent: 100 },
    { id: 2, name: "乗車券.jpg", bytes: 1_900_000, sent: 40 },
  ]);
  const isSending = receipts.some(({ sent }) => sent > 40 && sent < 100);
  useEffect(() => {
    if (!isSending) return undefined;
    const timer = window.setInterval(
      () =>
        setReceipts((now) =>
          now.map((each) =>
            each.sent > 40
              ? { ...each, sent: Math.min(each.sent + 12, 100) }
              : each,
          ),
        ),
      300,
    );
    return () => window.clearInterval(timer);
  }, [isSending]);
  return (
    <Field style={{ width: 400 }}>
      <FieldLabel>領収書</FieldLabel>
      <FileDrop
        multiple
        accept="image/*, .pdf"
        maxBytes={10_000_000}
        onFiles={(files) =>
          setReceipts([
            ...receipts,
            ...files.map((file) => ({
              id: Math.random(),
              name: file.name,
              bytes: file.size,
              sent: 41,
            })),
          ])
        }
      >
        {receipts.map(({ id, name, bytes, sent }) => (
          <Attachment
            key={id}
            name={name}
            bytes={bytes}
            progress={sent < 100 ? sent : undefined}
            onRemove={() =>
              setReceipts((now) => now.filter((each) => each.id !== id))
            }
          />
        ))}
      </FileDrop>
    </Field>
  );
}`,zh:`import { useEffect, useState } from "react";
import { Attachment } from "./ui/attachment";
import { Field, FieldLabel } from "./ui/field";
import { FileDrop } from "./ui/file-drop";

interface Receipt {
  readonly id: number;
  readonly name: string;
  readonly bytes: number;
  readonly sent: number;
}

export function Receipts() {
  const [receipts, setReceipts] = useState<readonly Receipt[]>([
    { id: 1, name: "酒店发票.pdf", bytes: 248_000, sent: 100 },
    { id: 2, name: "火车票.jpg", bytes: 1_900_000, sent: 40 },
  ]);
  const isSending = receipts.some(({ sent }) => sent > 40 && sent < 100);
  useEffect(() => {
    if (!isSending) return undefined;
    const timer = window.setInterval(
      () =>
        setReceipts((now) =>
          now.map((each) =>
            each.sent > 40
              ? { ...each, sent: Math.min(each.sent + 12, 100) }
              : each,
          ),
        ),
      300,
    );
    return () => window.clearInterval(timer);
  }, [isSending]);
  return (
    <Field style={{ width: 400 }}>
      <FieldLabel>报销票据</FieldLabel>
      <FileDrop
        multiple
        accept="image/*, .pdf"
        maxBytes={10_000_000}
        onFiles={(files) =>
          setReceipts([
            ...receipts,
            ...files.map((file) => ({
              id: Math.random(),
              name: file.name,
              bytes: file.size,
              sent: 41,
            })),
          ])
        }
      >
        {receipts.map(({ id, name, bytes, sent }) => (
          <Attachment
            key={id}
            name={name}
            bytes={bytes}
            progress={sent < 100 ? sent : undefined}
            onRemove={() =>
              setReceipts((now) => now.filter((each) => each.id !== id))
            }
          />
        ))}
      </FileDrop>
    </Field>
  );
}`,en:`import { useEffect, useState } from "react";
import { Attachment } from "./ui/attachment";
import { Field, FieldLabel } from "./ui/field";
import { FileDrop } from "./ui/file-drop";

interface Receipt {
  readonly id: number;
  readonly name: string;
  readonly bytes: number;
  readonly sent: number;
}

export function Receipts() {
  const [receipts, setReceipts] = useState<readonly Receipt[]>([
    { id: 1, name: "Hotel invoice.pdf", bytes: 248_000, sent: 100 },
    { id: 2, name: "Train ticket.jpg", bytes: 1_900_000, sent: 40 },
  ]);
  const isSending = receipts.some(({ sent }) => sent > 40 && sent < 100);
  useEffect(() => {
    if (!isSending) return undefined;
    const timer = window.setInterval(
      () =>
        setReceipts((now) =>
          now.map((each) =>
            each.sent > 40
              ? { ...each, sent: Math.min(each.sent + 12, 100) }
              : each,
          ),
        ),
      300,
    );
    return () => window.clearInterval(timer);
  }, [isSending]);
  return (
    <Field style={{ width: 400 }}>
      <FieldLabel>Receipts</FieldLabel>
      <FileDrop
        multiple
        accept="image/*, .pdf"
        maxBytes={10_000_000}
        onFiles={(files) =>
          setReceipts([
            ...receipts,
            ...files.map((file) => ({
              id: Math.random(),
              name: file.name,
              bytes: file.size,
              sent: 41,
            })),
          ])
        }
      >
        {receipts.map(({ id, name, bytes, sent }) => (
          <Attachment
            key={id}
            name={name}
            bytes={bytes}
            progress={sent < 100 ? sent : undefined}
            onRemove={() =>
              setReceipts((now) => now.filter((each) => each.id !== id))
            }
          />
        ))}
      </FileDrop>
    </Field>
  );
}`,key:`file-drop.code.receipts`},needs:{parts:[`field`],packages:[]},title:e.claim,of:y})]})}export{b as default,p as meta,m as texts};