var e={texts:{basic:`基本用法`,faces:`所有圖案`,facesNote:`沒有照片時顯示這些圖案。圖案由 ID 或姓名決定，同一個人始終不變。`,choose:`指定與替換圖案`,byId:`由 ID 決定`,chosen:`指定圖案`,own:`自訂圖案`,failed:`圖片載入失敗`,tonesNote:`圖片載入失敗時，會自動顯示圖案。`,names:`顯示姓名`,namesNote:`旁邊沒有姓名、又需要認出是誰時，請使用 variant="name"。`,image:`照片頭像`,tones:`色調`,sizes:`尺寸`,sizesNote:`提供 48、36、32、28 與 24 px 五種尺寸，圓角半徑與同高度的按鈕一致。`,scene:`頭像群組`,sceneNote:``,review:`每月營運檢討`,six:`6 位出席者`,guests:`出席者`,others:`另外 3 位`,sato:`許雅筑`,takahashi:`陳冠宇`,nakamura:`黃詩涵`,watanabe:`張哲維`},code:{basic:`import { Avatar } from "./ui/avatar";

export function Basic() {
  return <Avatar name="許雅筑" face="strawberry" />;
}`,faces:`import { Avatar } from "./ui/avatar";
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
}`,choose:`import { Avatar, AvatarFacesProvider } from "./ui/avatar";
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
          <Avatar size="large" name="許雅筑" identity="maya" />由 ID 決定
        </span>
        <span style={column}>
          <Avatar size="large" name="陳冠宇" face="matcha" />
          指定圖案
        </span>
        <span style={column}>
          <Avatar size="large" name="黃詩涵" face="cookie" />
          自訂圖案
        </span>
      </div>
    </AvatarFacesProvider>
  );
}`,"with-image":`import { Avatar } from "./ui/avatar";

const portrait = \`data:image/svg+xml,\${encodeURIComponent(
  '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48"><defs><linearGradient id="g" x2="0" y2="1"><stop stop-color="tan"/><stop offset="1" stop-color="sienna"/></linearGradient></defs><rect width="48" height="48" fill="url(#g)"/><circle cx="24" cy="19" r="8" fill="linen"/><path d="M8 48a16 16 0 0 1 32 0" fill="linen"/></svg>',
)}\`;

export function WithImage() {
  return <Avatar name="陳冠宇" src={portrait} />;
}`,"image-fails":`import { Avatar } from "./ui/avatar";

export function ImageFails() {
  return (
    <Avatar name="張哲維" face="mugwort" src="data:image/png;base64,AAAA" />
  );
}`,names:`import { Avatar } from "./ui/avatar";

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
}`,tones:`import { Avatar } from "./ui/avatar";

export function Tones() {
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--space-5)" }}>
      <Avatar variant="name" tone="neutral" name="黃詩涵" />
      <Avatar variant="name" tone="accent" name="黃詩涵" />
      <Avatar variant="name" tone="success" name="黃詩涵" />
      <Avatar variant="name" tone="warning" name="黃詩涵" />
      <Avatar variant="name" tone="danger" name="黃詩涵" />
      <Avatar variant="name" tone="ai" name="黃詩涵" />
    </div>
  );
}`,sizes:`import { Avatar } from "./ui/avatar";

export function Sizes() {
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--space-5)" }}>
      <Avatar size="large" name="許雅筑" face="strawberry" />
      <Avatar size="regular" name="許雅筑" face="strawberry" />
      <Avatar size="small" name="許雅筑" face="strawberry" />
      <Avatar size="compact" name="許雅筑" face="strawberry" />
      <Avatar size="tiny" name="許雅筑" face="strawberry" />
    </div>
  );
}`,"meeting-guests":`import { Avatar, AvatarGroup } from "./ui/avatar";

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
        <strong>每月營運檢討</strong>
        <span
          style={{
            color: "var(--color-text-3)",
            fontSize: "var(--text-label)",
            lineHeight: "var(--leading-label)",
          }}
        >
          6 位出席者
        </span>
      </span>
      <AvatarGroup aria-label="出席者">
        <Avatar size="compact" name="許雅筑" face="strawberry" />
        <Avatar size="compact" name="陳冠宇" src={portrait} />
        <Avatar size="compact" name="黃詩涵" face="yuzu" />
        <Avatar size="compact" aria-label="另外 3 位" role="img">
          +3
        </Avatar>
      </AvatarGroup>
    </div>
  );
}`}};export{e as default};