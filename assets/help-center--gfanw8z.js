var e={texts:{exampleHome:`De la question à la réponse`,exampleStates:`Chargement, aucun résultat, erreur`,ask:`Comment pouvons-nous vous aider ?`,search:`Rechercher dans l’aide`,often:`Articles fréquents`,found:`Articles`,home:`Aide`,signIn:`Connexion`,invoices:`Factures`,payments:`Paiements`,team:`Équipe`,plan:`Abonnement`,data:`Import et export`,code:`Je ne reçois pas mon code de connexion`,codeLead:`Le code arrive en moins d’une minute. Si vous ne le voyez pas, l’une de ces vérifications suffit généralement.`,codeSteps:[`Vérifiez votre dossier de courriers indésirables.`,`Demandez un nouveau code. Seul le dernier envoyé fonctionne.`,`Demandez à votre service informatique si nos e-mails sont bloqués.`],phone:`J’ai perdu le téléphone qui me sert à me connecter`,phoneLead:`Un code de secours vous permet de retrouver l’accès à votre compte.`,phoneSteps:[`Sur la page de connexion, choisissez « Utiliser un code de secours ».`,`Saisissez l’un des codes enregistrés lors de l’activation de la double authentification.`,`Ajoutez votre nouveau téléphone dans Sécurité.`],address:`Modifier l’adresse sur une facture envoyée`,addressLead:`Une facture envoyée ne peut plus être modifiée : vous la remplacez par une facture rectificative.`,addressSteps:[`Ouvrez la facture et choisissez « Rectifier ».`,`Saisissez la nouvelle adresse et vérifiez le reste.`,`Envoyez-la. Votre client reçoit l’avoir d’annulation et la facture rectificative dans le même e-mail.`],remind:`Relancer un client pour un paiement`,remindLead:`Vous pouvez envoyer une relance dès le lendemain de l’échéance.`,remindSteps:[`Ouvrez Factures et filtrez par « En retard ».`,`Sélectionnez les factures à relancer.`,`Choisissez « Envoyer une relance » et vérifiez le message.`],declined:`La carte d’un client a été refusée`,declinedLead:`Seule la banque de votre client connaît le motif exact du refus.`,declinedSteps:[`Invitez votre client à essayer une autre carte ou à payer par virement.`,`Ouvrez la facture et choisissez « Renvoyer le lien de paiement ».`],refund:`Rembourser un paiement`,refundLead:`Le remboursement est crédité sur la carte utilisée sous cinq jours ouvrés maximum.`,refundSteps:[`Ouvrez le paiement et choisissez « Rembourser ».`,`Saisissez le montant total ou un montant partiel.`,`Confirmez. Votre client est prévenu par e-mail.`],invite:`Ajouter quelqu’un à mon équipe`,inviteLead:`Chacun se connecte avec sa propre adresse e-mail, sans jamais partager de mot de passe.`,inviteSteps:[`Ouvrez Équipe et choisissez « Inviter ».`,`Saisissez l’adresse e-mail et choisissez un rôle.`,`L’invitation est valable sept jours.`],leave:`Départ d’un membre de l’équipe`,leaveLead:`Retirez son accès tout en conservant l’ensemble de son travail.`,leaveSteps:[`Ouvrez Équipe et sélectionnez la personne.`,`Choisissez qui reprend le suivi de ses clients.`,`Choisissez « Retirer ». Son accès prend fin immédiatement.`],receipt:`Télécharger les reçus de mon abonnement`,receiptLead:`Tous vos reçus depuis votre inscription sont disponibles au téléchargement.`,receiptSteps:[`Ouvrez Paramètres, puis Abonnement.`,`Choisissez « Reçus » et sélectionnez un mois.`],cancel:`Résilier mon abonnement`,cancelLead:`Vous pouvez résilier à tout moment. Votre abonnement reste actif jusqu’à la fin du mois payé.`,cancelSteps:[`Ouvrez Paramètres, puis Abonnement.`,`Choisissez « Résilier l’abonnement » et confirmez.`,`Téléchargez vos factures. Nous les conservons pendant 90 jours.`],export:`Exporter les factures pour mon expert-comptable`,exportLead:`Vous obtenez un seul fichier regroupant toutes les factures et tous les paiements.`,exportSteps:[`Ouvrez Factures et choisissez « Exporter ».`,`Choisissez la période et le format demandé par votre expert-comptable.`,`Envoyez le fichier ou partagez le lien.`],import:`Importer des clients depuis un tableur`,importLead:`Un fichier CSV avec un client par ligne suffit.`,importSteps:[`Ouvrez Clients et choisissez « Importer ».`,`Associez les colonnes à nos champs.`,`Vérifiez l’aperçu, puis lancez l’import.`],helped:`Cet article vous a-t-il aidé ?`,thanks:`Ravis d’avoir pu vous aider.`,sorry:`Écrivez-nous ci-dessous, nous allons régler cela ensemble.`,person:`Toujours besoin d’aide ?`,personOpen:`Nous répondons généralement en moins de 10 minutes, jusqu’à 18 h 00.`,personClosed:`Nous revenons demain à 9 h 00 et répondons à chaque message.`,write:`Nous écrire`,number:`01 99 00 01 42`,sam:`Camille Moreau`,ida:`Inès Laurent`,leo:`Lucas Bernard`,about:`De quoi s’agit-il ?`,choose:`Choisir un sujet`,what:`Que s’est-il passé ?`,whatHint:`Qu’attendiez-vous et que s’est-il affiché ?`,replyTo:`Où vous répondre ?`,mail:`claire@example.com`,mailWrong:`Saisissez une adresse e-mail de la forme nom@example.com.`,send:`Envoyer`,cancelForm:`Annuler`,sentTitle:`Nous avons bien reçu votre message`,sentText:e=>`Camille répondra à ${e} d’ici 14 h 40 environ.`,done:`Terminé`,state:`État`,stateLoading:`Chargement`,stateNone:`Aucun résultat`,stateFailed:`Erreur`,none:e=>`Aucun article pour « ${e} »`,noneText:`Essayez un autre terme ou écrivez-nous.`,noneWord:`fax`,showAll:`Afficher tous les sujets`,failed:`La recherche est indisponible`,failedText:`Vérifiez votre connexion et réessayez.`,tryAgain:`Réessayer`},code:{"help-center":`import {
  ArrowLeftRight,
  CreditCard,
  KeyRound,
  type LucideIcon,
  MailCheck,
  BadgeCheck,
  Phone,
  ReceiptText,
  SearchX,
  Users,
} from "lucide-react";
import { useState } from "react";
import { Avatar, AvatarGroup } from "./ui/avatar";
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
} from "./ui/breadcrumb";
import { Button } from "./ui/button";
import { Card, CardLink, CardTitle } from "./ui/card";
import { ContentTransition } from "./ui/content-transition";
import {
  Dialog,
  DialogBody,
  DialogClose,
  DialogCloseButton,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "./ui/dialog";
import { EmptyState } from "./ui/empty-state";
import { FeedbackButton } from "./ui/feedback";
import { Field, FieldLabel, FieldMessage } from "./ui/field";
import { Icon } from "./ui/icon";
import { Input } from "./ui/input";
import { List, ListItem, ListLabel, ListRow, ListText } from "./ui/list";
import { MessageRating, type Rating } from "./ui/message";
import { Page, PageBody, PageColumn } from "./ui/page";
import { Prose } from "./ui/prose";
import { ScrollArea } from "./ui/scroll-area";
import { SearchField } from "./ui/search-field";
import { Separator } from "./ui/separator";
import { Select } from "./ui/select";
import { Textarea } from "./ui/textarea";

type SubjectId = "signIn" | "invoices" | "payments" | "team" | "plan" | "data";

interface Subject {
  readonly id: SubjectId;
  readonly icon: LucideIcon;
  readonly name: string;
}

interface Article {
  readonly id: string;
  readonly subject: SubjectId;
  readonly title: string;
  readonly lead: string;
  readonly steps: readonly string[];
}

function useSubjects(): readonly Subject[] {
  return [
    { id: "signIn", icon: KeyRound, name: "Connexion" },
    { id: "invoices", icon: ReceiptText, name: "Factures" },
    { id: "payments", icon: CreditCard, name: "Paiements" },
    { id: "team", icon: Users, name: "Équipe" },
    { id: "plan", icon: BadgeCheck, name: "Abonnement" },
    { id: "data", icon: ArrowLeftRight, name: "Import et export" },
  ];
}

function useArticles(): readonly Article[] {
  return [
    {
      id: "code",
      subject: "signIn",
      title: "Je ne reçois pas mon code de connexion",
      lead: "Le code arrive en moins d’une minute. Si vous ne le voyez pas, l’une de ces vérifications suffit généralement.",
      steps: [
        "Vérifiez votre dossier de courriers indésirables.",
        "Demandez un nouveau code. Seul le dernier envoyé fonctionne.",
        "Demandez à votre service informatique si nos e-mails sont bloqués.",
      ],
    },
    {
      id: "address",
      subject: "invoices",
      title: "Modifier l’adresse sur une facture envoyée",
      lead: "Une facture envoyée ne peut plus être modifiée : vous la remplacez par une facture rectificative.",
      steps: [
        "Ouvrez la facture et choisissez « Rectifier ».",
        "Saisissez la nouvelle adresse et vérifiez le reste.",
        "Envoyez-la. Votre client reçoit l’avoir d’annulation et la facture rectificative dans le même e-mail.",
      ],
    },
    {
      id: "export",
      subject: "data",
      title: "Exporter les factures pour mon expert-comptable",
      lead: "Vous obtenez un seul fichier regroupant toutes les factures et tous les paiements.",
      steps: [
        "Ouvrez Factures et choisissez « Exporter ».",
        "Choisissez la période et le format demandé par votre expert-comptable.",
        "Envoyez le fichier ou partagez le lien.",
      ],
    },
    {
      id: "phone",
      subject: "signIn",
      title: "J’ai perdu le téléphone qui me sert à me connecter",
      lead: "Un code de secours vous permet de retrouver l’accès à votre compte.",
      steps: [
        "Sur la page de connexion, choisissez « Utiliser un code de secours ».",
        "Saisissez l’un des codes enregistrés lors de l’activation de la double authentification.",
        "Ajoutez votre nouveau téléphone dans Sécurité.",
      ],
    },
    {
      id: "remind",
      subject: "invoices",
      title: "Relancer un client pour un paiement",
      lead: "Vous pouvez envoyer une relance dès le lendemain de l’échéance.",
      steps: [
        "Ouvrez Factures et filtrez par « En retard ».",
        "Sélectionnez les factures à relancer.",
        "Choisissez « Envoyer une relance » et vérifiez le message.",
      ],
    },
    {
      id: "declined",
      subject: "payments",
      title: "La carte d’un client a été refusée",
      lead: "Seule la banque de votre client connaît le motif exact du refus.",
      steps: [
        "Invitez votre client à essayer une autre carte ou à payer par virement.",
        "Ouvrez la facture et choisissez « Renvoyer le lien de paiement ».",
      ],
    },
    {
      id: "refund",
      subject: "payments",
      title: "Rembourser un paiement",
      lead: "Le remboursement est crédité sur la carte utilisée sous cinq jours ouvrés maximum.",
      steps: [
        "Ouvrez le paiement et choisissez « Rembourser ».",
        "Saisissez le montant total ou un montant partiel.",
        "Confirmez. Votre client est prévenu par e-mail.",
      ],
    },
    {
      id: "invite",
      subject: "team",
      title: "Ajouter quelqu’un à mon équipe",
      lead: "Chacun se connecte avec sa propre adresse e-mail, sans jamais partager de mot de passe.",
      steps: [
        "Ouvrez Équipe et choisissez « Inviter ».",
        "Saisissez l’adresse e-mail et choisissez un rôle.",
        "L’invitation est valable sept jours.",
      ],
    },
    {
      id: "leave",
      subject: "team",
      title: "Départ d’un membre de l’équipe",
      lead: "Retirez son accès tout en conservant l’ensemble de son travail.",
      steps: [
        "Ouvrez Équipe et sélectionnez la personne.",
        "Choisissez qui reprend le suivi de ses clients.",
        "Choisissez « Retirer ». Son accès prend fin immédiatement.",
      ],
    },
    {
      id: "receipt",
      subject: "plan",
      title: "Télécharger les reçus de mon abonnement",
      lead: "Tous vos reçus depuis votre inscription sont disponibles au téléchargement.",
      steps: [
        "Ouvrez Paramètres, puis Abonnement.",
        "Choisissez « Reçus » et sélectionnez un mois.",
      ],
    },
    {
      id: "cancel",
      subject: "plan",
      title: "Résilier mon abonnement",
      lead: "Vous pouvez résilier à tout moment. Votre abonnement reste actif jusqu’à la fin du mois payé.",
      steps: [
        "Ouvrez Paramètres, puis Abonnement.",
        "Choisissez « Résilier l’abonnement » et confirmez.",
        "Téléchargez vos factures. Nous les conservons pendant 90 jours.",
      ],
    },
    {
      id: "import",
      subject: "data",
      title: "Importer des clients depuis un tableur",
      lead: "Un fichier CSV avec un client par ligne suffit.",
      steps: [
        "Ouvrez Clients et choisissez « Importer ».",
        "Associez les colonnes à nos champs.",
        "Vérifiez l’aperçu, puis lancez l’import.",
      ],
    },
  ];
}

const column = {
  display: "flex",
  flexDirection: "column",
  gap: "var(--space-8)",
} as const;

interface ArticleListProps {
  readonly heading?: string;
  readonly articles: readonly Article[];
  readonly onOpen: (id: string) => void;
}

function ArticleList({ heading, articles, onOpen }: ArticleListProps) {
  const subjects = useSubjects();
  return (
    <section>
      {heading !== undefined && (
        <ListLabel style={{ paddingInline: "var(--space-10)" }}>
          {heading}
        </ListLabel>
      )}
      <Card style={{ padding: "var(--space-6) var(--space-2)" }}>
        <List divided arrow>
          {articles.map(({ id, subject, title }) => (
            <ListItem key={id}>
              <ListRow onClick={() => onOpen(id)}>
                <ListText
                  title={title}
                  description={
                    subjects.find((each) => each.id === subject)?.name
                  }
                />
              </ListRow>
            </ListItem>
          ))}
        </List>
      </Card>
    </section>
  );
}

interface ContactDialogProps {
  readonly open: boolean;
  readonly onOpenChange: (open: boolean) => void;
  readonly subject: SubjectId | undefined;
}

function ContactDialog({ open, onOpenChange, subject }: ContactDialogProps) {
  const subjects = useSubjects();
  const [about, setAbout] = useState(subject);
  const [what, setWhat] = useState("");
  const [mail, setMail] = useState<string>("claire@example.com");
  const [stage, setStage] = useState<"writing" | "sending" | "sent">("writing");
  const [isChecked, setIsChecked] = useState(false);
  const [wasOpen, setWasOpen] = useState(open);
  if (open !== wasOpen) {
    setWasOpen(open);
    if (open) {
      setAbout(subject);
      if (stage === "sent") {
        setWhat("");
        setStage("writing");
      }
    }
  }
  const isRight = /^\\S+@\\S+\\.\\S+$/.test(mail);
  const send = async () => {
    setIsChecked(true);
    if (!isRight) return;
    setStage("sending");
    await new Promise((resolve) => {
      window.setTimeout(resolve, 900);
    });
    setStage("sent");
  };
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Nous écrire</DialogTitle>
          <DialogCloseButton />
        </DialogHeader>
        <DialogBody>
          <ContentTransition value={stage === "sent"}>
            {stage === "sent" ? (
              <EmptyState
                icon={MailCheck}
                title="Nous avons bien reçu votre message"
                description={\`Camille r\\xE9pondra \\xE0 \${mail} d’ici 14 h 40 environ.\`}
              />
            ) : (
              <div style={column}>
                <Field>
                  <FieldLabel>De quoi s’agit-il ?</FieldLabel>
                  <Select
                    label="De quoi s’agit-il ?"
                    placeholder="Choisir un sujet"
                    value={about}
                    onValueChange={setAbout}
                    options={subjects.map(({ id, icon, name }) => ({
                      value: id,
                      icon,
                      label: name,
                    }))}
                    style={{ width: "100%" }}
                  />
                </Field>
                <Field>
                  <FieldLabel>Que s’est-il passé ?</FieldLabel>
                  <Textarea
                    aria-label="Que s’est-il passé ?"
                    placeholder="Qu’attendiez-vous et que s’est-il affiché ?"
                    minRows={4}
                    value={what}
                    onValueChange={setWhat}
                  />
                </Field>
                <Field invalid={isChecked && !isRight}>
                  <FieldLabel>Où vous répondre ?</FieldLabel>
                  <Input
                    type="email"
                    autoComplete="email"
                    value={mail}
                    onChange={(event) => setMail(event.target.value)}
                  />
                  <FieldMessage
                    error={
                      isChecked && !isRight
                        ? "Saisissez une adresse e-mail de la forme nom@example.com."
                        : undefined
                    }
                  />
                </Field>
              </div>
            )}
          </ContentTransition>
        </DialogBody>
        <DialogFooter>
          {stage === "sent" ? (
            <DialogClose render={<Button tone="primary" />}>
              Terminé
            </DialogClose>
          ) : (
            <>
              <DialogClose render={<Button tone="ghost" />}>
                Annuler
              </DialogClose>
              <FeedbackButton
                tone="primary"
                disabled={what.trim() === ""}
                feedback={stage === "sending" ? "working" : "idle"}
                onClick={() => void send()}
              >
                Envoyer
              </FeedbackButton>
            </>
          )}
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

function Person({ subject }: { readonly subject?: SubjectId | undefined }) {
  const [isWriting, setIsWriting] = useState(false);
  return (
    <Card>
      <div
        style={{
          display: "flex",
          flexWrap: "wrap",
          alignItems: "center",
          gap: "var(--space-8)",
        }}
      >
        <div
          style={{
            display: "flex",
            flex: "1 1 260px",
            flexDirection: "column",
            gap: "var(--space-4)",
          }}
        >
          <AvatarGroup>
            <Avatar name="Camille Moreau" face="matcha" size="small" />
            <Avatar name="Inès Laurent" face="sakura" size="small" />
            <Avatar name="Lucas Bernard" face="chestnut" size="small" />
          </AvatarGroup>
          <div>
            <strong style={{ display: "block" }}>
              Toujours besoin d’aide ?
            </strong>
            <span style={{ color: "var(--color-text-2)" }}>
              Nous répondons généralement en moins de 10 minutes, jusqu’à
              18 h 00.
            </span>
          </div>
        </div>
        <div
          style={{ display: "flex", flexWrap: "wrap", gap: "var(--group-gap)" }}
        >
          <Button
            tone="secondary"
            leading={<Icon icon={Phone} />}
            nativeButton={false}
            render={
              <a href={\`tel:\${"01 99 00 01 42".replace(/[^+\\d]/g, "")}\`} />
            }
          >
            01 99 00 01 42
          </Button>
          <Button tone="primary" onClick={() => setIsWriting(true)}>
            Nous écrire
          </Button>
        </div>
      </div>
      <ContactDialog
        open={isWriting}
        onOpenChange={setIsWriting}
        subject={subject}
      />
    </Card>
  );
}

interface PathProps {
  readonly levels: readonly (readonly [name: string, onGo: () => void])[];
  readonly here: string;
}

function Path({ levels, here }: PathProps) {
  return (
    <Breadcrumb>
      <BreadcrumbList>
        {levels.map(([name, onGo]) => (
          <BreadcrumbItem key={name}>
            <BreadcrumbLink render={<button type="button" />} onClick={onGo}>
              {name}
            </BreadcrumbLink>
          </BreadcrumbItem>
        ))}
        <BreadcrumbItem>
          <BreadcrumbPage>{here}</BreadcrumbPage>
        </BreadcrumbItem>
      </BreadcrumbList>
    </Breadcrumb>
  );
}

function ArticleText({ article }: { readonly article: Article }) {
  const [rating, setRating] = useState<Rating>();
  return (
    <Card>
      <Prose>
        <h1>{article.title}</h1>
        <p>{article.lead}</p>
        <ol>
          {article.steps.map((step) => (
            <li key={step}>{step}</li>
          ))}
        </ol>
      </Prose>
      <Separator />
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          gap: "var(--space-8)",
        }}
      >
        <strong role="status">
          {rating === undefined
            ? "Cet article vous a-t-il aidé ?"
            : rating === "good"
              ? "Ravis d’avoir pu vous aider."
              : "Écrivez-nous ci-dessous, nous allons régler cela ensemble."}
        </strong>
        <div style={{ display: "flex", gap: "var(--group-gap)" }}>
          <MessageRating value={rating} onValueChange={setRating} />
        </div>
      </div>
    </Card>
  );
}

function NothingFound({
  word,
  onClear,
}: {
  readonly word: string;
  readonly onClear: () => void;
}) {
  return (
    <EmptyState
      icon={SearchX}
      title={\`Aucun article pour \\xAB \${word} \\xBB\`}
      description="Essayez un autre terme ou écrivez-nous."
      actions={
        <Button tone="secondary" onClick={onClear}>
          Afficher tous les sujets
        </Button>
      }
    />
  );
}

export function HelpCenter() {
  const subjects = useSubjects();
  const articles = useArticles();
  const [word, setWord] = useState("");
  const [subjectId, setSubjectId] = useState<SubjectId>();
  const [articleId, setArticleId] = useState<string>();

  const needle = word.trim().toLowerCase();
  const found = articles.filter(({ title, lead, steps }) =>
    [title, lead, ...steps].join(" ").toLowerCase().includes(needle),
  );
  const article = articles.find(({ id }) => id === articleId);
  const subject = subjects.find(
    ({ id }) => id === (article?.subject ?? subjectId),
  );
  const goHome = () => {
    setSubjectId(undefined);
    setArticleId(undefined);
    setWord("");
  };
  const goSubject = (id: SubjectId) => {
    setSubjectId(id);
    setArticleId(undefined);
  };
  const place = articleId ?? subjectId ?? "home";
  return (
    <div style={{ width: "100%", height: 760 }}>
      <Page>
        <PageBody
          columns="minmax(0, 640px)"
          style={{ justifyContent: "center" }}
        >
          <ScrollArea key={place}>
            <PageColumn>
              {article !== undefined && subject !== undefined ? (
                <>
                  <Path
                    levels={[
                      ["Aide", goHome],
                      [subject.name, () => goSubject(subject.id)],
                    ]}
                    here={article.title}
                  />
                  <ArticleText key={article.id} article={article} />
                </>
              ) : subject !== undefined ? (
                <>
                  <Path levels={[["Aide", goHome]]} here={subject.name} />
                  <ArticleList
                    articles={articles.filter(
                      (each) => each.subject === subject.id,
                    )}
                    onOpen={setArticleId}
                  />
                </>
              ) : (
                <>
                  <h1
                    style={{
                      margin: "var(--space-8) 0 0",
                      color: "var(--color-text-strong)",
                      fontSize: "var(--text-page)",
                      lineHeight: "var(--leading-page)",
                      textAlign: "center",
                    }}
                  >
                    Comment pouvons-nous vous aider ?
                  </h1>
                  <SearchField
                    size="large"
                    placeholder="Rechercher dans l’aide"
                    value={word}
                    onValueChange={setWord}
                  />
                  {needle === "" ? (
                    <>
                      <div
                        style={{
                          display: "grid",
                          gridTemplateColumns:
                            "repeat(auto-fit, minmax(max(144px, 30%), 1fr))",
                          gap: "var(--space-6)",
                        }}
                      >
                        {subjects.map(({ id, icon, name }) => (
                          <Card key={id} size="small">
                            <Icon icon={icon} size={20} />
                            <CardTitle style={{ marginTop: "auto" }}>
                              <CardLink
                                render={<button type="button" />}
                                onClick={() => goSubject(id)}
                              >
                                {name}
                              </CardLink>
                            </CardTitle>
                          </Card>
                        ))}
                      </div>
                      <ArticleList
                        heading="Articles fréquents"
                        articles={articles.slice(0, 3)}
                        onOpen={setArticleId}
                      />
                    </>
                  ) : found.length === 0 ? (
                    <Card>
                      <NothingFound
                        word={word.trim()}
                        onClear={() => setWord("")}
                      />
                    </Card>
                  ) : (
                    <ArticleList
                      heading="Articles"
                      articles={found}
                      onOpen={setArticleId}
                    />
                  )}
                </>
              )}
              <Person subject={subject?.id} />
            </PageColumn>
          </ScrollArea>
        </PageBody>
      </Page>
    </div>
  );
}`,"search-states":`import { SearchX } from "lucide-react";
import { type ReactNode, useEffect, useState } from "react";
import { Button } from "./ui/button";
import { Card } from "./ui/card";
import { ContentTransition } from "./ui/content-transition";
import { EmptyState } from "./ui/empty-state";
import { ErrorBanner } from "./ui/notice";
import { SegmentedControl } from "./ui/segmented-control";
import { SkeletonGroup, SkeletonShape } from "./ui/skeleton-shape";

const column = {
  display: "flex",
  flexDirection: "column",
  gap: "var(--space-8)",
} as const;

function NothingFound({
  word,
  onClear,
}: {
  readonly word: string;
  readonly onClear: () => void;
}) {
  return (
    <EmptyState
      icon={SearchX}
      title={\`Aucun article pour \\xAB \${word} \\xBB\`}
      description="Essayez un autre terme ou écrivez-nous."
      actions={
        <Button tone="secondary" onClick={onClear}>
          Afficher tous les sujets
        </Button>
      }
    />
  );
}

type State = "loading" | "retrying" | "none" | "failed";

export function SearchStates() {
  const [state, setState] = useState<State>("none");
  useEffect(() => {
    if (state !== "retrying") return undefined;
    const timer = window.setTimeout(() => setState("none"), 1600);
    return () => window.clearTimeout(timer);
  }, [state]);
  const isLoading = state === "loading" || state === "retrying";
  const content: ReactNode =
    state === "failed" ? (
      <ErrorBanner
        title="La recherche est indisponible"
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
      <NothingFound word="fax" onClear={() => setState("loading")} />
    );
  return (
    <div style={{ ...column, alignItems: "center", width: "100%" }}>
      <SegmentedControl
        label="État"
        options={[
          { value: "loading", label: "Chargement" },
          { value: "none", label: "Aucun résultat" },
          { value: "failed", label: "Erreur" },
        ]}
        value={isLoading ? "loading" : state}
        onValueChange={setState}
      />
      <Card style={{ width: 640, maxWidth: "100%", minHeight: 280 }}>
        <ContentTransition
          value={state}
          loading={isLoading}
          skeleton={
            <SkeletonGroup>
              <SkeletonShape shape="row" count={4} />
            </SkeletonGroup>
          }
          style={{ flex: 1 }}
        >
          {content}
        </ContentTransition>
      </Card>
    </div>
  );
}`}};export{e as default};