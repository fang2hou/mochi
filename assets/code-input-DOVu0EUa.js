var e={texts:{basic:`Exemple de base`,four:`Quatre chiffres`,letters:`Lettres et chiffres`,check:`Vérification du code`,checkNote:`Essayez 482913 puis n’importe quel autre code : après une erreur, le chiffre suivant commence une nouvelle saisie.`,app:`Application d’authentification`,appNote:`Avec source="authenticator", les gestionnaires de mots de passe peuvent remplir le code, sinon ils n’interviennent pas sur ce champ.`,paste:`Avec bouton de collage`,pasteNote:`Avec pasteButton, un bouton après les cases colle le code copié et les gestionnaires de mots de passe n’interviennent pas, même avec source="authenticator".`,appHint:`Entrez le code à 6 chiffres de votre application d’authentification`,label:`Code de vérification`,sent:`Code envoyé à camille@example.com`,wrong:`Ce code est incorrect`,right:`Votre adresse est confirmée`,hidden:`Chiffres masqués`,pin:`Code PIN`,disabled:`Désactivé`,seat:`Code de réservation`,again:`Recommencer`},code:{basic:`import { CodeInput } from "./ui/code-input";
import { Form } from "./ui/form";

const nothing = () => undefined;

export function Basic() {
  return (
    <Form onFormSubmit={nothing}>
      <CodeInput />
    </Form>
  );
}`,"checking-the-code":`import { useState } from "react";
import { Button } from "./ui/button";
import { CodeInput } from "./ui/code-input";
import { type Feedback } from "./ui/feedback";
import { Field, FieldLabel, FieldMessage } from "./ui/field";
import { Form, FormActions } from "./ui/form";

const nothing = () => undefined;

export function CheckingTheCode() {
  const [code, setCode] = useState("");
  const [feedback, setFeedback] = useState<Feedback>("idle");
  const [isWrong, setIsWrong] = useState(false);
  const check = (entered: string) => {
    setFeedback("working");
    setTimeout(() => {
      const isRight = entered === "482913";
      setFeedback(isRight ? "done" : "idle");
      setIsWrong(!isRight);
    }, 900);
  };
  return (
    <Form onFormSubmit={nothing} style={{ width: 300 }}>
      <Field>
        <FieldLabel>Code de vérification</FieldLabel>
        <CodeInput
          value={code}
          onValueChange={(next) => {
            setCode(next);
            setIsWrong(false);
          }}
          onValueComplete={check}
          invalid={isWrong}
          feedback={feedback}
        />
        <FieldMessage error={isWrong ? "Ce code est incorrect" : undefined}>
          {feedback === "done"
            ? "Votre adresse est confirmée"
            : "Code envoyé à camille@example.com"}
        </FieldMessage>
      </Field>
      <FormActions align="start">
        <Button
          tone="secondary"
          size="small"
          disabled={feedback !== "done"}
          onClick={() => {
            setCode("");
            setFeedback("idle");
          }}
        >
          Recommencer
        </Button>
      </FormActions>
    </Form>
  );
}`,"from-an-authenticator-app":`import { CodeInput } from "./ui/code-input";
import { Field, FieldLabel, FieldMessage } from "./ui/field";
import { Form } from "./ui/form";

const nothing = () => undefined;

export function FromAnAuthenticatorApp() {
  return (
    <Form onFormSubmit={nothing} style={{ width: 360 }}>
      <Field>
        <FieldLabel>Code de vérification</FieldLabel>
        <CodeInput source="authenticator" />
        <FieldMessage>
          Entrez le code à 6 chiffres de votre application d’authentification
        </FieldMessage>
      </Field>
    </Form>
  );
}`,"with-a-paste-button":`import { CodeInput } from "./ui/code-input";
import { Field, FieldLabel, FieldMessage } from "./ui/field";
import { Form } from "./ui/form";

const nothing = () => undefined;

export function WithAPasteButton() {
  return (
    <Form onFormSubmit={nothing} style={{ width: 360 }}>
      <Field>
        <FieldLabel>Code de vérification</FieldLabel>
        <CodeInput source="authenticator" pasteButton />
        <FieldMessage>
          Entrez le code à 6 chiffres de votre application d’authentification
        </FieldMessage>
      </Field>
    </Form>
  );
}`,"four-digits":`import { CodeInput } from "./ui/code-input";
import { Form } from "./ui/form";

const nothing = () => undefined;

export function FourDigits() {
  return (
    <Form onFormSubmit={nothing}>
      <CodeInput length={4} />
    </Form>
  );
}`,"letters-and-digits":`import { CodeInput } from "./ui/code-input";
import { Form } from "./ui/form";

const nothing = () => undefined;

export function LettersAndDigits() {
  return (
    <Form onFormSubmit={nothing}>
      <CodeInput
        length={8}
        groups={[4, 4]}
        validationType="alphanumeric"
        label="Code de réservation"
        defaultValue="K7Q2"
      />
    </Form>
  );
}`,"hidden-digits":`import { CodeInput } from "./ui/code-input";
import { Form } from "./ui/form";

const nothing = () => undefined;

export function HiddenDigits() {
  return (
    <Form onFormSubmit={nothing}>
      <CodeInput length={4} mask label="Code PIN" defaultValue="20" />
    </Form>
  );
}`,disabled:`import { CodeInput } from "./ui/code-input";
import { Form } from "./ui/form";

export function Disabled() {
  return (
    <Form>
      <CodeInput disabled defaultValue="482" />
    </Form>
  );
}`}};export{e as default};