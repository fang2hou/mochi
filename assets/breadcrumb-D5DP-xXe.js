var e={texts:{basic:`기본`,long:`긴 경로`,longNote:`화면에 다 들어가지 않는 중간 단계는 메뉴로 접히며 클릭해 전체 경로를 확인할 수 있습니다.`,narrow:`긴 페이지 이름`,narrowNote:`마지막 단계의 이름이 가장 나중에 줄어들며 마우스를 올리면 전체 이름이 보입니다.`,withIcon:`아이콘 포함`,asLink:`라우터 연동`,asLinkNote:`라우터의 링크 컴포넌트를 render 에 전달합니다.`,home:`홈`,documents:`문서`,sales:`영업팀`,year:`2026년`,customers:`고객사`,fair:`가을 박람회`,quote:`부스 시공 견적서`,longQuote:`부스 시공 견적서 2차안 조명 및 바닥 공사 포함`,settings:`설정`,members:`구성원`},code:{basic:`import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
} from "./ui/breadcrumb";

export function Basic() {
  return (
    <Breadcrumb>
      <BreadcrumbList>
        <BreadcrumbItem>
          <BreadcrumbLink href="#/breadcrumb">홈</BreadcrumbLink>
        </BreadcrumbItem>
        <BreadcrumbItem>
          <BreadcrumbLink href="#/breadcrumb">설정</BreadcrumbLink>
        </BreadcrumbItem>
        <BreadcrumbItem>
          <BreadcrumbPage>구성원</BreadcrumbPage>
        </BreadcrumbItem>
      </BreadcrumbList>
    </Breadcrumb>
  );
}`,"long-path":`import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
} from "./ui/breadcrumb";

export function LongPath() {
  return (
    <Breadcrumb style={{ width: 400 }}>
      <BreadcrumbList>
        <BreadcrumbItem>
          <BreadcrumbLink href="#/breadcrumb">홈</BreadcrumbLink>
        </BreadcrumbItem>
        <BreadcrumbItem>
          <BreadcrumbLink href="#/breadcrumb">문서</BreadcrumbLink>
        </BreadcrumbItem>
        <BreadcrumbItem>
          <BreadcrumbLink href="#/breadcrumb">영업팀</BreadcrumbLink>
        </BreadcrumbItem>
        <BreadcrumbItem>
          <BreadcrumbLink href="#/breadcrumb">2026년</BreadcrumbLink>
        </BreadcrumbItem>
        <BreadcrumbItem>
          <BreadcrumbLink href="#/breadcrumb">고객사</BreadcrumbLink>
        </BreadcrumbItem>
        <BreadcrumbItem>
          <BreadcrumbLink href="#/breadcrumb">가을 박람회</BreadcrumbLink>
        </BreadcrumbItem>
        <BreadcrumbItem>
          <BreadcrumbPage>부스 시공 견적서</BreadcrumbPage>
        </BreadcrumbItem>
      </BreadcrumbList>
    </Breadcrumb>
  );
}`,"long-name":`import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
} from "./ui/breadcrumb";

export function LongName() {
  return (
    <Breadcrumb style={{ width: 300 }}>
      <BreadcrumbList>
        <BreadcrumbItem>
          <BreadcrumbLink href="#/breadcrumb">홈</BreadcrumbLink>
        </BreadcrumbItem>
        <BreadcrumbItem>
          <BreadcrumbLink href="#/breadcrumb">영업팀</BreadcrumbLink>
        </BreadcrumbItem>
        <BreadcrumbItem>
          <BreadcrumbLink href="#/breadcrumb">가을 박람회</BreadcrumbLink>
        </BreadcrumbItem>
        <BreadcrumbItem>
          <BreadcrumbPage>
            부스 시공 견적서 2차안 조명 및 바닥 공사 포함
          </BreadcrumbPage>
        </BreadcrumbItem>
      </BreadcrumbList>
    </Breadcrumb>
  );
}`,"with-icons":`import { FileText, House } from "lucide-react";
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
} from "./ui/breadcrumb";
import { Icon } from "./ui/icon";

export function WithIcons() {
  return (
    <Breadcrumb>
      <BreadcrumbList>
        <BreadcrumbItem>
          <BreadcrumbLink href="#/breadcrumb" aria-label="홈">
            <Icon icon={House} />
          </BreadcrumbLink>
        </BreadcrumbItem>
        <BreadcrumbItem>
          <BreadcrumbLink href="#/breadcrumb">
            <Icon icon={FileText} />
            문서
          </BreadcrumbLink>
        </BreadcrumbItem>
        <BreadcrumbItem>
          <BreadcrumbPage>부스 시공 견적서</BreadcrumbPage>
        </BreadcrumbItem>
      </BreadcrumbList>
    </Breadcrumb>
  );
}`,"with-router":`import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
} from "./ui/breadcrumb";

export function WithRouter() {
  return (
    <Breadcrumb>
      <BreadcrumbList>
        <BreadcrumbItem>
          <BreadcrumbLink render={<a href="#/breadcrumb/with-router" />}>
            설정
          </BreadcrumbLink>
        </BreadcrumbItem>
        <BreadcrumbItem>
          <BreadcrumbPage>구성원</BreadcrumbPage>
        </BreadcrumbItem>
      </BreadcrumbList>
    </Breadcrumb>
  );
}`}};export{e as default};