"use client";

import {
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
import { Avatar, AvatarGroup } from "@/registry/mochi/ui/avatar";
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
} from "@/registry/mochi/ui/breadcrumb";
import { Button } from "@/registry/mochi/ui/button";
import { Card, CardLink, CardTitle } from "@/registry/mochi/ui/card";
import { ContentTransition } from "@/registry/mochi/ui/content-transition";
import {
  Dialog,
  DialogBody,
  DialogClose,
  DialogCloseButton,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/registry/mochi/ui/dialog";
import { EmptyState } from "@/registry/mochi/ui/empty-state";
import { FeedbackButton } from "@/registry/mochi/ui/feedback";
import { Field, FieldLabel, FieldMessage } from "@/registry/mochi/ui/field";
import { Icon } from "@/registry/mochi/ui/icon";
import { Input } from "@/registry/mochi/ui/input";
import {
  List,
  ListItem,
  ListLabel,
  ListRow,
  ListText,
} from "@/registry/mochi/ui/list";
import { MessageRating, type Rating } from "@/registry/mochi/ui/message";
import { Page, PageBody, PageColumn } from "@/registry/mochi/ui/page";
import { Prose } from "@/registry/mochi/ui/prose";
import { ScrollArea } from "@/registry/mochi/ui/scroll-area";
import { SearchField } from "@/registry/mochi/ui/search-field";
import { Separator } from "@/registry/mochi/ui/separator";
import { Select } from "@/registry/mochi/ui/select";
import { Textarea } from "@/registry/mochi/ui/textarea";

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
    { id: "signIn", icon: KeyRound, name: "Signing in" },
    { id: "invoices", icon: ReceiptText, name: "Invoices" },
    { id: "payments", icon: CreditCard, name: "Payments" },
    { id: "team", icon: Users, name: "Team" },
    { id: "plan", icon: BadgeCheck, name: "Your plan" },
    { id: "data", icon: ArrowLeftRight, name: "Import and export" },
  ];
}

