var e={texts:{basic:`Largeur`,basicNote:`Faites glisser la poignée sur le bord pour modifier la largeur, ou double-cliquez dessus pour rétablir la largeur initiale.`,both:`Largeur et hauteur`,height:`Hauteur`,limits:`Tailles minimale et maximale`,limitsNote:`Les propriétés minSize et maxSize limitent les dimensions, tandis que snaps définit les paliers d’aimantation lorsque vous faites glisser la poignée.`,controlled:`Taille contrôlée`,disabled:`État désactivé`,advice:`Bonnes pratiques`,doText:`Utilisez ce cadre pour permettre aux lecteurs de vérifier comment un composant s’adapte à différentes largeurs.`,dontText:`Ne l’utilisez pas pour diviser les volets d’une application\xA0: utilisez plutôt Panneaux redimensionnables.`,letterTitle:`Report du déjeuner d’équipe`,letterText:`Le déjeuner d’équipe prévu jeudi est décalé à vendredi midi et demi à cause de la mise en production. La table au bistrot rue Oberkampf est maintenue.`,device:`Taille d’appareil`,phone:`Mobile`,tablet:`Tablette`,projects:`Projets`},code:{basic:`import { ResizableFrame } from "./ui/resizable-frame";

export function Basic() {
  return (
    <ResizableFrame
      defaultSize={{ width: 420 }}
      minSize={{ width: 200 }}
      style={{ padding: "var(--space-10)" }}
    >
      <strong>Report du déjeuner d’équipe</strong>
      <p style={{ margin: "var(--space-3) 0 0" }}>
        Le déjeuner d’équipe prévu jeudi est décalé à vendredi midi et demi à
        cause de la mise en production. La table au bistrot rue Oberkampf est
        maintenue.
      </p>
    </ResizableFrame>
  );
}`,both:`import { ResizableFrame } from "./ui/resizable-frame";

export function Both() {
  return (
    <ResizableFrame
      axis="both"
      defaultSize={{ width: 360, height: 200 }}
      minSize={{ width: 200, height: 120 }}
      maxSize={{ height: 360 }}
      style={{ padding: "var(--space-10)" }}
    >
      <strong>Report du déjeuner d’équipe</strong>
      <p style={{ margin: "var(--space-3) 0 0" }}>
        Le déjeuner d’équipe prévu jeudi est décalé à vendredi midi et demi à
        cause de la mise en production. La table au bistrot rue Oberkampf est
        maintenue.
      </p>
    </ResizableFrame>
  );
}`,height:`import { ResizableFrame } from "./ui/resizable-frame";
import { ScrollArea } from "./ui/scroll-area";

export function Height() {
  return (
    <ResizableFrame
      axis="height"
      defaultSize={{ width: 360, height: 160 }}
      minSize={{ height: 96 }}
      maxSize={{ height: 280 }}
    >
      <ScrollArea style={{ height: "100%" }}>
        <div style={{ padding: "var(--space-10)" }}>
          <strong>Report du déjeuner d’équipe</strong>
          <p style={{ margin: "var(--space-3) 0 0" }}>
            Le déjeuner d’équipe prévu jeudi est décalé à vendredi midi et demi
            à cause de la mise en production. La table au bistrot rue Oberkampf
            est maintenue.
          </p>
          <p style={{ margin: "var(--space-3) 0 0" }}>
            Le déjeuner d’équipe prévu jeudi est décalé à vendredi midi et demi
            à cause de la mise en production. La table au bistrot rue Oberkampf
            est maintenue.
          </p>
        </div>
      </ScrollArea>
    </ResizableFrame>
  );
}`,limits:`import { ResizableFrame } from "./ui/resizable-frame";

export function Limits() {
  return (
    <ResizableFrame
      defaultSize={{ width: 320 }}
      minSize={{ width: 240 }}
      maxSize={{ width: 480 }}
      snaps={{ width: [240, 320, 400, 480] }}
      style={{ padding: "var(--space-10)" }}
    >
      <strong>Report du déjeuner d’équipe</strong>
      <p style={{ margin: "var(--space-3) 0 0" }}>
        Le déjeuner d’équipe prévu jeudi est décalé à vendredi midi et demi à
        cause de la mise en production. La table au bistrot rue Oberkampf est
        maintenue.
      </p>
    </ResizableFrame>
  );
}`,controlled:`import { Smartphone, Tablet } from "lucide-react";
import { useState } from "react";
import { ResizableFrame } from "./ui/resizable-frame";
import { SegmentedControl } from "./ui/segmented-control";

export function Controlled() {
  const [width, setWidth] = useState(390);
  return (
    <div
      style={{
        display: "grid",
        gridTemplateColumns: "minmax(0, 1fr)",
        gap: "var(--space-8)",
        width: "100%",
      }}
    >
      <SegmentedControl
        label="Taille d’appareil"
        options={[
          { value: "390", label: "Mobile", icon: Smartphone },
          { value: "640", label: "Tablette", icon: Tablet },
        ]}
        value={width === 390 ? "390" : width === 640 ? "640" : undefined}
        onValueChange={(next) => setWidth(Number(next))}
      />
      <ResizableFrame
        size={{ width }}
        onSizeChange={(size) => setWidth(size.width ?? width)}
        minSize={{ width: 240 }}
        style={{ padding: "var(--space-10)" }}
      >
        <strong>Report du déjeuner d’équipe</strong>
        <p style={{ margin: "var(--space-3) 0 0" }}>
          Le déjeuner d’équipe prévu jeudi est décalé à vendredi midi et demi à
          cause de la mise en production. La table au bistrot rue Oberkampf est
          maintenue.
        </p>
      </ResizableFrame>
    </div>
  );
}`,disabled:`import { ResizableFrame } from "./ui/resizable-frame";

export function Disabled() {
  return (
    <ResizableFrame
      disabled
      defaultSize={{ width: 320 }}
      style={{ padding: "var(--space-10)" }}
    >
      <strong>Report du déjeuner d’équipe</strong>
    </ResizableFrame>
  );
}`}};export{e as default};