var e={texts:{basic:`基本用法`,name:`姓名`,role:`部門`,place:`地點`,p1:`許雅筑`,p2:`陳冠宇`,p3:`黃詩涵`,r1:`業務部`,r2:`工程部`,r3:`財務部`,c1:`臺北`,c2:`新竹`,c3:`高雄`,highlight:`醒目提示列`,figures:`數值與總計`,caption:`加上表格說明`,inCard:`放入卡片`,loadingNote:`傳入 fixed 鎖定欄寬，避免資料載入完成時發生版面位移。`,figuresNote:`數字欄位採用等寬數字並對齊位數，方便快速比對。`,loading:`載入中`,usage:`每月用量`,tax:`金額皆含稅`,oct:`10月`,nov:`11月`,dec:`12月`,total:`合計`,month:`月份`,times:`會議場次`,minutes:`分鐘數`,cost:`費用`,costs:{oct:`NT$12,400`,nov:`NT$14,900`,dec:`NT$11,350`,twoMonths:`NT$27,300`,threeMonths:`NT$38,650`}},code:{basic:`import {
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
          <TableHead>姓名</TableHead>
          <TableHead>部門</TableHead>
          <TableHead>地點</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        <TableRow>
          <TableHead scope="row">許雅筑</TableHead>
          <TableCell>業務部</TableCell>
          <TableCell>臺北</TableCell>
        </TableRow>
        <TableRow>
          <TableHead scope="row">陳冠宇</TableHead>
          <TableCell>工程部</TableCell>
          <TableCell>新竹</TableCell>
        </TableRow>
        <TableRow>
          <TableHead scope="row">黃詩涵</TableHead>
          <TableCell>財務部</TableCell>
          <TableCell>高雄</TableCell>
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
          <TableHead>月份</TableHead>
          <TableHead numeric>會議場次</TableHead>
          <TableHead numeric>費用</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        <TableRow>
          <TableHead scope="row">10月</TableHead>
          <TableCell numeric>42</TableCell>
          <TableCell numeric>NT$12,400</TableCell>
        </TableRow>
        <TableRow>
          <TableHead scope="row">11月</TableHead>
          <TableCell numeric>51</TableCell>
          <TableCell numeric>NT$14,900</TableCell>
        </TableRow>
      </TableBody>
      <TableFooter>
        <TableRow>
          <TableHead scope="row">合計</TableHead>
          <TableCell numeric>93</TableCell>
          <TableCell numeric>NT$27,300</TableCell>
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
          <TableHead scope="row">10月</TableHead>
          <TableCell numeric>NT$12,400</TableCell>
        </TableRow>
        <TableRow highlighted>
          <TableHead scope="row">11月</TableHead>
          <TableCell numeric>NT$14,900</TableCell>
        </TableRow>
        <TableRow>
          <TableHead scope="row">12月</TableHead>
          <TableCell numeric>NT$11,350</TableCell>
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
      <TableCaption>金額皆含稅</TableCaption>
      <TableHeader>
        <TableRow>
          <TableHead>月份</TableHead>
          <TableHead numeric>費用</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        <TableRow>
          <TableHead scope="row">10月</TableHead>
          <TableCell numeric>NT$12,400</TableCell>
        </TableRow>
        <TableRow>
          <TableHead scope="row">11月</TableHead>
          <TableCell numeric>NT$14,900</TableCell>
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
          <TableHead>月份</TableHead>
          <TableHead numeric>會議場次</TableHead>
          <TableHead numeric>費用</TableHead>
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
        <CardTitle>每月用量</CardTitle>
      </CardHeader>
      <Table fixed>
        <TableCaption>金額皆含稅</TableCaption>
        <TableHeader>
          <TableRow>
            <TableHead>月份</TableHead>
            <TableHead numeric>會議場次</TableHead>
            <TableHead numeric>分鐘數</TableHead>
            <TableHead numeric>費用</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          <TableRow>
            <TableHead scope="row">10月</TableHead>
            <TableCell numeric>42</TableCell>
            <TableCell numeric>1,860</TableCell>
            <TableCell numeric>NT$12,400</TableCell>
          </TableRow>
          <TableRow>
            <TableHead scope="row">11月</TableHead>
            <TableCell numeric>51</TableCell>
            <TableCell numeric>2,240</TableCell>
            <TableCell numeric>NT$14,900</TableCell>
          </TableRow>
          <TableRow highlighted>
            <TableHead scope="row">12月</TableHead>
            <TableCell numeric>38</TableCell>
            <TableCell numeric>1,705</TableCell>
            <TableCell numeric>NT$11,350</TableCell>
          </TableRow>
        </TableBody>
        <TableFooter>
          <TableRow>
            <TableHead scope="row">合計</TableHead>
            <TableCell numeric>131</TableCell>
            <TableCell numeric>5,805</TableCell>
            <TableCell numeric>NT$38,650</TableCell>
          </TableRow>
        </TableFooter>
      </Table>
    </Card>
  );
}`}};export{e as default};