function useArticles(): readonly Article[] {
  return [
    {
      id: "code",
      subject: "signIn",
      title: "My sign-in code isn’t arriving",
      lead: "Codes arrive within a minute. If yours doesn’t, one of these usually helps.",
      steps: [
        "Check your spam folder.",
        "Request a new code. Only the latest one works.",
        "Ask your IT team whether email from us is blocked.",
      ],
    },
    {
      id: "address",
      subject: "invoices",
      title: "Change the address on a sent invoice",
      lead: "A sent invoice stays on record. You replace it with a corrected one.",
      steps: [
        "Open the invoice and choose Correct.",
        "Enter the new address and check the rest.",
        "Send it. Your customer gets both documents in one email.",
      ],
    },
    {
      id: "export",
      subject: "data",
      title: "Export invoices for my accountant",
      lead: "You get one file with all invoices and payments.",
      steps: [
        "Open Invoices and choose Export.",
        "Pick the period and the format your accountant wants.",
        "Send the file or share the link.",
      ],
    },
    {
      id: "phone",
      subject: "signIn",
      title: "I lost the phone I sign in with",
      lead: "A recovery code gets you back in.",
      steps: [
        "Choose “Use a recovery code” on the sign-in page.",
        "Enter one of the codes you saved when you set up two-step sign-in.",
        "Add your new phone under Security.",
      ],
    },
    {
      id: "remind",
      subject: "invoices",
      title: "Remind a customer to pay",
      lead: "You can send a reminder starting the day after the due date.",
      steps: [
        "Open Invoices and filter by Overdue.",
        "Select the invoices you want to follow up on.",
        "Choose Send reminder and check the wording.",
      ],
    },
    {
      id: "declined",
      subject: "payments",
      title: "A customer’s card was declined",
      lead: "Only the customer’s bank knows the exact reason.",
      steps: [
        "Ask your customer to try another card or pay by bank transfer.",
        "Open the invoice and choose Send payment link again.",
      ],
    },
    {
      id: "refund",
      subject: "payments",
      title: "Refund a payment",
      lead: "Refunds go back to the card used and take up to five business days.",
      steps: [
        "Open the payment and choose Refund.",
        "Enter the full amount or part of it.",
        "Confirm. Your customer gets an email notice.",
      ],
    },
    {
      id: "invite",
      subject: "team",
      title: "Add someone to my team",
      lead: "Everyone signs in with their own email address, so nobody shares a password.",
      steps: [
        "Open Team and choose Invite.",
        "Enter their email address and pick a role.",
        "The invitation is valid for seven days.",
      ],
    },
    {
      id: "leave",
      subject: "team",
      title: "Someone is leaving the company",
      lead: "Remove them while keeping everything they worked on.",
      steps: [
        "Open Team and select the person.",
        "Choose who takes over their customers.",
        "Choose Remove. Their access ends right away.",
      ],
    },
    {
      id: "receipt",
      subject: "plan",
      title: "Download receipts for my plan",
      lead: "Every receipt since you joined is ready to download.",
      steps: ["Open Settings, then Plan.", "Choose Receipts and pick a month."],
    },
    {
      id: "cancel",
      subject: "plan",
      title: "Cancel my plan",
      lead: "You can cancel any day. Your plan runs until the end of the paid month.",
      steps: [
        "Open Settings, then Plan.",
        "Choose Cancel plan and confirm.",
        "Download your invoices. We keep them for 90 days.",
      ],
    },
    {
      id: "import",
      subject: "data",
      title: "Bring in customers from a spreadsheet",
      lead: "A CSV file with one customer per row is all you need.",
      steps: [
        "Open Customers and choose Import.",
        "Match the columns to our fields.",
        "Check the preview, then import.",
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
  const [mail, setMail] = useState<string>("dana@example.com");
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
  const isRight = /^\S+@\S+\.\S+$/.test(mail);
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
          <DialogTitle>Write to us</DialogTitle>
          <DialogCloseButton />
        </DialogHeader>
        <DialogBody>
          <ContentTransition value={stage === "sent"}>
            {stage === "sent" ? (
              <EmptyState
                icon={MailCheck}
                title="We have your message"
                description={`Sam will reply to ${mail} by about 14:40.`}
              />
            ) : (
              <div style={column}>
                <Field>
                  <FieldLabel>What is it about?</FieldLabel>
                  <Select
                    label="What is it about?"
                    placeholder="Choose a subject"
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
                  <FieldLabel>What happened?</FieldLabel>
                  <Textarea
                    aria-label="What happened?"
                    placeholder="What did you expect, and what did you see?"
                    minRows={4}
                    value={what}
                    onValueChange={setWhat}
                  />
                </Field>
                <Field invalid={isChecked && !isRight}>
                  <FieldLabel>Where should we reply?</FieldLabel>
                  <Input
                    type="email"
                    autoComplete="email"
                    value={mail}
                    onChange={(event) => setMail(event.target.value)}
                  />
                  <FieldMessage
                    error={
                      isChecked && !isRight
                        ? "Enter a valid email address"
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
            <DialogClose render={<Button tone="primary" />}>Done</DialogClose>
          ) : (
            <>
              <DialogClose render={<Button tone="ghost" />}>Cancel</DialogClose>
              <FeedbackButton
                tone="primary"
                disabled={what.trim() === ""}
                feedback={stage === "sending" ? "working" : "idle"}
                onClick={() => void send()}
              >
                Send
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
            <Avatar name="Sam Ortiz" face="matcha" size="small" />
            <Avatar name="Ida Novak" face="sakura" size="small" />
            <Avatar name="Leo Grant" face="chestnut" size="small" />
          </AvatarGroup>
          <div>
            <strong style={{ display: "block" }}>Still need help?</strong>
            <span style={{ color: "var(--color-text-2)" }}>
              We usually reply within 10 minutes, until 18:00.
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
              <a href={`tel:${"(415) 555-0142".replace(/[^+\d]/g, "")}`} />
            }
          >
            (415) 555-0142
          </Button>
          <Button tone="primary" onClick={() => setIsWriting(true)}>
            Write to us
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
            ? "Did this help?"
            : rating === "good"
              ? "Glad to hear it."
              : "Write to us below and we’ll sort it out."}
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
      title={`No articles about “${word}”`}
      description="Try another word, or write to us."
      actions={
        <Button tone="secondary" onClick={onClear}>
          Show all subjects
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
    <div style={{ width: "100%", height: "100dvh" }}>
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
                      ["Help", goHome],
                      [subject.name, () => goSubject(subject.id)],
                    ]}
                    here={article.title}
                  />
                  <ArticleText key={article.id} article={article} />
                </>
              ) : subject !== undefined ? (
                <>
                  <Path levels={[["Help", goHome]]} here={subject.name} />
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
                    How can we help?
                  </h1>
                  <SearchField
                    size="large"
                    placeholder="Search help"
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
                        heading="Popular articles"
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
}
