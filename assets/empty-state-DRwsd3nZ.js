var e={texts:{basic:`Exemple de base`,forms:`Icône et titre`,titleOnly:`Titre seul`,loading:`État de chargement`,searching:`Recherche dans les documents…`,documents:`Documents`,none:`Aucun document`,noneText:`Les documents créés ou importés s’afficheront ici.`,importIt:`Importer`,create:`Nouveau document`,results:`Résultats`,noMatch:`Aucun document pour « devis »`,nothing:`Aucun résultat`},code:{basic:`import { FileText, Plus } from "lucide-react";
import { Button } from "./ui/button";
import { Card, CardHeader, CardTitle } from "./ui/card";
import { EmptyState } from "./ui/empty-state";
import { Icon } from "./ui/icon";

export function Basic() {
  return (
    <Card style={{ width: 420 }}>
      <CardHeader>
        <CardTitle>Documents</CardTitle>
      </CardHeader>
      <EmptyState
        icon={FileText}
        title="Aucun document"
        description="Les documents créés ou importés s’afficheront ici."
        actions={
          <>
            <Button tone="ghost">Importer</Button>
            <Button tone="primary" leading={<Icon icon={Plus} />}>
              Nouveau document
            </Button>
          </>
        }
      />
    </Card>
  );
}`,"icon-and-title":`import { SearchXDuotone } from "lucide-extended-react";
import { Card, CardHeader, CardTitle } from "./ui/card";
import { EmptyState } from "./ui/empty-state";

export function IconAndTitle() {
  return (
    <Card style={{ width: 420 }}>
      <CardHeader>
        <CardTitle>Résultats</CardTitle>
      </CardHeader>
      <EmptyState icon={SearchXDuotone} title="Aucun document pour « devis »" />
    </Card>
  );
}`,"title-only":`import { Card } from "./ui/card";
import { EmptyState } from "./ui/empty-state";

export function TitleOnly() {
  return (
    <Card style={{ width: 420 }}>
      <EmptyState title="Aucun résultat" />
    </Card>
  );
}`,searching:`import { Card } from "./ui/card";
import { EmptyState } from "./ui/empty-state";
import { Spinner } from "./ui/spinner";

export function Searching() {
  return (
    <Card style={{ width: 420 }}>
      <EmptyState
        icon={<Spinner size={24} />}
        title="Recherche dans les documents…"
      />
    </Card>
  );
}`}};export{e as default};