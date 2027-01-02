import{Au as e,Ji as t,b as n,ct as r,lt as i,qi as a,st as o,ut as s,x as c,y as l}from"./index-CipTsyGi.js";var u=e(),d={title:{ja:`アバター`,zh:`头像`,en:`Avatar`},group:`text`},f=t({ja:{basic:`基本`,faces:`絵柄一覧`,facesNote:`画像がないときの絵柄です。名前またはIDから決まり、同じ人にはいつも同じ絵柄を表示します。`,choose:`絵柄の指定と差し替え`,byId:`IDで決定`,chosen:`指定した絵柄`,own:`独自の絵柄`,failed:`画像の読み込み失敗`,tonesNote:`画像を読み込めないときは絵柄を表示します。`,names:`名前の表示`,namesNote:`近くに名前がない場所で名前を読ませたいときは、variant="name" を指定します。`,image:`画像`,tones:`トーン`,sizes:`サイズ`,sizesNote:`高さは48px、36px、32px、28px、24pxの5段階です。角丸は同じ高さのボタンと揃います。`,scene:`アバターグループ`,sceneNote:`AvatarGroup は、重ねずに少し間隔を空けて並べます。`,review:`月次レビュー`,six:`参加者 6名`,guests:`参加者`,others:`ほか3名`,sato:`佐藤 美咲`,takahashi:`高橋 健`,nakamura:`中村 葵`,watanabe:`渡辺 翔`},zh:{basic:`基本用法`,faces:`全部图案`,facesNote:`没有照片时显示这些图案。图案由 ID 或姓名决定，同一个人始终不变。`,choose:`指定与替换图案`,byId:`由 ID 决定`,chosen:`指定图案`,own:`自定义图案`,failed:`图片加载失败`,tonesNote:`图片加载失败时，会自动显示图案。`,names:`显示姓名`,namesNote:`旁边没有姓名、又需要认出是谁时，使用 variant="name"。`,image:`图片`,tones:`色调`,sizes:`尺寸`,sizesNote:`高度分别为 48、36、32、28、24 px，圆角和同样高度的按钮一致。`,scene:`会议参会人`,sceneNote:`成组排列时头像之间留有间隙，互不遮挡。`,review:`月度回顾`,six:`6 人参加`,guests:`参会人`,others:`另外 3 人`,sato:`林晓雯`,takahashi:`陈宇`,nakamura:`王思远`,watanabe:`吴磊`},en:{basic:`Basic`,faces:`Default avatars`,facesNote:`Shown when there is no photo. The ID or name picks one, so a person always gets the same avatar.`,choose:`Choose or replace`,byId:`From ID`,chosen:`Chosen`,own:`Your own`,failed:`Failed image`,tonesNote:`If the photo can’t load, the default avatar appears.`,names:`Names`,namesNote:`Use variant="name" where the name has to be readable and doesn’t appear nearby.`,image:`Image`,tones:`Tones`,sizes:`Sizes`,sizesNote:`Avatars come in 48, 36, 32, 28, and 24 px sizes, matching the corner radius of buttons at the same height.`,scene:`Avatar group`,sceneNote:``,review:`Monthly review`,six:`6 attendees`,guests:`Attendees`,others:`3 more`,sato:`Maya Reed`,takahashi:`Owen Clarke`,nakamura:`Ines Duarte`,watanabe:`Sam Weber`}},`avatar.texts`),p=`data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%2048%2048%22%3E%3Cdefs%3E%3ClinearGradient%20id%3D%22g%22%20x2%3D%220%22%20y2%3D%221%22%3E%3Cstop%20stop-color%3D%22tan%22%2F%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22sienna%22%2F%3E%3C%2FlinearGradient%3E%3C%2Fdefs%3E%3Crect%20width%3D%2248%22%20height%3D%2248%22%20fill%3D%22url(%23g)%22%2F%3E%3Ccircle%20cx%3D%2224%22%20cy%3D%2219%22%20r%3D%228%22%20fill%3D%22linen%22%2F%3E%3Cpath%20d%3D%22M8%2048a16%2016%200%200%201%2032%200%22%20fill%3D%22linen%22%2F%3E%3C%2Fsvg%3E`;function m(){let e=a(f);return(0,u.jsx)(o,{name:e.sato,face:`strawberry`})}function h(){let e=a(f);return(0,u.jsx)(o,{name:e.takahashi,src:p})}function g(){let e=a(f);return(0,u.jsx)(o,{name:e.watanabe,face:`mugwort`,src:`data:image/png;base64,AAAA`})}function _(){return(0,u.jsx)(`div`,{style:{display:`grid`,gridTemplateColumns:`repeat(auto-fill, 48px)`,justifyContent:`center`,gap:`var(--space-8)`,width:`min(100%, 368px)`},children:Object.keys(s).map(e=>(0,u.jsx)(o,{size:`large`,name:e,face:e},e))})}var v={...s,cookie:(0,u.jsxs)(`svg`,{viewBox:`0 0 48 48`,children:[(0,u.jsx)(`path`,{fill:`wheat`,d:`M0 0h48v48H0z`}),(0,u.jsx)(`circle`,{cx:`24`,cy:`24`,r:`15`,fill:`peru`}),(0,u.jsxs)(`g`,{fill:`saddlebrown`,children:[(0,u.jsx)(`circle`,{cx:`18`,cy:`17`,r:`2`}),(0,u.jsx)(`circle`,{cx:`31`,cy:`19`,r:`2`}),(0,u.jsx)(`circle`,{cx:`19`,cy:`24`,r:`1.6`}),(0,u.jsx)(`circle`,{cx:`29`,cy:`24`,r:`1.6`}),(0,u.jsx)(`circle`,{cx:`17`,cy:`31`,r:`2`}),(0,u.jsx)(`circle`,{cx:`31`,cy:`32`,r:`2`})]}),(0,u.jsx)(`path`,{d:`M21 28q3 3 6 0`,fill:`none`,stroke:`saddlebrown`,strokeWidth:`1.6`,strokeLinecap:`round`})]})};function y(){let e=a(f),t={display:`grid`,justifyItems:`center`,gap:`var(--space-4)`,fontSize:`var(--text-note)`,lineHeight:`var(--leading-note)`};return(0,u.jsx)(r,{faces:v,children:(0,u.jsxs)(`div`,{style:{display:`flex`,flexWrap:`wrap`,justifyContent:`center`,gap:`var(--space-12)`},children:[(0,u.jsxs)(`span`,{style:t,children:[(0,u.jsx)(o,{size:`large`,name:e.sato,identity:`maya`}),e.byId]}),(0,u.jsxs)(`span`,{style:t,children:[(0,u.jsx)(o,{size:`large`,name:e.takahashi,face:`matcha`}),e.chosen]}),(0,u.jsxs)(`span`,{style:t,children:[(0,u.jsx)(o,{size:`large`,name:e.nakamura,face:`cookie`}),e.own]})]})})}function b(){return(0,u.jsxs)(`div`,{style:{display:`flex`,gap:`var(--group-gap)`},children:[(0,u.jsx)(o,{variant:`name`,name:`佐々木 健`}),(0,u.jsx)(o,{variant:`name`,name:`林 晓雯`}),(0,u.jsx)(o,{variant:`name`,name:`김 민수`}),(0,u.jsx)(o,{variant:`name`,name:`Emma Clark`}),(0,u.jsx)(o,{variant:`name`,name:`アレクサンドラ`})]})}function x(){let e=a(f);return(0,u.jsxs)(c,{by:`tone`,children:[(0,u.jsx)(o,{variant:`name`,tone:`neutral`,name:e.nakamura}),(0,u.jsx)(o,{variant:`name`,tone:`accent`,name:e.nakamura}),(0,u.jsx)(o,{variant:`name`,tone:`success`,name:e.nakamura}),(0,u.jsx)(o,{variant:`name`,tone:`warning`,name:e.nakamura}),(0,u.jsx)(o,{variant:`name`,tone:`danger`,name:e.nakamura}),(0,u.jsx)(o,{variant:`name`,tone:`ai`,name:e.nakamura})]})}function S(){let e=a(f);return(0,u.jsxs)(c,{by:`size`,children:[(0,u.jsx)(o,{size:`large`,name:e.sato,face:`strawberry`}),(0,u.jsx)(o,{size:`regular`,name:e.sato,face:`strawberry`}),(0,u.jsx)(o,{size:`small`,name:e.sato,face:`strawberry`}),(0,u.jsx)(o,{size:`compact`,name:e.sato,face:`strawberry`}),(0,u.jsx)(o,{size:`tiny`,name:e.sato,face:`strawberry`})]})}function C(){let e=a(f);return(0,u.jsxs)(`div`,{style:{display:`flex`,alignItems:`center`,justifyContent:`space-between`,width:360},children:[(0,u.jsxs)(`span`,{className:`ui-ink-box`,children:[(0,u.jsx)(`strong`,{children:e.review}),(0,u.jsx)(`span`,{style:{color:`var(--color-text-3)`,fontSize:`var(--text-label)`,lineHeight:`var(--leading-label)`},children:e.six})]}),(0,u.jsxs)(i,{"aria-label":e.guests,children:[(0,u.jsx)(o,{size:`compact`,name:e.sato,face:`strawberry`}),(0,u.jsx)(o,{size:`compact`,name:e.takahashi,src:p}),(0,u.jsx)(o,{size:`compact`,name:e.nakamura,face:`yuzu`}),(0,u.jsx)(o,{size:`compact`,"aria-label":e.others,role:`img`,children:`+3`})]})]})}function w(){let e=a(f);return(0,u.jsxs)(n,{children:[(0,u.jsx)(l,{id:`basic`,code:{ja:`import { Avatar } from "./ui/avatar";

export function Basic() {
  return <Avatar name="佐藤 美咲" face="strawberry" />;
}`,zh:`import { Avatar } from "./ui/avatar";

export function Basic() {
  return <Avatar name="林晓雯" face="strawberry" />;
}`,en:`import { Avatar } from "./ui/avatar";

export function Basic() {
  return <Avatar name="Maya Reed" face="strawberry" />;
}`,key:`avatar.code.basic`},needs:{parts:[],packages:[]},title:e.basic,of:m}),(0,u.jsx)(l,{id:`faces`,code:{ja:`import { Avatar } from "./ui/avatar";
import { type MochiFace, mochiFaces } from "./ui/avatar-mochi";

export function Faces() {
  return (
    <div
      style={{
        display: "grid",
        gridTemplateColumns: "repeat(auto-fill, 48px)",
        justifyContent: "center",
        gap: "var(--space-8)",
        width: "min(100%, 368px)",
      }}
    >
      {(Object.keys(mochiFaces) as MochiFace[]).map((face) => (
        <Avatar key={face} size="large" name={face} face={face} />
      ))}
    </div>
  );
}`,zh:`import { Avatar } from "./ui/avatar";
import { type MochiFace, mochiFaces } from "./ui/avatar-mochi";

export function Faces() {
  return (
    <div
      style={{
        display: "grid",
        gridTemplateColumns: "repeat(auto-fill, 48px)",
        justifyContent: "center",
        gap: "var(--space-8)",
        width: "min(100%, 368px)",
      }}
    >
      {(Object.keys(mochiFaces) as MochiFace[]).map((face) => (
        <Avatar key={face} size="large" name={face} face={face} />
      ))}
    </div>
  );
}`,en:`import { Avatar } from "./ui/avatar";
import { type MochiFace, mochiFaces } from "./ui/avatar-mochi";

export function Faces() {
  return (
    <div
      style={{
        display: "grid",
        gridTemplateColumns: "repeat(auto-fill, 48px)",
        justifyContent: "center",
        gap: "var(--space-8)",
        width: "min(100%, 368px)",
      }}
    >
      {(Object.keys(mochiFaces) as MochiFace[]).map((face) => (
        <Avatar key={face} size="large" name={face} face={face} />
      ))}
    </div>
  );
}`,key:`avatar.code.faces`},needs:{parts:[],packages:[]},title:e.faces,note:e.facesNote,of:_}),(0,u.jsx)(l,{id:`choose`,code:{ja:`import { Avatar, AvatarFacesProvider } from "./ui/avatar";
import { mochiFaces } from "./ui/avatar-mochi";

const ownFaces = {
  ...mochiFaces,
  cookie: (
    <svg viewBox="0 0 48 48">
      <path fill="wheat" d="M0 0h48v48H0z" />
      <circle cx="24" cy="24" r="15" fill="peru" />
      <g fill="saddlebrown">
        <circle cx="18" cy="17" r="2" />
        <circle cx="31" cy="19" r="2" />
        <circle cx="19" cy="24" r="1.6" />
        <circle cx="29" cy="24" r="1.6" />
        <circle cx="17" cy="31" r="2" />
        <circle cx="31" cy="32" r="2" />
      </g>
      <path
        d="M21 28q3 3 6 0"
        fill="none"
        stroke="saddlebrown"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
    </svg>
  ),
};

export function Choose() {
  const column = {
    display: "grid",
    justifyItems: "center",
    gap: "var(--space-4)",
    fontSize: "var(--text-note)",
    lineHeight: "var(--leading-note)",
  } as const;
  return (
    <AvatarFacesProvider faces={ownFaces}>
      <div
        style={{
          display: "flex",
          flexWrap: "wrap",
          justifyContent: "center",
          gap: "var(--space-12)",
        }}
      >
        <span style={column}>
          <Avatar size="large" name="佐藤 美咲" identity="maya" />
          IDで決定
        </span>
        <span style={column}>
          <Avatar size="large" name="高橋 健" face="matcha" />
          指定した絵柄
        </span>
        <span style={column}>
          <Avatar size="large" name="中村 葵" face="cookie" />
          独自の絵柄
        </span>
      </div>
    </AvatarFacesProvider>
  );
}`,zh:`import { Avatar, AvatarFacesProvider } from "./ui/avatar";
import { mochiFaces } from "./ui/avatar-mochi";

const ownFaces = {
  ...mochiFaces,
  cookie: (
    <svg viewBox="0 0 48 48">
      <path fill="wheat" d="M0 0h48v48H0z" />
      <circle cx="24" cy="24" r="15" fill="peru" />
      <g fill="saddlebrown">
        <circle cx="18" cy="17" r="2" />
        <circle cx="31" cy="19" r="2" />
        <circle cx="19" cy="24" r="1.6" />
        <circle cx="29" cy="24" r="1.6" />
        <circle cx="17" cy="31" r="2" />
        <circle cx="31" cy="32" r="2" />
      </g>
      <path
        d="M21 28q3 3 6 0"
        fill="none"
        stroke="saddlebrown"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
    </svg>
  ),
};

export function Choose() {
  const column = {
    display: "grid",
    justifyItems: "center",
    gap: "var(--space-4)",
    fontSize: "var(--text-note)",
    lineHeight: "var(--leading-note)",
  } as const;
  return (
    <AvatarFacesProvider faces={ownFaces}>
      <div
        style={{
          display: "flex",
          flexWrap: "wrap",
          justifyContent: "center",
          gap: "var(--space-12)",
        }}
      >
        <span style={column}>
          <Avatar size="large" name="林晓雯" identity="maya" />由 ID 决定
        </span>
        <span style={column}>
          <Avatar size="large" name="陈宇" face="matcha" />
          指定图案
        </span>
        <span style={column}>
          <Avatar size="large" name="王思远" face="cookie" />
          自定义图案
        </span>
      </div>
    </AvatarFacesProvider>
  );
}`,en:`import { Avatar, AvatarFacesProvider } from "./ui/avatar";
import { mochiFaces } from "./ui/avatar-mochi";

const ownFaces = {
  ...mochiFaces,
  cookie: (
    <svg viewBox="0 0 48 48">
      <path fill="wheat" d="M0 0h48v48H0z" />
      <circle cx="24" cy="24" r="15" fill="peru" />
      <g fill="saddlebrown">
        <circle cx="18" cy="17" r="2" />
        <circle cx="31" cy="19" r="2" />
        <circle cx="19" cy="24" r="1.6" />
        <circle cx="29" cy="24" r="1.6" />
        <circle cx="17" cy="31" r="2" />
        <circle cx="31" cy="32" r="2" />
      </g>
      <path
        d="M21 28q3 3 6 0"
        fill="none"
        stroke="saddlebrown"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
    </svg>
  ),
};

export function Choose() {
  const column = {
    display: "grid",
    justifyItems: "center",
    gap: "var(--space-4)",
    fontSize: "var(--text-note)",
    lineHeight: "var(--leading-note)",
  } as const;
  return (
    <AvatarFacesProvider faces={ownFaces}>
      <div
        style={{
          display: "flex",
          flexWrap: "wrap",
          justifyContent: "center",
          gap: "var(--space-12)",
        }}
      >
        <span style={column}>
          <Avatar size="large" name="Maya Reed" identity="maya" />
          From ID
        </span>
        <span style={column}>
          <Avatar size="large" name="Owen Clarke" face="matcha" />
          Chosen
        </span>
        <span style={column}>
          <Avatar size="large" name="Ines Duarte" face="cookie" />
          Your own
        </span>
      </div>
    </AvatarFacesProvider>
  );
}`,key:`avatar.code.choose`},needs:{parts:[],packages:[]},title:e.choose,of:y}),(0,u.jsx)(l,{id:`with-image`,code:{ja:`import { Avatar } from "./ui/avatar";

const portrait = \`data:image/svg+xml,\${encodeURIComponent(
  '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48"><defs><linearGradient id="g" x2="0" y2="1"><stop stop-color="tan"/><stop offset="1" stop-color="sienna"/></linearGradient></defs><rect width="48" height="48" fill="url(#g)"/><circle cx="24" cy="19" r="8" fill="linen"/><path d="M8 48a16 16 0 0 1 32 0" fill="linen"/></svg>',
)}\`;

export function WithImage() {
  return <Avatar name="高橋 健" src={portrait} />;
}`,zh:`import { Avatar } from "./ui/avatar";

const portrait = \`data:image/svg+xml,\${encodeURIComponent(
  '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48"><defs><linearGradient id="g" x2="0" y2="1"><stop stop-color="tan"/><stop offset="1" stop-color="sienna"/></linearGradient></defs><rect width="48" height="48" fill="url(#g)"/><circle cx="24" cy="19" r="8" fill="linen"/><path d="M8 48a16 16 0 0 1 32 0" fill="linen"/></svg>',
)}\`;

export function WithImage() {
  return <Avatar name="陈宇" src={portrait} />;
}`,en:`import { Avatar } from "./ui/avatar";

const portrait = \`data:image/svg+xml,\${encodeURIComponent(
  '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48"><defs><linearGradient id="g" x2="0" y2="1"><stop stop-color="tan"/><stop offset="1" stop-color="sienna"/></linearGradient></defs><rect width="48" height="48" fill="url(#g)"/><circle cx="24" cy="19" r="8" fill="linen"/><path d="M8 48a16 16 0 0 1 32 0" fill="linen"/></svg>',
)}\`;

export function WithImage() {
  return <Avatar name="Owen Clarke" src={portrait} />;
}`,key:`avatar.code.with-image`},needs:{parts:[],packages:[]},title:e.image,of:h}),(0,u.jsx)(l,{id:`image-fails`,code:{ja:`import { Avatar } from "./ui/avatar";

export function ImageFails() {
  return (
    <Avatar name="渡辺 翔" face="mugwort" src="data:image/png;base64,AAAA" />
  );
}`,zh:`import { Avatar } from "./ui/avatar";

export function ImageFails() {
  return <Avatar name="吴磊" face="mugwort" src="data:image/png;base64,AAAA" />;
}`,en:`import { Avatar } from "./ui/avatar";

export function ImageFails() {
  return (
    <Avatar name="Sam Weber" face="mugwort" src="data:image/png;base64,AAAA" />
  );
}`,key:`avatar.code.image-fails`},needs:{parts:[],packages:[]},title:e.failed,note:e.tonesNote,of:g}),(0,u.jsx)(l,{id:`names`,code:{ja:`import { Avatar } from "./ui/avatar";

export function Names() {
  return (
    <div style={{ display: "flex", gap: "var(--group-gap)" }}>
      <Avatar variant="name" name="佐々木 健" />
      <Avatar variant="name" name="林 晓雯" />
      <Avatar variant="name" name="김 민수" />
      <Avatar variant="name" name="Emma Clark" />
      <Avatar variant="name" name="アレクサンドラ" />
    </div>
  );
}`,zh:`import { Avatar } from "./ui/avatar";

export function Names() {
  return (
    <div style={{ display: "flex", gap: "var(--group-gap)" }}>
      <Avatar variant="name" name="佐々木 健" />
      <Avatar variant="name" name="林 晓雯" />
      <Avatar variant="name" name="김 민수" />
      <Avatar variant="name" name="Emma Clark" />
      <Avatar variant="name" name="アレクサンドラ" />
    </div>
  );
}`,en:`import { Avatar } from "./ui/avatar";

export function Names() {
  return (
    <div style={{ display: "flex", gap: "var(--group-gap)" }}>
      <Avatar variant="name" name="佐々木 健" />
      <Avatar variant="name" name="林 晓雯" />
      <Avatar variant="name" name="김 민수" />
      <Avatar variant="name" name="Emma Clark" />
      <Avatar variant="name" name="アレクサンドラ" />
    </div>
  );
}`,key:`avatar.code.names`},needs:{parts:[],packages:[]},title:e.names,note:e.namesNote,of:b}),(0,u.jsx)(l,{id:`tones`,code:{ja:`import { Avatar } from "./ui/avatar";

export function Tones() {
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--space-5)" }}>
      <Avatar variant="name" tone="neutral" name="中村 葵" />
      <Avatar variant="name" tone="accent" name="中村 葵" />
      <Avatar variant="name" tone="success" name="中村 葵" />
      <Avatar variant="name" tone="warning" name="中村 葵" />
      <Avatar variant="name" tone="danger" name="中村 葵" />
      <Avatar variant="name" tone="ai" name="中村 葵" />
    </div>
  );
}`,zh:`import { Avatar } from "./ui/avatar";

export function Tones() {
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--space-5)" }}>
      <Avatar variant="name" tone="neutral" name="王思远" />
      <Avatar variant="name" tone="accent" name="王思远" />
      <Avatar variant="name" tone="success" name="王思远" />
      <Avatar variant="name" tone="warning" name="王思远" />
      <Avatar variant="name" tone="danger" name="王思远" />
      <Avatar variant="name" tone="ai" name="王思远" />
    </div>
  );
}`,en:`import { Avatar } from "./ui/avatar";

export function Tones() {
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--space-5)" }}>
      <Avatar variant="name" tone="neutral" name="Ines Duarte" />
      <Avatar variant="name" tone="accent" name="Ines Duarte" />
      <Avatar variant="name" tone="success" name="Ines Duarte" />
      <Avatar variant="name" tone="warning" name="Ines Duarte" />
      <Avatar variant="name" tone="danger" name="Ines Duarte" />
      <Avatar variant="name" tone="ai" name="Ines Duarte" />
    </div>
  );
}`,key:`avatar.code.tones`},needs:{parts:[],packages:[]},title:e.tones,of:x}),(0,u.jsx)(l,{id:`sizes`,code:{ja:`import { Avatar } from "./ui/avatar";

export function Sizes() {
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--space-5)" }}>
      <Avatar size="large" name="佐藤 美咲" face="strawberry" />
      <Avatar size="regular" name="佐藤 美咲" face="strawberry" />
      <Avatar size="small" name="佐藤 美咲" face="strawberry" />
      <Avatar size="compact" name="佐藤 美咲" face="strawberry" />
      <Avatar size="tiny" name="佐藤 美咲" face="strawberry" />
    </div>
  );
}`,zh:`import { Avatar } from "./ui/avatar";

export function Sizes() {
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--space-5)" }}>
      <Avatar size="large" name="林晓雯" face="strawberry" />
      <Avatar size="regular" name="林晓雯" face="strawberry" />
      <Avatar size="small" name="林晓雯" face="strawberry" />
      <Avatar size="compact" name="林晓雯" face="strawberry" />
      <Avatar size="tiny" name="林晓雯" face="strawberry" />
    </div>
  );
}`,en:`import { Avatar } from "./ui/avatar";

export function Sizes() {
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--space-5)" }}>
      <Avatar size="large" name="Maya Reed" face="strawberry" />
      <Avatar size="regular" name="Maya Reed" face="strawberry" />
      <Avatar size="small" name="Maya Reed" face="strawberry" />
      <Avatar size="compact" name="Maya Reed" face="strawberry" />
      <Avatar size="tiny" name="Maya Reed" face="strawberry" />
    </div>
  );
}`,key:`avatar.code.sizes`},needs:{parts:[],packages:[]},title:e.sizes,note:e.sizesNote,of:S}),(0,u.jsx)(l,{id:`meeting-guests`,code:{ja:`import { Avatar, AvatarGroup } from "./ui/avatar";

const portrait = \`data:image/svg+xml,\${encodeURIComponent(
  '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48"><defs><linearGradient id="g" x2="0" y2="1"><stop stop-color="tan"/><stop offset="1" stop-color="sienna"/></linearGradient></defs><rect width="48" height="48" fill="url(#g)"/><circle cx="24" cy="19" r="8" fill="linen"/><path d="M8 48a16 16 0 0 1 32 0" fill="linen"/></svg>',
)}\`;

export function MeetingGuests() {
  return (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        width: 360,
      }}
    >
      <span className="ui-ink-box">
        <strong>月次レビュー</strong>
        <span
          style={{
            color: "var(--color-text-3)",
            fontSize: "var(--text-label)",
            lineHeight: "var(--leading-label)",
          }}
        >
          参加者 6名
        </span>
      </span>
      <AvatarGroup aria-label="参加者">
        <Avatar size="compact" name="佐藤 美咲" face="strawberry" />
        <Avatar size="compact" name="高橋 健" src={portrait} />
        <Avatar size="compact" name="中村 葵" face="yuzu" />
        <Avatar size="compact" aria-label="ほか3名" role="img">
          +3
        </Avatar>
      </AvatarGroup>
    </div>
  );
}`,zh:`import { Avatar, AvatarGroup } from "./ui/avatar";

const portrait = \`data:image/svg+xml,\${encodeURIComponent(
  '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48"><defs><linearGradient id="g" x2="0" y2="1"><stop stop-color="tan"/><stop offset="1" stop-color="sienna"/></linearGradient></defs><rect width="48" height="48" fill="url(#g)"/><circle cx="24" cy="19" r="8" fill="linen"/><path d="M8 48a16 16 0 0 1 32 0" fill="linen"/></svg>',
)}\`;

export function MeetingGuests() {
  return (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        width: 360,
      }}
    >
      <span className="ui-ink-box">
        <strong>月度回顾</strong>
        <span
          style={{
            color: "var(--color-text-3)",
            fontSize: "var(--text-label)",
            lineHeight: "var(--leading-label)",
          }}
        >
          6 人参加
        </span>
      </span>
      <AvatarGroup aria-label="参会人">
        <Avatar size="compact" name="林晓雯" face="strawberry" />
        <Avatar size="compact" name="陈宇" src={portrait} />
        <Avatar size="compact" name="王思远" face="yuzu" />
        <Avatar size="compact" aria-label="另外 3 人" role="img">
          +3
        </Avatar>
      </AvatarGroup>
    </div>
  );
}`,en:`import { Avatar, AvatarGroup } from "./ui/avatar";

const portrait = \`data:image/svg+xml,\${encodeURIComponent(
  '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48"><defs><linearGradient id="g" x2="0" y2="1"><stop stop-color="tan"/><stop offset="1" stop-color="sienna"/></linearGradient></defs><rect width="48" height="48" fill="url(#g)"/><circle cx="24" cy="19" r="8" fill="linen"/><path d="M8 48a16 16 0 0 1 32 0" fill="linen"/></svg>',
)}\`;

export function MeetingGuests() {
  return (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        width: 360,
      }}
    >
      <span className="ui-ink-box">
        <strong>Monthly review</strong>
        <span
          style={{
            color: "var(--color-text-3)",
            fontSize: "var(--text-label)",
            lineHeight: "var(--leading-label)",
          }}
        >
          6 attendees
        </span>
      </span>
      <AvatarGroup aria-label="Attendees">
        <Avatar size="compact" name="Maya Reed" face="strawberry" />
        <Avatar size="compact" name="Owen Clarke" src={portrait} />
        <Avatar size="compact" name="Ines Duarte" face="yuzu" />
        <Avatar size="compact" aria-label="3 more" role="img">
          +3
        </Avatar>
      </AvatarGroup>
    </div>
  );
}`,key:`avatar.code.meeting-guests`},needs:{parts:[],packages:[]},title:e.scene,note:e.sceneNote,of:C})]})}export{w as default,d as meta,f as texts};