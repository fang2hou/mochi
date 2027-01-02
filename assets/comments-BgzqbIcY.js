var e={texts:{exampleTalk:`Commentaires avec réponses`,exampleStates:`Vide, non publié, fermé`,comments:`Commentaires`,sort:`Tri`,newest:`Plus récents`,liked:`Plus aimés`,write:`Écrire un commentaire`,writeHint:`Et chez vous, comment ça se passe ?`,post:`Publier`,posting:`Publication`,reply:`Répondre`,replyTo:e=>`Répondre à ${e}`,cancel:`Annuler`,like:`J’aime`,author:`Autrice`,delete:`Supprimer`,deleted:`Commentaire supprimé`,undo:`Annuler`,me:`Camille Aubert`,by1:`Henri Chabert`,text1:`Notre village l’a fait il y a deux ans. Ce qu’on ne vous dit pas\xA0: on recommence à saluer les gens à la voix.`,nora:`Claire Vasseur`,answer1:`J’aurais aimé le savoir en écrivant l’article. Je peux vous citer dans la suite ?`,answer2:`Avec plaisir. Passez en novembre, c’est le meilleur moment.`,by2:`Nadia Benali`,text2:`La commune a mesuré le bruit aussi ? J’ai lu qu’on roule moins vite dans les rues plus sombres.`,answer3:`Non, mais les conducteurs de car disent la même chose.`,by3:`Léo Mercier`,text3:`Quatre cents étoiles et puis le car repart. C’est toute mon enfance en une phrase.`,state:`État`,stateEmpty:`Vide`,stateFailed:`Non publié`,stateClosed:`Fermé`,emptyTitle:`Aucun commentaire pour l’instant`,emptyText:`Dites aux auteurs ce que ce récit vous inspire.`,failedBadge:`Non publié`,tryAgain:`Réessayer`,closed:`Commentaires fermés depuis le 27 décembre`},code:{talk:`import { Heart, Reply, Trash2 } from "lucide-react";
import { HeartFilled } from "lucide-extended-react";
import { type ReactNode, useRef, useState } from "react";
import { type AvatarFace } from "./ui/avatar";
import { Badge } from "./ui/badge";
import { Button } from "./ui/button";
import { ContentTransition } from "./ui/content-transition";
import { FeedbackButton } from "./ui/feedback";
import { Icon } from "./ui/icon";
import { Marker } from "./ui/marker";
import { SegmentedControl } from "./ui/segmented-control";
import { Textarea } from "./ui/textarea";
import { Timeline, TimelineItem } from "./ui/timeline";
import { Toggle } from "./ui/toggle";

interface Remark {
  readonly id: string;
  readonly by: string;
  readonly face: AvatarFace;
  readonly at: number;
  readonly text: string;
  readonly likes: number;
  readonly role?: "author" | "me";
  readonly answers?: readonly Remark[];
}

const column = {
  display: "flex",
  flexDirection: "column",
  gap: "var(--space-12)",
} as const;

interface WriteFieldProps {
  readonly label: string;
  readonly placeholder?: string;
  readonly tone: "primary" | "secondary";
  readonly action: string;
  readonly autoFocus?: boolean;
  readonly onSend: (text: string) => void;
  readonly onCancel?: () => void;
}

function WriteField({
  label,
  placeholder,
  tone,
  action,
  autoFocus,
  onSend,
  onCancel,
}: WriteFieldProps) {
  const [draft, setDraft] = useState("");
  const [isSending, setIsSending] = useState(false);
  const isEmpty = draft.trim() === "";
  const send = async () => {
    if (isEmpty || isSending) return;
    setIsSending(true);
    await new Promise((resolve) => {
      window.setTimeout(resolve, 700);
    });
    setIsSending(false);
    setDraft("");
    onSend(draft.trim());
  };
  return (
    <Textarea
      aria-label={label}
      placeholder={placeholder ?? label}
      autoFocus={autoFocus}
      minRows={2}
      value={draft}
      onValueChange={setDraft}
      onSubmit={() => void send()}
      footer={
        <span
          style={{
            display: "flex",
            gap: "var(--space-4)",
            marginInlineStart: "auto",
          }}
        >
          {onCancel !== undefined && (
            <Button tone="ghost" size="small" onClick={onCancel}>
              Annuler
            </Button>
          )}
          <FeedbackButton
            tone={tone}
            size="small"
            disabled={isEmpty}
            feedback={isSending ? "working" : "idle"}
            workingLabel="Publication"
            onClick={() => void send()}
          >
            {action}
          </FeedbackButton>
        </span>
      }
    />
  );
}

interface RemarkItemProps {
  readonly remark: Remark;
  readonly isAnswer?: boolean;
  readonly onAnswer?: (text: string) => void;
}

function RemarkItem({ remark, isAnswer = false, onAnswer }: RemarkItemProps) {
  const [isLiked, setIsLiked] = useState(false);
  const [isAnswering, setIsAnswering] = useState(false);
  const [isDeleted, setIsDeleted] = useState(false);
  const answers = remark.answers ?? [];
  if (isDeleted)
    return (
      <TimelineItem
        leading={<Icon icon={Trash2} />}
        title={
          <Marker
            action={
              <Button
                tone="ghost"
                size="compact"
                onClick={() => setIsDeleted(false)}
              >
                Annuler
              </Button>
            }
          >
            Commentaire supprimé
          </Marker>
        }
      />
    );
  return (
    <TimelineItem
      by={remark.by}
      face={remark.face}
      at={remark.at}
      trailing={
        remark.role === "author" && <Badge leading={null}>Autrice</Badge>
      }
      actions={
        <>
          <Toggle
            label="J’aime"
            tone="plain"
            size="compact"
            count={remark.likes + (isLiked ? 1 : 0)}
            pressed={isLiked}
            onPressedChange={setIsLiked}
            leading={<Icon icon={Heart} />}
            pressedIcon={<Icon icon={HeartFilled} />}
          />
          {!isAnswer && onAnswer !== undefined && (
            <Button
              tone="ghost"
              size="compact"
              leading={<Icon icon={Reply} />}
              onClick={() => setIsAnswering(true)}
            >
              Répondre
            </Button>
          )}
          {remark.role === "me" && (
            <Button
              tone="ghost"
              size="compact"
              leading={<Icon icon={Trash2} />}
              onClick={() => setIsDeleted(true)}
            >
              Supprimer
            </Button>
          )}
        </>
      }
      replies={
        answers.length === 0 && !isAnswering ? undefined : (
          <>
            {answers.map((answer) => (
              <RemarkItem key={answer.id} remark={answer} isAnswer />
            ))}
            {isAnswering && (
              <li style={{ gridColumn: "1 / -1" }}>
                <WriteField
                  label={\`R\\xE9pondre \\xE0 \${remark.by}\`}
                  tone="secondary"
                  action="Répondre"
                  autoFocus
                  onCancel={() => setIsAnswering(false)}
                  onSend={(text) => {
                    setIsAnswering(false);
                    onAnswer?.(text);
                  }}
                />
              </li>
            )}
          </>
        )
      }
    >
      {remark.text}
    </TimelineItem>
  );
}

interface HeadProps {
  readonly count: number;
  readonly children?: ReactNode;
}

function Head({ count, children }: HeadProps) {
  return (
    <div
      style={{
        display: "flex",
        flexWrap: "wrap",
        alignItems: "center",
        justifyContent: "space-between",
        gap: "var(--space-4) var(--space-8)",
      }}
    >
      <h2
        style={{
          display: "flex",
          alignItems: "baseline",
          gap: "var(--space-4)",
          margin: 0,
          color: "var(--color-text-strong)",
          fontSize: "var(--text-title)",
          lineHeight: "var(--leading-title)",
        }}
      >
        Commentaires
        <span
          style={{
            color: "var(--color-text-3)",
            fontSize: "var(--text-body)",
            fontWeight: 500,
          }}
        >
          {count}
        </span>
      </h2>
      {children}
    </div>
  );
}

export function Talk() {
  const [order, setOrder] = useState<"newest" | "liked">("newest");
  const nextId = useRef(1);
  const [remarks, setRemarks] = useState<readonly Remark[]>([
    {
      id: "stars",
      by: "Léo Mercier",
      face: "matcha",
      at: new Date(2026, 11, 15, 21, 48).getTime(),
      text: "Quatre cents étoiles et puis le car repart. C’est toute mon enfance en une phrase.",
      likes: 41,
    },
    {
      id: "noise",
      by: "Nadia Benali",
      face: "mandarin",
      at: new Date(2026, 11, 14, 12, 6).getTime(),
      text: "La commune a mesuré le bruit aussi ? J’ai lu qu’on roule moins vite dans les rues plus sombres.",
      likes: 9,
      answers: [
        {
          id: "drivers",
          by: "Claire Vasseur",
          face: "sakura",
          at: new Date(2026, 11, 14, 13, 30).getTime(),
          text: "Non, mais les conducteurs de car disent la même chose.",
          likes: 6,
          role: "author",
        },
      ],
    },
    {
      id: "voices",
      by: "Henri Chabert",
      face: "sesame",
      at: new Date(2026, 11, 13, 8, 15).getTime(),
      text: "Notre village l’a fait il y a deux ans. Ce qu’on ne vous dit pas\xA0: on recommence à saluer les gens à la voix.",
      likes: 67,
      answers: [
        {
          id: "quote",
          by: "Claire Vasseur",
          face: "sakura",
          at: new Date(2026, 11, 13, 9, 2).getTime(),
          text: "J’aurais aimé le savoir en écrivant l’article. Je peux vous citer dans la suite ?",
          likes: 12,
          role: "author",
        },
        {
          id: "gladly",
          by: "Henri Chabert",
          face: "sesame",
          at: new Date(2026, 11, 13, 9, 40).getTime(),
          text: "Avec plaisir. Passez en novembre, c’est le meilleur moment.",
          likes: 8,
        },
      ],
    },
  ]);
  const mine = (text: string): Remark => ({
    id: \`mine-\${nextId.current++}\`,
    by: "Camille Aubert",
    face: "strawberry",
    at: Date.now(),
    text,
    likes: 0,
    role: "me",
  });
  const count = remarks.reduce(
    (sum, { answers = [] }) => sum + 1 + answers.length,
    0,
  );
  const sorted = remarks.toSorted((one, other) =>
    order === "liked" ? other.likes - one.likes : other.at - one.at,
  );
  return (
    <section style={{ ...column, width: 600 }}>
      <Head count={count}>
        <SegmentedControl
          label="Tri"
          size="compact"
          widths="own"
          options={[
            { value: "newest", label: "Plus récents" },
            { value: "liked", label: "Plus aimés" },
          ]}
          value={order}
          onValueChange={setOrder}
        />
      </Head>
      <WriteField
        label="Écrire un commentaire"
        placeholder="Et chez vous, comment ça se passe ?"
        tone="primary"
        action="Publier"
        onSend={(text) => setRemarks((now) => [mine(text), ...now])}
      />
      <ContentTransition value={order}>
        <Timeline line={false}>
          {sorted.map((remark) => (
            <RemarkItem
              key={remark.id}
              remark={remark}
              onAnswer={(text) =>
                setRemarks((now) =>
                  now.map((each) =>
                    each.id === remark.id
                      ? {
                          ...each,
                          answers: [...(each.answers ?? []), mine(text)],
                        }
                      : each,
                  ),
                )
              }
            />
          ))}
        </Timeline>
      </ContentTransition>
    </section>
  );
}`,"special-cases":`import { MessagesSquare, RotateCw } from "lucide-react";
import { type ReactNode, useState } from "react";
import { Badge } from "./ui/badge";
import { Button } from "./ui/button";
import { ContentTransition } from "./ui/content-transition";
import { EmptyState } from "./ui/empty-state";
import { FeedbackButton } from "./ui/feedback";
import { Icon } from "./ui/icon";
import { Marker } from "./ui/marker";
import { SegmentedControl } from "./ui/segmented-control";
import { Textarea } from "./ui/textarea";
import { Timeline, TimelineItem } from "./ui/timeline";

const column = {
  display: "flex",
  flexDirection: "column",
  gap: "var(--space-12)",
} as const;

interface WriteFieldProps {
  readonly label: string;
  readonly placeholder?: string;
  readonly tone: "primary" | "secondary";
  readonly action: string;
  readonly autoFocus?: boolean;
  readonly onSend: (text: string) => void;
  readonly onCancel?: () => void;
}

function WriteField({
  label,
  placeholder,
  tone,
  action,
  autoFocus,
  onSend,
  onCancel,
}: WriteFieldProps) {
  const [draft, setDraft] = useState("");
  const [isSending, setIsSending] = useState(false);
  const isEmpty = draft.trim() === "";
  const send = async () => {
    if (isEmpty || isSending) return;
    setIsSending(true);
    await new Promise((resolve) => {
      window.setTimeout(resolve, 700);
    });
    setIsSending(false);
    setDraft("");
    onSend(draft.trim());
  };
  return (
    <Textarea
      aria-label={label}
      placeholder={placeholder ?? label}
      autoFocus={autoFocus}
      minRows={2}
      value={draft}
      onValueChange={setDraft}
      onSubmit={() => void send()}
      footer={
        <span
          style={{
            display: "flex",
            gap: "var(--space-4)",
            marginInlineStart: "auto",
          }}
        >
          {onCancel !== undefined && (
            <Button tone="ghost" size="small" onClick={onCancel}>
              Annuler
            </Button>
          )}
          <FeedbackButton
            tone={tone}
            size="small"
            disabled={isEmpty}
            feedback={isSending ? "working" : "idle"}
            workingLabel="Publication"
            onClick={() => void send()}
          >
            {action}
          </FeedbackButton>
        </span>
      }
    />
  );
}

interface HeadProps {
  readonly count: number;
  readonly children?: ReactNode;
}

function Head({ count, children }: HeadProps) {
  return (
    <div
      style={{
        display: "flex",
        flexWrap: "wrap",
        alignItems: "center",
        justifyContent: "space-between",
        gap: "var(--space-4) var(--space-8)",
      }}
    >
      <h2
        style={{
          display: "flex",
          alignItems: "baseline",
          gap: "var(--space-4)",
          margin: 0,
          color: "var(--color-text-strong)",
          fontSize: "var(--text-title)",
          lineHeight: "var(--leading-title)",
        }}
      >
        Commentaires
        <span
          style={{
            color: "var(--color-text-3)",
            fontSize: "var(--text-body)",
            fontWeight: 500,
          }}
        >
          {count}
        </span>
      </h2>
      {children}
    </div>
  );
}

type State = "empty" | "failed" | "closed";

export function SpecialCases() {
  const [state, setState] = useState<State>("failed");
  const [isRetrying, setIsRetrying] = useState(false);
  const [isPosted, setIsPosted] = useState(false);
  const retry = async () => {
    setIsRetrying(true);
    await new Promise((resolve) => {
      window.setTimeout(resolve, 1200);
    });
    setIsRetrying(false);
    setIsPosted(true);
  };
  return (
    <div style={{ ...column, width: 600 }}>
      <SegmentedControl
        label="État"
        style={{ alignSelf: "center" }}
        options={[
          { value: "empty", label: "Vide" },
          { value: "failed", label: "Non publié" },
          { value: "closed", label: "Fermé" },
        ]}
        value={state}
        onValueChange={(next) => {
          setState(next);
          setIsPosted(false);
        }}
      />
      <ContentTransition value={state}>
        {state === "empty" ? (
          <section style={column}>
            <Head count={0} />
            <WriteField
              label="Écrire un commentaire"
              placeholder="Et chez vous, comment ça se passe ?"
              tone="primary"
              action="Publier"
              onSend={() => setState("closed")}
            />
            <EmptyState
              icon={MessagesSquare}
              title="Aucun commentaire pour l’instant"
              description="Dites aux auteurs ce que ce récit vous inspire."
            />
          </section>
        ) : (
          <section style={column}>
            <Head count={state === "failed" ? 2 : 1} />
            <Timeline line={false}>
              {state === "failed" && (
                <TimelineItem
                  by="Camille Aubert"
                  face="strawberry"
                  at={new Date(2026, 11, 16, 7, 52).getTime()}
                  trailing={
                    !isPosted && <Badge tone="danger">Non publié</Badge>
                  }
                  actions={
                    !isPosted && (
                      <FeedbackButton
                        tone="primary"
                        size="compact"
                        feedback={isRetrying ? "working" : "idle"}
                        workingLabel="Publication"
                        leading={<Icon icon={RotateCw} />}
                        onClick={() => void retry()}
                      >
                        Réessayer
                      </FeedbackButton>
                    )
                  }
                >
                  Avec plaisir. Passez en novembre, c’est le meilleur moment.
                </TimelineItem>
              )}
              <TimelineItem
                by="Léo Mercier"
                face="matcha"
                at={new Date(2026, 11, 15, 21, 48).getTime()}
              >
                Quatre cents étoiles et puis le car repart. C’est toute mon
                enfance en une phrase.
              </TimelineItem>
            </Timeline>
            {state === "closed" && (
              <Marker line>Commentaires fermés depuis le 27 décembre</Marker>
            )}
          </section>
        )}
      </ContentTransition>
    </div>
  );
}`}};export{e as default};