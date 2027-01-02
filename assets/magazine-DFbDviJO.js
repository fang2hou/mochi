var e={texts:{exampleIndex:`Une avec rubriques`,exampleStates:`Chargement, vide, échec`,name:`Petites rues`,topics:`Rubriques`,city:`Ville`,kitchen:`Cuisine`,craft:`Artisanat`,minutes:e=>`${e} min de lecture`,back:`Tous les articles`,showMore:`Plus d’articles`,subscribe:`S’abonner`,subscribed:`Abonné`,letterTitle:`Un récit chaque dimanche`,letterText:`Gratuit, et vous pouvez partir à tout moment.`,email:`Adresse e-mail`,emailHint:`name@example.com`,emailWrong:`Saisissez une adresse comme name@example.com.`,nightTitle:`La ville qui a baissé la lumière`,nightLead:`Un petit port a tamisé ses réverbères le temps d’un hiver. Personne ne regrette les anciens.`,nightBy:`Claire Vasseur`,nightBy2:`Bastien Morel`,breadTitle:`Le mardi, c’est jour de pain`,breadLead:`Un seul four, quarante familles et une liste sur la porte.`,breadBy:`Jeanne Delmas`,ferryTitle:`Le bac de 6 h 10`,ferryLead:`Les douze mêmes passagers traversent la baie ensemble chaque matin depuis neuf ans.`,ferryBy:`Bastien Morel`,chairTitle:`Une chaise à trois pieds`,chairLead:`Façonner le quatrième prend un week-end et change votre regard sur les chaises.`,chairBy:`Luc Perrot`,tomatoTitle:`Des tomates au quatrième`,tomatoLead:`Il suffit d’un seau, d’un mur plein sud et d’un voisin qui arrose en août.`,tomatoBy:`Jeanne Delmas`,yarnTitle:`Repriser un pull qu’on aime`,yarnLead:`Choisissez une laine qui se voit. Une belle réparation n’a rien à cacher.`,yarnBy:`Claire Vasseur`,libraryTitle:`La bibliothèque ferme à 22 h`,libraryLead:`Ce qui se passe dans la salle de lecture une fois les étudiants rentrés chez eux.`,libraryBy:`Luc Perrot`,kettleTitle:`La bouilloire de ma grand-mère`,kettleLead:`Elle siffle faux, et trois cuisines ont refusé de s’en séparer.`,kettleBy:`Jeanne Delmas`,bridgeTitle:`Un pont rien que pour les vélos`,bridgeLead:`Il fait gagner quatre minutes sur la route, mais tout le monde s’arrête au milieu.`,bridgeBy:`Bastien Morel`,knifeTitle:`Affûter avant de racheter`,knifeLead:`Dix minutes au calme avec une pierre, un linge humide et un couteau émoussé.`,knifeBy:`Luc Perrot`,state:`État`,stateLoading:`Chargement`,stateEmpty:`Vide`,stateFailed:`Échec`,emptyTitle:`Aucun article d’artisanat`,emptyText:`Le premier paraîtra dimanche.`,showAll:`Tout afficher`,failedTitle:`Impossible de charger les articles`,failedText:`Vérifiez votre connexion et réessayez.`,tryAgain:`Réessayer`},code:{"front-page":`import { ArrowLeft, Check, Mail } from "lucide-react";
import { type ReactNode, useState } from "react";
import { Avatar, AvatarGroup } from "./ui/avatar";
import { Button } from "./ui/button";
import { Card, CardLink, CardMedia, CardTitle } from "./ui/card";
import { ContentTransition } from "./ui/content-transition";
import {
  Dialog,
  DialogBody,
  DialogCloseButton,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "./ui/dialog";
import { FeedbackButton, useFeedback } from "./ui/feedback";
import { Field, FieldLabel, FieldMessage } from "./ui/field";
import { Icon } from "./ui/icon";
import { Input } from "./ui/input";
import { InlineMeta } from "./ui/metadata";
import { Page } from "./ui/page";
import { ScrollArea } from "./ui/scroll-area";
import { Toggle, ToggleGroup } from "./ui/toggle";
import { useNarrow } from "./ui/use-narrow";

function Picture({ children }: { readonly children: ReactNode }) {
  return (
    <svg viewBox="0 0 320 180" preserveAspectRatio="xMidYMid slice" aria-hidden>
      {children}
    </svg>
  );
}

const night = (
  <Picture>
    <path fill="#2c3b52" d="M0 0h320v180H0Z" />
    <path
      fill="none"
      stroke="#f3e3bd"
      strokeWidth="3"
      strokeLinecap="round"
      d="M34 28h0M70 48h0M104 20h0M138 42h0M172 18h0M250 30h0M284 52h0M300 18h0M22 70h0M122 66h0M268 74h0"
    />
    <path fill="#f0c664" opacity="0.26" d="M172 76h36l44 104H128Z" />
    <path
      fill="#1c2738"
      d="M0 180v-62h20V96l24-18 24 18v22h22v-16h36v78ZM246 180v-72l24-18 24 18v14h26v58Z"
    />
    <path
      fill="#f3c969"
      d="M36 104h7v10h-7ZM47 104h7v10h-7ZM102 114h8v11h-8ZM264 114h7v10h-7ZM276 114h7v10h-7Z"
    />
    <path
      fill="none"
      stroke="#121a26"
      strokeWidth="5"
      strokeLinecap="round"
      d="M218 178V72q0-14-14-14h-14"
    />
    <path fill="#f6dc93" d="M180 60h20l8 16h-36Z" />
    <path fill="#121a26" d="M0 172h320v8H0Z" />
  </Picture>
);

const bread = (
  <Picture>
    <path fill="#e2a177" d="M0 0h320v180H0Z" />
    <path fill="#b9683f" d="M0 126h320v54H0Z" />
    <path
      fill="#f3d6a4"
      d="M82 142c-16 0-26-12-26-30 0-36 46-58 104-58s104 22 104 58c0 18-10 30-26 30Z"
    />
    <path
      fill="none"
      stroke="#c98650"
      strokeWidth="8"
      strokeLinecap="round"
      d="M106 80c11 8 16 19 16 32M150 70c11 10 16 24 16 40M196 74c11 9 16 21 16 35"
    />
  </Picture>
);

const ferry = (
  <Picture>
    <path fill="#c9dedb" d="M0 0h320v180H0Z" />
    <circle cx="238" cy="70" r="26" fill="#f8e5b0" />
    <path fill="#3d7a83" d="M0 124h320v56H0Z" />
    <path fill="#f8f4ea" d="M112 92h72v20h-72ZM128 76h34v16h-34Z" />
    <path fill="#d86a4b" d="M140 56h14v20h-14Z" />
    <path fill="#27474e" d="M84 110h136l-18 30H102Z" />
    <path
      fill="#27474e"
      d="M120 98h9v8h-9ZM136 98h9v8h-9ZM152 98h9v8h-9ZM168 98h9v8h-9Z"
    />
    <path
      fill="none"
      stroke="#8fbabd"
      strokeWidth="4"
      strokeLinecap="round"
      d="M28 150h34M74 164h46M182 158h40M246 146h42M270 166h26"
    />
  </Picture>
);

const chair = (
  <Picture>
    <path fill="#b4c2aa" d="M0 0h320v180H0Z" />
    <path fill="#93a58a" d="M0 152h320v28H0Z" />
    <g fill="none" strokeLinecap="round" strokeWidth="9">
      <path stroke="#5a4130" d="M128 26v132M186 106v52M188 26v66M128 32h60" />
      <path stroke="#5a4130" d="M128 54h60M116 160v-54" />
      <path stroke="#f0cf96" d="M206 160v-54" />
    </g>
    <path fill="#7a5a42" d="M112 92h84l18 18H104Z" />
  </Picture>
);

const tomatoes = (
  <Picture>
    <path fill="#f2e6cb" d="M0 0h320v180H0Z" />
    <path
      fill="none"
      stroke="#d5c29b"
      strokeWidth="6"
      d="M0 108h320M40 108v72M100 108v72M220 108v72M280 108v72"
    />
    <path fill="#c4683f" d="M122 128h76l-10 52h-56Z" />
    <path
      fill="none"
      stroke="#56743f"
      strokeWidth="5"
      strokeLinecap="round"
      d="M160 130V26M160 96c-18 0-30-8-36-20M160 78c18 0 30-8 36-22M160 52c-12 0-20-6-24-14"
    />
    <path
      fill="#7b9a58"
      d="M124 78c-12 0-20-8-20-18 12 0 20 8 20 18ZM196 56c0-12 8-20 20-20 0 12-8 20-20 20ZM160 30c-8-8-8-18 0-26 8 8 8 18 0 26Z"
    />
    <g fill="#d5492f">
      <circle cx="134" cy="102" r="13" />
      <circle cx="188" cy="86" r="14" />
      <circle cx="136" cy="54" r="10" />
    </g>
  </Picture>
);

const yarn = (
  <Picture>
    <path fill="#d9cfe0" d="M0 0h320v180H0Z" />
    <path
      fill="none"
      stroke="#8a6a45"
      strokeWidth="6"
      strokeLinecap="round"
      d="M92 28 214 148M226 30 112 150"
    />
    <circle cx="160" cy="92" r="52" fill="#c9583d" />
    <path
      fill="none"
      stroke="#e58b6c"
      strokeWidth="5"
      strokeLinecap="round"
      d="M116 76c26-24 60-28 88-12M112 96c30-26 68-30 98-8M120 116c24-22 58-26 86-8M136 134c16-12 38-14 56-4"
    />
    <path
      fill="none"
      stroke="#c9583d"
      strokeWidth="5"
      strokeLinecap="round"
      d="M196 130c28 26 56 26 78 6s34-8 40 4"
    />
  </Picture>
);

const library = (
  <Picture>
    <path fill="#efe0c0" d="M0 0h320v180H0Z" />
    <path fill="#8b5e3f" d="M0 82h320v10H0ZM0 170h320v10H0Z" />
    <path
      fill="#35506b"
      d="M24 18h16v64H24ZM98 26h18v56H98ZM196 14h14v68h-14ZM60 106h18v64H60ZM230 112h16v58h-16Z"
    />
    <path
      fill="#c9583d"
      d="M42 28h12v54H42ZM150 20h20v62h-20ZM250 24h16v58h-16ZM104 102h14v68h-14ZM168 116h20v54h-20Z"
    />
    <path
      fill="#7b9a58"
      d="M56 22h18v60H56ZM212 28h16v54h-16ZM24 114h16v56H24ZM190 104h14v66h-14ZM270 110h20v60h-20Z"
    />
    <path
      fill="#e3a94b"
      d="M118 34h12v48h-12ZM172 28h12v54h-12ZM80 118h12v52H80ZM138 108h16v62h-16Z"
    />
  </Picture>
);

const kettle = (
  <Picture>
    <path fill="#7ea3a7" d="M0 0h320v180H0Z" />
    <path fill="#5c8388" d="M0 146h320v34H0Z" />
    <path
      fill="none"
      stroke="#3b2c22"
      strokeWidth="9"
      strokeLinecap="round"
      d="M122 72c0-56 76-56 76 0"
    />
    <path
      fill="#f4ead6"
      d="M104 152c-10-52 10-84 56-84s66 32 56 84ZM206 96l40-22 8 12-38 40Z"
    />
    <path fill="#d86a4b" d="M150 58h20v12h-20ZM102 128h116v10H102Z" />
  </Picture>
);

const bridge = (
  <Picture>
    <path fill="#f4dba6" d="M0 0h320v180H0Z" />
    <path fill="#8db4b7" d="M0 138h320v42H0Z" />
    <path
      fill="none"
      stroke="#4a5b69"
      strokeWidth="9"
      d="M0 126c80-40 240-40 320 0"
    />
    <path
      fill="none"
      stroke="#4a5b69"
      strokeWidth="5"
      d="M60 104v60M160 96v68M260 104v60"
    />
    <g fill="none" stroke="#c9583d" strokeWidth="5" strokeLinecap="round">
      <circle cx="134" cy="74" r="17" />
      <circle cx="188" cy="74" r="17" />
      <path d="m134 74 14-28h30l10 28M148 46l16 28 14-28M134 74h30M142 40h12M178 46l-3-10h10" />
    </g>
  </Picture>
);

const knife = (
  <Picture>
    <path fill="#66786c" d="M0 0h320v180H0Z" />
    <path fill="#c5bba6" d="M70 108h180v34H70Z" />
    <path fill="#a89d86" d="M70 130h180v12H70Z" />
    <path fill="#eef0ea" d="M58 84h138v22c-60 0-112-4-138-22Z" />
    <path fill="#3d2c21" d="M196 80h66c8 0 12 5 12 11s-4 11-12 11h-66Z" />
  </Picture>
);

type Topic = "city" | "kitchen" | "craft";

interface FaceProps {
  readonly ground: string;
  readonly skin: string;
  readonly hair: string;
  readonly shirt: string;
  // The hair behind the head, and what of it falls over the forehead.
  readonly behind?: string;
  readonly over: string;
}

function Face({ ground, skin, hair, shirt, behind, over }: FaceProps) {
  return (
    <svg
      viewBox="0 0 32 32"
      aria-hidden
      style={{ width: "100%", height: "100%" }}
    >
      <path fill={ground} d="M0 0h32v32H0Z" />
      {behind !== undefined && <path fill={hair} d={behind} />}
      <path fill={shirt} d="M4 32c0-6 5-9 12-9s12 3 12 9Z" />
      <path fill={skin} d="M13 18h6v5a3 3 0 0 1-6 0Z" />
      <circle cx="16" cy="14.5" r="6.5" fill={skin} />
      <path fill={hair} d={over} />
    </svg>
  );
}

const nora = (
  <Face
    ground="#d9e4dc"
    skin="#efc9a4"
    hair="#7a4a2b"
    shirt="#3d7a83"
    behind="M8 15c0-6 3-9.5 8-9.5s8 3.5 8 9.5v9H8Z"
    over="M9 14.5C8.5 9 12 6.5 16 6.5s7.5 2.5 7 8c-1.5-1-2.5-2.5-3-4-2 1.5-6 2-8 1.5-.5 1-1.5 2-3 2.5Z"
  />
);

const samuel = (
  <Face
    ground="#f1ddb4"
    skin="#8d5a3c"
    hair="#2b211d"
    shirt="#c9583d"
    over="M9.2 13C9 8.5 12 6.5 16 6.5s7 2 6.8 6.5c-1.5-2.5-3-3.5-6.8-3.5S10.7 10.5 9.2 13Z"
  />
);

const iris = (
  <Face
    ground="#e8d5dd"
    skin="#e3b38a"
    hair="#2f2a33"
    shirt="#e3a94b"
    behind="M16 1.5a3.5 3.5 0 1 1 0 7 3.5 3.5 0 0 1 0-7Z"
    over="M9 14.5C8.5 9 12 6.5 16 6.5s7.5 2.5 7 8c-1.5-1-2.5-2.5-3-4-2 1.5-6 2-8 1.5-.5 1-1.5 2-3 2.5Z"
  />
);

const tom = (
  <Face
    ground="#d3dfe8"
    skin="#f0cfae"
    hair="#c98a4b"
    shirt="#4a5b69"
    over="M8.5 14a3.5 3.5 0 0 1 .5-5.5A4 4 0 0 1 14 5.5a4 4 0 0 1 5 .2 4 4 0 0 1 4.2 3.3A3.5 3.5 0 0 1 23.5 14c-1-1.5-1.5-2.5-3.5-3-2.5.8-5.5.8-8 0-2 .5-2.5 1.5-3.5 3Z"
  />
);

interface Writer {
  readonly name: string;
  readonly face: ReactNode;
}

interface Story {
  readonly id: string;
  readonly topic: Topic;
  readonly topicName: string;
  readonly picture: ReactNode;
  readonly title: string;
  readonly lead: string;
  readonly by: readonly Writer[];
  readonly length: number;
}

function useStories(): readonly Story[] {
  const city = { topic: "city", topicName: "Ville" } as const;
  const kitchen = { topic: "kitchen", topicName: "Cuisine" } as const;
  const craft = { topic: "craft", topicName: "Artisanat" } as const;
  return [
    {
      id: "night",
      ...city,
      picture: night,
      title: "La ville qui a baissé la lumière",
      lead: "Un petit port a tamisé ses réverbères le temps d’un hiver. Personne ne regrette les anciens.",
      by: [
        { name: "Claire Vasseur", face: nora },
        { name: "Bastien Morel", face: samuel },
      ],
      length: 5,
    },
    {
      id: "bread",
      ...kitchen,
      picture: bread,
      title: "Le mardi, c’est jour de pain",
      lead: "Un seul four, quarante familles et une liste sur la porte.",
      by: [{ name: "Jeanne Delmas", face: iris }],
      length: 7,
    },
    {
      id: "ferry",
      ...city,
      picture: ferry,
      title: "Le bac de 6 h 10",
      lead: "Les douze mêmes passagers traversent la baie ensemble chaque matin depuis neuf ans.",
      by: [{ name: "Bastien Morel", face: samuel }],
      length: 9,
    },
    {
      id: "chair",
      ...craft,
      picture: chair,
      title: "Une chaise à trois pieds",
      lead: "Façonner le quatrième prend un week-end et change votre regard sur les chaises.",
      by: [{ name: "Luc Perrot", face: tom }],
      length: 4,
    },
    {
      id: "tomatoes",
      ...kitchen,
      picture: tomatoes,
      title: "Des tomates au quatrième",
      lead: "Il suffit d’un seau, d’un mur plein sud et d’un voisin qui arrose en août.",
      by: [{ name: "Jeanne Delmas", face: iris }],
      length: 3,
    },
    {
      id: "yarn",
      ...craft,
      picture: yarn,
      title: "Repriser un pull qu’on aime",
      lead: "Choisissez une laine qui se voit. Une belle réparation n’a rien à cacher.",
      by: [{ name: "Claire Vasseur", face: nora }],
      length: 6,
    },
    {
      id: "library",
      ...city,
      picture: library,
      title: "La bibliothèque ferme à 22 h",
      lead: "Ce qui se passe dans la salle de lecture une fois les étudiants rentrés chez eux.",
      by: [{ name: "Luc Perrot", face: tom }],
      length: 8,
    },
    {
      id: "kettle",
      ...kitchen,
      picture: kettle,
      title: "La bouilloire de ma grand-mère",
      lead: "Elle siffle faux, et trois cuisines ont refusé de s’en séparer.",
      by: [{ name: "Jeanne Delmas", face: iris }],
      length: 3,
    },
    {
      id: "bridge",
      ...city,
      picture: bridge,
      title: "Un pont rien que pour les vélos",
      lead: "Il fait gagner quatre minutes sur la route, mais tout le monde s’arrête au milieu.",
      by: [{ name: "Bastien Morel", face: samuel }],
      length: 5,
    },
    {
      id: "knife",
      ...craft,
      picture: knife,
      title: "Affûter avant de racheter",
      lead: "Dix minutes au calme avec une pierre, un linge humide et un couteau émoussé.",
      by: [{ name: "Luc Perrot", face: tom }],
      length: 4,
    },
  ];
}

const column = {
  display: "flex",
  flexDirection: "column",
  gap: "var(--space-8)",
} as const;

const largeTitle = {
  margin: 0,
  color: "var(--color-text-strong)",
  fontSize: "var(--text-figure)",
  lineHeight: "var(--leading-figure)",
} as const;

const leadText = {
  margin: 0,
  fontSize: "var(--text-lead)",
  lineHeight: "var(--leading-heading)",
} as const;

function Authors({ story }: { readonly story: Story }) {
  return (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        gap: "var(--space-5)",
        fontSize: "var(--text-note)",
        lineHeight: "var(--leading-note)",
      }}
    >
      <AvatarGroup style={{ flex: "none" }}>
        {story.by.map(({ name, face }) => (
          <Avatar key={name} size="small" aria-hidden>
            {face}
          </Avatar>
        ))}
      </AvatarGroup>
      <InlineMeta
        uniform
        items={[
          ...story.by.map(({ name }) => name),
          \`\${story.length} min de lecture\`,
        ]}
      />
    </div>
  );
}

interface StoryCardProps {
  readonly story: Story;
  readonly onOpen: () => void;
}

function LeadingStory({ story, onOpen }: StoryCardProps) {
  const isPhone = useNarrow(600);
  return (
    <Card>
      <CardMedia ratio={isPhone ? 16 / 9 : 2.5}>{story.picture}</CardMedia>
      <h2 style={largeTitle}>
        <CardLink render={<button type="button" />} onClick={onOpen}>
          {story.title}
        </CardLink>
      </h2>
      <p style={leadText}>{story.lead}</p>
      <Authors story={story} />
    </Card>
  );
}

function StoryCard({ story, onOpen }: StoryCardProps) {
  return (
    <Card>
      <CardMedia ratio={16 / 9}>{story.picture}</CardMedia>
      <CardTitle render={<h3 />}>
        <CardLink render={<button type="button" />} onClick={onOpen}>
          {story.title}
        </CardLink>
      </CardTitle>
      <InlineMeta
        uniform
        items={[story.topicName, \`\${story.length} min de lecture\`]}
        style={{
          marginTop: "auto",
          color: "var(--color-text-2)",
          fontSize: "var(--text-note)",
        }}
      />
    </Card>
  );
}

function OpenStory({ story, onBack }: { story: Story; onBack: () => void }) {
  return (
    <article style={{ ...column, maxWidth: 640, margin: "0 auto" }}>
      <Button
        tone="ghost"
        size="small"
        leading={<Icon icon={ArrowLeft} />}
        style={{ alignSelf: "start" }}
        onClick={onBack}
      >
        Tous les articles
      </Button>
      <Card>
        <CardMedia ratio={2}>{story.picture}</CardMedia>
        <h1 style={largeTitle}>{story.title}</h1>
        <p style={leadText}>{story.lead}</p>
        <Authors story={story} />
      </Card>
    </article>
  );
}

function SubscribeDialog({
  open,
  onOpenChange,
  onDone,
}: {
  readonly open: boolean;
  readonly onOpenChange: (open: boolean) => void;
  readonly onDone: () => void;
}) {
  const [email, setEmail] = useState("");
  const [isWrong, setIsWrong] = useState(false);
  const { state, run } = useFeedback();
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent size="small">
        <form
          noValidate
          style={{ display: "contents" }}
          onSubmit={(event) => {
            event.preventDefault();
            const isRight = /^\\S+@\\S+\\.\\S+$/.test(email.trim());
            setIsWrong(!isRight);
            if (!isRight || state !== "idle") return;
            void run(async () => {
              await new Promise((resolve) => {
                window.setTimeout(resolve, 1000);
              });
              window.setTimeout(onDone, 1100);
            });
          }}
        >
          <DialogHeader>
            <DialogTitle>Un récit chaque dimanche</DialogTitle>
            <DialogCloseButton />
          </DialogHeader>
          <DialogBody>
            <Field invalid={isWrong}>
              <FieldLabel>Adresse e-mail</FieldLabel>
              <Input
                type="email"
                autoComplete="email"
                placeholder="name@example.com"
                value={email}
                onChange={(event) => {
                  setEmail(event.target.value);
                  setIsWrong(false);
                }}
              />
              <FieldMessage
                error={
                  isWrong
                    ? "Saisissez une adresse comme name@example.com."
                    : undefined
                }
              >
                Gratuit, et vous pouvez partir à tout moment.
              </FieldMessage>
            </Field>
          </DialogBody>
          <DialogFooter>
            <FeedbackButton type="submit" tone="primary" feedback={state}>
              S’abonner
            </FeedbackButton>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}

export function FrontPage() {
  const stories = useStories();
  const [topic, setTopic] = useState<Topic>();
  const [openId, setOpenId] = useState<string>();
  const [isWhole, setIsWhole] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [isAsking, setIsAsking] = useState(false);
  const [isSubscribed, setIsSubscribed] = useState(false);
  const isPhone = useNarrow(600);

  const open = stories.find(({ id }) => id === openId);
  const [leading, ...others] = stories
    .slice(0, isWhole ? undefined : 7)
    .filter((story) => topic === undefined || story.topic === topic);
  const loadMore = async () => {
    setIsLoading(true);
    await new Promise((resolve) => {
      window.setTimeout(resolve, 1000);
    });
    setIsLoading(false);
    setIsWhole(true);
  };
  return (
    <div style={{ height: 760 }}>
      <Page>
        <header
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            gap: "var(--space-8)",
            padding: "var(--space-8)",
          }}
        >
          <strong
            style={{
              color: "var(--color-text-strong)",
              fontSize: "var(--text-page)",
              lineHeight: "var(--leading-page)",
            }}
          >
            Petites rues
          </strong>
          {isSubscribed ? (
            <Button
              tone="secondary"
              leading={<Icon icon={Check} />}
              onClick={() => setIsSubscribed(false)}
            >
              Abonné
            </Button>
          ) : (
            <Button
              tone="primary"
              leading={<Icon icon={Mail} />}
              onClick={() => setIsAsking(true)}
            >
              S’abonner
            </Button>
          )}
        </header>
        <ScrollArea key={openId} style={{ flex: 1 }}>
          <div
            style={{
              // The scroll bar has its own 16 px at the end.
              padding: "0 0 var(--space-12) var(--space-8)",
            }}
          >
            {open === undefined ? (
              <main style={column}>
                <ToggleGroup
                  label="Rubriques"
                  value={topic === undefined ? [] : [topic]}
                  onValueChange={([next]) => setTopic(next)}
                >
                  <Toggle value="city">Ville</Toggle>
                  <Toggle value="kitchen">Cuisine</Toggle>
                  <Toggle value="craft">Artisanat</Toggle>
                </ToggleGroup>
                <ContentTransition value={topic ?? "all"} animateHeight={false}>
                  <div style={column}>
                    {leading !== undefined && (
                      <LeadingStory
                        story={leading}
                        onOpen={() => setOpenId(leading.id)}
                      />
                    )}
                    <div
                      style={{
                        display: "grid",
                        gridTemplateColumns: \`repeat(\${isPhone ? 1 : 3}, minmax(0, 1fr))\`,
                        gap: "var(--space-8)",
                      }}
                    >
                      {others.map((story) => (
                        <StoryCard
                          key={story.id}
                          story={story}
                          onOpen={() => setOpenId(story.id)}
                        />
                      ))}
                    </div>
                  </div>
                </ContentTransition>
                {!isWhole && (
                  <FeedbackButton
                    tone="secondary"
                    feedback={isLoading ? "working" : "idle"}
                    style={{ alignSelf: "center" }}
                    onClick={() => void loadMore()}
                  >
                    Plus d’articles
                  </FeedbackButton>
                )}
              </main>
            ) : (
              <OpenStory story={open} onBack={() => setOpenId(undefined)} />
            )}
          </div>
        </ScrollArea>
      </Page>
      <SubscribeDialog
        open={isAsking}
        onOpenChange={setIsAsking}
        onDone={() => {
          setIsAsking(false);
          setIsSubscribed(true);
        }}
      />
    </div>
  );
}`,"before-the-stories":`import { Scissors } from "lucide-react";
import { useEffect, useState } from "react";
import { Button } from "./ui/button";
import { Card, CardMedia } from "./ui/card";
import { ContentTransition } from "./ui/content-transition";
import { EmptyState } from "./ui/empty-state";
import { ErrorBanner } from "./ui/notice";
import { SegmentedControl } from "./ui/segmented-control";
import { Skeleton } from "./ui/skeleton";
import { SkeletonGroup } from "./ui/skeleton-shape";

const column = {
  display: "flex",
  flexDirection: "column",
  gap: "var(--space-8)",
} as const;

function CardToCome() {
  return (
    <Card>
      <CardMedia ratio={16 / 9} />
      <Skeleton width="80%" line="var(--leading-title)" />
      <Skeleton width="45%" line="var(--leading-note)" />
    </Card>
  );
}

export function BeforeTheStories() {
  const [state, setState] = useState("loading");
  useEffect(() => {
    if (state !== "retrying") return undefined;
    const timer = window.setTimeout(() => setState("empty"), 1600);
    return () => window.clearTimeout(timer);
  }, [state]);
  const isLoading = state === "loading" || state === "retrying";
  return (
    <div style={{ ...column, alignItems: "center", width: "100%" }}>
      <SegmentedControl
        label="État"
        options={[
          { value: "loading", label: "Chargement" },
          { value: "empty", label: "Vide" },
          { value: "failed", label: "Échec" },
        ]}
        value={isLoading ? "loading" : state}
        onValueChange={setState}
      />
      <ContentTransition
        value={state}
        loading={isLoading}
        skeleton={
          <SkeletonGroup
            style={{
              display: "grid",
              gridTemplateColumns:
                "repeat(auto-fit, minmax(min(100%, 180px), 1fr))",
              gap: "var(--space-8)",
            }}
          >
            <CardToCome />
            <CardToCome />
            <CardToCome />
          </SkeletonGroup>
        }
        style={{ width: "100%" }}
      >
        <Card style={{ justifyContent: "center", minHeight: 240 }}>
          {state === "failed" ? (
            <ErrorBanner
              title="Impossible de charger les articles"
              actions={
                <Button
                  tone="danger"
                  size="compact"
                  onClick={() => setState("retrying")}
                >
                  Réessayer
                </Button>
              }
            >
              Vérifiez votre connexion et réessayez.
            </ErrorBanner>
          ) : (
            <EmptyState
              icon={Scissors}
              title="Aucun article d’artisanat"
              description="Le premier paraîtra dimanche."
              actions={
                <Button tone="primary" onClick={() => setState("loading")}>
                  Tout afficher
                </Button>
              }
            />
          )}
        </Card>
      </ContentTransition>
    </div>
  );
}`}};export{e as default};