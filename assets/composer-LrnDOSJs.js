var e={texts:{basic:`Exemple de base`,withTools:`Avec outils`,toolsNote:``,file1:`Devis Atelier Rivage.pdf`,standard:`Standard`,standardNote:`Pour les tâches courantes`,fast:`Rapide`,fastNote:`Réponses brèves aux questions simples`,deep:`Approfondi`,deepNote:`Raisonnement poussé pour les sujets complexes`,brief:`Faible`,medium:`Moyen`,full:`Élevé`,sceneNote:`Entrée envoie le message et Maj+Entrée insère un retour à la ligne. En cours de composition IME, Entrée valide les caractères sans envoyer.`,nothing:`Les messages envoyés s’affichent ici.`,withFiles:`Pièces jointes`,filesNote:`On peut joindre des fichiers avec le bouton, par collage ou par glisser-déposer.`,model:`Choix du modèle`,modelNote:`Associez ModelPicker et ContextMeter dans la barre inférieure.`,conversation:`Historique de l’échange`,documents:`Pièces jointes`,working:`En cours d’exécution`,workingNote:`Pendant que l’agent travaille, le bouton d’envoi devient Arrêter et la zone reste ouverte pour préparer le message suivant.`,queue:`File d’attente`,queueNote:`Passez onQueue pour mettre en attente les messages envoyés pendant que l’agent répond.`,queued:`Affiche tous les montants en milliers d’euros.`,draft:`Ajoute les chiffres de l’an dernier en face.`,dictate:`Dictée`,dictateNote:`Placez DictationButton dans la prop voice pour dicter un texte et le relire avant envoi.`,spoken:`Trouve une salle de réunion libre vendredi après-midi.`,row:`Barre d’écoute`,rowNote:`Passez Dictation à la prop row pour remplacer la barre inférieure pendant l’écoute, et les mots provisoires à uncertain.`,heard:`Trouver une salle de réunion`,uncertain:` libre vendredi`,question:`Est-ce exact ?`,remove:`Retirer`,keep:`Garder`,talk:`Discussion vocale`,talkNote:`Quand le champ est vide, le bouton principal lance une discussion vocale via onTalk.`,talks:`Discussion vocale lancée.`,grows:`Nombre maximal de lignes`,growsNote:`Le champ grandit jusqu’à maxRows puis défile verticalement.`,disabled:`Désactivé`,closed:`Cette conversation est fermée`,attach:`Joindre un fichier`,more:`Ajouter`,upload:`Importer depuis l’ordinateur`,pictures:`Choisir des images`,mention:`Mentionner un collègue`,compare:`Compare ces deux devis et présente les écarts dans un tableau.`,next:`Ajoute ensuite un résumé court que je pourrai transférer à Thomas.`,long:`Je prépare la réunion commerciale de la semaine prochaine.
Peux-tu additionner les ventes du mois dernier par région et les comparer au même mois l’an passé ?
La région Nord a signé deux gros contrats : j’aimerais aussi voir les chiffres hors ces deux dossiers.
Le tout doit tenir sur une page, en milliers d’euros.
Prépare aussi trois questions que la direction risque de poser, avec une réponse courte pour chacune.`},code:{basic:`import { useState } from "react";
import { Composer } from "./ui/composer";

export function Basic() {
  const [sent, setSent] = useState<string>();
  return (
    <div style={{ display: "grid", gap: "var(--space-5)", width: 640 }}>
      <Composer onSend={setSent} />
      <p style={{ margin: 0, whiteSpace: "pre-wrap" }} aria-live="polite">
        {sent ?? "Les messages envoyés s’affichent ici."}
      </p>
    </div>
  );
}`,"with-tools":`import { AtSign, FileUp, Images, Plus } from "lucide-react";
import { IconButton } from "./ui/button";
import { Composer } from "./ui/composer";
import { Icon } from "./ui/icon";
import { Menu, MenuContent, MenuItem, MenuTrigger } from "./ui/menu";

export function WithTools() {
  return (
    <Composer
      onSend={(text) => console.log(text)}
      tools={
        <Menu>
          <MenuTrigger
            render={
              <IconButton
                label="Ajouter"
                size="small"
                tone="plain"
                tooltipSide="top"
              >
                <Icon icon={Plus} />
              </IconButton>
            }
          />
          <MenuContent align="start" label="Ajouter">
            <MenuItem>
              <Icon icon={FileUp} />
              Importer depuis l’ordinateur
            </MenuItem>
            <MenuItem>
              <Icon icon={Images} />
              Choisir des images
            </MenuItem>
            <MenuItem>
              <Icon icon={AtSign} />
              Mentionner un collègue
            </MenuItem>
          </MenuContent>
        </Menu>
      }
      style={{ width: 640 }}
    />
  );
}`,"with-files":`import { Paperclip } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { Attachment, AttachmentList } from "./ui/attachment";
import { IconButton } from "./ui/button";
import { Composer } from "./ui/composer";
import { Icon } from "./ui/icon";

interface SentFile {
  readonly name: string;
  readonly bytes: number;
  readonly thumbnail?: string;
}

export function WithFiles() {
  const chooser = useRef<HTMLInputElement>(null);
  const [files, setFiles] = useState<readonly SentFile[]>([
    { name: "Devis Atelier Rivage.pdf", bytes: 184_000 },
  ]);
  const pictures = useRef<string[]>([]);
  useEffect(
    () => () => {
      for (const address of pictures.current) URL.revokeObjectURL(address);
    },
    [],
  );
  const add = (added: readonly File[]) => {
    const shown = added.map((file): SentFile => {
      const { name, size: bytes } = file;
      if (!file.type.startsWith("image/")) return { name, bytes };
      const thumbnail = URL.createObjectURL(file);
      pictures.current.push(thumbnail);
      return { name, bytes, thumbnail };
    });
    setFiles([...files, ...shown]);
  };
  return (
    <div
      style={{
        display: "grid",
        alignContent: "end",
        width: 640,
        minHeight: 131,
      }}
    >
      <input
        ref={chooser}
        type="file"
        multiple
        hidden
        onChange={(event) => {
          add([...(event.target.files ?? [])]);
          event.target.value = "";
        }}
      />
      <Composer
        defaultValue="Compare ces deux devis et présente les écarts dans un tableau."
        onSend={() => setFiles([])}
        onFiles={add}
        attachments={
          <AttachmentList>
            {files.map((file, index) => (
              <Attachment
                key={index}
                size="compact"
                name={file.name}
                bytes={file.bytes}
                thumbnail={file.thumbnail}
                onRemove={() => setFiles(files.filter((each) => each !== file))}
              />
            ))}
          </AttachmentList>
        }
        tools={
          <IconButton
            label="Joindre un fichier"
            size="small"
            tone="plain"
            tooltipSide="top"
            onClick={() => chooser.current?.click()}
          >
            <Icon icon={Paperclip} />
          </IconButton>
        }
      />
    </div>
  );
}`,"with-model":`import { useState } from "react";
import { Composer } from "./ui/composer";
import { ContextMeter } from "./ui/context-meter";
import { ModelPicker } from "./ui/model-picker";

export function WithModel() {
  const [model, setModel] = useState("standard");
  const [effort, setEffort] = useState("medium");
  return (
    <Composer
      onSend={(text) => console.log(text, model, effort)}
      tools={
        <>
          <ModelPicker
            models={[
              {
                value: "standard",
                label: "Standard",
                note: "Pour les tâches courantes",
              },
              {
                value: "fast",
                label: "Rapide",
                note: "Réponses brèves aux questions simples",
              },
              {
                value: "deep",
                label: "Approfondi",
                note: "Raisonnement poussé pour les sujets complexes",
              },
            ]}
            model={model}
            onModelChange={setModel}
            efforts={[
              { value: "brief", label: "Faible" },
              { value: "medium", label: "Moyen" },
              { value: "full", label: "Élevé" },
            ]}
            effort={effort}
            onEffortChange={setEffort}
          />
          <ContextMeter
            align="start"
            used={84_000}
            limit={200_000}
            parts={[
              ["Historique de l’échange", 52_000],
              ["Pièces jointes", 32_000],
            ]}
          />
        </>
      }
      style={{ width: 640 }}
    />
  );
}`,"long-text":`import { Composer } from "./ui/composer";

export function LongText() {
  return (
    <div
      style={{
        display: "grid",
        alignContent: "end",
        width: 640,
        minHeight: 171,
      }}
    >
      <Composer
        maxRows={5}
        defaultValue={
          "Je prépare la réunion commerciale de la semaine prochaine.\\nPeux-tu additionner les ventes du mois dernier par région et les comparer au même mois l’an passé ?\\nLa région Nord a signé deux gros contrats : j’aimerais aussi voir les chiffres hors ces deux dossiers.\\nLe tout doit tenir sur une page, en milliers d’euros.\\nPrépare aussi trois questions que la direction risque de poser, avec une réponse courte pour chacune."
        }
        onSend={(text) => console.log(text)}
      />
    </div>
  );
}`,working:`import { useState } from "react";
import { Composer } from "./ui/composer";

export function Working() {
  const [working, setWorking] = useState(true);
  return (
    <Composer
      working={working}
      defaultValue="Ajoute ensuite un résumé court que je pourrai transférer à Thomas."
      onSend={() => setWorking(true)}
      onStop={() => setWorking(false)}
      style={{ width: 640 }}
    />
  );
}`,"with-queue":`import { useRef, useState } from "react";
import { Composer } from "./ui/composer";
import { MessageQueue } from "./ui/message-queue";

export function WithQueue() {
  const nextId = useRef(1);
  const [queue, setQueue] = useState([
    { id: "0", text: "Affiche tous les montants en milliers d’euros." },
  ]);
  const [working, setWorking] = useState(true);
  const remove = (id: string) =>
    setQueue(queue.filter((each) => each.id !== id));
  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        justifyContent: "flex-end",
        width: 640,
        minHeight: 176,
      }}
    >
      <MessageQueue
        messages={queue}
        onEdit={(id, text) =>
          setQueue(queue.map((each) => (each.id === id ? { id, text } : each)))
        }
        onRemove={remove}
        onSendNow={remove}
      />
      <Composer
        working={working}
        defaultValue="Ajoute les chiffres de l’an dernier en face."
        onSend={() => setWorking(true)}
        onQueue={(text) =>
          setQueue([...queue, { id: String(nextId.current++), text }])
        }
        onStop={() => setWorking(false)}
      />
    </div>
  );
}`,"with-dictation":`import { useState } from "react";
import { Composer } from "./ui/composer";
import { Dictation, DictationButton } from "./ui/dictation";

export function WithDictation() {
  const [text, setText] = useState("");
  const [since, setSince] = useState<number>();
  return (
    <Composer
      value={text}
      onValueChange={setText}
      onSend={() => setText("")}
      uncertain={
        since === undefined
          ? ""
          : "Trouve une salle de réunion libre vendredi après-midi."
      }
      voice={<DictationButton onClick={() => setSince(Date.now())} />}
      row={
        since !== undefined && (
          <Dictation
            phase="listening"
            since={since}
            level={0.5}
            onAccept={() => {
              setText(
                text + "Trouve une salle de réunion libre vendredi après-midi.",
              );
              setSince(undefined);
            }}
            onCancel={() => setSince(undefined)}
            onRetry={() => setSince(Date.now())}
          />
        )
      }
      style={{ width: 640 }}
    />
  );
}`,"with-row":`import { useRef, useState } from "react";
import { flushSync } from "react-dom";
import { Button } from "./ui/button";
import { Composer } from "./ui/composer";

export function WithRow() {
  const field = useRef<HTMLTextAreaElement>(null);
  const [text, setText] = useState("Trouver une salle de réunion");
  const [asks, setAsks] = useState(true);
  const answer = (next: string) => {
    flushSync(() => {
      setText(next);
      setAsks(false);
    });
    field.current?.focus();
  };
  return (
    <Composer
      ref={field}
      value={text}
      onValueChange={setText}
      onSend={() => setText("")}
      uncertain={asks ? " libre vendredi" : ""}
      row={
        asks && (
          <div
            style={{
              display: "flex",
              flex: 1,
              alignItems: "center",
              gap: "var(--group-gap)",
            }}
          >
            <span style={{ flex: 1, paddingInline: "var(--space-4)" }}>
              Est-ce exact ?
            </span>
            <Button tone="quiet" size="small" onClick={() => answer(text)}>
              Retirer
            </Button>
            <Button
              tone="secondary"
              size="small"
              onClick={() => answer(text + " libre vendredi")}
            >
              Garder
            </Button>
          </div>
        )
      }
      style={{ width: 640 }}
    />
  );
}`,"with-talk":`import { useState } from "react";
import { Composer } from "./ui/composer";

export function WithTalk() {
  const [talks, setTalks] = useState(false);
  return (
    <div style={{ display: "grid", gap: "var(--space-5)", width: 640 }}>
      <Composer
        onSend={(text) => console.log(text)}
        onTalk={() => setTalks(true)}
      />
      <p style={{ minHeight: "1lh", margin: 0 }} aria-live="polite">
        {talks && "Discussion vocale lancée."}
      </p>
    </div>
  );
}`,disabled:`import { Composer } from "./ui/composer";

export function Disabled() {
  return (
    <Composer
      disabled
      placeholder="Cette conversation est fermée"
      onSend={(text) => console.log(text)}
      style={{ width: 640 }}
    />
  );
}`}};export{e as default};