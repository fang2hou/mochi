var e={texts:{agenda:`Ordre du jour`,agendaNote:`Faites glisser une poignée, ou sélectionnez-la et utilisez les flèches du clavier.`,fixedRow:`Ligne fixe`,fixedRowNote:`Une ligne fixe reste en place pendant que les autres changent d’ordre.`,controls:`Commandes et lignes de hauteurs différentes`,scrolling:`Dans une liste qui défile`,scrollingNote:`Près du bord, la liste continue de défiler pendant le déplacement.`,agendaName:`Ordre du jour`,budget:`Budget du prochain trimestre`,hiring:`Point sur les recrutements`,office:`Déménagement des bureaux`,questions:`Questions`,min5:`5 min`,min10:`10 min`,min15:`15 min`,min20:`20 min`,columnsName:`Colonnes à exporter`,name:`Nom`,team:`Service`,mail:`Adresse e-mail`,joined:`Date d’arrivée`,firstDayName:`Premier jour`,laptop:`Retirer l’ordinateur`,laptopNote:`Au comptoir du 3e étage`,tour:`Visite des bureaux`,lunch:`Déjeuner d’équipe`,lunchNote:`À midi dans le hall`,required:e=>`Rendre obligatoire « ${e} »`,remove:e=>`Supprimer « ${e} »`,visitName:`Visites du jour`,station:`Librairie de la gare`,bakery:`Boulangerie de la côte`,clinic:`Clinique du centre`,school:`École des Tilleuls`,library:`Bibliothèque municipale`,florist:`Fleuriste du coin`,museum:`Musée d’histoire locale`,cafe:`Café des quais`},code:{agenda:`import { useState } from "react";
import { SortableList } from "./ui/sortable-list";

export function Agenda() {
  const [topics, setTopics] = useState([
    { id: "budget", title: "Budget du prochain trimestre", length: "20 min" },
    { id: "hiring", title: "Point sur les recrutements", length: "10 min" },
    { id: "office", title: "Déménagement des bureaux", length: "15 min" },
    { id: "questions", title: "Questions", length: "5 min" },
  ]);
  return (
    <SortableList
      label="Ordre du jour"
      items={topics}
      itemKey={({ id }) => id}
      itemName={({ title }) => title}
      onItemsChange={setTopics}
      style={{ width: 360 }}
    >
      {({ title, length }) => (
        <>
          <span style={{ flex: 1, minWidth: 0 }}>{title}</span>
          <span
            className="ui-tabular"
            style={{
              color: "var(--color-text-3)",
              fontSize: "var(--text-note)",
              whiteSpace: "nowrap",
            }}
          >
            {length}
          </span>
        </>
      )}
    </SortableList>
  );
}`,"fixed-row":`import { useState } from "react";
import { SortableList } from "./ui/sortable-list";

export function FixedRow() {
  const [columns, setColumns] = useState([
    { id: "name", title: "Nom" },
    { id: "team", title: "Service" },
    { id: "mail", title: "Adresse e-mail" },
    { id: "joined", title: "Date d’arrivée" },
  ]);
  return (
    <SortableList
      label="Colonnes à exporter"
      items={columns}
      itemKey={({ id }) => id}
      itemName={({ title }) => title}
      isFixed={({ id }) => id === "name"}
      onItemsChange={setColumns}
      style={{ width: 280 }}
    >
      {({ title }) => title}
    </SortableList>
  );
}`,"with-controls":`import { Trash2 } from "lucide-react";
import { useState } from "react";
import { IconButton } from "./ui/button";
import { Icon } from "./ui/icon";
import { SortableList } from "./ui/sortable-list";
import { Switch } from "./ui/switch";

export function WithControls() {
  const [steps, setSteps] = useState([
    {
      id: "laptop",
      title: "Retirer l’ordinateur",
      note: "Au comptoir du 3e étage",
      isRequired: true,
    },
    { id: "tour", title: "Visite des bureaux", isRequired: false },
    {
      id: "lunch",
      title: "Déjeuner d’équipe",
      note: "À midi dans le hall",
      isRequired: false,
    },
  ]);
  return (
    <SortableList
      label="Premier jour"
      items={steps}
      itemKey={({ id }) => id}
      itemName={({ title }) => title}
      onItemsChange={setSteps}
      style={{ width: 360 }}
    >
      {({ id, title, note, isRequired }) => (
        <>
          <span className="ui-ink-box" style={{ flex: 1, minWidth: 0 }}>
            <span>{title}</span>
            {note !== undefined && (
              <span
                style={{
                  color: "var(--color-text-2)",
                  fontSize: "var(--text-note)",
                  lineHeight: "var(--leading-note)",
                }}
              >
                {note}
              </span>
            )}
          </span>
          <Switch
            size="small"
            label={\`Rendre obligatoire \\xAB \${title} \\xBB\`}
            checked={isRequired}
            onCheckedChange={(checked) =>
              setSteps((all) =>
                all.map((each) =>
                  each.id === id ? { ...each, isRequired: checked } : each,
                ),
              )
            }
          />
          <IconButton
            label={\`Supprimer \\xAB \${title} \\xBB\`}
            size="compact"
            tone="plain"
            tooltip={false}
            disabled={steps.length === 1}
            onClick={() =>
              setSteps((all) => all.filter((each) => each.id !== id))
            }
          >
            <Icon icon={Trash2} />
          </IconButton>
        </>
      )}
    </SortableList>
  );
}`,scrolling:`import { useState } from "react";
import { ScrollArea } from "./ui/scroll-area";
import { SortableList } from "./ui/sortable-list";

export function Scrolling() {
  const [visits, setVisits] = useState([
    { id: "station", title: "Librairie de la gare" },
    { id: "bakery", title: "Boulangerie de la côte" },
    { id: "clinic", title: "Clinique du centre" },
    { id: "school", title: "École des Tilleuls" },
    { id: "library", title: "Bibliothèque municipale" },
    { id: "florist", title: "Fleuriste du coin" },
    { id: "museum", title: "Musée d’histoire locale" },
    { id: "cafe", title: "Café des quais" },
  ]);
  return (
    <ScrollArea style={{ width: 320, height: 240 }}>
      <SortableList
        label="Visites du jour"
        items={visits}
        itemKey={({ id }) => id}
        itemName={({ title }) => title}
        onItemsChange={setVisits}
        style={{ padding: "var(--space-4) var(--space-8) var(--space-8)" }}
      >
        {({ title }, index) => (
          <>
            <span
              className="ui-tabular"
              style={{ minWidth: "1.2em", color: "var(--color-text-3)" }}
            >
              {index + 1}
            </span>
            <span style={{ flex: 1, minWidth: 0 }}>{title}</span>
          </>
        )}
      </SortableList>
    </ScrollArea>
  );
}`}};export{e as default};