var e={texts:{basic:`기본`,name:`이름`,role:`부서`,place:`근무지`,p1:`김서연`,p2:`박지훈`,p3:`이수빈`,r1:`영업`,r2:`개발`,r3:`재무`,c1:`서울`,c2:`부산`,c3:`대전`,highlight:`강조된 행`,figures:`숫자와 합계`,caption:`캡션 포함`,inCard:`카드 안 배치`,loadingNote:`fixed를 전달해 열 너비를 고정하면 데이터가 도착했을 때 레이아웃 밀림이 생기지 않습니다.`,figuresNote:`숫자 열은 자릿수 기준으로 정렬되어 한눈에 비교하기 쉽습니다.`,loading:`불러오는 중`,usage:`월별 이용 내역`,tax:`부가세 포함`,oct:`10월`,nov:`11월`,dec:`12월`,total:`합계`,month:`월`,times:`회의 수`,minutes:`이용 시간(분)`,cost:`요금`,costs:{oct:`₩124,000`,nov:`₩149,000`,dec:`₩113,500`,twoMonths:`₩273,000`,threeMonths:`₩386,500`}},code:{basic:`import {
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
          <TableHead>이름</TableHead>
          <TableHead>부서</TableHead>
          <TableHead>근무지</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        <TableRow>
          <TableHead scope="row">김서연</TableHead>
          <TableCell>영업</TableCell>
          <TableCell>서울</TableCell>
        </TableRow>
        <TableRow>
          <TableHead scope="row">박지훈</TableHead>
          <TableCell>개발</TableCell>
          <TableCell>부산</TableCell>
        </TableRow>
        <TableRow>
          <TableHead scope="row">이수빈</TableHead>
          <TableCell>재무</TableCell>
          <TableCell>대전</TableCell>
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
          <TableHead>월</TableHead>
          <TableHead numeric>회의 수</TableHead>
          <TableHead numeric>요금</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        <TableRow>
          <TableHead scope="row">10월</TableHead>
          <TableCell numeric>42</TableCell>
          <TableCell numeric>₩124,000</TableCell>
        </TableRow>
        <TableRow>
          <TableHead scope="row">11월</TableHead>
          <TableCell numeric>51</TableCell>
          <TableCell numeric>₩149,000</TableCell>
        </TableRow>
      </TableBody>
      <TableFooter>
        <TableRow>
          <TableHead scope="row">합계</TableHead>
          <TableCell numeric>93</TableCell>
          <TableCell numeric>₩273,000</TableCell>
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
          <TableHead scope="row">10월</TableHead>
          <TableCell numeric>₩124,000</TableCell>
        </TableRow>
        <TableRow highlighted>
          <TableHead scope="row">11월</TableHead>
          <TableCell numeric>₩149,000</TableCell>
        </TableRow>
        <TableRow>
          <TableHead scope="row">12월</TableHead>
          <TableCell numeric>₩113,500</TableCell>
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
      <TableCaption>부가세 포함</TableCaption>
      <TableHeader>
        <TableRow>
          <TableHead>월</TableHead>
          <TableHead numeric>요금</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        <TableRow>
          <TableHead scope="row">10월</TableHead>
          <TableCell numeric>₩124,000</TableCell>
        </TableRow>
        <TableRow>
          <TableHead scope="row">11월</TableHead>
          <TableCell numeric>₩149,000</TableCell>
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
          <TableHead>월</TableHead>
          <TableHead numeric>회의 수</TableHead>
          <TableHead numeric>요금</TableHead>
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
        <CardTitle>월별 이용 내역</CardTitle>
      </CardHeader>
      <Table fixed>
        <TableCaption>부가세 포함</TableCaption>
        <TableHeader>
          <TableRow>
            <TableHead>월</TableHead>
            <TableHead numeric>회의 수</TableHead>
            <TableHead numeric>이용 시간(분)</TableHead>
            <TableHead numeric>요금</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          <TableRow>
            <TableHead scope="row">10월</TableHead>
            <TableCell numeric>42</TableCell>
            <TableCell numeric>1,860</TableCell>
            <TableCell numeric>₩124,000</TableCell>
          </TableRow>
          <TableRow>
            <TableHead scope="row">11월</TableHead>
            <TableCell numeric>51</TableCell>
            <TableCell numeric>2,240</TableCell>
            <TableCell numeric>₩149,000</TableCell>
          </TableRow>
          <TableRow highlighted>
            <TableHead scope="row">12월</TableHead>
            <TableCell numeric>38</TableCell>
            <TableCell numeric>1,705</TableCell>
            <TableCell numeric>₩113,500</TableCell>
          </TableRow>
        </TableBody>
        <TableFooter>
          <TableRow>
            <TableHead scope="row">합계</TableHead>
            <TableCell numeric>131</TableCell>
            <TableCell numeric>5,805</TableCell>
            <TableCell numeric>₩386,500</TableCell>
          </TableRow>
        </TableFooter>
      </Table>
    </Card>
  );
}`}};export{e as default};