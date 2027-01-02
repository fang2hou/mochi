var e={texts:{basic:`Exemple de base`,faces:`Avatars par défaut`,facesNote:`Affichés en l’absence de photo. L’identifiant ou le nom détermine l’avatar, toujours le même pour une personne.`,choose:`Choisir ou remplacer`,byId:`Selon l’identifiant`,chosen:`Choisi`,own:`Personnalisé`,failed:`Échec du chargement`,tonesNote:`Si la photo ne se charge pas, l’avatar par défaut s’affiche.`,names:`Noms`,namesNote:`Utilisez variant="name" lorsque le nom doit être lisible et n’apparaît pas à proximité.`,image:`Photo`,tones:`Teintes`,sizes:`Tailles`,sizesNote:`Les tailles 48, 36, 32, 28 et 24 px reprennent le rayon d’angle des boutons de même hauteur.`,scene:`Groupe d’avatars`,sceneNote:``,review:`Bilan mensuel`,six:`6 participants`,guests:`Participants`,others:`3 autres`,sato:`Clara Moreau`,takahashi:`Lucas Bernard`,nakamura:`Inès Laurent`,watanabe:`Julien Petit`},code:{basic:`import { Avatar } from "./ui/avatar";

export function Basic() {
  return <Avatar name="Clara Moreau" face="strawberry" />;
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
          <Avatar size="large" name="Clara Moreau" identity="maya" />
          Selon l’identifiant
        </span>
        <span style={column}>
          <Avatar size="large" name="Lucas Bernard" face="matcha" />
          Choisi
        </span>
        <span style={column}>
          <Avatar size="large" name="Inès Laurent" face="cookie" />
          Personnalisé
        </span>
      </div>
    </AvatarFacesProvider>
  );
}`,"with-image":`import { Avatar } from "./ui/avatar";

const portrait = \`data:image/svg+xml,\${encodeURIComponent(
  '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48"><defs><linearGradient id="g" x2="0" y2="1"><stop stop-color="tan"/><stop offset="1" stop-color="sienna"/></linearGradient></defs><rect width="48" height="48" fill="url(#g)"/><circle cx="24" cy="19" r="8" fill="linen"/><path d="M8 48a16 16 0 0 1 32 0" fill="linen"/></svg>',
)}\`;

export function WithImage() {
  return <Avatar name="Lucas Bernard" src={portrait} />;
}`,"image-fails":`import { Avatar } from "./ui/avatar";

export function ImageFails() {
  return (
    <Avatar
      name="Julien Petit"
      face="mugwort"
      src="data:image/png;base64,AAAA"
    />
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
      <Avatar variant="name" tone="neutral" name="Inès Laurent" />
      <Avatar variant="name" tone="accent" name="Inès Laurent" />
      <Avatar variant="name" tone="success" name="Inès Laurent" />
      <Avatar variant="name" tone="warning" name="Inès Laurent" />
      <Avatar variant="name" tone="danger" name="Inès Laurent" />
      <Avatar variant="name" tone="ai" name="Inès Laurent" />
    </div>
  );
}`,sizes:`import { Avatar } from "./ui/avatar";

export function Sizes() {
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--space-5)" }}>
      <Avatar size="large" name="Clara Moreau" face="strawberry" />
      <Avatar size="regular" name="Clara Moreau" face="strawberry" />
      <Avatar size="small" name="Clara Moreau" face="strawberry" />
      <Avatar size="compact" name="Clara Moreau" face="strawberry" />
      <Avatar size="tiny" name="Clara Moreau" face="strawberry" />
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
        <strong>Bilan mensuel</strong>
        <span
          style={{
            color: "var(--color-text-3)",
            fontSize: "var(--text-label)",
            lineHeight: "var(--leading-label)",
          }}
        >
          6 participants
        </span>
      </span>
      <AvatarGroup aria-label="Participants">
        <Avatar size="compact" name="Clara Moreau" face="strawberry" />
        <Avatar size="compact" name="Lucas Bernard" src={portrait} />
        <Avatar size="compact" name="Inès Laurent" face="yuzu" />
        <Avatar size="compact" aria-label="3 autres" role="img">
          +3
        </Avatar>
      </AvatarGroup>
    </div>
  );
}`}};export{e as default};