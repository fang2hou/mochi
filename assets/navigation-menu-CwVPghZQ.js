var e={texts:{basic:`Exemple de base`,basicNote:`Un même panneau se déplace vers la rubrique survolée et s’adapte à son contenu selon columns.`,current:`Page actuelle`,currentNote:`active indique la page en cours, y compris aux lecteurs d’écran.`,narrow:`Dans un espace étroit`,narrowNote:`Lorsque les rubriques ne tiennent plus sur la ligne, elles basculent d’elles-mêmes dans un tiroir.`,brand:`Balise`,product:`Produit`,calendar:`Calendrier`,calendarText:`Voir les disponibilités et réserver une salle`,documents:`Documents`,documentsText:`Écrire à plusieurs avec un historique clair`,chat:`Messagerie`,chatText:`Questions courtes, réponses rapides`,invoices:`Factures`,invoicesText:`Envoyer les factures et suivre les règlements`,resources:`Ressources`,guides:`Guides`,courses:`Formations`,news:`Nouveautés`,help:`Centre d’aide`,prices:`Tarifs`,overview:`Aperçu`,signIn:`Connexion`},code:{"site-head":`import {
  BookOpen,
  CalendarDays,
  FileText,
  GraduationCap,
  LifeBuoy,
  MessagesSquare,
  Newspaper,
  ReceiptText,
} from "lucide-react";
import { Button } from "./ui/button";
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
} from "./ui/navigation-menu";

export function SiteHead() {
  return (
    <header
      style={{
        display: "flex",
        alignItems: "center",
        gap: "var(--space-8)",
        width: "100%",
      }}
    >
      <strong style={{ fontSize: "var(--text-heading)" }}>Balise</strong>
      <NavigationMenu>
        <NavigationMenuList>
          <NavigationMenuItem>
            <NavigationMenuTrigger>Produit</NavigationMenuTrigger>
            <NavigationMenuContent columns={2}>
              <NavigationMenuLink
                href="#/navigation-menu/site-head"
                icon={CalendarDays}
                description="Voir les disponibilités et réserver une salle"
              >
                Calendrier
              </NavigationMenuLink>
              <NavigationMenuLink
                href="#/navigation-menu/site-head"
                icon={FileText}
                description="Écrire à plusieurs avec un historique clair"
              >
                Documents
              </NavigationMenuLink>
              <NavigationMenuLink
                href="#/navigation-menu/site-head"
                icon={MessagesSquare}
                description="Questions courtes, réponses rapides"
              >
                Messagerie
              </NavigationMenuLink>
              <NavigationMenuLink
                href="#/navigation-menu/site-head"
                icon={ReceiptText}
                description="Envoyer les factures et suivre les règlements"
              >
                Factures
              </NavigationMenuLink>
            </NavigationMenuContent>
          </NavigationMenuItem>
          <NavigationMenuItem>
            <NavigationMenuTrigger>Ressources</NavigationMenuTrigger>
            <NavigationMenuContent>
              <NavigationMenuLink
                href="#/navigation-menu/site-head"
                icon={BookOpen}
              >
                Guides
              </NavigationMenuLink>
              <NavigationMenuLink
                href="#/navigation-menu/site-head"
                icon={GraduationCap}
              >
                Formations
              </NavigationMenuLink>
              <NavigationMenuLink
                href="#/navigation-menu/site-head"
                icon={Newspaper}
              >
                Nouveautés
              </NavigationMenuLink>
              <NavigationMenuLink
                href="#/navigation-menu/site-head"
                icon={LifeBuoy}
              >
                Centre d’aide
              </NavigationMenuLink>
            </NavigationMenuContent>
          </NavigationMenuItem>
          <NavigationMenuItem>
            <NavigationMenuLink href="#/navigation-menu/site-head">
              Tarifs
            </NavigationMenuLink>
          </NavigationMenuItem>
        </NavigationMenuList>
      </NavigationMenu>
      <Button tone="ghost">Connexion</Button>
    </header>
  );
}`,"current-page":`import {
  NavigationMenu,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
} from "./ui/navigation-menu";

export function CurrentPage() {
  return (
    <NavigationMenu>
      <NavigationMenuList>
        <NavigationMenuItem>
          <NavigationMenuLink href="#/navigation-menu/current-page">
            Aperçu
          </NavigationMenuLink>
        </NavigationMenuItem>
        <NavigationMenuItem>
          <NavigationMenuLink href="#/navigation-menu/current-page" active>
            Tarifs
          </NavigationMenuLink>
        </NavigationMenuItem>
        <NavigationMenuItem>
          <NavigationMenuLink href="#/navigation-menu/current-page">
            Centre d’aide
          </NavigationMenuLink>
        </NavigationMenuItem>
      </NavigationMenuList>
    </NavigationMenu>
  );
}`,"narrow-place":`import { BookOpen, CalendarDays, FileText, Newspaper } from "lucide-react";
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
} from "./ui/navigation-menu";

export function NarrowPlace() {
  return (
    <header
      style={{
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        width: 200,
      }}
    >
      <strong style={{ fontSize: "var(--text-heading)" }}>Balise</strong>
      <NavigationMenu style={{ display: "grid", justifyItems: "end" }}>
        <NavigationMenuList>
          <NavigationMenuItem>
            <NavigationMenuTrigger>Produit</NavigationMenuTrigger>
            <NavigationMenuContent>
              <NavigationMenuLink
                href="#/navigation-menu/narrow-place"
                icon={CalendarDays}
                description="Voir les disponibilités et réserver une salle"
              >
                Calendrier
              </NavigationMenuLink>
              <NavigationMenuLink
                href="#/navigation-menu/narrow-place"
                icon={FileText}
                description="Écrire à plusieurs avec un historique clair"
              >
                Documents
              </NavigationMenuLink>
            </NavigationMenuContent>
          </NavigationMenuItem>
          <NavigationMenuItem>
            <NavigationMenuTrigger>Ressources</NavigationMenuTrigger>
            <NavigationMenuContent>
              <NavigationMenuLink
                href="#/navigation-menu/narrow-place"
                icon={BookOpen}
              >
                Guides
              </NavigationMenuLink>
              <NavigationMenuLink
                href="#/navigation-menu/narrow-place"
                icon={Newspaper}
              >
                Nouveautés
              </NavigationMenuLink>
            </NavigationMenuContent>
          </NavigationMenuItem>
          <NavigationMenuItem>
            <NavigationMenuLink href="#/navigation-menu/narrow-place">
              Tarifs
            </NavigationMenuLink>
          </NavigationMenuItem>
        </NavigationMenuList>
      </NavigationMenu>
    </header>
  );
}`}};export{e as default};