var e={texts:{article:`Article`,articleNote:`Les éléments HTML courants reçoivent leur style de Prose, si bien que la sortie d’un moteur Markdown n’a besoin d’aucune classe.`,answer:`Réponse dans une discussion`,answerNote:`MessageContent reprend la même mise en forme avec size="compact".`,blocks:`Tableau et code`,blocksNote:`ProseTable défile horizontalement lorsqu’un tableau large manque de place.`,notes:`Notes de bas de page`,notesNote:`Le numéro mène à la note qui s’éclaire, et la flèche ramène au texte.`,sizes:`Tailles`,title:`Des réunions qui finissent à l’heure`,lead:`La plupart des réunions s’éternisent parce que personne n’a défini à quoi elles servent.`,h1:`Décider avant d’inviter`,p1:`Écrivez en une phrase ce qui aura changé à la sortie. Si vous n’y arrivez pas, envoyez plutôt un message.`,listTitle:`Chaque invitation précise`,points:[`ce qui doit être tranché`,`qui prend la décision`,`ce qu’il faut lire à l’avance`],quote:`Nous avons réduit notre point hebdomadaire de soixante à vingt minutes, et le reste ne manque à personne.`,quoteBy:`Camille Moreau, directrice des opérations`,h2:`Commencer par le point le plus difficile`,p2Start:`Les dix premières minutes sont `,p2Strong:`celles où l’attention est la plus vive`,p2End:`, si bien que la question qui demande tout le monde passe en premier. Ce qui ne concerne que deux personnes attend que les autres soient partis.`,steps:[`Formulez la question en suspens.`,`Laissez chacun s’exprimer une fois.`,`Notez la décision avec un nom et une date.`],figure:`Durée moyenne d’une réunion hebdomadaire en minutes`,months:[`Janvier`,`Février`,`Mars`],answerStart:`Vous avez `,answerStrong:`trois après-midis libres`,answerEnd:` la semaine prochaine. Le mardi convient le mieux à tout le monde :`,answerPoints:[`Mardi, de 14 h à 16 h, les six personnes sont libres`,`Jeudi, de 15 h à 17 h, une personne est absente`],answerLast:`Voulez-vous que je réserve la salle pour mardi ?`,tableIntro:`Chaque offre comporte ses propres limites.`,plan:`Offre`,people:`Membres`,storage:`Stockage`,price:`Par mois`,plans:[`Découverte`,`Équipe`,`Entreprise`],counts:[`5`,`50`,`Illimité`],space:[`10 Go`,`200 Go`,`2 To`],prices:[`0 €`,`12 €`,`29 €`],codeIntro:`Pour définir la limite depuis un script :`,notesText:`Une courte pause toutes les cinquante minutes maintient l’attention`,notesMore:`, et marcher quelques pas fonctionne mieux qu’un café`,note1:`Enquête menée auprès de 214 salariés au printemps 2026.`,note2:`Mesure interne réalisée sur six semaines.`,back:`Retour au texte`,sources:`Citations`,sourcesNote:`ProseCitations transforme chaque [1] du texte en citation, y compris dans le rendu d’un moteur Markdown.`,place:`Intranet de l’entreprise`},code:{article:`import { BarChart } from "./ui/chart";
import { Prose } from "./ui/prose";

export function Article() {
  return (
    <Prose>
      <h1>Des réunions qui finissent à l’heure</h1>
      <p>
        La plupart des réunions s’éternisent parce que personne n’a défini à
        quoi elles servent.
      </p>
      <h2>Décider avant d’inviter</h2>
      <p>
        Écrivez en une phrase ce qui aura changé à la sortie. Si vous n’y
        arrivez pas, envoyez plutôt un message.
      </p>
      <h3>Chaque invitation précise</h3>
      <ul>
        <li>ce qui doit être tranché</li>
        <li>qui prend la décision</li>
        <li>ce qu’il faut lire à l’avance</li>
      </ul>
      <blockquote>
        <p>
          Nous avons réduit notre point hebdomadaire de soixante à vingt
          minutes, et le reste ne manque à personne.
        </p>
        <footer>Camille Moreau, directrice des opérations</footer>
      </blockquote>
      <h2>Commencer par le point le plus difficile</h2>
      <p>
        {"Les dix premières minutes sont "}
        <em>celles où l’attention est la plus vive</em>, si bien que la question
        qui demande tout le monde passe en premier. Ce qui ne concerne que deux
        personnes attend que les autres soient partis.
      </p>
      <ol>
        <li>Formulez la question en suspens.</li>
        <li>Laissez chacun s’exprimer une fois.</li>
        <li>Notez la décision avec un nom et une date.</li>
      </ol>
      <figure>
        <BarChart
          label="Durée moyenne d’une réunion hebdomadaire en minutes"
          height={180}
          xKey="month"
          xFormat={{ month: "long" }}
          config={{
            minutes: {
              label: "Durée moyenne d’une réunion hebdomadaire en minutes",
            },
          }}
          data={[
            { month: new Date(2026, 0), minutes: 60 },
            { month: new Date(2026, 1), minutes: 38 },
            { month: new Date(2026, 2), minutes: 20 },
          ]}
        />
        <figcaption>
          Durée moyenne d’une réunion hebdomadaire en minutes
        </figcaption>
      </figure>
    </Prose>
  );
}`,"answer-in-chat":`import { Message, MessageContent } from "./ui/message";

export function AnswerInChat() {
  return (
    <Message from="agent" style={{ width: 440 }}>
      <MessageContent>
        <p>
          {"Vous avez "}
          <strong>trois après-midis libres</strong>
          {
            " la semaine prochaine. Le mardi convient le mieux à tout le monde :"
          }
        </p>
        <ul>
          <li>Mardi, de 14 h à 16 h, les six personnes sont libres</li>
          <li>Jeudi, de 15 h à 17 h, une personne est absente</li>
        </ul>
        <p>Voulez-vous que je réserve la salle pour mardi ?</p>
      </MessageContent>
    </Message>
  );
}`,"table-and-code":`import { CodeBlock } from "./ui/code-block";
import { Prose, ProseTable } from "./ui/prose";

export function TableAndCode() {
  return (
    <Prose>
      <p>Chaque offre comporte ses propres limites.</p>
      <ProseTable>
        <thead>
          <tr>
            <th>Offre</th>
            <th>Membres</th>
            <th>Stockage</th>
            <th>Par mois</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <th scope="row">Découverte</th>
            <td>5</td>
            <td>10 Go</td>
            <td>0 €</td>
          </tr>
          <tr>
            <th scope="row">Équipe</th>
            <td>50</td>
            <td>200 Go</td>
            <td>12 €</td>
          </tr>
          <tr>
            <th scope="row">Entreprise</th>
            <td>Illimité</td>
            <td>2 To</td>
            <td>29 €</td>
          </tr>
        </tbody>
      </ProseTable>
      <p>Pour définir la limite depuis un script :</p>
      <CodeBlock
        fileName="limits.ts"
        code={\`import { setLimit } from "./plans";

await setLimit("team", { members: 50 });\`}
      />
    </Prose>
  );
}`,footnotes:`import { Prose } from "./ui/prose";

export function Footnotes() {
  return (
    <Prose>
      <p>
        Une courte pause toutes les cinquante minutes maintient l’attention
        <sup>
          <a id="ref-1" href="#note-1">
            1
          </a>
        </sup>
        , et marcher quelques pas fonctionne mieux qu’un café
        <sup>
          <a id="ref-2" href="#note-2">
            2
          </a>
        </sup>
      </p>
      <section data-footnotes>
        <ol>
          <li id="note-1">
            Enquête menée auprès de 214 salariés au printemps 2026.{" "}
            <a href="#ref-1" aria-label="Retour au texte">
              ↩
            </a>
          </li>
          <li id="note-2">
            Mesure interne réalisée sur six semaines.{" "}
            <a href="#ref-2" aria-label="Retour au texte">
              ↩
            </a>
          </li>
        </ol>
      </section>
    </Prose>
  );
}`,"with-citations":`import { Prose, ProseCitations } from "./ui/prose";

export function WithCitations() {
  return (
    <Prose>
      <ProseCitations
        sources={[
          {
            title: "Enquête menée auprès de 214 salariés au printemps 2026.",
            place: "Intranet de l’entreprise",
          },
          {
            title: "Mesure interne réalisée sur six semaines.",
            place: "Intranet de l’entreprise",
          },
        ]}
      >
        <p>
          Une courte pause toutes les cinquante minutes maintient l’attention[1]
          , et marcher quelques pas fonctionne mieux qu’un café[2]
        </p>
      </ProseCitations>
    </Prose>
  );
}`,sizes:`import { Prose } from "./ui/prose";

export function Sizes() {
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--space-5)" }}>
      <Prose size="regular">
        <h2>Décider avant d’inviter</h2>
        <p>
          Écrivez en une phrase ce qui aura changé à la sortie. Si vous n’y
          arrivez pas, envoyez plutôt un message.
        </p>
      </Prose>
      <Prose size="compact">
        <h2>Décider avant d’inviter</h2>
        <p>
          Écrivez en une phrase ce qui aura changé à la sortie. Si vous n’y
          arrivez pas, envoyez plutôt un message.
        </p>
      </Prose>
    </div>
  );
}`}};export{e as default};