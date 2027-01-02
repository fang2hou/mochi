var e={texts:{basic:`Exemple de base`,name:`Nom`,role:`Service`,place:`Site`,p1:`Camille Laurent`,p2:`Julien Marchand`,p3:`Inès Moreau`,r1:`Commercial`,r2:`Ingénierie`,r3:`Finance`,c1:`Paris`,c2:`Lyon`,c3:`Nantes`,highlight:`Ligne mise en avant`,figures:`Chiffres et total`,caption:`Avec légende`,inCard:`Dans une carte`,loadingNote:`Passez fixed pour figer la largeur des colonnes et éviter tout décalage de mise en page à l’arrivée des données.`,figuresNote:`Les colonnes numériques s’alignent sur les chiffres pour faciliter la lecture.`,loading:`Chargement`,usage:`Utilisation mensuelle`,tax:`Montants TTC`,oct:`Oct.`,nov:`Nov.`,dec:`Déc.`,total:`Total`,month:`Mois`,times:`Réunions`,minutes:`Minutes`,cost:`Coût`,costs:{oct:`1 240 €`,nov:`1 490 €`,dec:`1 135 €`,twoMonths:`2 730 €`,threeMonths:`3 865 €`}},code:{basic:`import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "./ui/table";

export function Basic() {
  return (
    <Table>
      <TableHeader>
        <TableRow>
          <TableHead>Nom</TableHead>
          <TableHead>Service</TableHead>
          <TableHead>Site</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        <TableRow>
          <TableHead scope="row">Camille Laurent</TableHead>
          <TableCell>Commercial</TableCell>
          <TableCell>Paris</TableCell>
        </TableRow>
        <TableRow>
          <TableHead scope="row">Julien Marchand</TableHead>
          <TableCell>Ingénierie</TableCell>
          <TableCell>Lyon</TableCell>
        </TableRow>
        <TableRow>
          <TableHead scope="row">Inès Moreau</TableHead>
          <TableCell>Finance</TableCell>
          <TableCell>Nantes</TableCell>
        </TableRow>
      </TableBody>
    </Table>
  );
}`,figures:`import {
  Table,
  TableBody,
  TableCell,
  TableFooter,
  TableHead,
  TableHeader,
  TableRow,
} from "./ui/table";

export function Figures() {
  return (
    <Table>
      <TableHeader>
        <TableRow>
          <TableHead>Mois</TableHead>
          <TableHead numeric>Réunions</TableHead>
          <TableHead numeric>Coût</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        <TableRow>
          <TableHead scope="row">Oct.</TableHead>
          <TableCell numeric>42</TableCell>
          <TableCell numeric>1 240 €</TableCell>
        </TableRow>
        <TableRow>
          <TableHead scope="row">Nov.</TableHead>
          <TableCell numeric>51</TableCell>
          <TableCell numeric>1 490 €</TableCell>
        </TableRow>
      </TableBody>
      <TableFooter>
        <TableRow>
          <TableHead scope="row">Total</TableHead>
          <TableCell numeric>93</TableCell>
          <TableCell numeric>2 730 €</TableCell>
        </TableRow>
      </TableFooter>
    </Table>
  );
}`,highlighted:`import { Table, TableBody, TableCell, TableHead, TableRow } from "./ui/table";

export function Highlighted() {
  return (
    <Table>
      <TableBody>
        <TableRow>
          <TableHead scope="row">Oct.</TableHead>
          <TableCell numeric>1 240 €</TableCell>
        </TableRow>
        <TableRow highlighted>
          <TableHead scope="row">Nov.</TableHead>
          <TableCell numeric>1 490 €</TableCell>
        </TableRow>
        <TableRow>
          <TableHead scope="row">Déc.</TableHead>
          <TableCell numeric>1 135 €</TableCell>
        </TableRow>
      </TableBody>
    </Table>
  );
}`,"with-caption":`import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "./ui/table";

export function WithCaption() {
  return (
    <Table>
      <TableCaption>Montants TTC</TableCaption>
      <TableHeader>
        <TableRow>
          <TableHead>Mois</TableHead>
          <TableHead numeric>Coût</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        <TableRow>
          <TableHead scope="row">Oct.</TableHead>
          <TableCell numeric>1 240 €</TableCell>
        </TableRow>
        <TableRow>
          <TableHead scope="row">Nov.</TableHead>
          <TableCell numeric>1 490 €</TableCell>
        </TableRow>
      </TableBody>
    </Table>
  );
}`,loading:`import { Skeleton } from "./ui/skeleton";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "./ui/table";

export function Loading() {
  return (
    <Table fixed aria-busy>
      <TableHeader>
        <TableRow>
          <TableHead>Mois</TableHead>
          <TableHead numeric>Réunions</TableHead>
          <TableHead numeric>Coût</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {Array.from({ length: 3 }, (_, row) => (
          <TableRow key={row}>
            <TableHead scope="row">
              <Skeleton width={40} />
            </TableHead>
            <TableCell numeric>
              <Skeleton width={32} />
            </TableCell>
            <TableCell numeric>
              <Skeleton width={64} />
            </TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  );
}`,"in-card":`import { Card, CardHeader, CardTitle } from "./ui/card";
import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableFooter,
  TableHead,
  TableHeader,
  TableRow,
} from "./ui/table";

export function InCard() {
  return (
    <Card style={{ width: 620 }}>
      <CardHeader>
        <CardTitle>Utilisation mensuelle</CardTitle>
      </CardHeader>
      <Table fixed>
        <TableCaption>Montants TTC</TableCaption>
        <TableHeader>
          <TableRow>
            <TableHead>Mois</TableHead>
            <TableHead numeric>Réunions</TableHead>
            <TableHead numeric>Minutes</TableHead>
            <TableHead numeric>Coût</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          <TableRow>
            <TableHead scope="row">Oct.</TableHead>
            <TableCell numeric>42</TableCell>
            <TableCell numeric>1,860</TableCell>
            <TableCell numeric>1 240 €</TableCell>
          </TableRow>
          <TableRow>
            <TableHead scope="row">Nov.</TableHead>
            <TableCell numeric>51</TableCell>
            <TableCell numeric>2,240</TableCell>
            <TableCell numeric>1 490 €</TableCell>
          </TableRow>
          <TableRow highlighted>
            <TableHead scope="row">Déc.</TableHead>
            <TableCell numeric>38</TableCell>
            <TableCell numeric>1,705</TableCell>
            <TableCell numeric>1 135 €</TableCell>
          </TableRow>
        </TableBody>
        <TableFooter>
          <TableRow>
            <TableHead scope="row">Total</TableHead>
            <TableCell numeric>131</TableCell>
            <TableCell numeric>5,805</TableCell>
            <TableCell numeric>3 865 €</TableCell>
          </TableRow>
        </TableFooter>
      </Table>
    </Card>
  );
}`}};export{e as default};