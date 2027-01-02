var e={texts:{basic:`기본`,faces:`기본 아바타`,facesNote:`사진이 없을 때 표시됩니다. ID나 이름으로 정해지므로 같은 사람에게는 항상 같은 아바타가 표시됩니다.`,choose:`선택 및 교체`,byId:`ID로 결정`,chosen:`직접 선택`,own:`직접 만든 그림`,failed:`이미지 불러오기 실패`,tonesNote:`사진을 불러오지 못하면 기본 아바타를 표시합니다.`,names:`이름 표시`,namesNote:`주변에 이름이 없고 이름을 읽을 수 있어야 할 때는 variant="name"을 사용하세요.`,image:`이미지`,tones:`톤`,sizes:`크기`,sizesNote:`48px, 36px, 32px, 28px, 24px 다섯 가지 크기를 제공하며 같은 높이의 버튼과 모서리 둥글기가 같습니다.`,scene:`아바타 그룹`,sceneNote:``,review:`월간 리뷰`,six:`참석자 6명`,guests:`참석자`,others:`외 3명`,sato:`김서연`,takahashi:`박지훈`,nakamura:`이수빈`,watanabe:`정우진`},code:{basic:`import { Avatar } from "./ui/avatar";

export function Basic() {
  return <Avatar name="김서연" face="strawberry" />;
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
          <Avatar size="large" name="김서연" identity="maya" />
          ID로 결정
        </span>
        <span style={column}>
          <Avatar size="large" name="박지훈" face="matcha" />
          직접 선택
        </span>
        <span style={column}>
          <Avatar size="large" name="이수빈" face="cookie" />
          직접 만든 그림
        </span>
      </div>
    </AvatarFacesProvider>
  );
}`,"with-image":`import { Avatar } from "./ui/avatar";

const portrait = \`data:image/svg+xml,\${encodeURIComponent(
  '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48"><defs><linearGradient id="g" x2="0" y2="1"><stop stop-color="tan"/><stop offset="1" stop-color="sienna"/></linearGradient></defs><rect width="48" height="48" fill="url(#g)"/><circle cx="24" cy="19" r="8" fill="linen"/><path d="M8 48a16 16 0 0 1 32 0" fill="linen"/></svg>',
)}\`;

export function WithImage() {
  return <Avatar name="박지훈" src={portrait} />;
}`,"image-fails":`import { Avatar } from "./ui/avatar";

export function ImageFails() {
  return (
    <Avatar name="정우진" face="mugwort" src="data:image/png;base64,AAAA" />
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
      <Avatar variant="name" tone="neutral" name="이수빈" />
      <Avatar variant="name" tone="accent" name="이수빈" />
      <Avatar variant="name" tone="success" name="이수빈" />
      <Avatar variant="name" tone="warning" name="이수빈" />
      <Avatar variant="name" tone="danger" name="이수빈" />
      <Avatar variant="name" tone="ai" name="이수빈" />
    </div>
  );
}`,sizes:`import { Avatar } from "./ui/avatar";

export function Sizes() {
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--space-5)" }}>
      <Avatar size="large" name="김서연" face="strawberry" />
      <Avatar size="regular" name="김서연" face="strawberry" />
      <Avatar size="small" name="김서연" face="strawberry" />
      <Avatar size="compact" name="김서연" face="strawberry" />
      <Avatar size="tiny" name="김서연" face="strawberry" />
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
        <strong>월간 리뷰</strong>
        <span
          style={{
            color: "var(--color-text-3)",
            fontSize: "var(--text-label)",
            lineHeight: "var(--leading-label)",
          }}
        >
          참석자 6명
        </span>
      </span>
      <AvatarGroup aria-label="참석자">
        <Avatar size="compact" name="김서연" face="strawberry" />
        <Avatar size="compact" name="박지훈" src={portrait} />
        <Avatar size="compact" name="이수빈" face="yuzu" />
        <Avatar size="compact" aria-label="외 3명" role="img">
          +3
        </Avatar>
      </AvatarGroup>
    </div>
  );
}`}};export{e as default};