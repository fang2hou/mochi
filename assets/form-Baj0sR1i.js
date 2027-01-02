var e={texts:{basic:`Utilisation de base`,basicNote:`Lorsque chaque champ est valide, onFormSubmit est appelé avec toutes les valeurs.`,name:`Nom`,nameNeeded:`Saisissez votre nom`,mail:`Adresse e-mail`,mailWrong:`Saisissez une adresse e-mail valide`,mailHelp:`Nous vous répondrons à cette adresse`,send:`Envoyer`,server:`Erreurs du serveur`,serverNote:`Renvoyez errors par nom de champ\xA0: chaque message s’affiche sous son champ et le premier reçoit le focus.`,space:`Nom de l’espace`,spaceValue:`Commercial`,spaceHelp:`Visible par tous les membres`,taken:`Ce nom est déjà pris`,create:`Créer`,failure:`Échec de l’envoi`,failureNote:`Renvoyez failure ou laissez la promesse échouer pour afficher la raison sous le bouton tout en conservant votre saisie.`,comment:`Commentaire`,commentValue:`Le planning de la page 3 me semble très bien.`,offline:`Hors connexion. Votre commentaire est conservé.`,post:`Publier`,row:`Côte à côte`,rowNote:`FormRow place les champs courts côte à côte et les empile lorsque l’espace manque.`,day:`Date`,time:`Heure`,people:`Participants`,peopleUnit:`pers.`,book:`Réserver`,reset:`Réinitialisation`,resetNote:`Un bouton avec type="reset" remet chaque champ à sa valeur initiale et efface les erreurs.`,language:`Langue`,summary:`Résumé hebdomadaire`,keep:`Conserver les fichiers`,days:`jours`,resetIt:`Réinitialiser`,save:`Enregistrer`,schema:`Avec un schéma`,schemaNote:`Passez les erreurs de n’importe quelle bibliothèque de schéma à errorsOf et renvoyez le résultat.`,from:`Date de début`,to:`Date de fin`,order:`Choisissez une date postérieure à la date de début`,visit:`Accueil d’un visiteur`,visitor:`Nom du visiteur`,visitorValue:`Julien Moreau`,host:`Hôte`,hostNeeded:`Choisissez un hôte`,hostHint:`Sélectionner un collègue`,hostA:`Claire Lefèvre`,hostB:`Thomas Bernard`,hostC:`Nadia Mansouri`,place:`Lieu de rendez-vous`,placeA:`Accueil`,placeB:`Salle de réunion`,placeC:`Entrée principale`,optional:`Facultatif`,note:`Note pour l’accueil`,noteHint:`Arrive en voiture`,register:`Enregistrer`,advice:`Conseils`,adviceDo1:`Laissez le bouton actif et indiquez ce qui manque lorsqu’on clique dessus.`,adviceDont1:`Ne désactivez pas le bouton tant que tout n’est pas rempli\xA0: personne ne sait ce qui manque.`,adviceDo2:`Affichez la raison de l’erreur sous le champ concerné.`,adviceDont2:`Ne regroupez pas les erreurs sur une seule ligne loin des champs.`,adviceError:`Nom ou e-mail incorrect`},code:{basic:`import { Field, FieldLabel, FieldMessage } from "./ui/field";
import { Form, FormActions, FormSubmit } from "./ui/form";
import { Input } from "./ui/input";

const answer = (ms: number) =>
  new Promise<void>((resolve) => {
    window.setTimeout(resolve, ms);
  });

export function Basic() {
  return (
    <Form
      onFormSubmit={async (values) => {
        await answer(900);
        console.info(values);
      }}
      style={{ width: 320 }}
    >
      <Field
        name="name"
        validate={(name) => (name === "" ? "Saisissez votre nom" : null)}
      >
        <FieldLabel>Nom</FieldLabel>
        <Input autoComplete="name" />
        <FieldMessage />
      </Field>
      <Field
        name="mail"
        validate={(mail) =>
          /^\\S+@\\S+\\.\\S+$/u.test(String(mail))
            ? null
            : "Saisissez une adresse e-mail valide"
        }
      >
        <FieldLabel>Adresse e-mail</FieldLabel>
        <Input inputMode="email" autoComplete="email" />
        <FieldMessage>Nous vous répondrons à cette adresse</FieldMessage>
      </Field>
      <FormActions>
        <FormSubmit>Envoyer</FormSubmit>
      </FormActions>
    </Form>
  );
}`,"server-errors":`import { Field, FieldLabel, FieldMessage } from "./ui/field";
import { Form, FormActions, FormSubmit } from "./ui/form";
import { Input } from "./ui/input";

const answer = (ms: number) =>
  new Promise<void>((resolve) => {
    window.setTimeout(resolve, ms);
  });

export function ServerErrors() {
  return (
    <Form
      onFormSubmit={async ({ space }) => {
        await answer(900);
        return space === "Commercial"
          ? { errors: { space: "Ce nom est déjà pris" } }
          : undefined;
      }}
      style={{ width: 320 }}
    >
      <Field name="space">
        <FieldLabel>Nom de l’espace</FieldLabel>
        <Input defaultValue="Commercial" />
        <FieldMessage>Visible par tous les membres</FieldMessage>
      </Field>
      <FormActions>
        <FormSubmit>Créer</FormSubmit>
      </FormActions>
    </Form>
  );
}`,"sending-fails":`import { useState } from "react";
import { Field, FieldLabel } from "./ui/field";
import { Form, FormActions, FormSubmit } from "./ui/form";
import { Textarea } from "./ui/textarea";

const answer = (ms: number) =>
  new Promise<void>((resolve) => {
    window.setTimeout(resolve, ms);
  });

export function SendingFails() {
  const [isOnline, setOnline] = useState(false);
  return (
    <Form
      onFormSubmit={async () => {
        await answer(900);
        setOnline(true);
        return isOnline
          ? undefined
          : { failure: "Hors connexion. Votre commentaire est conservé." };
      }}
      style={{ width: 360 }}
    >
      <Field name="comment">
        <FieldLabel>Commentaire</FieldLabel>
        <Textarea
          minRows={2}
          defaultValue="Le planning de la page 3 me semble très bien."
        />
      </Field>
      <FormActions>
        <FormSubmit>Publier</FormSubmit>
      </FormActions>
    </Form>
  );
}`,reset:`import { Button } from "./ui/button";
import { Field, FieldLabel } from "./ui/field";
import { Form, FormActions, FormSubmit } from "./ui/form";
import { FormControlLabel } from "./ui/form-control-label";
import { NumberField } from "./ui/number-field";
import { Select } from "./ui/select";
import { Switch } from "./ui/switch";

const answer = (ms: number) =>
  new Promise<void>((resolve) => {
    window.setTimeout(resolve, ms);
  });

export function Reset() {
  return (
    <Form onFormSubmit={() => answer(900)} style={{ width: 320 }}>
      <Field name="language">
        <FieldLabel>Langue</FieldLabel>
        <Select
          label="Langue"
          defaultValue="en"
          options={[
            { value: "en", label: "English" },
            { value: "fr", label: "Français" },
            { value: "ja", label: "日本語" },
            { value: "ko", label: "한국어" },
            { value: "zh", label: "简体中文" },
            { value: "zh-Hant", label: "繁體中文" },
          ]}
        />
      </Field>
      <Field name="keep">
        <FieldLabel>Conserver les fichiers</FieldLabel>
        <NumberField
          label="Conserver les fichiers"
          defaultValue={30}
          min={1}
          max={365}
          unit="jours"
        />
      </Field>
      <FormControlLabel
        controlAtEnd
        control={<Switch name="summary" defaultChecked />}
      >
        Résumé hebdomadaire
      </FormControlLabel>
      <FormActions>
        <Button tone="ghost" type="reset">
          Réinitialiser
        </Button>
        <FormSubmit>Enregistrer</FormSubmit>
      </FormActions>
    </Form>
  );
}`,"side-by-side":`import { DatePicker } from "./ui/date-picker";
import { Field, FieldLabel } from "./ui/field";
import { Form, FormActions, FormRow, FormSubmit } from "./ui/form";
import { NumberField } from "./ui/number-field";
import { TimePicker } from "./ui/time-picker";

const answer = (ms: number) =>
  new Promise<void>((resolve) => {
    window.setTimeout(resolve, ms);
  });

export function SideBySide() {
  return (
    <Form onFormSubmit={() => answer(900)} style={{ width: 540 }}>
      <FormRow least={160}>
        <Field name="day">
          <FieldLabel>Date</FieldLabel>
          <DatePicker label="Date" defaultValue="2026-12-17" />
        </Field>
        <Field name="time">
          <FieldLabel>Heure</FieldLabel>
          <TimePicker label="Heure" defaultValue="14:00" />
        </Field>
        <Field name="people">
          <FieldLabel>Participants</FieldLabel>
          <NumberField
            label="Participants"
            defaultValue={6}
            min={1}
            unit="pers."
          />
        </Field>
      </FormRow>
      <FormActions>
        <FormSubmit>Réserver</FormSubmit>
      </FormActions>
    </Form>
  );
}`,"with-schema":`import { DatePicker } from "./ui/date-picker";
import { Field, FieldLabel, FieldMessage } from "./ui/field";
import {
  errorsOf,
  Form,
  FormActions,
  FormRow,
  FormSubmit,
  type FormValues,
} from "./ui/form";

const answer = (ms: number) =>
  new Promise<void>((resolve) => {
    window.setTimeout(resolve, ms);
  });

const absence = (order: string) => ({
  "~standard": {
    validate: (values: FormValues) =>
      values["to"] > values["from"]
        ? { value: values }
        : { issues: [{ message: order, path: ["to"] }] },
  },
});

export function WithSchema() {
  return (
    <Form
      onFormSubmit={async (values) => {
        const found = absence(
          "Choisissez une date postérieure à la date de début",
        )["~standard"].validate(values);
        if (found.issues) return { errors: errorsOf(found.issues) };
        await answer(900);
        return undefined;
      }}
      style={{ width: 420 }}
    >
      <FormRow least={160}>
        <Field name="from">
          <FieldLabel>Date de début</FieldLabel>
          <DatePicker label="Date de début" defaultValue="2026-12-21" />
          <FieldMessage />
        </Field>
        <Field name="to">
          <FieldLabel>Date de fin</FieldLabel>
          <DatePicker label="Date de fin" defaultValue="2026-12-18" />
          <FieldMessage />
        </Field>
      </FormRow>
      <FormActions>
        <FormSubmit>Envoyer</FormSubmit>
      </FormActions>
    </Form>
  );
}`,"visitor-registration":`import { DatePicker } from "./ui/date-picker";
import { Field, FieldLabel, FieldMessage } from "./ui/field";
import { Form, FormActions, FormRow, FormSubmit } from "./ui/form";
import { Input } from "./ui/input";
import { SegmentedControl } from "./ui/segmented-control";
import { Select } from "./ui/select";
import { Textarea } from "./ui/textarea";
import { TimePicker } from "./ui/time-picker";

const answer = (ms: number) =>
  new Promise<void>((resolve) => {
    window.setTimeout(resolve, ms);
  });

export function VisitorRegistration() {
  return (
    <Form onFormSubmit={() => answer(1200)} style={{ width: 480 }}>
      <FormRow>
        <Field
          name="visitor"
          validate={(name) => (name === "" ? "Saisissez votre nom" : null)}
        >
          <FieldLabel>Nom du visiteur</FieldLabel>
          <Input defaultValue="Julien Moreau" />
          <FieldMessage />
        </Field>
        <Field
          name="host"
          validate={(host) => (host ? null : "Choisissez un hôte")}
        >
          <FieldLabel>Hôte</FieldLabel>
          <Select
            label="Hôte"
            placeholder="Sélectionner un collègue"
            options={[
              { value: "a", label: "Claire Lefèvre" },
              { value: "b", label: "Thomas Bernard" },
              { value: "c", label: "Nadia Mansouri" },
            ]}
          />
          <FieldMessage />
        </Field>
        <Field name="day">
          <FieldLabel>Date</FieldLabel>
          <DatePicker label="Date" defaultValue="2026-12-17" />
          <FieldMessage />
        </Field>
        <Field name="time">
          <FieldLabel>Heure</FieldLabel>
          <TimePicker label="Heure" defaultValue="10:00" />
          <FieldMessage />
        </Field>
      </FormRow>
      <Field name="place">
        <FieldLabel>Lieu de rendez-vous</FieldLabel>
        <SegmentedControl
          label="Lieu de rendez-vous"
          defaultValue="reception"
          options={[
            { value: "reception", label: "Accueil" },
            { value: "room", label: "Salle de réunion" },
            { value: "entrance", label: "Entrée principale" },
          ]}
        />
      </Field>
      <Field name="note">
        <FieldLabel note="Facultatif">Note pour l’accueil</FieldLabel>
        <Textarea minRows={2} placeholder="Arrive en voiture" />
      </Field>
      <FormActions>
        <FormSubmit>Enregistrer</FormSubmit>
      </FormActions>
    </Form>
  );
}`}};export{e as default};