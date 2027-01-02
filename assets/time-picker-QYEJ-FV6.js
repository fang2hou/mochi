var e={texts:{range:`Plage horaire`,meeting:`Réunion`,booking:`Réservation de salle`,to:`–`,withCalendar:`Avec Calendar`,dayTime:`Date et heure`,done:`Terminé`,basic:`Exemple de base`,openNote:`Avec inline, la liste d’heures reste affichée dans la page sans champ d’ouverture.`,open:`Affichage intégré`,rangeLimitsNote:`Une plage ne peut pas chevaucher un créneau indisponible, mais peut se terminer là où il commence.`,rangeLimits:`Limites et créneaux indisponibles`,nightShift:`Horaires de nuit`,nightNote:`Une heure de fin antérieure ou égale à l’heure de début passe au lendemain.`,night:`Passage de minuit`,rangeNote:`Modifier l’heure de début décale l’heure de fin afin de conserver la durée.`,start:`Heure de début`,empty:`Vide`,kept:`Sans bouton effacer`,keptNote:`Avec clearable={false}, l’heure choisie peut être modifiée mais pas effacée.`,limits:`Plage et pas`,limitsNote:`min, max et step définissent la liste\xA0: ici toutes les 30 minutes de 9:00 à 18:00.`,taken:`Heures indisponibles`,takenNote:`Les heures pour lesquelles unavailable renvoie true restent visibles mais ne peuvent pas être choisies.`,inField:`Dans un formulaire`,inFieldNote:`Libellé, description, erreur, name, required et réinitialisation fonctionnent comme sur tout autre champ.`,reminder:`Rappel quotidien`,reminderHelp:`Envoyé les jours ouvrés à cette heure`,needTime:`Choisissez une heure`,save:`Enregistrer`,clearIt:`Réinitialiser`,dayAndTime:`Date et heure`,day:`Date`,time:`Heure`,disabled:`Désactivé`,langs:`Langues`,advice:`Conseils`,adviceDo1:`Utilisez un pas adapté à la planification, comme 15 ou 30 minutes.`,adviceDont1:`N’offrez pas chaque minute\xA0: la liste devient trop longue à parcourir.`,adviceDo2:`Utiliser mode="range" pour saisir une heure de début et de fin tout en conservant la durée.`,adviceDont2:`Ne placez pas deux sélecteurs d’heure côte à côte pour un même rendez-vous.`,end:`Heure de fin`},code:{basic:`import { useState } from "react";
import { TimePicker } from "./ui/time-picker";

export function Basic() {
  const [time, setTime] = useState("09:30");
  return (
    <TimePicker
      label="Heure de début"
      value={time}
      onValueChange={setTime}
      style={{ width: 180 }}
    />
  );
}`,range:`import { useState } from "react";
import { type ClockRange, TimePicker } from "./ui/time-picker";

export function Range() {
  const [range, setRange] = useState<ClockRange>({
    start: "10:00",
    end: "11:30",
  });
  return (
    <TimePicker
      mode="range"
      label="Réunion"
      value={range}
      onValueChange={setRange}
      style={{ width: 220 }}
    />
  );
}`,empty:`import { TimePicker } from "./ui/time-picker";

export function Empty() {
  return <TimePicker label="Heure de début" style={{ width: 180 }} />;
}`,"without-clear":`import { TimePicker } from "./ui/time-picker";

export function WithoutClear() {
  return (
    <TimePicker
      label="Heure de début"
      clearable={false}
      defaultValue="09:30"
      style={{ width: 180 }}
    />
  );
}`,"hours-and-steps":`import { TimePicker } from "./ui/time-picker";

export function HoursAndSteps() {
  return (
    <TimePicker
      label="Heure de début"
      min="09:00"
      max="18:00"
      step={30}
      defaultValue="13:30"
      style={{ width: 180 }}
    />
  );
}`,unavailable:`import { TimePicker } from "./ui/time-picker";

export function Unavailable() {
  return (
    <TimePicker
      label="Heure de début"
      min="09:00"
      max="18:00"
      step={30}
      unavailable={(time) => time >= "12:00" && time < "13:00"}
      defaultValue="11:00"
      style={{ width: 180 }}
    />
  );
}`,"range-with-limits":`import { TimePicker } from "./ui/time-picker";

export function RangeWithLimits() {
  return (
    <TimePicker
      mode="range"
      label="Réservation de salle"
      min="09:00"
      max="18:00"
      step={30}
      unavailable={(time) => time >= "12:00" && time < "13:00"}
      defaultValue={{ start: "10:00", end: "11:00" }}
      style={{ width: 220 }}
    />
  );
}`,"past-midnight":`import { TimePicker } from "./ui/time-picker";

export function PastMidnight() {
  return (
    <TimePicker
      mode="range"
      label="Horaires de nuit"
      defaultValue={{ start: "22:00", end: "06:00" }}
      style={{ width: 220 }}
    />
  );
}`,"open-times":`import { useState } from "react";
import { type ClockRange, TimePicker } from "./ui/time-picker";

export function OpenTimes() {
  const [range, setRange] = useState<ClockRange>({
    start: "10:00",
    end: "11:30",
  });
  return (
    <TimePicker
      inline
      mode="range"
      label="Réunion"
      value={range}
      onValueChange={setRange}
    />
  );
}`,disabled:`import { TimePicker } from "./ui/time-picker";

export function Disabled() {
  return (
    <TimePicker
      disabled
      label="Heure de début"
      defaultValue="09:30"
      style={{ width: 180 }}
    />
  );
}`,languages:`import { TimePicker } from "./ui/time-picker";

export function Languages() {
  const night = { start: "22:00", end: "06:00" };
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--space-5)" }}>
      <TimePicker
        mode="range"
        locale="en"
        label="Réunion"
        defaultValue={night}
      />
      <TimePicker
        mode="range"
        locale="ja"
        label="Réunion"
        defaultValue={night}
      />
      <TimePicker
        mode="range"
        locale="zh"
        label="Réunion"
        defaultValue={night}
      />
      <TimePicker
        mode="range"
        locale="zh-Hant"
        label="Réunion"
        defaultValue={night}
      />
      <TimePicker
        mode="range"
        locale="ko"
        label="Réunion"
        defaultValue={night}
      />
      <TimePicker
        mode="range"
        locale="fr"
        label="Réunion"
        defaultValue={night}
      />
    </div>
  );
}`,"date-and-time":`import { DatePicker } from "./ui/date-picker";
import { Field, FieldLabel } from "./ui/field";
import { FormRow } from "./ui/form";
import { TimePicker } from "./ui/time-picker";

export function DateAndTime() {
  return (
    <FormRow least={160} style={{ width: 400 }}>
      <Field>
        <FieldLabel>Date</FieldLabel>
        <DatePicker label="Date" defaultValue="2026-12-17" />
      </Field>
      <Field>
        <FieldLabel>Heure</FieldLabel>
        <TimePicker
          mode="range"
          label="Heure"
          defaultValue={{ start: "14:00", end: "15:00" }}
        />
      </Field>
    </FormRow>
  );
}`,"with-calendar":`import { CalendarClock } from "lucide-react";
import { type CSSProperties, useRef, useState } from "react";
import { Button } from "./ui/button";
import { Calendar } from "./ui/calendar";
import { parseIso } from "./ui/calendar-days";
import { Drawer, DrawerClose, DrawerContent, DrawerTrigger } from "./ui/drawer";
import { fieldTriggerClass } from "./ui/field-box";
import { Icon } from "./ui/icon";
import {
  Popover,
  PopoverClose,
  PopoverContent,
  PopoverTrigger,
} from "./ui/popover";
import { useNarrow } from "./ui/use-narrow";
import { formatDate } from "./ui/time-format";
import { type ClockRange, TimePicker } from "./ui/time-picker";
import { useUiLocale } from "./ui/ui-text";

export function WithCalendar() {
  const locale = useUiLocale();
  const [day, setDay] = useState("2026-12-17");
  const [range, setRange] = useState<ClockRange>({
    start: "10:00",
    end: "11:30",
  });
  const place = useRef<HTMLDivElement>(null);
  const [open, setOpen] = useState(false);
  const isPhone = useNarrow(600);
  const date = parseIso(day);
  const written = date
    ? formatDate(new Date(date.year, date.month, date.day).getTime(), locale)
    : "";
  const field = {
    "aria-label": "Date et heure",
    className: fieldTriggerClass("regular"),
    style: { width: 260 },
    children: (
      <>
        <span className="ui-tabular">
          {written} {range.start}–{range.end}
        </span>
        <Icon icon={CalendarClock} />
      </>
    ),
  };
  const days = (
    <Calendar
      value={day}
      onValueChange={setDay}
      clearable={false}
      style={{ width: isPhone ? "100%" : 252, padding: 0 }}
    />
  );
  const times = (
    <TimePicker
      inline
      mode="range"
      label="Heure"
      value={range}
      onValueChange={setRange}
      style={{
        flex: "1 1 0",
        minHeight: 0,
        width: isPhone ? "100%" : undefined,
      }}
    />
  );
  if (isPhone)
    return (
      <Drawer side="bottom" open={open} onOpenChange={setOpen}>
        <DrawerTrigger {...field} />
        <DrawerContent aria-label="Date et heure" style={{ height: "100%" }}>
          {days}
          {times}
          <DrawerClose render={<Button tone="primary" />}>Terminé</DrawerClose>
        </DrawerContent>
      </Drawer>
    );
  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger {...field} />
      <PopoverContent
        align="start"
        aria-label="Date et heure"
        initialFocus={place}
        className="ui-encloses"
        style={
          {
            "--enclosed-height": "28px",
            "--enclosed-inset": "var(--space-6)",
            padding: "var(--enclosed-inset)",
            borderRadius: "var(--enclosing-radius)",
          } as CSSProperties
        }
      >
        <div
          ref={place}
          tabIndex={-1}
          style={{ display: "flex", gap: "var(--space-8)", outline: "none" }}
        >
          {days}
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              alignItems: "flex-end",
              gap: "var(--space-4)",
            }}
          >
            {times}
            <PopoverClose render={<Button tone="primary" size="compact" />}>
              Terminé
            </PopoverClose>
          </div>
        </div>
      </PopoverContent>
    </Popover>
  );
}`,"in-form":`import { Button } from "./ui/button";
import { Field, FieldLabel, FieldMessage } from "./ui/field";
import { Form, FormActions, FormSubmit } from "./ui/form";
import { TimePicker } from "./ui/time-picker";

export function InForm() {
  return (
    <Form
      onFormSubmit={async () => {
        await new Promise((resolve) => {
          window.setTimeout(resolve, 900);
        });
      }}
      style={{ width: 280 }}
    >
      <Field
        name="reminder"
        validate={(time) => (time === "" ? "Choisissez une heure" : null)}
      >
        <FieldLabel>Rappel quotidien</FieldLabel>
        <TimePicker label="Rappel quotidien" />
        <FieldMessage>Envoyé les jours ouvrés à cette heure</FieldMessage>
      </Field>
      <FormActions>
        <Button tone="ghost" type="reset">
          Réinitialiser
        </Button>
        <FormSubmit>Enregistrer</FormSubmit>
      </FormActions>
    </Form>
  );
}`}};export{e as default};