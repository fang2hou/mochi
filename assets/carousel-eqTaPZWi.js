var e={texts:{basic:`Exemple de base`,sizes:`Tailles`,sizesNote:`itemWidth définit la largeur minimale d’un élément pour en aligner autant que l’espace le permet, et peek règle l’aperçu du suivant.`,count:`Avec compteur`,countNote:`CarouselCount affiche la position sous forme numérique lorsqu’il y a trop d’éléments pour des points.`,controlled:`Contrôlé`,controlledNote:`index et onIndexChange permettent de synchroniser le carrousel avec des vignettes ou des onglets.`,single:`Un élément à la fois`,singleNote:`Avec peek={0}, chaque élément occupe toute la largeur disponible.`,few:`Tout tient à l’écran`,fewNote:`Les boutons et les points disparaissent dès qu’il n’y a plus rien à faire défiler.`,label:`Salles de réunion`,rooms:[`Atelier`,`Verrière`,`Cèdre`,`Patio`,`Belvédère`,`Sérénité`],floors:[`2e étage`,`2e étage`,`3e étage`,`3e étage`,`5e étage`,`6e étage`],steps:[`Créer votre espace`,`Inviter votre équipe`,`Planifier la première semaine`],stepTexts:[`Choisissez un nom que vos collègues reconnaîtront tout de suite.`,`Envoyez un lien d’invitation ou ajoutez votre équipe par e-mail.`,`Placez vos réunions habituelles dans le calendrier.`],stepsLabel:`Premiers pas`,quotes:[`Le point hebdomadaire prend désormais dix minutes.`,`Chacun voit immédiatement qui est d’astreinte.`,`Nous n’échangeons plus des fichiers dans tous les sens.`],people:[`Camille Laurent`,`Thomas Moreau`,`Chloé Lefèvre`],teams:[`Responsable des opérations`,`Responsable support`,`Designer produit`],quotesLabel:`Témoignages`,thumbs:`Miniatures`,gallery:`Chemise en lin`,views:[`Face`,`Col`,`Poignet`,`Ourlet`]},code:{basic:`import {
  Carousel,
  CarouselContent,
  CarouselControls,
  CarouselItem,
} from "./ui/carousel";
import { Surface } from "./ui/surface";

export function Basic() {
  return (
    <Carousel label="Salles de réunion" itemWidth={200}>
      <CarouselContent>
        <CarouselItem>
          <Surface tone="subtle" radius="section" style={{ padding: 20 }}>
            <strong style={{ fontSize: "var(--text-heading)" }}>Atelier</strong>
            <p style={{ margin: "56px 0 0" }}>2e étage</p>
          </Surface>
        </CarouselItem>
        <CarouselItem>
          <Surface tone="subtle" radius="section" style={{ padding: 20 }}>
            <strong style={{ fontSize: "var(--text-heading)" }}>
              Verrière
            </strong>
            <p style={{ margin: "56px 0 0" }}>2e étage</p>
          </Surface>
        </CarouselItem>
        <CarouselItem>
          <Surface tone="subtle" radius="section" style={{ padding: 20 }}>
            <strong style={{ fontSize: "var(--text-heading)" }}>Cèdre</strong>
            <p style={{ margin: "56px 0 0" }}>3e étage</p>
          </Surface>
        </CarouselItem>
        <CarouselItem>
          <Surface tone="subtle" radius="section" style={{ padding: 20 }}>
            <strong style={{ fontSize: "var(--text-heading)" }}>Patio</strong>
            <p style={{ margin: "56px 0 0" }}>3e étage</p>
          </Surface>
        </CarouselItem>
        <CarouselItem>
          <Surface tone="subtle" radius="section" style={{ padding: 20 }}>
            <strong style={{ fontSize: "var(--text-heading)" }}>
              Belvédère
            </strong>
            <p style={{ margin: "56px 0 0" }}>5e étage</p>
          </Surface>
        </CarouselItem>
        <CarouselItem>
          <Surface tone="subtle" radius="section" style={{ padding: 20 }}>
            <strong style={{ fontSize: "var(--text-heading)" }}>
              Sérénité
            </strong>
            <p style={{ margin: "56px 0 0" }}>6e étage</p>
          </Surface>
        </CarouselItem>
      </CarouselContent>
      <CarouselControls />
    </Carousel>
  );
}`,"item-width":`import {
  Carousel,
  CarouselContent,
  CarouselControls,
  CarouselItem,
} from "./ui/carousel";
import { Surface } from "./ui/surface";

export function ItemWidth() {
  return (
    <Carousel label="Salles de réunion" itemWidth={120} gap={8} peek={48}>
      <CarouselContent>
        <CarouselItem>
          <Surface tone="subtle" radius="control" style={{ padding: 14 }}>
            <strong>Atelier</strong>
            <p style={{ margin: 0 }}>2e étage</p>
          </Surface>
        </CarouselItem>
        <CarouselItem>
          <Surface tone="subtle" radius="control" style={{ padding: 14 }}>
            <strong>Verrière</strong>
            <p style={{ margin: 0 }}>2e étage</p>
          </Surface>
        </CarouselItem>
        <CarouselItem>
          <Surface tone="subtle" radius="control" style={{ padding: 14 }}>
            <strong>Cèdre</strong>
            <p style={{ margin: 0 }}>3e étage</p>
          </Surface>
        </CarouselItem>
        <CarouselItem>
          <Surface tone="subtle" radius="control" style={{ padding: 14 }}>
            <strong>Patio</strong>
            <p style={{ margin: 0 }}>3e étage</p>
          </Surface>
        </CarouselItem>
        <CarouselItem>
          <Surface tone="subtle" radius="control" style={{ padding: 14 }}>
            <strong>Belvédère</strong>
            <p style={{ margin: 0 }}>5e étage</p>
          </Surface>
        </CarouselItem>
        <CarouselItem>
          <Surface tone="subtle" radius="control" style={{ padding: 14 }}>
            <strong>Sérénité</strong>
            <p style={{ margin: 0 }}>6e étage</p>
          </Surface>
        </CarouselItem>
      </CarouselContent>
      <CarouselControls />
    </Carousel>
  );
}`,"one-at-a-time":`import { Avatar } from "./ui/avatar";
import {
  Carousel,
  CarouselContent,
  CarouselControls,
  CarouselItem,
} from "./ui/carousel";
import { Surface } from "./ui/surface";

export function OneAtATime() {
  return (
    <Carousel label="Témoignages" peek={0} style={{ width: 440 }}>
      <CarouselContent>
        <CarouselItem>
          <Surface tone="subtle" radius="section" style={{ padding: 24 }}>
            <p
              style={{
                minHeight: 56,
                margin: "0 0 20px",
                fontSize: "var(--text-subtitle)",
                lineHeight: "var(--leading-title)",
              }}
            >
              Le point hebdomadaire prend désormais dix minutes.
            </p>
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: "var(--space-5)",
              }}
            >
              <Avatar name="Camille Laurent" face="sakura" />
              Responsable des opérations
            </div>
          </Surface>
        </CarouselItem>
        <CarouselItem>
          <Surface tone="subtle" radius="section" style={{ padding: 24 }}>
            <p
              style={{
                minHeight: 56,
                margin: "0 0 20px",
                fontSize: "var(--text-subtitle)",
                lineHeight: "var(--leading-title)",
              }}
            >
              Chacun voit immédiatement qui est d’astreinte.
            </p>
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: "var(--space-5)",
              }}
            >
              <Avatar name="Thomas Moreau" face="matcha" />
              Responsable support
            </div>
          </Surface>
        </CarouselItem>
        <CarouselItem>
          <Surface tone="subtle" radius="section" style={{ padding: 24 }}>
            <p
              style={{
                minHeight: 56,
                margin: "0 0 20px",
                fontSize: "var(--text-subtitle)",
                lineHeight: "var(--leading-title)",
              }}
            >
              Nous n’échangeons plus des fichiers dans tous les sens.
            </p>
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: "var(--space-5)",
              }}
            >
              <Avatar name="Chloé Lefèvre" face="mandarin" />
              Designer produit
            </div>
          </Surface>
        </CarouselItem>
      </CarouselContent>
      <CarouselControls />
    </Carousel>
  );
}`,"with-count":`import {
  Carousel,
  CarouselContent,
  CarouselControls,
  CarouselCount,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "./ui/carousel";
import { Surface } from "./ui/surface";

export function WithCount() {
  return (
    <Carousel label="Salles de réunion" itemWidth={200}>
      <CarouselContent>
        <CarouselItem>
          <Surface tone="subtle" radius="section" style={{ padding: 20 }}>
            <strong style={{ fontSize: "var(--text-heading)" }}>Atelier</strong>
            <p style={{ margin: "56px 0 0" }}>2e étage</p>
          </Surface>
        </CarouselItem>
        <CarouselItem>
          <Surface tone="subtle" radius="section" style={{ padding: 20 }}>
            <strong style={{ fontSize: "var(--text-heading)" }}>
              Verrière
            </strong>
            <p style={{ margin: "56px 0 0" }}>2e étage</p>
          </Surface>
        </CarouselItem>
        <CarouselItem>
          <Surface tone="subtle" radius="section" style={{ padding: 20 }}>
            <strong style={{ fontSize: "var(--text-heading)" }}>Cèdre</strong>
            <p style={{ margin: "56px 0 0" }}>3e étage</p>
          </Surface>
        </CarouselItem>
        <CarouselItem>
          <Surface tone="subtle" radius="section" style={{ padding: 20 }}>
            <strong style={{ fontSize: "var(--text-heading)" }}>Patio</strong>
            <p style={{ margin: "56px 0 0" }}>3e étage</p>
          </Surface>
        </CarouselItem>
        <CarouselItem>
          <Surface tone="subtle" radius="section" style={{ padding: 20 }}>
            <strong style={{ fontSize: "var(--text-heading)" }}>
              Belvédère
            </strong>
            <p style={{ margin: "56px 0 0" }}>5e étage</p>
          </Surface>
        </CarouselItem>
        <CarouselItem>
          <Surface tone="subtle" radius="section" style={{ padding: 20 }}>
            <strong style={{ fontSize: "var(--text-heading)" }}>
              Sérénité
            </strong>
            <p style={{ margin: "56px 0 0" }}>6e étage</p>
          </Surface>
        </CarouselItem>
      </CarouselContent>
      <CarouselControls style={{ justifyContent: "flex-end" }}>
        <CarouselCount style={{ marginInlineEnd: "auto" }} />
        <CarouselPrevious />
        <CarouselNext />
      </CarouselControls>
    </Carousel>
  );
}`,controlled:`import { useState } from "react";
import { Button } from "./ui/button";
import { Carousel, CarouselContent, CarouselItem } from "./ui/carousel";
import { Surface } from "./ui/surface";

export function Controlled() {
  const [step, setStep] = useState(0);
  return (
    <div style={{ display: "grid", gap: "var(--space-8)", width: 440 }}>
      <div style={{ display: "flex", gap: "var(--group-gap)" }}>
        <Button
          size="small"
          tone={step === 0 ? "secondary" : "ghost"}
          aria-pressed={step === 0}
          onClick={() => setStep(0)}
        >
          1
        </Button>
        <Button
          size="small"
          tone={step === 1 ? "secondary" : "ghost"}
          aria-pressed={step === 1}
          onClick={() => setStep(1)}
        >
          2
        </Button>
        <Button
          size="small"
          tone={step === 2 ? "secondary" : "ghost"}
          aria-pressed={step === 2}
          onClick={() => setStep(2)}
        >
          3
        </Button>
      </div>
      <Carousel
        label="Premiers pas"
        peek={0}
        index={step}
        onIndexChange={setStep}
      >
        <CarouselContent>
          <CarouselItem>
            <Surface tone="subtle" radius="section" style={{ padding: 24 }}>
              <strong style={{ fontSize: "var(--text-heading)" }}>
                Créer votre espace
              </strong>
              <p style={{ margin: "var(--space-4) 0 0" }}>
                Choisissez un nom que vos collègues reconnaîtront tout de suite.
              </p>
            </Surface>
          </CarouselItem>
          <CarouselItem>
            <Surface tone="subtle" radius="section" style={{ padding: 24 }}>
              <strong style={{ fontSize: "var(--text-heading)" }}>
                Inviter votre équipe
              </strong>
              <p style={{ margin: "var(--space-4) 0 0" }}>
                Envoyez un lien d’invitation ou ajoutez votre équipe par e-mail.
              </p>
            </Surface>
          </CarouselItem>
          <CarouselItem>
            <Surface tone="subtle" radius="section" style={{ padding: 24 }}>
              <strong style={{ fontSize: "var(--text-heading)" }}>
                Planifier la première semaine
              </strong>
              <p style={{ margin: "var(--space-4) 0 0" }}>
                Placez vos réunions habituelles dans le calendrier.
              </p>
            </Surface>
          </CarouselItem>
        </CarouselContent>
      </Carousel>
    </div>
  );
}`,"all-fit":`import {
  Carousel,
  CarouselContent,
  CarouselControls,
  CarouselItem,
} from "./ui/carousel";
import { Surface } from "./ui/surface";

export function AllFit() {
  return (
    <Carousel label="Salles de réunion" itemWidth={140}>
      <CarouselContent>
        <CarouselItem>
          <Surface tone="subtle" radius="section" style={{ padding: 20 }}>
            <strong>Atelier</strong>
            <p style={{ margin: 0 }}>2e étage</p>
          </Surface>
        </CarouselItem>
        <CarouselItem>
          <Surface tone="subtle" radius="section" style={{ padding: 20 }}>
            <strong>Verrière</strong>
            <p style={{ margin: 0 }}>2e étage</p>
          </Surface>
        </CarouselItem>
      </CarouselContent>
      <CarouselControls />
    </Carousel>
  );
}`,gallery:`import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselThumbs,
} from "./ui/carousel";

function Shirt({ part }: { readonly part: string }) {
  return (
    <svg viewBox={part} preserveAspectRatio="xMidYMid slice" aria-hidden>
      <rect width="200" height="160" fill="var(--color-subtle)" />
      <path
        fill="#a9b9a0"
        d="M82 30 58 42 36 74l20 14 8-10v58h72V78l8 10 20-14-22-32-24-12c-4 8-10 12-18 12s-14-4-18-12Z"
      />
      <path
        fill="none"
        stroke="#00000038"
        strokeWidth="2"
        strokeLinecap="round"
        d="M100 42v94M82 30l18 26 18-26M64 78l2-14M136 78l-2-14"
      />
    </svg>
  );
}

export function Gallery() {
  const whole = "0 0 200 160";
  const collar = "70 20 60 48";
  const cuff = "30 52 50 40";
  const hem = "70 100 60 48";
  const picture = {
    display: "grid",
    aspectRatio: "5 / 4",
    borderRadius: "var(--surface-radius-control)",
    overflow: "hidden",
  };
  return (
    <Carousel label="Chemise en lin" peek={0} style={{ width: 340 }}>
      <CarouselContent>
        <CarouselItem>
          <div role="img" aria-label="Face" style={picture}>
            <Shirt part={whole} />
          </div>
        </CarouselItem>
        <CarouselItem>
          <div role="img" aria-label="Col" style={picture}>
            <Shirt part={collar} />
          </div>
        </CarouselItem>
        <CarouselItem>
          <div role="img" aria-label="Poignet" style={picture}>
            <Shirt part={cuff} />
          </div>
        </CarouselItem>
        <CarouselItem>
          <div role="img" aria-label="Ourlet" style={picture}>
            <Shirt part={hem} />
          </div>
        </CarouselItem>
      </CarouselContent>
      <CarouselThumbs>
        <Shirt part={whole} />
        <Shirt part={collar} />
        <Shirt part={cuff} />
        <Shirt part={hem} />
      </CarouselThumbs>
    </Carousel>
  );
}`}};export{e as default};